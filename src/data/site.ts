// Contenuti del sito.
// I testi non definitivi sono marcati con `{ text, review }` (o `review` a livello di pagina):
// sul sito compaiono come citazione "Da rivedere" finché non vengono confermati.
// Nei testi si possono usare **grassetto** e [link](/percorso).

export type IconName =
  | 'people'
  | 'broom'
  | 'shirt'
  | 'utensils'
  | 'leaf'
  | 'building'
  | 'heart'
  | 'shield'
  | 'chart'
  | 'clock'
  | 'star'
  | 'phone'
  | 'mail'
  | 'pin'
  | 'handshake'

/** Paragrafo: stringa = testo definitivo; oggetto = testo da rivedere (con nota redazionale). */
export type Para = string | { text: string; review?: string }

const PLACEHOLDER = 'Testo segnaposto: sostituire con i contenuti reali della cooperativa.'

export interface SubPage {
  slug: string
  title: string
  summary: string
  /** Nota mostrata in cima alla pagina se tutto il contenuto è provvisorio. */
  review?: string
  body: Para[]
  pointsTitle?: string
  points?: Para[]
  /** Punti lunghi: una sola colonna. */
  pointsWide?: boolean
  details?: Para[]
  stats?: { value: string; label: string }[]
  timeline?: { year: string; items: Para[] }[]
}

export interface Section {
  slug: string
  title: string
  eyebrow: string
  icon: IconName
  intro: string
  review?: string
  body: Para[]
  pointsTitle?: string
  points?: Para[]
  pointsWide?: boolean
  details?: Para[]
  pages: SubPage[]
}

export const company = {
  name: 'Esse Q',
  legal: 'Esse Q Cooperativa Sociale',
  tagline: 'Servizi di qualità, opportunità per le persone',
  phone: '+39 0583 000000',
  phoneHref: 'tel:+390583000000',
  email: 'info@coopesseq.it',
  address: 'Via Esempio 1, 55100 Lucca (LU)',
  vat: 'P.IVA 00000000000',
  hours: [
    { day: 'Lun – Ven', time: '8:30 – 13:00 / 14:00 – 18:00' },
    { day: 'Sab – Dom', time: 'Chiuso' },
  ],
}

/** Numeri ricavati dai testi della cooperativa. */
export const stats = [
  { value: '2020', label: 'Anno di fondazione' },
  { value: '2', label: 'Lavanderie Eco-Lav-Abile' },
  { value: '5', label: 'RSA servite a Lucca' },
  { value: '5', label: 'Aree di servizio' },
]

