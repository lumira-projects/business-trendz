/**
 * Insère le sommaire de l'article dans le texte, juste avant le premier H2
 * (donc après l'introduction). Une entrée par H2.
 * À placer après rehypeHeadingIds : les liens reprennent les id des titres.
 */
const text = (node) => (node.type === 'text' ? node.value : (node.children ?? []).map(text).join(''));

const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });

export default function rehypeToc() {
  return (tree, file) => {
    if (!String(file.path ?? '').replaceAll('\\', '/').includes('/content/articles/')) return;
    const headings = tree.children.filter((n) => n.tagName === 'h2' && n.properties?.id);
    if (!headings.length) return;

    const items = headings.map((h) =>
      el('li', {}, [
        el('a', { href: `#${h.properties.id}` }, [
          { type: 'text', value: text(h).replace(/\s+/g, ' ').trim() },
        ]),
      ])
    );
    const toc = el('nav', { className: ['toc'], ariaLabel: "Sommaire de l'article" }, [
      el('p', { className: ['toc-title'] }, [{ type: 'text', value: 'Sommaire' }]),
      el('ol', {}, items),
    ]);
    tree.children.splice(tree.children.indexOf(headings[0]), 0, toc);
  };
}
