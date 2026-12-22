---
title: "Numéro de TVA intracommunautaire : le trouver et le vérifier"
description: "Numéro de TVA intracommunautaire : structure, calcul de la clé à partir du SIREN, démarche pour l'obtenir, vérification sur VIES et que faire s'il est invalide."
pubDate: "2026-12-22T00:00:00.000Z"
updatedDate: "2026-12-22T00:00:00.000Z"
author: "François Aublin"
categories:
  - "Fiscalité"
  - "Entreprise"
heroImage: "/uploads/2026/12/numero-tva-intracommunautaire.webp"
heroImageAlt: "Comptable d'une cinquantaine d'années à la barbe grise relisant des documents, stylo en main, à côté de son ordinateur portable"
readingTime: 9
---

Le numéro de TVA intracommunautaire identifie une entreprise auprès des administrations fiscales de l'Union européenne. En France, il compte 13 caractères : le code FR, une clé de 2 chiffres et les 9 chiffres du SIREN, par exemple FR 83 404 833 048.

Pour le trouver, regardez une facture ou les mentions légales du site de l'entreprise, ou calculez-le à partir de son SIREN. Pour le vérifier, saisissez-le dans VIES, le service gratuit de la Commission européenne.

Calculer et vérifier sont deux opérations distinctes. Le calcul donne un numéro théoriquement correct, même pour une entreprise radiée. Seul VIES indique si le numéro est actif, et c'est ce statut qui compte pour facturer sans TVA un client établi dans un autre pays de l'Union.

## À quoi ressemble un numéro de TVA intracommunautaire ?

Un numéro français est formé de trois blocs : le code pays FR, une clé informatique de 2 chiffres et le numéro SIREN de 9 chiffres, selon [Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F23570). Il est rattaché au SIREN, donc à l'entreprise entière : tous ses établissements partagent le même numéro.

Le SIRET, lui, compte 14 chiffres et désigne un établissement précis. Si vous n'avez que le SIRET, gardez ses 9 premiers chiffres pour retrouver le SIREN (voir la [différence entre SIREN et SIRET](/difference-entre-siren-siret/)).

Chaque pays de l'Union [utilise son propre format](https://taxation-customs.ec.europa.eu/taxation/vat/vat-directive/vat-identification-numbers_en), toujours précédé d'un code pays. Voici ceux des principaux partenaires commerciaux de la France, d'après le [tableau de Wikipédia](https://en.wikipedia.org/wiki/VAT_identification_number) :

| Pays | Code | Format après le code pays |
|---|---|---|
| France | FR | 2 caractères de clé + 9 chiffres |
| Allemagne | DE | 9 chiffres |
| Belgique | BE | 10 chiffres |
| Espagne | ES | 9 caractères, dont 1 ou 2 lettres |
| Italie | IT | 11 chiffres |
| Luxembourg | LU | 8 chiffres |
| Pays-Bas | NL | 9 chiffres + B + 2 chiffres |
| Pologne | PL | 10 chiffres |
| Portugal | PT | 9 chiffres |

La Grèce utilise le code EL, et non GR. Un numéro qui ne respecte pas le format de son pays est faux : inutile d'aller plus loin, demandez une correction à votre interlocuteur.

## Comment trouver le numéro de TVA d'une entreprise ?

Le numéro de TVA d'une entreprise française se trouve sur ses factures, dans les mentions légales de son site internet, ou se calcule à partir de son SIREN. Le bon réflexe dépend de l'information dont vous disposez.

| Vous avez | Où chercher |
|---|---|
| Une facture de l'entreprise | Dans les mentions du vendeur, souvent en pied de page |
| Son site internet | Page « Mentions légales » |
| Son SIREN ou son SIRET | Calcul de la clé, puis contrôle sur VIES |
| Seulement son nom | Recherche du SIREN dans l'[Annuaire des Entreprises](https://annuaire-entreprises.data.gouv.fr/), puis calcul |
| Le nom d'une entreprise étrangère | Demande directe à l'entreprise |