export const sections: Section[] = [
  {
    slug: 'chi-siamo',
    title: 'Chi siamo',
    eyebrow: 'Cooperativa sociale di tipo B',
    icon: 'people',
    intro: 'Servizi di qualità, opportunità per le persone.',
    body: [
      'Siamo una cooperativa sociale di tipo B nata a Lucca. Offriamo servizi ad aziende, privati ed enti, creando opportunità di formazione e inserimento lavorativo per persone con disabilità o in condizioni di fragilità. Nel nostro lavoro, qualità del servizio e inclusione crescono insieme: rispondiamo alle esigenze dei clienti e costruiamo percorsi che valorizzano le capacità delle persone, favorendone l’autonomia e la partecipazione alla vita della comunità.',
      'Abbiamo maturato la nostra esperienza nei servizi per strutture sanitarie e sociosanitarie, RSA e centri diurni, sviluppando competenze che oggi mettiamo a disposizione anche di imprese, strutture turistiche e ricettive e clienti privati. Operiamo principalmente nella provincia di Lucca e nei territori limitrofi, con servizi singoli o soluzioni integrate di **global service**, pensate per chi cerca un unico interlocutore nella gestione di più attività.',
      'Ci occupiamo di pulizie professionali e riordino camere, lavanderia e guardaroba, manutenzione del verde e piccole manutenzioni edili, idrauliche e di falegnameria, imbiancature, cartongesso e ripristino di porte e infissi. Offriamo inoltre servizi di cucina, mensa e catering, portierato e accoglienza. Ascoltiamo le necessità di ogni cliente per organizzare interventi adeguati agli spazi, alle attività e alla continuità del servizio richiesto.',
    ],
    details: [
      'Questo impegno prende forma anche nei nostri progetti: le lavanderie ecologiche e inclusive [Eco-Lav-Abile](/lavanderia), a Marlia e nel centro storico di Lucca, e [Gustosa-Mente](/ristorazione/catering-gustosamente), il servizio di ristorazione e catering nato insieme alla cooperativa La Mano Amica. Attività che uniscono lavoro, attenzione alle persone e cura del territorio.',
      'Scegliere Esse Q significa affidarsi a una realtà che mette competenza e responsabilità al servizio delle esigenze quotidiane, contribuendo allo stesso tempo a creare opportunità lavorative e una comunità più inclusiva. Per noi, ogni servizio ben svolto è anche un’occasione per generare valore sociale.',
    ],
    pages: [
      {
        slug: 'i-nostri-numeri',
        title: 'I nostri numeri',
        summary: 'Persone, progetti e servizi: la cooperativa in cifre.',
        review: 'Aggiungere i dati reali su soci, lavoratori, persone inserite e clienti.',
        body: [
          { text: 'Dietro ogni numero ci sono persone: soci lavoratori, collaboratori e clienti che ogni giorno scelgono di lavorare con noi.', review: 'Testo segnaposto' },
        ],
        stats: [
          { value: '2020', label: 'Anno di fondazione' },
          { value: '2', label: 'Lavanderie Eco-Lav-Abile (Marlia e Lucca)' },
          { value: '5', label: 'RSA servite da Eco-Lav-Abile Lucca' },
          { value: '3×', label: 'Le dimensioni di Lucca rispetto a Marlia' },
          { value: '3', label: 'Tavoli di coprogettazione: Piana di Lucca, Versilia, Valle del Serchio' },
          { value: '4', label: 'Nuovi territori per Eco-Lav-Abile' },
        ],
      },
      {
        slug: 'governance',
        title: 'Governance',
        summary: 'Organi sociali, trasparenza e responsabilità.',
        review: PLACEHOLDER,
        body: [
          'La cooperativa è governata dall’Assemblea dei soci, che elegge il Consiglio di Amministrazione. Il CdA definisce le strategie e nomina il Presidente.',
        ],
        points: [
          'Assemblea dei soci',
          'Consiglio di Amministrazione',
          'Presidenza',
          'Area Manager',
        ],
      },
      {
        slug: 'storia',
        title: 'Storia',
        summary: 'Dal 2020 a oggi: Esse Q nasce per volontà della cooperativa La Mano Amica.',
        body: [
          'La cooperativa Esse Q nasce il **13 febbraio 2020** per volontà della cooperativa La Mano Amica. Dopo un’esperienza più che ventennale nei servizi alla persona, era chiaro che il lavoro educativo, terapeutico e riabilitativo svolto da una cooperativa di tipo A necessitava, per una maggiore efficacia, completezza e mantenimento dei risultati raggiunti, di tener conto della sfera lavorativa. Nel progetto di vita di una persona il lavoro è un fattore determinante e indispensabile per il miglioramento della qualità della vita.',
          'Esse Q ha maturato la sua prima esperienza nei servizi residenziali e semiresidenziali sanitari e sociosanitari (RSA, centri diurni), fornendo una risposta non settoriale ma completa a servizi gestiti in global service. Così la cooperativa ha svolto una funzione di fornitore e, contemporaneamente, di risorsa per i percorsi riabilitativi degli ospiti delle strutture stesse, in particolare della salute mentale, che in alcuni casi sono stati inseriti attraverso Esse Q nel mondo del lavoro, dando vita a un circolo virtuoso.',
        ],
        timeline: [
          {
            year: '2020',
            items: [
              'A febbraio la cooperativa inizia le prime attività in un periodo nefasto a causa del sopraggiungere dell’emergenza COVID. Le prime attività sono quelle di manutenzione: manutenzioni del verde, piccole manutenzioni di falegnameria e imbiancatura, quasi completamente arrestate a causa del particolare momento storico.',
              'A maggio acquistiamo il nostro primo automezzo per il settore del verde.',
              'A novembre, dopo la ripresa delle attività, la cooperativa avvia il settore dei servizi ausiliari, in particolare pulizie e ristorazione presso strutture sociosanitarie. Il punto cottura è aperto presso l’RSA S. Anna.',
            ],
          },
          {
            year: '2021',
            items: ['Un anno di consolidamento e potenziamento dei settori d’intervento attivati.'],
          },
          {
            year: '2022',
            items: [
              'Un anno ricco di novità e sviluppi. A marzo otteniamo il primo contratto per pulizie in **ambito turistico**, settore che negli anni diventerà strategico per Esse Q.',
              'A maggio la cooperativa estende il servizio di preparazione pasti anche a strutture esterne all’RSA S. Anna, anche se ancora non ne effettua il trasporto.',
              'Le pulizie presso strutture sociosanitarie crescono sensibilmente grazie all’aggiudicazione di alcune gare d’appalto in collaborazione con la cooperativa La Mano Amica.',
              'La cooperativa ottiene l’iscrizione all’albo per effettuare piccoli trasporti e traslochi, e arrivano i primi affidamenti da enti pubblici, in particolare dal Comune di Massarosa.',
              'A luglio apriamo una sede operativa in un capannone nella zona di San Marco, per il deposito di attrezzature e mezzi del reparto manutenzioni: un passo nel percorso di costruzione della nostra autonomia gestionale e funzionale.',
              'Entriamo a far parte del Distretto di economia civile di Lucca, tavolo di lavoro e luogo di analisi, osservazione ed elaborazione di pensiero attorno ai temi dell’economia civile e della sua concretissima presenza nelle dinamiche di sviluppo locali.',
              'A fine anno si sviluppa il settore della piccola falegnameria e del restauro infissi, con l’inserimento in organico di nuovo personale qualificato.',
              'A novembre, dopo un lungo periodo di incubazione, prende avvio il progetto [Eco-Lav-Abile](/lavanderia): una lavanderia nell’RSA di Marlia ad alta sostenibilità sociale e ambientale, nata da una co-progettazione tra Capannori Servizi, la cooperativa La Mano Amica ed Esse Q, che avvia così un nuovo settore. Grazie a questo progetto la cooperativa ottiene sempre maggiore riconoscimento dal sistema pubblico, USL e Comuni, e dagli altri enti del territorio. Il progetto riceve anche un importante contributo dalla Cassa di Risparmio di Lucca sul bando “Welfare di Comunità”.',
            ],
          },
          {
            year: '2023',
            items: [
              'Un altro anno di consolidamento. Riceve un forte impulso il **cleaning service** presso strutture turistico-ricettive lucchesi, anche grazie alla collaborazione con un’azienda versiliese: la cooperativa inizia a occuparsi anche di strutture di lusso.',
              { text: 'Ad aprile viene inaugurato ufficialmente e presentato al territorio il progetto Eco-Lav-Abile, con la presenza numerosa di partner territoriali e cittadini.', review: 'Aggiungere link alla gallery e alla rassegna stampa' },
              'La cooperativa sviluppa i propri settori, costruendo la propria immagine e la propria clientela anche al di fuori dell’ambito socio-sanitario, rivolgendosi a privati cittadini e aziende e costruendo una credibilità indipendente dai propri scopi sociali.',
              'Esse Q entra a pieno titolo nel tavolo di co-progettazione per le attività finanziate da **Next Generation EU – PNRR**, Missione 5 “Inclusione e coesione”, linea 1.2 “Percorsi di autonomia per persone con disabilità” (azioni A e C).',
            ],
          },
          {
            year: '2024',
            items: [
              'Diversifichiamo i servizi offerti nei vari settori. La crescita maggiore è nel settore turistico-alberghiero, con nuovi clienti, servizi per strutture di lusso e un nuovo servizio: la fornitura di biancheria, in parte con il lavanolo della lavanderia di Marlia e in parte tramite una lavanderia esterna. La domanda supera ciò che possiamo soddisfare in autonomia: una consapevolezza che getta le basi per gli sviluppi futuri.',
              'Anche verde e manutenzioni trovano nuove opportunità nel turismo: iniziano i primi servizi completi di pulizia, biancheria e manutenzione nel settore ricettivo.',
              { text: 'Ad aprile presentiamo in un evento pubblico i risultati del primo anno di vita del progetto Eco-Lav-Abile.', review: 'Aggiungere link alla fotogallery' },
              'Entriamo nel contratto di rete **Toscana Verde Edilizia**, che permette alle aziende del settore di mettere in rete competenze e risorse, e riceviamo i primi affidamenti di gestione del verde dal Consorzio di bonifica.',
              'Nella ristorazione, grazie alla collaborazione con la cooperativa La Mano Amica, nasce il catering [Gustosa-Mente](/ristorazione/catering-gustosamente), che riscuote molto successo e apprezzamento sul territorio.',
              { text: 'Grazie ai contributi per le assunzioni L. 68 acquistiamo 2 automezzi elettrici, in linea con la vocazione green della cooperativa, e attrezzature e macchinari specifici per le pulizie.', review: 'Aggiungere link alla gallery' },
              'A fine anno inauguriamo un nuovo ufficio amministrativo: grazie anche al contributo di alcuni soci, il piano superiore del capannone ospita ora Area Manager e Presidenza, mentre il piano inferiore è stato riorganizzato per il deposito biancheria.',
            ],
          },
          {
            year: '2025',
            items: [
              'Un anno impegnativo, con l’avvio di due importanti commesse e progetti.',
              'Nella seconda parte dell’anno avviamo una nuova co-progettazione: [Eco-Lav-Abile Lucca](/lavanderia/eco-lav-abile-lucca), una lavanderia ecologica e inclusiva presso l’RSA Pia Casa di Lucca, in partenariato con la cooperativa La Salute. Il progetto serve 5 RSA della Piana di Lucca e offre numerose opportunità di inserimento al lavoro.',
              'A fine anno avviamo il servizio di housekeeping presso Renaissance Tuscany Ciocco di Barga e Grand Universe di Lucca: una commessa che ha un impatto significativo sulle dimensioni della cooperativa, per fatturato e numero di lavoratori.',
            ],
          },
          {
            year: '2026',
            items: [
              'Un anno dedicato al consolidamento di questi due progetti, che hanno richiesto uno sforzo organizzativo, una ristrutturazione interna e l’investimento su nuove figure di coordinamento e personale amministrativo.',
              'A settembre stipuliamo la prima **convenzione art. 14** con l’Azienda Shanner: un traguardo che mostra la maturità della cooperativa nell’usare tutti gli strumenti della cooperazione sociale di tipo B e la continua attenzione al mondo della disabilità.',
              { text: 'A ottobre la cooperativa riceve il premio **Impresa sostenibile** del Sole 24 Ore, nella categoria sostenibilità sociale.', review: 'Aggiungere foto ed eventuale link agli articoli' },
            ],
          },
        ],
      },
      {
        slug: 'valori-e-metodi',
        title: 'Valori e metodi',
        summary: 'Il lavoro è il cuore della nostra missione sociale.',
        body: [
          '**Il lavoro è il cuore della nostra missione sociale.** Crediamo che un’occupazione possa dare alle persone fiducia, relazioni e possibilità concrete di costruire il proprio futuro. Per questo affianchiamo all’attività professionale percorsi di osservazione, orientamento, formazione, tirocinio e accompagnamento al lavoro, con particolare attenzione alle persone con disabilità psichica e fisica. Ogni percorso tiene conto delle capacità, dei bisogni e dei tempi della persona, attraverso l’affiancamento e l’esperienza in contesti lavorativi reali.',
          'Collaboriamo con l’Azienda USL Toscana Nord Ovest, i Comuni, i servizi territoriali e altre realtà del Terzo settore per costruire risposte condivise ai bisogni di inclusione. Partecipiamo a tavoli di coprogettazione nella Piana di Lucca, in Versilia e nella Valle del Serchio, contribuendo a iniziative per l’autonomia delle persone con disabilità e l’accompagnamento al lavoro di chi vive situazioni di fragilità. L’esperienza nei servizi sociosanitari ci ha permesso anche di offrire ad alcuni ospiti delle strutture nuove opportunità di inserimento nel mondo del lavoro.',
        ],
        pointsTitle: 'I percorsi di inserimento lavorativo',
        points: ['Osservazione', 'Orientamento', 'Formazione', 'Tirocinio', 'Accompagnamento al lavoro', 'Affiancamento in contesti lavorativi reali'],
      },
    ],
  },
  {
    slug: 'housekeeping',
    title: 'Housekeeping',
    eyebrow: 'Pulizie e riordino',
    icon: 'broom',
    intro: 'Pulizie professionali e riordino camere per strutture sociosanitarie, turistiche, aziende e privati.',
    review: PLACEHOLDER,
    body: [
      'Progettiamo il servizio di housekeeping sulle esigenze di ogni struttura: frequenze, protocolli e prodotti cambiano tra una RSA, un hotel o un ufficio.',
      'Ogni cantiere ha un capo squadra di riferimento e un piano di controllo qualità condiviso con il cliente.',
    ],
    pages: [
      {
        slug: 'sociosanitario',
        title: 'Sociosanitario',
        summary: 'RSA, centri diurni e strutture sanitarie.',
        review: PLACEHOLDER,
        body: [
          { text: 'Le pulizie nelle strutture sociosanitarie sono il primo ambito in cui Esse Q ha maturato esperienza: dal 2020 nelle RSA e nei centri diurni, con una crescita sensibile dal 2022 grazie alle gare d’appalto vinte con la cooperativa La Mano Amica.', review: 'Testo ricavato dalla Storia: verificare' },
          'Negli ambienti sociosanitari la pulizia è parte della cura. Applichiamo protocolli di sanificazione specifici per aree a diverso rischio e lavoriamo in coordinamento con il personale sanitario.',
        ],
        points: ['Protocolli per aree a basso, medio e alto rischio', 'Sanificazione camere e ambienti comuni', 'Gestione rifiuti speciali', 'Tracciabilità degli interventi'],
      },
      {
        slug: 'turismo',
        title: 'Turismo',
        summary: 'Cleaning service per strutture turistiche e ricettive, anche di lusso.',
        review: PLACEHOLDER,
        body: [
          { text: 'Dal 2022 le pulizie in ambito turistico sono diventate un settore strategico per Esse Q. Seguiamo il cleaning service di strutture turistico-ricettive, anche di lusso, con servizi completi di pulizia, biancheria e manutenzione. Dal 2025 curiamo l’housekeeping di Renaissance Tuscany Ciocco di Barga e Grand Universe di Lucca.', review: 'Testo ricavato dalla Storia: verificare' },
          'Rifacimento camere, pulizia aree comuni e gestione dei cambi biancheria, anche con picchi stagionali e check-out ravvicinati.',
        ],
        points: ['Rifacimento camere e cambio biancheria', 'Aree comuni e reception', 'Servizio flessibile in alta stagione', 'Fornitura biancheria con la nostra lavanderia'],
      },
      {
        slug: 'fine-cantiere',
        title: 'Fine cantiere',
        summary: 'Pulizie post costruzione e ristrutturazione.',
        review: PLACEHOLDER,
        body: [
          'Rimuoviamo polveri, residui di cemento, vernici e silicone per consegnare gli ambienti pronti all’uso dopo lavori edili o ristrutturazioni.',
        ],
        points: ['Rimozione residui edili', 'Pulizia vetri e infissi', 'Trattamento pavimenti', 'Interventi rapidi su tempistiche di consegna'],
      },
      {
        slug: 'uffici-e-aziende',
        title: 'Uffici e aziende',
        summary: 'Pulizie ordinarie e straordinarie per ambienti di lavoro.',
        review: PLACEHOLDER,
        body: [
          'Servizi programmati negli orari più comodi per l’azienda, così da non interferire con le attività.',
        ],
        points: ['Pulizie giornaliere o periodiche', 'Uffici, magazzini e aree produttive', 'Fornitura materiali di consumo', 'Interventi straordinari su richiesta'],
      },
    ],
  },
  {
    slug: 'lavanderia',
    title: 'Lavanderia',
    eyebrow: 'Eco-Lav-Abile',
    icon: 'shirt',
    intro: 'Lavanderia e lavanolo per l’ambito socio-sanitario e turistico, con il progetto ecologico e inclusivo Eco-Lav-Abile.',
    body: [
      'La cooperativa offre servizi di lavanderia e lavanolo sia in ambito **socio-sanitario** che **turistico** (all’interno dei pacchetti di cleaning service) attraverso lo sviluppo di progettazioni sociali con il marchio “Eco-Lav-Abile”.',
      '“Eco-Lav-Abile” non è un semplice servizio di lavanderia ma un progetto innovativo ad alta **sostenibilità sociale** e **ambientale**. Esse Q collabora con gli altri attori del territorio impegnati in progetti di economia civile e inclusiva, per la sperimentazione di un insieme di azioni che considerino persona, comunità e ambiente in maniera strettamente connessa, ma soprattutto completa e sistemica.',
    ],
    pointsTitle: 'Le caratteristiche del progetto, strettamente collegate ai valori, alla Mission e alla Vision della cooperativa',
    pointsWide: true,
    points: [
      'L’immobile in cui ha sede il progetto è un **immobile pubblico inutilizzato**, nell’ottica del recupero e della valorizzazione del patrimonio immobiliare della comunità.',
      'Il servizio di lavanderia è gestito dalla nostra cooperativa attraverso **l’inserimento lavorativo di persone con disabilità**. La priorità viene data agli ospiti dei progetti dell’abitare in autonomia, per attivare un circolo virtuoso e un approccio completo allo sviluppo del progetto di vita delle persone con disabilità.',
      'Tutto il processo è organizzato e dotato di **strumentazioni digitali**, che tengono conto della specificità dei lavoratori inseriti.',
      'Tutti i processi e le risorse sono stati selezionati e definiti nell’ottica del **minor impatto ambientale possibile**, tanto da poterla definire una eco-lavanderia.',
      'La lavanderia è un esempio di progetto di economia civile, perché offre anche un **servizio rivolto alla popolazione fragile**.',
    ],
    details: [
      '**L’inserimento lavorativo** ha l’obiettivo di favorire l’accesso al mercato del lavoro e garantire un’occupazione dignitosa alle persone a rischio di esclusione, con disabilità o fragilità, con la possibilità di autodeterminazione per le persone e di sviluppo per la società.',
      'La lavanderia è un luogo in cui le persone si sperimentano nelle varie tipologie di percorso di inserimento, breve, temporaneo o a lungo termine, in un ambiente fortemente inclusivo e facilitante.',
      'In lavanderia sono attivi percorsi di **PCTO** con gli istituti superiori della Piana di Lucca, per colmare il divario tra mondo della scuola e mondo del lavoro per le persone con disabilità o fragilità di vario tipo.',
      { text: 'Il progetto è in completa linea con gli obiettivi dell’**Agenda 2030** per lo Sviluppo Sostenibile, sottoscritta dai governi dei 193 Paesi membri dell’ONU: il programma d’azione per le persone, il pianeta e la prosperità.', review: 'Aggiungere il collegamento agli obiettivi dell’Agenda 2030' },
      { text: 'Scegliamo fornitori che credano nei nostri progetti e ne condividano gli aspetti valoriali, diventando veri e propri partner che ci supportano in tutte le fasi di sviluppo. Per l’ambito socio-sanitario abbiamo scelto i prodotti di Nuova Folati, Argoteam e Primus.', review: 'Valutare il collegamento alla pagina dei fornitori' },
      { text: 'Il 29 ottobre 2026 il progetto “Eco-Lav-Abile” è stato premiato dal **Sole 24 Ore** nella categoria sostenibilità sociale.', review: 'Aggiungere foto e link all’articolo' },
    ],
    pages: [
      {
        slug: 'eco-lav-abile-marlia',
        title: 'Eco-Lav-Abile Marlia',
        summary: 'La prima lavanderia ecologico-sociale di Esse Q, aperta nel novembre 2022.',
        body: [
          'Esse Q ha aperto nel novembre 2022 la sua prima lavanderia: **Eco-Lav-Abile Marlia**.',
          { text: 'È una lavanderia ecologico-sociale nata dall’idea dell’allora Direttore di Capannori Servizi S.R.L., Dottor Antonio Sconosciuto, e sviluppata grazie a una co-progettazione tra Capannori Servizi S.R.L., la cooperativa Esse Q e altri partner territoriali.', review: 'Verificare il nome del Direttore' },
          'La lavanderia si occupa principalmente del servizio di lavanolo e guardaroba per l’RSA Don Gori di Marlia e di alcuni servizi esterni di minore entità.',
          { text: '', review: 'Inserire le foto della lavanderia di Marlia' },
        ],
        points: ['Aperta nel novembre 2022', 'Co-progettazione con Capannori Servizi S.R.L.', 'Lavanolo e guardaroba per l’RSA Don Gori di Marlia', 'Servizi esterni di minore entità'],
      },
      {
        slug: 'eco-lav-abile-lucca',
        title: 'Eco-Lav-Abile Lucca',
        summary: 'La seconda lavanderia ecologica e inclusiva, aperta a gennaio 2026.',
        body: [
          '**Eco-Lav-Abile Lucca** apre ufficialmente a gennaio 2026. È la seconda esperienza di lavanderia ecologica e inclusiva e le sue dimensioni, sia in termini di fatturato che di possibilità di inserimento, sono 3 volte quelle di Marlia.',
          'Il progetto nasce da una co-progettazione in cui il partner principale è la cooperativa sociale **La Salute**, cooperativa storica lucchese che gestisce numerose RSA del territorio. La cooperativa ha messo a disposizione i locali della lavanderia, presso l’RSA Pia Casa di Lucca, e ha affidato a Esse Q la gestione del servizio per alcune sue RSA: oggi la lavanderia serve 5 RSA della Piana di Lucca.',
        ],
        pointsTitle: 'Altri partner e sostenitori del progetto',
        points: [
          'Comune di Lucca',
          'Agenzia formativa Soecoforma',
          'Azienda USL Toscana Nord Ovest',
          'Associazione Anffas Lucca ETS-APS',
          'NormalMente Associazione di Volontariato',
          'Archimede Ass. di Promozione Sociale',
          'Istituto scolastico Machiavelli di Lucca',
        ],
      },
      {
        slug: 'di-prossima-apertura',
        title: 'Di prossima apertura',
        summary: 'I nuovi territori in cui stiamo portando Eco-Lav-Abile.',
        body: [
          'Il progetto “Eco-Lav-Abile” sta riscuotendo molto successo sia presso partner pubblici che privati. Attualmente stiamo lavorando per l’avvio di nuove co-progettazioni sui seguenti territori.',
        ],
        pointsTitle: 'Nuove co-progettazioni',
        points: ['Valle del Serchio', 'Massa Carrara', 'Versilia', 'Altopascio'],
      },
    ],
  },
  {
    slug: 'ristorazione',
    title: 'Ristorazione',
    eyebrow: 'Cucina, mensa e catering',
    icon: 'utensils',
    intro: 'Cucina e mensa per strutture sociosanitarie, e il servizio catering Gustosa-Mente.',
    review: PLACEHOLDER,
    body: [
      'Le nostre cucine lavorano con prodotti del territorio, menù studiati da dietisti e piani HACCP rigorosi.',
    ],
    pages: [
      {
        slug: 'sociosanitario',
        title: 'Sociosanitario',
        summary: 'Cucina e mensa per RSA e strutture sociosanitarie.',
        review: PLACEHOLDER,
        body: [
          { text: 'Dal 2020 gestiamo il punto cottura dell’RSA S. Anna e dal 2022 prepariamo i pasti anche per strutture esterne.', review: 'Testo ricavato dalla Storia: verificare' },
          'Prepariamo pasti adatti alle esigenze degli ospiti: diete speciali, consistenze modificate e menù stagionali, con gestione completa della cucina o veicolazione dei pasti.',
        ],
        points: ['Menù elaborati da dietisti', 'Diete speciali e consistenze modificate', 'Gestione cucine interne', 'Piani HACCP certificati'],
      },
      {
        slug: 'catering-gustosamente',
        title: 'Catering Gustosa-Mente',
        summary: 'Il catering nato con la cooperativa La Mano Amica.',
        review: PLACEHOLDER,
        body: [
          { text: '**Gustosa-Mente** è il servizio di ristorazione e catering nato nel 2024 insieme alla cooperativa La Mano Amica, che riscuote molto successo e apprezzamento sul territorio.', review: 'Uniformare il nome: “Gustosa-Mente” o “Gustosamente”?' },
          'Gustosa-Mente porta in tavola la cucina toscana per feste, convegni e pranzi aziendali, dal coffee break alla cena.',
        ],
        points: ['Eventi privati e aziendali', 'Coffee break e buffet', 'Menù personalizzati', 'Allestimento e servizio in sala'],
      },
    ],
  },
  {
    slug: 'manutenzioni-del-verde',
    title: 'Manutenzioni del verde',
    eyebrow: 'Giardini e parchi',
    icon: 'leaf',
    intro: 'Cura e manutenzione di giardini, parchi pubblici e spazi verdi privati e aziendali.',
    review: PLACEHOLDER,
    body: [
      { text: 'La manutenzione del verde è stata una delle prime attività di Esse Q: nel 2020 abbiamo acquistato il primo automezzo dedicato e dal 2024 lavoriamo anche per il Consorzio di bonifica.', review: 'Testo ricavato dalla Storia: verificare' },
      'Le nostre squadre lavorano con attrezzature professionali e tecniche rispettose del paesaggio e della biodiversità.',
    ],
    pages: [
      {
        slug: 'giardini-storici',
        title: 'Giardini storici',
        summary: 'Cura specialistica di ville e giardini vincolati.',
        review: PLACEHOLDER,
        body: [
          'Interveniamo nei giardini delle ville storiche con personale formato sul restauro del verde, in accordo con le Soprintendenze.',
        ],
        points: ['Potature di siepi e topiarie', 'Recupero di aiuole storiche', 'Cura di agrumi in vaso', 'Rapporto con le Soprintendenze'],
      },
      {
        slug: 'verde-pubblico',
        title: 'Verde pubblico',
        summary: 'Parchi, aiuole, alberature e aree gioco.',
        review: PLACEHOLDER,
        body: [
          { text: 'Dal 2024 riceviamo affidamenti di gestione del verde dal Consorzio di bonifica.', review: 'Testo ricavato dalla Storia: verificare' },
          'Gestiamo la manutenzione del verde per Comuni ed enti pubblici: sfalci, potature, piantumazioni e controllo delle alberature.',
        ],
        points: ['Sfalci e decespugliamenti', 'Potature', 'Piantumazioni', 'Manutenzione aree gioco'],
      },
      {
        slug: 'giardini-privati',
        title: 'Giardini privati',
        summary: 'Il tuo giardino curato tutto l’anno.',
        review: PLACEHOLDER,
        body: [
          'Dalla manutenzione periodica alla realizzazione di nuovi spazi verdi, con impianti di irrigazione e prati.',
        ],
        points: ['Manutenzione periodica', 'Realizzazione giardini', 'Impianti di irrigazione', 'Prati a rotolo e semina'],
      },
      {
        slug: 'aziende',
        title: 'Aziende',
        summary: 'Aree verdi aziendali e turistiche sempre in ordine.',
        review: PLACEHOLDER,
        body: [
          'Contratti di manutenzione per le aree verdi di aziende e strutture ricettive.',
        ],
        points: ['Contratti annuali', 'Interventi programmati', 'Pulizia piazzali', 'Gestione sfalci e smaltimento'],
      },
    ],
  },
  {
    slug: 'manutenzione-immobili',
    title: 'Manutenzione immobili',
    eyebrow: 'Edilizia, falegnameria e impianti',
    icon: 'building',
    intro: 'Piccole manutenzioni edili, idrauliche e di falegnameria, imbiancature, cartongesso e ripristino di porte e infissi.',
    review: PLACEHOLDER,
    body: [
      { text: 'Dal 2022 abbiamo una sede operativa a San Marco per attrezzature e mezzi del reparto manutenzioni, e un settore dedicato alla piccola falegnameria e al restauro infissi. Dal 2024 facciamo parte della rete Toscana Verde Edilizia.', review: 'Testo ricavato dalla Storia: verificare' },
      'Un servizio di manutenzione con squadre polivalenti coordinate da un unico referente.',
    ],
    pages: [
      {
        slug: 'sociosanitario',
        title: 'Sociosanitario',
        summary: 'Manutenzione di RSA e strutture sanitarie.',
        review: PLACEHOLDER,
        body: [
          'Interveniamo in strutture abitate da persone fragili, organizzando i lavori per ridurre al minimo disagi e rischi.',
        ],
        points: ['Manutenzione ordinaria programmata', 'Pronto intervento', 'Imbiancature', 'Ripristino porte e infissi'],
      },
      {
        slug: 'turismo',
        title: 'Turismo',
        summary: 'Strutture ricettive pronte per la stagione.',
        review: PLACEHOLDER,
        body: [
          'Lavori di manutenzione e rinnovo nei periodi di bassa stagione, e reperibilità durante l’apertura.',
        ],
        points: ['Rinnovo camere', 'Piccoli interventi idraulici', 'Interventi in bassa stagione', 'Reperibilità in alta stagione'],
      },
      {
        slug: 'aziende',
        title: 'Aziende',
        summary: 'Manutenzioni per sedi e stabilimenti.',
        review: PLACEHOLDER,
        body: [
          'Un unico interlocutore per la manutenzione di uffici, capannoni e spazi produttivi.',
        ],
        points: ['Manutenzione edile', 'Cartongesso', 'Falegnameria', 'Gestione segnalazioni'],
      },
      {
        slug: 'privati',
        title: 'Privati',
        summary: 'Lavori in casa affidabili e puntuali.',
        review: PLACEHOLDER,
        body: [
          'Imbiancature, piccole riparazioni e manutenzioni per abitazioni e condomini, con preventivo gratuito.',
        ],
        points: ['Imbiancature interne ed esterne', 'Piccole riparazioni', 'Restauro infissi', 'Piccoli trasporti e traslochi'],
      },
    ],
  },
]

export const services = sections.filter((s) => s.slug !== 'chi-siamo')

/** Partner citati nei testi della cooperativa (i primi 6 compaiono in home). */
export const partners = [
  'Azienda USL Toscana Nord Ovest',
  'Comune di Lucca',
  'Cooperativa La Mano Amica',
  'Cooperativa La Salute',
  'Capannori Servizi S.R.L.',
  'Cassa di Risparmio di Lucca',
  'Comune di Massarosa',
  'Consorzio di bonifica',
  'Agenzia formativa Soecoforma',
  'Anffas Lucca ETS-APS',
  'NormalMente OdV',
  'Archimede APS',
  'Istituto Machiavelli di Lucca',
  'Distretto di economia civile di Lucca',
  'Rete Toscana Verde Edilizia',
  'Nuova Folati',
  'Argoteam',
  'Primus',
]

export function findSection(slug: string) {
  return sections.find((s) => s.slug === slug)
}
