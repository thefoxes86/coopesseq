// Immagini DEMO da Unsplash (scelte per un contesto italiano/toscano): sostituirle con foto reali della cooperativa.

const P = {
  // Lucca e borghi
  luccaPanorama: '1783441183889-75d7a324c746', // torri e tetti di Lucca con le Apuane
  luccaTower: '1786340715969-2c5898e9fd41', // torre campanaria sui tetti di Lucca
  luccaTowers: '1616577441006-8a6b3fc50a7d', // tetti e torri di Lucca
  borgoAlley: '1632660967293-ec569f27dfd0', // vicolo toscano con piante in vaso
  borgoShops: '1711984846865-690c40b17046', // strada di paese con botteghe
  // Campagna e verde
  tuscanHills: '1608476037397-7b53ace4c871', // casale tra i cipressi
  farmhouse: '1584605043414-e32fc1dc0566', // casale in pietra tra gli alberi
  oliveGrove: '1785440944109-4021897d9e13', // oliveto con muretto a secco
  garden: '1621272156568-7306716648df', // giardino con carriola
  gardener: '1761839259494-71caddcdd6b3', // uomo che raccoglie frutta
  pruning: '1617576683096-00fc8eecb3af', // potatura con guanti da lavoro
  handsInSoil: '1611843467160-25afb8df1074', // mani che piantano nell'orto
  kitchenGarden: '1591857177580-dc82b9ac4e1e', // orto in cassoni di legno
  // Cucina
  pastaTomatoes: '1498579150354-977475b7ea0b', // pasta fresca e pomodorini
  freshPasta: '1447279506476-3faec8071eee', // pasta tirata a mano
  focaccia: '1759749597834-4b8a8749934f', // olio sulla focaccia
  chefPlate: '1771508558268-cd2785b12c97', // cuoco che presenta un piatto di pasta
  // Lavanderia e camere
  clothesline: '1686381798186-1143568fa656', // panni stesi al sole
  laundryField: '1780294361745-2f35f21aaad5', // bucato steso in un prato
  foldedLinen: '1596433904500-97b901c5d274', // biancheria piegata
  bedLinen: '1601276174812-63280a55656e', // lenzuola bianche
  bedroom: '1617325247661-675ab4b64ae2', // camera con letto rifatto
  hotelRoom: '1715270760735-f8e6f7184121', // camera d'albergo
  // Persone e cura
  holdingHands: '1773234005378-ceebf3c877b9', // mani che si stringono
  caregiver: '1773227055624-07b515ba87c5', // operatrice con signora anziana
  elderlyWalk: '1543333995-a78aea2eee50', // passeggiata con persona in carrozzina
  // Manutenzioni
  plastering: '1761986757577-140af8859587', // intonaco con la cazzuola
  paintRoller: '1562259949-e8e7689d7828', // rullo su parete
  painter: '1717281234297-3def5ae3eee1', // imbianchino su scala
  windowRepair: '1786204697642-328c597b6f05', // sigillatura di un infisso
  carpentry: '1779031242515-205111711b23', // falegname in laboratorio
} as const

type PhotoKey = keyof typeof P

export function img(key: PhotoKey, w = 1200, h?: number) {
  return `https://images.unsplash.com/photo-${P[key]}?auto=format&fit=crop&q=70&w=${w}${h ? `&h=${h}` : ''}`
}

const sectionImages: Record<string, { cover: PhotoKey; gallery: PhotoKey[] }> = {
  'chi-siamo': { cover: 'luccaTower', gallery: ['borgoAlley', 'holdingHands', 'oliveGrove'] },
  housekeeping: { cover: 'bedroom', gallery: ['hotelRoom', 'bedLinen', 'farmhouse'] },
  lavanderia: { cover: 'clothesline', gallery: ['foldedLinen', 'laundryField', 'bedLinen'] },
  ristorazione: { cover: 'pastaTomatoes', gallery: ['freshPasta', 'kitchenGarden', 'focaccia'] },
  'manutenzioni-del-verde': { cover: 'garden', gallery: ['pruning', 'oliveGrove', 'gardener'] },
  'manutenzione-immobili': { cover: 'painter', gallery: ['carpentry', 'paintRoller', 'plastering'] },
}

const pageImages: Record<string, PhotoKey> = {
  'chi-siamo/i-nostri-numeri': 'luccaTowers',
  'chi-siamo/governance': 'borgoShops',
  'chi-siamo/storia': 'luccaPanorama',
  'chi-siamo/valori-e-metodi': 'holdingHands',
  'housekeeping/sociosanitario': 'caregiver',
  'housekeeping/turismo': 'hotelRoom',
  'housekeeping/fine-cantiere': 'plastering',
  'housekeeping/uffici-e-aziende': 'borgoShops',
  'lavanderia/eco-lav-abile-marlia': 'laundryField',
  'lavanderia/eco-lav-abile-lucca': 'foldedLinen',
  'lavanderia/di-prossima-apertura': 'tuscanHills',
  'ristorazione/sociosanitario': 'kitchenGarden',
  'ristorazione/catering-gustosamente': 'chefPlate',
  'manutenzioni-del-verde/giardini-storici': 'tuscanHills',
  'manutenzioni-del-verde/verde-pubblico': 'oliveGrove',
  'manutenzioni-del-verde/giardini-privati': 'garden',
  'manutenzioni-del-verde/aziende': 'gardener',
  'manutenzione-immobili/sociosanitario': 'elderlyWalk',
  'manutenzione-immobili/turismo': 'farmhouse',
  'manutenzione-immobili/aziende': 'carpentry',
  'manutenzione-immobili/privati': 'windowRepair',
}

export function sectionCover(slug: string, w = 1200, h?: number) {
  return img(sectionImages[slug]?.cover ?? 'teamMeeting', w, h)
}

export function sectionGallery(slug: string, w = 900, h = 650) {
  return (sectionImages[slug]?.gallery ?? []).map((k) => img(k, w, h))
}

export function pageImage(section: string, page: string, w = 1200, h?: number) {
  return img(pageImages[`${section}/${page}`] ?? sectionImages[section]?.cover ?? 'teamMeeting', w, h)
}