La dernière ligne s'explique simplement : il n'existe [aucune base européenne](https://entreprendre.service-public.gouv.fr/vosdroits/F23570) permettant de retrouver un numéro de TVA à partir du nom d'une entreprise. VIES fonctionne dans un seul sens, du numéro vers le résultat.

Pour votre propre entreprise, le numéro figure aussi sur vos déclarations de TVA et dans les courriers de votre service des impôts des entreprises (SIE).

## Comment calculer la clé à partir du SIREN ?

La clé s'obtient avec la formule [12 + 3 × (SIREN modulo 97)] modulo 97, [reprise par Wikipédia](https://fr.wikipedia.org/wiki/Code_Insee). « Modulo 97 » désigne le reste de la division entière par 97.

Exemple pas à pas avec le SIREN 404 833 048 :

1. **Diviser le SIREN par 97** : 404 833 048 = 97 × 4 173 536 + 56. Le reste est 56.
2. **Multiplier par 3 et ajouter 12** : 3 × 56 + 12 = 180.
3. **Diviser le résultat par 97** : 180 = 97 × 1 + 83. Le reste est 83.
4. **Assembler** : FR + 83 + 404833048, soit FR83404833048.

Si le résultat ne compte qu'un chiffre, ajoutez un zéro devant : une clé de 7 s'écrit 07. Dans un tableur, avec le SIREN en cellule A1, la formule est `=MOD(12+3*MOD(A1;97);97)`.

Le calcul a deux limites. Il ne prouve pas que l'entreprise existe encore, ni qu'un numéro lui a été attribué. Et quelques numéros français ont une clé contenant une lettre, que cette formule ne peut pas retrouver.

## Comment vérifier un numéro de TVA sur VIES ?

Ouvrez le [service VIES de la Commission européenne](https://ec.europa.eu/taxation_customs/vies/#/vat-validation), choisissez le pays, saisissez le numéro sans le code pays et lancez la recherche. VIES n'est pas une base de données : c'est un moteur de recherche qui [interroge les bases nationales de TVA](https://europa.eu/youreurope/business/taxation/vat/check-vat-number-vies/index_fr.htm).

Un résultat « non valide » ne signifie pas forcément une fraude. Le numéro peut ne pas exister, ne pas être activé pour les opérations dans l'Union, ou être encore en cours d'enregistrement.

Service Public recommande de faire ce contrôle [avant chaque transaction](https://entreprendre.service-public.gouv.fr/vosdroits/F23570). Voici une méthode en 4 points :

1. **Contrôler avant l'expédition**, pas au moment de la relance : c'est la date de l'opération qui compte.
2. **Comparer le nom et l'adresse** affichés, quand le pays les communique, avec ceux du bon de commande.
3. **Conserver une preuve datée** (capture ou impression de la page), à présenter en cas de contrôle fiscal.
4. **Réessayer plus tard** si la base du pays est indisponible, avant de conclure à un numéro invalide.

## Que faire si le numéro de votre client est invalide ?

Si le numéro est absent ou invalide à la date de l'opération, la livraison doit être soumise à la TVA. C'est la règle posée par le [BOFiP](https://bofip.impots.gouv.fr/bofip/697-PGP.html), la doctrine officielle de l'administration fiscale.

Pour vendre des biens hors taxe à un professionnel d'un autre État membre, l'acquéreur doit vous avoir communiqué son numéro avant le début du transport. Ce numéro doit avoir été délivré par un autre État membre que la France, et vous devez vous assurer qu'il existe et qu'il est valide.

Le numéro ne suffit pas : les biens doivent aussi être expédiés hors de France vers un autre État membre, et vous devez déposer l'état récapitulatif de TVA. Les prestations de services entre professionnels suivent [d'autres règles](https://entreprendre.service-public.gouv.fr/vosdroits/F37527).

L'enjeu est concret. Sur une vente de 10 000 € HT au taux normal de 20 %, l'exonération refusée représente 2 000 € de TVA à reverser. La somme reste à votre charge si le client refuse ensuite de la payer (voir comment [calculer la TVA](/calculer-la-tva/) dans les deux sens).

Trois actions permettent de régler la situation :

- **Demander une attestation d'assujettissement** à votre client, délivrée par son administration fiscale, comme le prévoit [Service Public](https://entreprendre.service-public.gouv.fr/vosdroits/F23570). Pour une livraison de biens, elle ne remplace pas un numéro valide au sens du BOFiP : facturez la TVA en attendant.
- **L'inviter à régulariser son numéro** auprès de l'administration fiscale de son pays, seule compétente.
- **Rectifier la facture après coup** si le client communique ensuite un numéro attribué par l'État de destination, s'il était bien assujetti au moment de l'achat et en l'absence d'indice de fraude ou d'abus.

## Qui doit avoir un numéro de TVA et comment l'obtenir ?

Toute entreprise redevable de la TVA en France doit avoir un numéro, et le SIE le lui transmet automatiquement lors de son immatriculation. Aucune démarche n'est nécessaire dans ce cas.

Une entreprise en franchise en base, cas fréquent des micro-entrepreneurs, n'en reçoit pas d'office. Selon [Service Public Entreprendre](https://entreprendre.service-public.gouv.fr/vosdroits/F23570), elle doit en demander un dans quatre situations :

| Opération avec l'Union européenne | Numéro à demander |
|---|---|
| Vente de prestations de services à des clients de l'UE | Dès la première opération |
| Achat de prestations de services à des professionnels de l'UE | Dès la première opération |
| Achat de marchandises à des professionnels de l'UE | Au-delà de 10 000 € |
| Vente de marchandises à des particuliers de l'UE | Au-delà de 10 000 € |

L'achat de services concerne beaucoup d'indépendants : un abonnement logiciel ou une campagne publicitaire facturés depuis l'Irlande ou le Luxembourg entrent dans cette catégorie.

La demande se fait en ligne, depuis le compte professionnel sur impots.gouv.fr : « Messagerie », « Écrire », « TVA », puis « Je demande un numéro de TVA intracommunautaire ».

Demander un numéro ne fait pas perdre la franchise. Attention en revanche aux achats de marchandises : communiquer ce numéro à un fournisseur de l'Union pour une acquisition intracommunautaire [entraîne la perte du régime](https://entreprendre.service-public.gouv.fr/vosdroits/F23570), selon Service Public. Interrogez votre SIE avant de le transmettre.

Pour les démarches de facturation et de déclaration une fois la franchise perdue, consultez notre guide de la [TVA en auto-entreprise](/tva-auto-entrepreneur/).

## Où le numéro de TVA doit-il figurer ?

Le numéro de TVA du vendeur est obligatoire sur les factures de plus de 150 € HT, et celui du client doit s'y ajouter s'il est un professionnel redevable de la TVA. Cette règle figure dans la [liste des mentions obligatoires](https://entreprendre.service-public.gouv.fr/vosdroits/F31808) de Service Public.

| Document | Ce qui est exigé |
|---|---|
| Facture de plus de 150 € HT | Numéro du vendeur, et du client professionnel redevable |
| Livraison exonérée vers l'UE | Numéros du vendeur et de l'acquéreur, et référence de l'exonération |
| Devis et autres documents commerciaux | Numéro de l'entreprise |
| Déclaration de TVA | Numéro de l'entreprise |
| Site internet professionnel | Numéro de l'entreprise, lorsqu'elle en a un |

Une mention manquante ou inexacte sur une facture expose à une [amende fiscale de 15 €](https://www.entreprises.cci-paris-idf.fr/web/reglementation/developpement-entreprise/droit-affaires/quelles-sont-mentions-obligatoires-documents-commerciaux), plafonnée au quart du montant de la facture. Pour un site internet, l'absence des [mentions légales obligatoires](https://entreprendre.service-public.gouv.fr/vosdroits/F37351) est punie d'une amende pouvant atteindre 75 000 € pour une entreprise individuelle et 375 000 € pour une société.

## Ce qu'il faut retenir

- Le numéro français s'écrit FR + clé de 2 chiffres + SIREN, soit 13 caractères.
- La clé se calcule à partir du SIREN, mais seul VIES confirme que le numéro est actif.
- Vérifiez le numéro du client avant l'expédition et gardez une preuve datée.
- Pour une livraison de biens dans l'Union, un numéro absent ou invalide oblige à facturer la TVA.
- En franchise en base, le numéro se demande par la messagerie d'impots.gouv.fr.

## FAQ

### Quelle est la différence entre numéro de TVA et numéro de TVA intracommunautaire ?

En France, les deux expressions désignent le même numéro : FR, une clé de 2 chiffres et le SIREN. Service Public parle aussi de « numéro individuel d'identification à la TVA » pour les mentions légales. Le même numéro sert donc pour vos factures à des clients français, vos déclarations de TVA et vos échanges avec les autres pays de l'Union européenne. Une entreprise qui vend dans plusieurs pays peut toutefois devoir [s'immatriculer aussi dans certains d'entre eux](https://taxation-customs.ec.europa.eu/taxation/vat/vat-directive/vat-identification-numbers_en).

### Peut-on retrouver une entreprise à partir de son numéro de TVA ?

Oui pour une entreprise française : retirez FR et les 2 caractères de la clé, il reste les 9 chiffres du SIREN. Saisissez-les dans l'Annuaire des Entreprises pour obtenir la dénomination, l'adresse et l'état de l'entreprise. Pour une société établie dans un autre pays, choisissez le pays dans VIES, puis saisissez le numéro sans son code pays. Selon l'État membre, le service affiche le nom et l'adresse, ou confirme seulement que le numéro est valide.

### Un auto-entrepreneur doit-il avoir un numéro de TVA intracommunautaire ?

Pas systématiquement. Un auto-entrepreneur en franchise en base qui travaille uniquement avec des clients et fournisseurs français n'y est en principe pas obligé. Il doit en demander un s'il vend ou achète des prestations de services dans l'Union européenne, ou s'il y dépasse 10 000 € d'achats de marchandises à des professionnels ou de ventes à des particuliers. S'il devient redevable de la TVA, le numéro devient obligatoire sur ses factures de plus de 150 € HT.

### Le numéro de TVA est-il obligatoire sur un devis ?

Oui, selon Service Public Entreprendre : le numéro doit figurer sur les documents commerciaux de l'entreprise (facture, devis) et sur ses documents administratifs. La dispense sous 150 € HT est prévue pour les factures. Pour une vente à un professionnel d'un autre pays de l'Union, profitez du devis pour demander aussi le sien. Vous aurez ainsi le temps de le vérifier sur VIES avant l'expédition des biens.

### Pourquoi mon numéro de TVA est-il invalide sur VIES ?

Trois causes sont possibles selon la Commission européenne : le numéro n'existe pas, il n'est pas activé pour les opérations dans l'Union, ou son enregistrement n'est pas terminé. L'administration peut aussi avoir invalidé le numéro, par exemple après de fausses informations ou des changements non déclarés. Contactez votre SIE par la messagerie d'impots.gouv.fr. Une fois la situation régularisée, le numéro invalidé est rétabli sans délai.

### Le numéro de TVA change-t-il en cas de déménagement ?

Non, tant que l'entreprise garde le même SIREN. Le numéro de TVA français est construit à partir du SIREN, qui identifie l'entreprise et ne dépend pas de son adresse. Seul le SIRET change, puisqu'il désigne l'établissement. Pensez à déclarer le transfert : une entreprise qui ne transmet pas ses modifications de données à l'administration peut voir son numéro de TVA invalidé.

<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
{"@type":"Question","name":"Quelle est la différence entre numéro de TVA et numéro de TVA intracommunautaire ?","acceptedAnswer":{"@type":"Answer","text":"En France, les deux expressions désignent le même numéro : FR, une clé de 2 chiffres et le SIREN. Service Public parle aussi de « numéro individuel d'identification à la TVA » pour les mentions légales. Le même numéro sert donc pour vos factures à des clients français, vos déclarations de TVA et vos échanges avec les autres pays de l'Union européenne. Une entreprise qui vend dans plusieurs pays peut toutefois devoir s'immatriculer aussi dans certains d'entre eux."}},
{"@type":"Question","name":"Peut-on retrouver une entreprise à partir de son numéro de TVA ?","acceptedAnswer":{"@type":"Answer","text":"Oui pour une entreprise française : retirez FR et les 2 caractères de la clé, il reste les 9 chiffres du SIREN. Saisissez-les dans l'Annuaire des Entreprises pour obtenir la dénomination, l'adresse et l'état de l'entreprise. Pour une société établie dans un autre pays, choisissez le pays dans VIES, puis saisissez le numéro sans son code pays. Selon l'État membre, le service affiche le nom et l'adresse, ou confirme seulement que le numéro est valide."}},
{"@type":"Question","name":"Un auto-entrepreneur doit-il avoir un numéro de TVA intracommunautaire ?","acceptedAnswer":{"@type":"Answer","text":"Pas systématiquement. Un auto-entrepreneur en franchise en base qui travaille uniquement avec des clients et fournisseurs français n'y est en principe pas obligé. Il doit en demander un s'il vend ou achète des prestations de services dans l'Union européenne, ou s'il y dépasse 10 000 € d'achats de marchandises à des professionnels ou de ventes à des particuliers. S'il devient redevable de la TVA, le numéro devient obligatoire sur ses factures de plus de 150 € HT."}},
{"@type":"Question","name":"Le numéro de TVA est-il obligatoire sur un devis ?","acceptedAnswer":{"@type":"Answer","text":"Oui, selon Service Public Entreprendre : le numéro doit figurer sur les documents commerciaux de l'entreprise (facture, devis) et sur ses documents administratifs. La dispense sous 150 € HT est prévue pour les factures. Pour une vente à un professionnel d'un autre pays de l'Union, profitez du devis pour demander aussi le sien. Vous aurez ainsi le temps de le vérifier sur VIES avant l'expédition des biens."}},
{"@type":"Question","name":"Pourquoi mon numéro de TVA est-il invalide sur VIES ?","acceptedAnswer":{"@type":"Answer","text":"Trois causes sont possibles selon la Commission européenne : le numéro n'existe pas, il n'est pas activé pour les opérations dans l'Union, ou son enregistrement n'est pas terminé. L'administration peut aussi avoir invalidé le numéro, par exemple après de fausses informations ou des changements non déclarés. Contactez votre SIE par la messagerie d'impots.gouv.fr. Une fois la situation régularisée, le numéro invalidé est rétabli sans délai."}},
{"@type":"Question","name":"Le numéro de TVA change-t-il en cas de déménagement ?","acceptedAnswer":{"@type":"Answer","text":"Non, tant que l'entreprise garde le même SIREN. Le numéro de TVA français est construit à partir du SIREN, qui identifie l'entreprise et ne dépend pas de son adresse. Seul le SIRET change, puisqu'il désigne l'établissement. Pensez à déclarer le transfert : une entreprise qui ne transmet pas ses modifications de données à l'administration peut voir son numéro de TVA invalidé."}}
]}
</script>
