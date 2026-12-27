/**
 * Génère le JSON-LD FAQPage à partir de la section FAQ affichée dans l'article.
 *
 * Section reconnue : un H2 qui contient « FAQ » ou « Questions fréquentes ».
 * Chaque H3 est une question, ce qui le suit est la réponse. La section s'arrête
 * au H2 suivant, à un séparateur (---), à un bloc HTML brut ou à un paragraphe
 * entièrement en italique (note de bas de page).
 */
export const FAQ_HEADING = /\bFAQ\b|questions fréquentes/i;

const clean = (s) => s.replace(/\s+/g, ' ').trim();

function text(node) {
  if (node.type === 'text') return node.value;
  if (!node.children) return '';
  if (node.tagName === 'ul' || node.tagName === 'ol') {
    return node.children.filter((c) => c.tagName === 'li').map((c) => clean(text(c))).join(' ; ');
  }
  const separator = ['tr', 'thead', 'tbody', 'table', 'li', 'blockquote'].includes(node.tagName) ? ' ' : '';
  return node.children.map(text).join(separator);
}

const isFootnote = (node) => {
  const children = (node.children ?? []).filter((c) => c.type !== 'text' || c.value.trim());
  return node.tagName === 'p' && children.length === 1 && children[0].tagName === 'em';
};

export function extractFaq(tree) {
  const nodes = tree.children;
  const start = nodes.findIndex((n) => n.tagName === 'h2' && FAQ_HEADING.test(text(n)));
  if (start === -1) return [];

  const faq = [];
  for (const node of nodes.slice(start + 1)) {
    if (node.type === 'raw' || node.tagName === 'h2' || node.tagName === 'hr' || isFootnote(node)) break;
    if (node.type !== 'element') continue;
    if (node.tagName === 'h3') faq.push({ question: clean(text(node)), answer: [] });
    else if (faq.length) faq.at(-1).answer.push(clean(text(node)));
  }
  return faq
    .map(({ question, answer }) => ({ question, answer: clean(answer.join(' ')) }))
    .filter(({ question, answer }) => question && answer);
}

export default function rehypeFaqSchema() {
  return (tree, file) => {
    if (!String(file.path ?? '').replaceAll('\\', '/').includes('/content/articles/')) return;
    const faq = extractFaq(tree);
    if (!faq.length) return;
    const json = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    }).replaceAll('<', '\\u003c');
    tree.children.push({ type: 'raw', value: `<script type="application/ld+json">${json}</script>` });
  };
}
