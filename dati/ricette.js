/*
 * RICETTACOLO — archivio ricette
 * ------------------------------------------------------------------
 * Per aggiungere una ricetta: copia un oggetto dentro `ricette` e modificalo.
 *
 * Campi principali:
 *   id            identificativo unico, usato nell'indirizzo (#/ricetta/<id>)
 *   categoria     uno degli `id` presenti in `categorie`
 *   sottocategoria testo libero (es. "Torte fredde")
 *   stampo        stampo di riferimento delle dosi, usato dal calcolatore:
 *                   { forma: "tonda", diametro: 28 }
 *                   { forma: "rettangolare", lunghezza: 30, larghezza: 20 }
 *                   { forma: "quadrata", lato: 24 }
 *                 ometti `stampo` se la ricetta non va scalata per superficie
 *   porzioni      in alternativa allo stampo: { n: 12, nome: "pezzi", singolare?: "pezzo" }
 *                 `singolare` fa scrivere "1 tortino" invece di "1 tortini"
 *   ingredienti   { id, nome, q, unita, nota?, prefisso?, sotto?: [ ...stessa forma ] }
 *                 se c'è `sotto`, il totale è calcolato come somma delle voci interne
 *   derivati      facoltativo: quantità calcolate dalle dosi già scalate, usabili come {id}
 *                 { id, unita, prefisso?, calcola: (m) => m.<idIngrediente>.q + ... }
 *   procedimento  sezioni { titolo, passi: [ { titolo?, testo } ] }
 *                 nel testo, {id} viene sostituito dalla quantità scalata
 *                 dell'ingrediente con quell'id (es. "Scaldare {nutella} di crema")
 *   approfondimento  paragrafo facoltativo "Perché funziona"
 *   semplice      versione semplice del procedimento, mostrata con l'interruttore
 *                 «Semplice / Completa»: stessa forma di `procedimento`, con pochi passi
 *                 brevi, senza alternative, spiegazioni e rimedi. Le versioni semplici
 *                 delle prime ricette sono raccolte in fondo al file.
 */

window.RICETTARIO = {
  categorie: [
    { id: "antipasti", nome: "Antipasti" },
    { id: "primi", nome: "Primi" },
    { id: "secondi", nome: "Secondi" },
    { id: "contorni", nome: "Contorni" },
    { id: "lievitati", nome: "Pane e lievitati" },
    { id: "dolci", nome: "Dolci" },
    { id: "basi", nome: "Basi e salse" },
  ],

  ricette: [
    {
      id: "torta-fredda-pan-di-stelle-nocciola",
      nutrizione: {
        porzione: "Per fetta (1/16)",
        peso: 144,
        valori: { energia: 630, grassi: 40.1, saturi: 18.6, carboidrati: 57.5, zuccheri: 40.4, fibre: 2.2, proteine: 8.2, sale: 0.4 },
        nota: "Stima indicativa per la torta da 28 cm divisa in 16 fette, calcolata sui valori medi degli ingredienti e considerando che i biscotti assorbano circa 200 ml dei 300 di latte della bagna. I valori per 100 g restano validi anche se cambi stampo."
      },
      titolo: "Torta fredda Pan di Stelle a strati di mascarpone e Nutella",
      categoria: "dolci",
      sottocategoria: "Torte fredde",
      descrizione:
        "Tre strati di Pan di Stelle inzuppati, ciascuno coperto da una crema al mascarpone e da un velo di Nutella. Copertura di polvere di Pan di Stelle al posto del cacao e di biscotti spezzati a mano.",
      tempi: { preparazione: "45 min, più 30 min di riposo della crema e 3 pause da 10–15 min", riposo: "almeno 6–8 h in frigo, meglio 24 h" },
      stampo: { forma: "tonda", diametro: 28 },

      ingredienti: [
        { id: "mascarpone", nome: "Mascarpone", q: 750, unita: "g" },
        {
          id: "zucchero",
          nome: "Zucchero a velo",
          q: 120,
          unita: "g",
          nota: "Dose piena, da crema al mascarpone classica: il mascarpone non è addolcito dalla spalmabile. Setaccialo per evitare grumi.",
        },
        {
          id: "nutella",
          nome: "Crema spalmabile alle nocciole (Nutella)",
          q: 450,
          unita: "g",
          nota: "Va stesa in tre veli sottili, uno sopra ogni strato di crema.",
        },
        {
          id: "biscotti",
          nome: "Biscotti Pan di Stelle (totali)",
          unita: "g",
          sotto: [
            { id: "biscotti_base", nome: "per i 3 strati di base", q: 650, unita: "g", prefisso: "circa" },
            { id: "biscotti_polvere", nome: "per la spolverata in polvere (al posto del cacao)", q: 40, unita: "g", prefisso: "circa" },
            { id: "biscotti_top", nome: "per la copertura a pezzi", q: 100, unita: "g", prefisso: "circa" },
          ],
        },
        { id: "latte", nome: "Latte intero (per la bagna)", q: 300, unita: "ml" },
      ],

      derivati: [
        { id: "crema_totale", unita: "g", calcola: (m) => m.mascarpone.q + m.zucchero.q },
        { id: "crema_strato", unita: "g", prefisso: "circa", calcola: (m) => (m.mascarpone.q + m.zucchero.q) / 3 },
        { id: "nutella_strato", unita: "g", prefisso: "circa", calcola: (m) => m.nutella.q / 3 },
      ],

      approfondimento:
        "Tenere separate le due creme conserva il contrasto che dà carattere alla torta: il mascarpone, appena zuccherato, resta fresco e lattico e bilancia sia la Nutella sia il cacao dei biscotti, mentre mescolandoli il sapore si appiattisce su un'unica nota dolce di cioccolato. La pausa al freddo prima di ogni velo di Nutella e la spalmabile appena ammorbidita servono a non fondere la superficie del mascarpone: la Nutella si stende così su una base soda, senza mescolarsi, e in frigorifero rapprende in uno strato sottile e quasi fondente che separa nettamente gli strati al taglio.",

      procedimento: [
        {
          titolo: "Crema al mascarpone (a mano)",
          passi: [
            {
              titolo: "Ammorbidire il mascarpone",
              testo:
                "Prendi {mascarpone} di mascarpone direttamente dal frigorifero e mettilo in una ciotola capiente con {zucchero} di zucchero a velo setacciato. Usarlo freddo lo rende più stabile e riduce le pause successive.",
            },
            {
              titolo: "Lavorare la crema",
              testo:
                "Lavora con la frusta a mano, con movimenti circolari leggeri, per circa un minuto, finché lo zucchero non si è sciolto e la crema è liscia e lucida. Non insistere oltre e non usare le fruste elettriche: il mascarpone lavorato troppo a lungo si smonta e diventa granuloso.",
            },
            {
              titolo: "Sac à poche",
              testo:
                "Trasferisci la crema ({crema_totale}) in una sac à poche capiente con bocchetta liscia da 12–15 mm, oppure con la punta tagliata. Prima di iniziare il montaggio metti la sac à poche in frigorifero per 30 minuti: lavorandolo con lo zucchero il mascarpone si ammorbidisce, e il riposo lo riporta alla consistenza di partenza, così ogni strato rassoda prima e le pause successive si accorciano. Puoi usare questo tempo per preparare il piatto, l'anello e il latte. Tra uno strato e l'altro rimetti la sac à poche in frigorifero, così la crema rimasta non si scalda durante il montaggio.",
            },
          ],
        },
        {
          titolo: "Assemblaggio a strati",
          passi: [
            { titolo: "Preparazione", testo: "Disponi l'anello dello stampo direttamente sul piatto da portata finale e versa {latte} di latte per la bagna in un contenitore largo e basso." },
            {
              titolo: "Inzuppamento",
              testo:
                "Immergi i biscotti Pan di Stelle nel latte a temperatura ambiente per 1,5 secondi (operazione rapida, dentro e fuori).",
            },
            {
              titolo: "Primo strato di biscotti",
              testo:
                "Copri il fondo dello stampo affiancando i biscotti e spezzandone qualcuno per colmare gli spazi lungo il bordo.",
            },
            {
              titolo: "Strato di mascarpone",
              testo:
                "Con la sac à poche distribuisci {crema_strato} di crema (un terzo del totale) con una spirale continua dal bordo verso il centro, poi livellala delicatamente con il dorso di un cucchiaio o con una spatola. La crema si deposita senza premere sui biscotti inzuppati, che restano al loro posto.",
            },
            {
              titolo: "Rassodare la crema",
              testo:
                "Metti la torta in congelatore per 10–15 minuti (oppure 20–30 minuti in frigorifero). Anche se il mascarpone esce freddo dal frigo, mentre lo lavori, lo stendi e resta a contatto con i biscotti bagnati si ammorbidisce, e la Nutella tiepida, scorrendoci sopra, lo trascinerebbe. Il criterio è il tatto: quando la superficie non si attacca più al dito, puoi procedere, anche prima del tempo indicato.",
            },
            {
              titolo: "Ammorbidire la Nutella",
              testo:
                "Mentre la crema rassoda, scalda {nutella_strato} di Nutella nel microonde a potenza media per 5–10 secondi, poi mescola. Per la sac à poche non deve diventare liquida, ma morbida come una crema pasticcera: deve uscire con una pressione leggera e mantenere la forma una volta deposta. Se cola dalla punta senza che tu prema, è troppo calda: lasciala riposare qualche minuto. D'estate, con la cucina sopra i 25 °C, di solito non serve scaldarla. Ammorbidisci ogni volta solo la porzione dello strato e lascia il resto nel barattolo, fuori dal frigorifero.",
            },
            {
              titolo: "Velo di Nutella con la sac à poche",
              testo:
                "Metti la Nutella in una sac à poche usa e getta con la punta tagliata a 5–6 mm, oppure con una bocchetta liscia dello stesso diametro, e traccia sulla crema rassodata una spirale fitta dal bordo verso il centro, con i giri quasi a contatto. Così la Nutella è già distribuita in modo uniforme e non devi spingerla. Unisci poi i giri passando il dorso di un cucchiaio o una spatola con tocchi leggeri, senza premere, fino a ottenere un velo sottile di 2–3 mm che arrivi fino all'anello.",
            },
            {
              titolo: "Secondo e terzo strato",
              testo:
                "Subito, senza rimettere la torta al freddo, disponi sopra il velo di Nutella ancora morbido un nuovo strato di biscotti inzuppati, affiancati come il primo e appoggiati senza premere: la Nutella li tiene fermi come una colla. Poi ripeti da capo: crema al mascarpone, pausa al freddo, velo di Nutella. Fai lo stesso una terza volta. Alla fine avrai tre strati completi, ciascuno composto da biscotti, mascarpone e Nutella (in tutto {biscotti_base} di biscotti), e la torta si chiude con l'ultimo velo di Nutella in superficie.",
            },
          ],
        },
        {
          titolo: "Spolverata di Pan di Stelle (al posto del cacao)",
          passi: [
            {
              titolo: "Polvere di biscotto",
              testo:
                "Riduci {biscotti_polvere} di Pan di Stelle in polvere fine nel mixer, con qualche impulso di pochi secondi: qui, a differenza della copertura a pezzi, la polvere è proprio ciò che serve. Passala attraverso un colino a maglie fitte per ottenere una polvere regolare; i frammenti più grossi che restano nel colino puoi tenerli da parte e unirli ai pezzi del giorno dopo.",
            },
            {
              titolo: "Spolverata",
              testo:
                "Appena steso l'ultimo velo di Nutella, con l'anello ancora montato, setaccia la polvere su tutta la superficie, tenendo il colino a una ventina di centimetri e battendolo leggermente con un dito, finché la Nutella non è coperta da un velo scuro e uniforme, come il cacao sul tiramisù. Sulla Nutella ancora morbida la polvere aderisce da sola, senza bisogno di premerla. Durante la notte assorbe un po' di umidità e diventa un velo opaco e vellutato: è normale, ed è proprio l'effetto cercato. Se invece preferisci una polvere asciutta, dal colore più chiaro e dal sapore più netto di biscotto, puoi spolverarla al momento di servire, subito prima dei pezzi; in quel caso la Nutella in superficie sarà già rappresa, e la polvere aderirà meno: conviene allora spolverare in uno strato un po' più sottile.",
            },
          ],
        },
        {
          titolo: "Maturazione in frigorifero",
          passi: [
            {
              testo:
                "Lascia l'anello montato e copri la torta tendendo la pellicola per alimenti sul bordo dell'anello, che è più alto della superficie, in modo che non tocchi la spolverata: altrimenti se la porterebbe via. Lasciala a 4 °C per almeno 6–8 ore. Durante il riposo il mascarpone si compatta e i veli di Nutella diventano consistenti, garantendo una fetta a strati ben definiti.",
            },
            {
              titolo: "Preparazione il giorno prima",
              testo:
                "La torta si può preparare anche 24 ore prima, e anzi ci guadagna: i biscotti si ammorbidiscono in modo uniforme, i sapori si amalgamano e la fetta risulta più compatta. Si conserva bene fino a 48 ore, purché resti coperta e sempre in frigorifero. In questo caso tirala fuori 15–20 minuti prima di servirla, perché dopo un giorno di freddo i veli di Nutella diventano piuttosto duri; i biscotti spezzati vanno comunque aggiunti solo al momento.",
            },
          ],
        },
        {
          titolo: "Finitura e taglio",
          passi: [
            { testo: "Passa la lama di un coltello lungo il bordo interno e rimuovi delicatamente l'anello dello stampo." },
            {
              testo:
                "Spezza a mano {biscotti_top} di Pan di Stelle rimasti, ciascuno in 4–6 pezzi irregolari, lavorando sopra una ciotola. Non usare il mattarello né il mixer: questi biscotti sono friabili e si ridurrebbero in polvere.",
            },
            {
              testo:
                "Subito prima di servire distribuisci i pezzi di biscotto sulla spolverata, con la parte delle stelline rivolta verso l'alto quando capita, e premili con decisione, ma senza schiacciarli, perché attraverso la polvere arrivino a far presa sulla Nutella sottostante. Lasciali radi quanto basta perché tra un pezzo e l'altro resti visibile il fondo scuro. Aggiungerli all'ultimo momento ne preserva la croccantezza.",
            },
            {
              titolo: "Taglio",
              testo:
                "Taglia con un coltello a lama liscia scaldato sotto l'acqua calda e asciugato, ripulendolo dopo ogni fetta: così i veli di Nutella si tagliano netti senza sbavare sul mascarpone.",
            },
          ],
        },
      ],
    },
  ],
};

/* Ricetta aggiunta dalla chat: va nell'elenco prima che parta l'app */
window.RICETTARIO.ricette.push({
  id: "panini-semola-lievito-secco",
  nutrizione: {
    porzione: "Per panino",
    peso: 84,
    valori: { energia: 202, grassi: 0.8, saturi: 0.2, carboidrati: 40.6, zuccheri: 1.8, fibre: 1.9, proteine: 7.0, sale: 1.3 },
    nota: "Stima indicativa per panino cotto, calcolata sui valori medi delle farine e su un calo di peso in cottura di circa il 15%."
  },
  titolo: "Panini di Russello e 00 con lievito secco",
  categoria: "lievitati",
  sottocategoria: "Panini",
  porzioni: { n: 15, nome: "panini" },
  descrizione: "15 panini da circa 98 g: Russello al 70%, idratazione fra il 68 e il 70%, autolisi e 16 ore di maturazione in frigo. Crosta croccante e dorata, mollica morbida e alveolata, profumo di grano duro antico.",
  tempi: { preparazione: "40 min di lavoro", riposo: "16 h in frigo + 2 h di appretto" },
  ingredienti: [
    { id: "semola", nome: "Farina di Russello Molini Riggi (grano duro antico, macinato a pietra)", q: 600, unita: "g", nota: "Debole (W 140, proteine 11-12%): da sola è pensata per impasti diretti di circa 4 ore e non reggerebbe la notte in frigo; per questo la affianca la 00 forte." },
    { id: "farina", nome: "Farina 00 forte (Caputo Saccorosso o simile)", q: 260, unita: "g", nota: "Proteine almeno 12,5%, W 280-320: dà all’impasto l’ossatura che il Russello non ha e gli permette di reggere la maturazione in frigo. Una 00 debole da dolci non basterebbe." },
    {
      id: "acqua",
      nome: "Acqua fredda di frigo (totale)",
      unita: "g",
      sotto: [
        { id: "acqua_autolisi", nome: "per l'autolisi", q: 565, unita: "g" },
        { id: "acqua_lievito", nome: "per sciogliere il lievito", q: 20, unita: "g" },
        { id: "acqua_finale", nome: "da aggiungere alla fine, solo se l’impasto è ben incordato", q: 20, unita: "g" }
      ]
    },
    { id: "sale", nome: "Sale fino", q: 20, unita: "g" },
    { id: "lievito", nome: "Lievito di birra secco", q: 2000, unita: "mg", nota: "Alla dose originale da 15 panini corrisponde a 2 g, circa due terzi di cucchiaino raso. Se dopo 16 ore l’impasto è cresciuto ben oltre i due terzi, la volta dopo riducilo di un terzo; se si è mosso appena, aumentalo di un terzo." },
    { id: "miele", nome: "di miele millefiori", q: 1, unita: "cucchiaino", nota: "Il grano duro libera pochi zuccheri dall’amido: un po’ di miele nutre il lievito e aiuta la crosta a dorarsi." }
  ],
  approfondimento: "Il Russello, grano duro antico siciliano macinato a pietra, ha un glutine abbondante ma debole (W 140): il molino lo consiglia per impasti diretti di circa 4 ore, e da solo non reggerebbe una lunga maturazione. La 00 forte, al 30%, gli fornisce l’ossatura necessaria, ma non rende illimitata la tenuta dell’impasto: in un impasto debole, e ricco di enzimi come quelli macinati a pietra, il glutine si degrada lentamente anche al freddo, e oltre una certa soglia i panini si allargherebbero invece di crescere. Per questo la maturazione in frigo si ferma a 16 ore, abbastanza per sviluppare aromi senza avvicinarsi troppo a quella soglia. Il freddo resta prezioso: rallenta il lievito più degli enzimi, sicché l’impasto sviluppa aromi e zuccheri che rendono la crosta più dorata e croccante, e permette di dividere il lavoro in due giorni. L’autolisi lascia idratare il grano duro, che assorbe lentamente, prima che entri in gioco il lievito; le pieghe danno forza all’impasto senza stressarlo, così trattiene il gas durante la notte in frigo. L’idratazione sta fra il 68 e il 70%, secondo che l’impasto accolga o no l’acqua finale: il Russello, macinato a pietra e ricco di proteine, assorbe molta acqua, e la 00 forte aiuta a trattenerla, ma oltre il 70% il glutine debole, indebolito ancora da 16 ore di freddo, non basterebbe a sostenere un pezzo di circa un etto, che senza il sostegno di un cestino si allargherebbe invece di crescere in altezza. Più acqua, inoltre, accelera gli enzimi che degradano il glutine, sicché idratazione e durata del frigo vanno alzate con prudenza, una per volta. Il miele compensa la scarsa attività enzimatica del grano duro, che libera pochi zuccheri dall’amido, e favorisce la doratura. La crosta dipende soprattutto dalla superficie rovente su cui il panino viene appoggiato: su una teglia fredda cresce meno e ha il fondo pallido.",
  procedimento: [
    {
      titolo: "Giorno 1 — Impasto (circa 2 ore fra lavoro e attese)",
      passi: [
        { titolo: "Autolisi, all’inizio", testo: "Nella ciotola dell'impastatrice versa {semola} di Russello, {farina} di farina e {acqua_autolisi} d'acqua. Impasta a velocità bassa per circa 2 minuti, finché non resta farina asciutta: non serve un impasto liscio. Copri e lascia riposare 45 minuti." },
        { titolo: "Lievito e sale, dopo 45 minuti", testo: "Sciogli {lievito} di lievito e {miele} di miele in {acqua_lievito} d'acqua, versali sull'impasto e impasta a velocità bassa per 3-4 minuti. Aggiungi {sale} di sale e passa a velocità media per 8-10 minuti, finché l'impasto non si stacca dalle pareti. Se a questo punto l'impasto è liscio, si stacca dalle pareti e tira quando lo allunghi, versa a filo gli ultimi {acqua_finale} d'acqua, poco alla volta, aspettando che ogni aggiunta venga assorbita prima della successiva; se invece è molle e si appiccica, lasciali fuori. A fine impastatura non deve superare i 24 °C." },
        { titolo: "Riposo con pieghe, appena finito di impastare", testo: "Trasferisci l'impasto in un contenitore leggermente unto e lascialo un'ora a temperatura ambiente. Ogni 20 minuti, tre volte in tutto, fai un giro di pieghe: con la mano bagnata tira un lembo verso l'alto e ripiegalo sopra l'impasto, ripetendo sui quattro lati. In quest'ora l'impasto cresce appena, ed è normale." },
        { titolo: "In frigo, dopo un’ora di riposo", testo: "Chiudi bene il contenitore e mettilo in frigo a circa 4 °C per 16 ore. Non aspettare che raddoppi: deve crescere lentamente al freddo, di solito fra la metà e i due terzi del volume iniziale. Con una farina debole come il Russello, un impasto già raddoppiato in frigo sarebbe troppo maturo e i panini si allargherebbero in cottura: se ti accorgi che sta per raddoppiare, passa subito alla formatura, anche prima delle 16 ore. Se ti serve un margine, puoi formare fra le 14 e le 18 ore, purché l’impasto non abbia superato i due terzi di crescita." }
      ]
    },
    {
      titolo: "Giorno 2 — Formatura e appretto",
      passi: [
        { titolo: "Divisione e pirlatura, dopo 16 ore di frigo", testo: "Rovescia l'impasto, ancora freddo, su un piano leggermente spolverato di semola e dividilo in pezzi da circa 98 g, pesandoli: con pezzi da 100 g resterebbe un avanzo invece dell'ultimo panino. Per ciascuno porta i bordi verso il centro, capovolgilo con la chiusura sotto e fallo ruotare sotto la mano a coppa, su un punto non infarinato, finché la superficie non è tesa e liscia. Per i filoncini, appiattisci il pezzo, arrotolalo su se stesso e sigilla bene la chiusura." },
        { titolo: "Teglie e appretto, appena formati i panini", testo: "Disponi i panini su due teglie con carta forno, chiusura in basso, distanziati di almeno 5 cm, e coprili con un canovaccio. Lascia la prima teglia a temperatura ambiente; tieni la seconda in frigo per 30 minuti e solo dopo lasciala fuori, così sarà pronta quando la prima esce dal forno. L'appretto dura circa 2 ore: i panini sono pronti quando sono quasi raddoppiati e, premuti con un dito, l'incavo risale lentamente." }
      ]
    },
    {
      titolo: "Cottura",
      passi: [
        { titolo: "Preriscaldamento, dopo circa un’ora e un quarto di appretto", testo: "Accendi il forno statico a 240 °C con una pietra refrattaria o una teglia rovesciata sul ripiano medio, così che sia caldo quando i panini della prima teglia avranno finito di lievitare. Lascialo scaldare almeno 45 minuti: la superficie su cui appoggi i panini deve essere rovente." },
        { titolo: "Prima teglia, dopo circa 2 ore di appretto", testo: "Spennella i panini con acqua in modo generoso, senza lasciare zone asciutte: l’acqua tiene umida la superficie nei primi minuti di cottura, così il panino ha il tempo di crescere prima che la crosta si indurisca. Incidili con una lametta e falli scivolare con tutta la carta sulla superficie calda. Cuoci 10 minuti a 240 °C, poi abbassa a 210 °C e prosegui per 10-12 minuti; negli ultimi 3 minuti tieni lo sportello socchiuso. Sono cotti quando sono bruno dorati e, battuti sul fondo, suonano vuoti." },
        { titolo: "Seconda teglia, appena sfornata la prima", testo: "Riporta il forno a 240 °C e aspetta qualche minuto, perché la pietra torni rovente; poi spennella i panini con acqua e ripeti la cottura nello stesso modo." },
        { titolo: "Raffreddamento", testo: "Lascia raffreddare i panini su una griglia per almeno mezz'ora prima di tagliarli. Se la crosta resta morbida, la volta dopo allunga di qualche minuto la fase a sportello socchiuso; se i panini si allargano troppo, rinuncia agli ultimi {acqua_finale} d'acqua." }
      ]
    }
  ]
});

/* Ricetta aggiunta dalla chat: variante dei panini con semola rimacinata e Caputo Saccorosso */
window.RICETTARIO.ricette.push({
  id: "panini-semola-saccorosso-lievito-secco",
  nutrizione: {
    porzione: "Per panino",
    peso: 83,
    valori: { energia: 202, grassi: 0.8, saturi: 0.2, carboidrati: 40.6, zuccheri: 1.8, fibre: 1.9, proteine: 7.0, sale: 1.3 },
    nota: "Stima indicativa per panino cotto, calcolata sui valori medi delle farine e su un calo di peso in cottura di circa il 15%."
  },
  titolo: "Panini di semola rimacinata e Caputo Saccorosso con lievito secco",
  categoria: "lievitati",
  sottocategoria: "Panini",
  porzioni: { n: 15, nome: "panini" },
  descrizione: "Variante dei panini di Russello: 15 panini da circa 100 g con semola rimacinata al 70% e Caputo Saccorosso al 30%, idratazione al 70%, autolisi di un’ora e 16 ore di maturazione in frigo. Impasto più forte e prevedibile, panini più alti e regolari, mollica gialla e alveolata, crosta croccante; in cambio, meno profumo di grano antico.",
  tempi: { preparazione: "40 min di lavoro", riposo: "16 h in frigo + 2 h di appretto" },
  ingredienti: [
    { id: "semola", nome: "Semola rimacinata di grano duro", q: 600, unita: "g", nota: "Scegline una con almeno 11,5-12% di proteine in etichetta. Ha forza media (W intorno a 170-230) ma un glutine tenace, che resiste all’allungamento, e assorbe molta acqua perché la seconda macinazione rompe parte dei granuli d’amido: per questo l’idratazione sale al 70%." },
    { id: "farina", nome: "Farina 00 Caputo Saccorosso", q: 260, unita: "g", nota: "W 300-320 e glutine estensibile (P/L 0,5-0,6): corregge la tenacità della semola, così i panini crescono in altezza invece di restare stretti e compatti, e dà all’impasto una forza che regge con margine le 16 ore di frigo." },
    {
      id: "acqua",
      nome: "Acqua fredda di frigo (totale)",
      unita: "g",
      sotto: [
        { id: "acqua_autolisi", nome: "per l'autolisi", q: 560, unita: "g" },
        { id: "acqua_lievito", nome: "per sciogliere il lievito", q: 20, unita: "g" },
        { id: "acqua_finale", nome: "da aggiungere alla fine, se l'impasto è sodo", q: 20, unita: "g" }
      ]
    },
    { id: "sale", nome: "Sale fino", q: 20, unita: "g" },
    { id: "lievito", nome: "Lievito di birra secco", q: 2000, unita: "mg", nota: "Alla dose originale da 15 panini corrisponde a 2 g, circa due terzi di cucchiaino raso, come nella versione con il Russello. Se dopo 16 ore l’impasto è cresciuto ben oltre i due terzi, la volta dopo riducilo di un terzo; se si è mosso appena, aumentalo di un terzo." },
    { id: "miele", nome: "di miele millefiori", q: 1, unita: "cucchiaino", nota: "Il grano duro ha una bassa attività amilasica e libera pochi zuccheri dall’amido: il miele nutre il lievito durante la lunga maturazione e aiuta la crosta a dorarsi." }
  ],
  approfondimento: "Semola rimacinata e Russello sono entrambi grano duro, ma in impasto si comportano in modo diverso. La semola rimacinata comune ha una forza media, con W intorno a 170-230, e un glutine tenace, che resiste all’allungamento; la seconda macinazione, inoltre, rompe parte dei granuli d’amido, che così assorbono più acqua, sicché l’idratazione può salire dal 68 al 70% senza che l’impasto diventi molle. La Caputo Saccorosso, con W 300-320 e un rapporto P/L di 0,5-0,6, è invece forte ed estensibile: al 30% bilancia la tenacità della semola, perché i panini si sviluppino in volume invece di restare stretti e fitti, e porta la forza complessiva dell’impasto sopra quella della versione con il Russello, che è più debole e, macinato a pietra, più ricco di enzimi che degradano il glutine. Ne consegue che le 16 ore di frigo, per il Russello vicine al limite, qui restano ben dentro le possibilità dell’impasto; a parità di tempo e di temperatura, il lievito resta a 2 g. L’autolisi si allunga a un’ora, sia perché la semola assorbe l’acqua lentamente, sia perché il riposo rende più estensibile un glutine tenace. Il miele resta per la stessa ragione dell’altra versione: il grano duro libera pochi zuccheri dall’amido. Rispetto ai panini di Russello si guadagnano regolarità, volume e una maggiore tolleranza agli scarti di tempo; si perde parte del profumo del grano antico macinato a pietra, e la mollica, più gialla, tende a essere un poco più fitta. La crosta, come sempre, dipende soprattutto dalla superficie rovente su cui il panino viene appoggiato.",
  procedimento: [
    {
      titolo: "Giorno 1 — Impasto (circa 2 ore e un quarto fra lavoro e attese)",
      passi: [
        { titolo: "Autolisi, all’inizio", testo: "Nella ciotola dell'impastatrice versa {semola} di semola rimacinata, {farina} di Saccorosso e {acqua_autolisi} d'acqua. Impasta a velocità bassa per circa 2 minuti, finché non resta farina asciutta: non serve un impasto liscio. Copri e lascia riposare un’ora: la semola assorbe l’acqua lentamente, e il riposo ne ammorbidisce la tenacità." },
        { titolo: "Lievito e sale, dopo un’ora", testo: "Sciogli {lievito} di lievito e {miele} di miele in {acqua_lievito} d'acqua, versali sull'impasto e impasta a velocità bassa per 3-4 minuti. Aggiungi {sale} di sale e passa a velocità media per 8-10 minuti, finché l'impasto non si stacca dalle pareti e si avvolge al gancio. Rispetto a quello con il Russello risulterà più sodo e meno appiccicoso: se ti sembra duro, versa a filo gli ultimi {acqua_finale} d'acqua, aspettando che vengano assorbiti. A fine impastatura non deve superare i 24 °C." },
        { titolo: "Riposo con pieghe, appena finito di impastare", testo: "Trasferisci l'impasto in un contenitore leggermente unto e lascialo un'ora a temperatura ambiente. Ogni 20 minuti, tre volte in tutto, fai un giro di pieghe: con la mano bagnata tira un lembo verso l'alto e ripiegalo sopra l'impasto, ripetendo sui quattro lati. In quest'ora l'impasto cresce appena, ed è normale." },
        { titolo: "In frigo, dopo un’ora di riposo", testo: "Chiudi bene il contenitore e mettilo in frigo a circa 4 °C per 16 ore. Non aspettare che raddoppi: deve crescere lentamente al freddo, fra la metà e i due terzi del volume iniziale. A differenza di quello con il Russello, questo impasto tollera bene qualche ora di ritardo, se ti serve." }
      ]
    },
    {
      titolo: "Giorno 2 — Formatura e appretto",
      passi: [
        { titolo: "Divisione e pirlatura, dopo 16 ore di frigo", testo: "Rovescia l'impasto, ancora freddo, su un piano leggermente spolverato di semola e dividilo in pezzi da circa 100 g. Per ciascuno porta i bordi verso il centro, capovolgilo con la chiusura sotto e fallo ruotare sotto la mano a coppa, su un punto non infarinato, finché la superficie non è tesa e liscia. Per i filoncini, appiattisci il pezzo, arrotolalo su se stesso e sigilla bene la chiusura." },
        { titolo: "Teglie e appretto, appena formati i panini", testo: "Disponi i panini su due teglie con carta forno, chiusura in basso, distanziati di almeno 5 cm, e coprili con un canovaccio. Lascia la prima teglia a temperatura ambiente; tieni la seconda in frigo per 30 minuti e solo dopo lasciala fuori, così sarà pronta quando la prima esce dal forno. L'appretto dura circa 2 ore: i panini sono pronti quando sono quasi raddoppiati e, premuti con un dito, l'incavo risale lentamente." }
      ]
    },
    {
      titolo: "Cottura",
      passi: [
        { titolo: "Preriscaldamento, dopo circa un’ora e un quarto di appretto", testo: "Accendi il forno statico a 240 °C con una pietra refrattaria o una teglia rovesciata sul ripiano medio, così che sia caldo quando i panini della prima teglia avranno finito di lievitare. Lascialo scaldare almeno 45 minuti: la superficie su cui appoggi i panini deve essere rovente." },
        { titolo: "Prima teglia, dopo circa 2 ore di appretto", testo: "Spennella i panini con acqua in modo generoso, senza lasciare zone asciutte: l’acqua tiene umida la superficie nei primi minuti di cottura, così il panino ha il tempo di crescere prima che la crosta si indurisca. Incidili con una lametta e falli scivolare con tutta la carta sulla superficie calda. Cuoci 10 minuti a 240 °C, poi abbassa a 210 °C e prosegui per 10-12 minuti; negli ultimi 3 minuti tieni lo sportello socchiuso. Sono cotti quando sono bruno dorati e, battuti sul fondo, suonano vuoti." },
        { titolo: "Seconda teglia, appena sfornata la prima", testo: "Riporta il forno a 240 °C e aspetta qualche minuto, perché la pietra torni rovente; poi spennella i panini con acqua e ripeti la cottura nello stesso modo." },
        { titolo: "Raffreddamento e correzioni", testo: "Lascia raffreddare i panini su una griglia per almeno mezz'ora prima di tagliarli. Se la mollica risulta fitta e i panini bassi, la volta dopo usa anche gli ultimi 20 g d’acqua o allunga l’appretto di mezz’ora; se invece si allargano, rinuncia a quei 20 g. Se la crosta resta morbida, allunga di qualche minuto la fase a sportello socchiuso." }
      ]
    }
  ]
});

/* Ricetta aggiunta dalla chat: cantucci proteici */
window.RICETTARIO.ricette.push({
  id: "cantucci-proteici-yogurt-greco",
  nutrizione: {
    porzione: "Per cantuccio",
    peso: 15,
    valori: { energia: 67, grassi: 3.0, saturi: 1.2, carboidrati: 6.3, zuccheri: 1.6, fibre: 0.5, proteine: 3.4, sale: 0.1 },
    nota: "Stima indicativa per cantuccio, calcolata sui valori medi degli ingredienti; con la farina integrale le fibre salgono a circa 0,8 g."
  },
  titolo: "Cantucci proteici di Maiorca al burro, agrumi e mandorle",
  categoria: "dolci",
  sottocategoria: "Biscotti",
  porzioni: { n: 30, nome: "cantucci" },
  descrizione: "Circa 30 cantucci proteici a doppia cottura, friabili e asciutti fino al cuore, profumati di limone e arancia. Farina di grano antico Maiorca, whey, uova, burro, poco zucchero e mandorle tostate, senza yogurt né latte in polvere: l’impasto è quello di un vero cantuccio, non quello di un pane proteico. Peso totale dell’impasto: circa 580 g.",
  tempi: { preparazione: "30 min di lavoro + circa 1 h di forno", riposo: "1 h in frigo + 10 min fra le due cotture + 15 min a forno spento" },
  ingredienti: [
    { id: "burro", nome: "Burro non salato", q: 50, unita: "g", nota: "Si usa fuso e intiepidito. Il burro montato con lo zucchero, come nella frolla, separa le particelle di farina e rende il biscotto sabbioso; fuso, invece, le avvolge in modo uniforme e dà un morso croccante e compatto." },
    { id: "zucchero", nome: "Zucchero semolato", q: 40, unita: "g", nota: "Poco rispetto a un cantuccio classico, ma indispensabile: sciolto nelle uova, in cottura forma una matrice vitrea che lega le particelle di farina e proteine e fa spezzare il biscotto di netto invece di sfaldarlo in sabbia. Sotto i 30 g questo effetto si perde." },
    { id: "limone", nome: "solo la scorza grattugiata (circa 3 g a limone; sceglilo non trattato)", q: 1, unita: "limone", intero: true },
    { id: "arancia", nome: "solo la scorza grattugiata (circa 6 g ad arancia; sceglila non trattata)", q: 1, unita: "arancia", intero: true, nota: "Grattugia soltanto la parte colorata: quella bianca sottostante è amara." },
    { id: "uovo", nome: "di taglia media (circa 55 g senza guscio ciascuno), a temperatura ambiente", q: 3, unita: "uovo", intero: true, nota: "Sono l’unico liquido dell’impasto, come nei cantucci tradizionali, e le loro proteine legano le particelle. Se il cantuccio risultasse ancora sabbioso, la prima correzione da provare è un quarto uovo." },
    { id: "whey", nome: "Proteine whey concentrate, neutre o alla vaniglia, senza cacao", q: 60, unita: "g", nota: "Due misurini da circa 30 g. Meglio la whey concentrata dell’isolata, che in forno tende a dare un biscotto più gommoso; meglio anche neutra, perché molte versioni aromatizzate contengono sucralosio, che è preferibile non scaldare oltre i 120 °C. Va sciolta nelle uova, non mescolata a secco con la farina: idratata prima, non lascia granelli gessosi." },
    { id: "farina", nome: "Farina di grano tenero Maiorca tipo 1 (Molini Riggi)", q: 200, unita: "g", nota: "Grano antico siciliano macinato a pietra, debole (W intorno a 100): sviluppa poco glutine, sicché il cantuccio si spezza invece di resistere sotto i denti, e contiene meno crusca dell’integrale, il che riduce il rischio di sabbiosità. In alternativa va bene la Maiorca integrale, con qualche fibra in più: in quel caso l’impasto assorbe più liquido e può richiedere il cucchiaio di latte." },
    { id: "mandorle", nome: "Mandorle, tostate e spezzate grossolanamente", q: 50, unita: "g", nota: "Fra gli ingredienti sono la fonte principale di nichel." },
    { id: "lievito", nome: "di lievito per dolci (circa 4 g ciascuno)", q: 1, unita: "cucchiaino" },
    { id: "sale", nome: "di sale (circa 1 g ciascuno)", q: 1, unita: "pizzico" }
  ],
  derivati: [
    { id: "impasto_totale", unita: "g", prefisso: "circa", calcola: (m) => m.burro.q + m.zucchero.q + 3 * m.limone.q + 6 * m.arancia.q + 55 * m.uovo.q + m.whey.q + m.farina.q + m.mandorle.q + 4 * m.lievito.q + m.sale.q },
    { id: "n_filoni", unita: "filone", calcola: (m) => Math.max(1, Math.round(m.impasto_totale.q / 270)) },
    { id: "impasto_filone", unita: "g", prefisso: "circa", calcola: (m) => m.impasto_totale.q / m.n_filoni.q },
    { id: "fette_filone", unita: "", calcola: (m) => m.porzioni.q / m.n_filoni.q }
  ],
  approfondimento: "Un cantuccio riesce friabile senza essere sabbioso quando nell’impasto c’è poca acqua e una struttura continua tiene insieme le particelle di farina e proteine. La prima versione di questa ricetta mancava di entrambe le condizioni: lo yogurt greco portava oltre un etto d’acqua, che rendeva l’impasto simile a quello di un pane, mentre il latte in polvere, la whey mescolata a secco e la farina restavano particelle distinte, che in bocca si avvertivano come sabbia. Qui, come nei cantucci tradizionali, l’unico liquido sono le uova, e il latte in polvere è stato eliminato, perché era ridondante accanto alla whey e dava una consistenza gessosa. La whey viene sciolta nelle uova prima di incontrare la farina, sicché si idrata completamente, e il riposo di un’ora in frigo dà alla crusca il tempo di ammorbidirsi. Lo zucchero, pur restando poco, circa un quindicesimo dell’impasto contro quasi un quarto nei cantucci classici, si scioglie nelle uova e in cottura diventa una matrice vitrea che lega le particelle e fa spezzare il biscotto di netto. Il burro è fuso e non montato: montato con lo zucchero, come nella frolla, separerebbe le particelle e renderebbe il cantuccio proprio sabbioso, mentre fuso le avvolge in modo uniforme e dà un morso croccante. La farina consigliata è la Maiorca tipo 1 di Molini Riggi, un grano tenero antico siciliano macinato a pietra: essendo debole, sviluppa poco glutine e lascia il biscotto friabile, e contenendo meno crusca dell’integrale riduce il rischio di sabbiosità; la versione integrale resta possibile, a prezzo di un impasto più assetato e di qualche granello in più. La whey resta a 60 g, poco meno di un quarto delle polveri: oltre un terzo i prodotti da forno proteici tendono a diventare gommosi. Le scorze strofinate nello zucchero cedono i loro oli essenziali, che il grasso trattiene durante la cottura. Infine la seconda cottura si chiude a forno spento: il calore residuo asciuga il cuore delle fette senza colorirle né indurire ulteriormente la whey. Se il cantuccio risultasse ancora sabbioso, la prima correzione da provare è un quarto uovo, le cui proteine legano le particelle; se invece fosse ben riuscito, la prova successiva sarà aumentare la whey di 10-20 g, per recuperare le proteine perse rispetto alla prima versione, circa 3,4 g a cantuccio contro 4. Quanto al nichel, si stimano 3-6 µg a cantuccio. I cantucci finiti pesano in tutto circa 430 g, cioè circa 14 g ciascuno. Valori indicativi per cantuccio: circa 67 kcal, 3,4 g di proteine, 6,3 g di carboidrati (di cui 1,6 g di zuccheri), 3 g di grassi (di cui 1,2 g saturi), 0,5 g di fibre (0,8 g con la farina integrale) e 0,1 g di sale; dodici cantucci forniscono circa 800 kcal e 41 g di proteine.",
  procedimento: [
    {
      titolo: "Impasto",
      passi: [
        { titolo: "Un’ora prima", testo: "Tira fuori dal frigo {uovo}: a temperatura ambiente sciolgono meglio zucchero e whey e non fanno rapprendere il burro fuso in grumi." },
        { titolo: "Mandorle", testo: "Accendi il forno statico a 170 °C. Quando è caldo, distribuisci {mandorle} di mandorle intere su una teglia e tostale per 7-8 minuti, finché profumano e, spezzandone una, l’interno risulta appena dorato. Lasciale raffreddare su un piatto, poi spezzale grossolanamente al coltello, in due o tre pezzi ciascuna. Spegni il forno: lo riaccenderai durante il riposo dell’impasto." },
        { titolo: "Burro fuso", testo: "Sciogli {burro} di burro a fuoco bassissimo, o al microonde a brevi intervalli, senza farlo bollire né colorire, e lascialo intiepidire finché è appena tiepido al tatto: caldo cuocerebbe le uova." },
        { titolo: "Zucchero agli agrumi", testo: "In una ciotola di vetro versa {zucchero} di zucchero e grattugiaci sopra la scorza di {limone} e di {arancia}, soltanto la parte colorata. Strofina scorze e zucchero fra le dita per un minuto, finché lo zucchero diventa umido e profumato: i granelli lacerano le cellule della buccia e ne liberano gli oli essenziali." },
        { titolo: "Uova e whey", testo: "Aggiungi le uova allo zucchero aromatizzato e sbattile con una frusta a mano per un paio di minuti, finché lo zucchero è quasi sciolto e il composto appena spumoso. Unisci {whey} di whey a cucchiaiate, frustando dopo ognuna finché non restano grumi: otterrai una crema densa e liscia. Lasciala riposare 5 minuti, perché le proteine finiscano di idratarsi, poi versa il burro fuso a filo, mescolando finché non si è legato del tutto." },
        { titolo: "Farina", testo: "In un’altra ciotola mescola con una frusta {farina} di farina, {lievito} di lievito e {sale} di sale, così che il lievito si distribuisca in modo uniforme. Versa la farina nella crema in due volte e incorporala con una spatola, poi impasta con le mani solo il tempo necessario perché non resti farina asciutta: lavorare a lungo sviluppa il glutine e indurisce il biscotto. Alla fine incorpora le mandorle. Appena fatto, l’impasto è morbido e un po’ untuoso, ed è normale: il burro rassoderà in frigo. Se invece resta sbriciolato e non si lega, aggiungi un cucchiaio di latte; se attacca alle mani, non aggiungere farina." },
        { titolo: "Riposo in frigo", testo: "Avvolgi l’impasto nella pellicola e mettilo in frigo per un’ora. Il burro si rapprende e l’impasto si modella senza attaccare, mentre la crusca della farina si ammorbidisce: è uno dei passaggi che evitano la sabbiosità, perciò non accorciarlo. Negli ultimi 15 minuti riaccendi il forno statico a 170 °C e fodera la teglia con carta forno." },
        { titolo: "Filoni", testo: "Otterrai {impasto_totale} di impasto. Con le mani appena infarinate forma {n_filoni} da {impasto_filone} ciascuno, larghi 5-6 cm e alti circa 2 cm, e disponili sulla teglia ben distanziati, perché in cottura si allargano un poco. Filoni bassi danno fette meno spesse al centro, che si asciugano in modo uniforme." }
      ]
    },
    {
      titolo: "Prima cottura",
      passi: [
        { titolo: "Cottura dei filoni", testo: "Cuoci i filoni a 170 °C per 22-25 minuti, finché la superficie è dorata chiara e, premendoli al centro con un dito, risultano sodi. Non devono scurirsi: completeranno la cottura nella seconda fase." },
        { titolo: "Intiepidimento", testo: "Sforna e lascia intiepidire i filoni sulla teglia per 10 minuti: da caldi si sbriciolerebbero sotto la lama, da freddi si spezzerebbero. Intanto abbassa il forno a 140 °C, lasciando lo sportello socchiuso per un minuto se vuoi che la temperatura scenda più in fretta." }
      ]
    },
    {
      titolo: "Seconda cottura",
      passi: [
        { titolo: "Taglio", testo: "Con un coltello seghettato taglia i filoni in obliquo in fette di circa un centimetro e mezzo: ne verranno circa {porzioni}. Se una mandorla fa resistenza, premi la lama dall’alto invece di segare. Disponi le fette distese sulla teglia, una accanto all’altra." },
        { titolo: "Asciugatura", testo: "Cuoci a 140 °C per 20 minuti, girando le fette a metà cottura, finché sono appena dorate su entrambi i lati. Se le fette richiedono due teglie, cuocile insieme con il forno ventilato a 130 °C, scambiando le teglie a metà cottura." },
        { titolo: "A forno spento", testo: "Spegni il forno, apri lo sportello di un paio di centimetri, bloccandolo con il manico di un cucchiaio di legno, e lascia i cantucci dentro per 15 minuti. Il calore residuo, che cala lentamente, asciuga il cuore delle fette senza colorirle e senza indurire la whey: è il passaggio che evita il centro pastoso." },
        { titolo: "Raffreddamento e prova", testo: "Lascia raffreddare i cantucci completamente su una griglia, perché diventano croccanti solo da freddi. Poi spezzane uno: deve rompersi di netto, con il centro asciutto e friabile. Se il cuore è ancora elastico, rimettili a 140 °C per altri 5 minuti e ripeti la prova a forno spento. Conservali in un barattolo di vetro ben chiuso, al riparo dall’umidità, fino a due settimane; se perdono croccantezza, bastano 5 minuti a 140 °C per ravvivarli." }
      ]
    }
  ]
});

/* Ricetta aggiunta dalla chat: variante dei cantucci proteici con semola rimacinata */
window.RICETTARIO.ricette.push({
  id: "cantucci-proteici-semola",
  nutrizione: {
    porzione: "Per cantuccio",
    peso: 16,
    valori: { energia: 66, grassi: 2.7, saturi: 0.5, carboidrati: 6.1, zuccheri: 1.5, fibre: 0.4, proteine: 4.0, sale: 0.1 },
    nota: "Stima indicativa per cantuccio, calcolata sui valori medi degli ingredienti."
  },
  titolo: "Cantucci proteici di semola rimacinata allo yogurt greco e mandorle",
  categoria: "dolci",
  sottocategoria: "Biscotti",
  porzioni: { n: 30, nome: "cantucci" },
  descrizione: "Variante della prima versione dei cantucci proteici integrali, quella con olio, yogurt greco e latte in polvere, con la semola rimacinata di grano duro al posto della farina integrale. Per un cantuccio più friabile e meno stopposo è preferibile la versione aggiornata, al burro e agli agrumi. Il cantuccio viene più dorato, dal sapore leggermente dolce e dallo scrocchio più netto. Circa 30 cantucci; peso totale dell’impasto circa 650 g.",
  tempi: { preparazione: "25 min di lavoro + circa 1 h di forno", riposo: "15 min per l’impasto + 10 min fra le due cotture" },
  ingredienti: [
    { id: "olio", nome: "Olio extravergine d’oliva dal fruttato leggero", q: 35, unita: "g", nota: "Un olio molto amaro o piccante coprirebbe vaniglia e limone. La dose è più alta del solito per compensare l’effetto asciugante della whey." },
    { id: "zucchero", nome: "Zucchero", q: 10, unita: "g" },
    { id: "uovo", nome: "di taglia media (circa 55 g senza guscio ciascuno)", q: 2, unita: "uovo", intero: true },
    { id: "yogurt", nome: "Yogurt greco bianco intero o al 2%", q: 150, unita: "g", nota: "Un vasetto standard pesa 150 g. Va bene anche magro." },
    { id: "limone", nome: "solo la scorza grattugiata (circa 3 g a limone; sceglilo non trattato)", q: 1, unita: "limone", intero: true },
    { id: "whey", nome: "Proteine whey neutre o alla vaniglia, senza cacao", q: 60, unita: "g", nota: "Due misurini da circa 30 g. Meglio neutre: molte versioni aromatizzate contengono sucralosio, che è preferibile non scaldare oltre i 120 °C." },
    { id: "latte_polvere", nome: "Latte scremato in polvere", q: 40, unita: "g" },
    { id: "farina", nome: "Semola rimacinata di grano duro", q: 190, unita: "g", nota: "Se dopo il riposo l’impasto attacca ancora, aggiungine fino a 2 cucchiai. Variante facoltativa: puoi sostituirne 40 g con farina di soia, guadagnando circa 10 g di proteine nell’intera infornata, a costo di un sapore più marcato, di un colore più scuro e del fatto che la soia è fra gli alimenti più ricchi di nichel." },
    { id: "mandorle", nome: "Mandorle, tostate e tritate grossolanamente", q: 50, unita: "g" },
    { id: "lievito", nome: "di lievito per dolci (circa 4 g ciascuno)", q: 1, unita: "cucchiaino" },
    { id: "sale", nome: "di sale (circa 1 g ciascuno)", q: 1, unita: "pizzico" }
  ],
  derivati: [
    { id: "impasto_totale", unita: "g", prefisso: "circa", calcola: (m) => m.olio.q + m.zucchero.q + 55 * m.uovo.q + m.yogurt.q + 3 * m.limone.q + m.whey.q + m.latte_polvere.q + m.farina.q + m.mandorle.q + 4 * m.lievito.q + m.sale.q },
    { id: "n_filoni", unita: "filone", calcola: (m) => Math.max(1, Math.round(m.impasto_totale.q / 270)) },
    { id: "impasto_filone", unita: "g", prefisso: "circa", calcola: (m) => m.impasto_totale.q / m.n_filoni.q }
  ],
  approfondimento: "La semola rimacinata ha un contenuto proteico simile a quello della farina integrale, ma è raffinata: contiene circa un terzo delle fibre e ha un indice glicemico un po’ più alto, mentre il suo glutine, più tenace che elastico, dà al cantuccio asciutto uno scrocchio più netto e quasi vitreo. Assorbe però l’acqua più lentamente della farina di grano tenero: per questo l’impasto riposa un quarto d’ora prima di formare i filoni, e appena impastato può sembrare più molle di quanto sarà dopo. La farina di soia, invece, non può sostituire da sola la farina integrale: non contiene glutine, assorbe molta acqua, colora in fretta e ha un sapore deciso, sicché usata in quantità renderebbe il cantuccio duro e scuro; entro il 20% delle farine, come nella variante facoltativa indicata fra gli ingredienti, aumenta le proteine senza compromettere la struttura. Per il resto valgono le regole della versione integrale: la doppia cottura asciuga il biscotto senza bisogno di zucchero, l’uovo in più e l’olio compensano l’effetto asciugante della whey, e la seconda cottura a bassa temperatura evita che il cantuccio diventi troppo duro. Quanto al nichel, con la semola si stimano 2-4 µg a cantuccio. Valori indicativi per cantuccio: circa 66 kcal, 4 g di proteine, 6,1 g di carboidrati (di cui 1,5 g di zuccheri), 2,7 g di grassi (di cui 0,5 g saturi), 0,4 g di fibre e 0,1 g di sale; dodici cantucci forniscono circa 790 kcal e 49 g di proteine.",
  procedimento: [
    {
      titolo: "Impasto",
      passi: [
        { titolo: "Forno e mandorle", testo: "Accendi il forno statico a 170 °C. Quando è caldo, distribuisci {mandorle} di mandorle intere su una teglia e tostale per 7-8 minuti, finché profumano e, spezzandone una, l’interno risulta appena dorato. Lasciale raffreddare su un piatto, perché da calde si sbriciolerebbero, poi tritale grossolanamente al coltello. Fodera la stessa teglia con carta forno: ti servirà per i filoni." },
        { titolo: "Base umida", testo: "In una ciotola di vetro sbatti {uovo} con {zucchero} di zucchero per circa un minuto, finché il composto diventa leggermente spumoso. Incorpora {yogurt} di yogurt greco, poi {olio} di olio versato a filo mentre continui a mescolare, così che si leghi alla crema invece di separarsi, e infine la scorza grattugiata di {limone}." },
        { titolo: "Polveri", testo: "In un’altra ciotola mescola con una frusta {farina} di semola rimacinata, {whey} di whey, {latte_polvere} di latte in polvere, {lievito} di lievito e {sale} di sale, in modo che lievito e polveri proteiche si distribuiscano in modo uniforme e non formino grumi." },
        { titolo: "Unione", testo: "Versa le polveri nella crema e mescola prima con un cucchiaio, poi impasta brevemente con le mani per un minuto o due, giusto il tempo di ottenere un impasto omogeneo: lavorarlo troppo renderebbe il cantuccio duro. Alla fine incorpora le mandorle tritate, distribuendole in modo uniforme." },
        { titolo: "Riposo", testo: "Copri la ciotola e lascia riposare l’impasto per 15 minuti a temperatura ambiente. In questo tempo la semola assorbe l’umidità e l’impasto, che all’inizio può sembrare troppo morbido, diventa più sodo e lavorabile. Solo se dopo il riposo attacca ancora alle mani, aggiungi semola un cucchiaio alla volta, fino a un massimo di due." },
        { titolo: "Filoni", testo: "Otterrai {impasto_totale} di impasto. Con le mani leggermente infarinate di semola forma {n_filoni} da {impasto_filone} ciascuno, alti un paio di centimetri, e disponili sulla teglia ben distanziati, perché in cottura si allargano un poco." }
      ]
    },
    {
      titolo: "Prima cottura",
      passi: [
        { titolo: "Cottura dei filoni", testo: "Cuoci i filoni a 170 °C per circa 25 minuti, finché la superficie è dorata e, premendoli al centro con un dito, risultano sodi. La semola dà un colore più giallo e dorato della farina integrale: valuta la cottura al tatto più che al colore." },
        { titolo: "Intiepidimento", testo: "Sforna e lascia intiepidire i filoni sulla teglia per 10 minuti, così che si possano affettare senza sbriciolarsi; intanto abbassa il forno a 140 °C, lasciando lo sportello socchiuso per un minuto se vuoi che la temperatura scenda più in fretta." }
      ]
    },
    {
      titolo: "Seconda cottura",
      passi: [
        { titolo: "Taglio", testo: "Con un coltello seghettato taglia i filoni in obliquo, a occhio, in fette di circa un centimetro e mezzo: ne verranno circa {porzioni}. Se una mandorla fa resistenza, premi la lama dall’alto invece di segare. Disponi le fette distese sulla teglia, una accanto all’altra." },
        { titolo: "Asciugatura", testo: "Cuoci a 140 °C per 20-25 minuti, girando le fette a metà cottura, finché sono asciutte e appena dorate su entrambi i lati. Non prolungare oltre il necessario: la whey colora e indurisce in fretta, ed è questa la fase in cui il biscotto rischia di diventare troppo secco. Se le fette richiedono due teglie, cuocile insieme con il forno ventilato a 130 °C, scambiando le teglie a metà cottura." },
        { titolo: "Raffreddamento e prova", testo: "Lascia raffreddare i cantucci completamente su una griglia, perché diventano croccanti solo da freddi. Poi spezzane uno: se il cuore è ancora elastico, rimettili a 140 °C per altri 5 minuti e ripeti la prova. Conservali in un barattolo di vetro ben chiuso, al riparo dall’umidità, fino a due settimane." }
      ]
    }
  ]
});

/* Ricetta aggiunta dalla chat: carbonara con uova intere */
window.RICETTARIO.ricette.push({
  id: "carbonara-uova-intere",
  nutrizione: {
    porzione: "Per porzione",
    peso: 358,
    valori: { energia: 790, grassi: 41.5, saturi: 17.1, carboidrati: 71.4, zuccheri: 3.9, fibre: 3.0, proteine: 31.3, sale: 3.8 },
    nota: "Stima indicativa per una delle 4 porzioni, calcolata sui valori medi degli ingredienti e contando tutto il grasso del guanciale, che resta nel condimento. Il sale comprende quello assorbito dalla pasta in cottura, che dipende da quanto ne metti nell’acqua."
  },
  titolo: "Carbonara con uova intere",
  categoria: "primi",
  sottocategoria: "Pasta",
  porzioni: { n: 4, nome: "porzioni" },
  descrizione: "La carbonara romana nella versione con sole uova intere: niente albumi avanzati, crema sostenuta da un po' più di pecorino. Senza panna, aglio o cipolla.",
  tempi: { preparazione: "20 min", riposo: "nessuno" },
  ingredienti: [
    { id: "pasta", nome: "Spaghetti (o rigatoni)", q: 400, unita: "g" },
    { id: "guanciale", nome: "Guanciale", q: 150, unita: "g", nota: "In mancanza, pancetta tesa non affumicata: il sapore è meno dolce e meno aromatico." },
    { id: "uova", nome: "di taglia media, a temperatura ambiente (circa 55 g senza guscio ciascuno)", q: 4, unita: "uovo", intero: true },
    { id: "pecorino", nome: "Pecorino romano grattugiato fine", q: 120, unita: "g", nota: "Più abbondante che nella versione con i soli tuorli: serve a dare corpo alla crema, che con l'albume resta più fluida." },
    { id: "pepe", nome: "di pepe nero macinato al momento", q: 1, unita: "cucchiaino" },
    { id: "sale", nome: "di sale grosso per l'acqua", q: 1, unita: "cucchiaio" },
    { id: "acqua_cottura", nome: "Acqua di cottura della pasta, da mettere da parte prima di scolare", q: 150, unita: "ml", nota: "Un mestolo scarso. Non va aggiunta tutta: serve per regolare la densità della crema, dunque se ne usa quanta ne occorre." }
  ],
  approfondimento: "La crema della carbonara è un'emulsione fra il grasso del guanciale, l'amido dell'acqua di cottura e la proteina dell'uovo: tiene finché la temperatura resta sotto i 70 °C circa, oltre i quali l'uovo coagula e si separa in grumi. L'albume contiene proteine che si rapprendono prima di quelle del tuorlo e porta con sé molta più acqua, sicché la versione con le uova intere è insieme più fragile al calore e più liquida di quella con i soli tuorli; da qui le due correzioni, ossia la pausa più lunga a fuoco spento e il pecorino aumentato di un quinto, che restituisce densità senza alterare il sapore. Il guanciale va avviato in padella fredda perché il grasso fonda lentamente prima che la parte magra si asciughi: buttato in padella già calda, diventa duro fuori e crudo dentro.",
  procedimento: [
    {
      titolo: "Preparazione",
      passi: [
        { titolo: "Acqua", testo: "Metti sul fuoco una pentola capiente con circa quattro litri d'acqua e, quando bolle, aggiungi {sale} di sale grosso: una dose volutamente scarsa, perché pecorino e guanciale sono già molto sapidi e il condimento finirà per salare la pasta una seconda volta." },
        { titolo: "Guanciale", testo: "Prendi {guanciale} di guanciale, eliminane la cotenna e taglialo prima a fette spesse mezzo centimetro, poi a listarelle della stessa larghezza. Mettilo in una padella ampia ancora fredda, senza aggiungere né olio né burro, e solo allora accendi a fuoco medio-basso: partendo da freddo il grasso ha il tempo di sciogliersi prima che la parte magra si asciughi. In 8-10 minuti il grasso diventa trasparente e le listarelle croccanti all'esterno ma ancora morbide dentro; a quel punto spegni, raccogli il guanciale in un piattino e lascia tutto il grasso fuso nella padella, perché è lì che sta metà del sapore del piatto." },
        { titolo: "Crema", testo: "In una ciotola capiente rompi le {uova} e sbattile con una forchetta; unisci {pecorino} di pecorino romano grattugiato fine e {pepe} di pepe nero macinato al momento, quindi lavora finché non ottieni una crema densa, omogenea e senza grumi di formaggio. Grattugia il pecorino il più finemente possibile, perché i granuli grossi non si sciolgono nel breve tempo della mantecatura e restano in bocca." }
      ]
    },
    {
      titolo: "Cottura e mantecatura",
      passi: [
        { titolo: "Pasta", testo: "Cala i {pasta} di spaghetti e cuocili un minuto in meno rispetto al tempo indicato sulla confezione, perché finiranno di cuocere in padella. Un paio di minuti prima di scolarli, preleva con un mestolo {acqua_cottura} di acqua di cottura e tienila da parte: è ricca di amido e servirà a legare la crema." },
        { titolo: "Stemperare la crema", testo: "Versa due cucchiai dell'acqua messa da parte, ancora bollente, nella ciotola delle uova mescolando senza fermarti. Questo passaggio, che molte ricette omettono, scalda la crema in modo graduale e la rende assai meno sensibile al calore della padella: è la precauzione più utile quando si usano uova intere." },
        { titolo: "Salto", testo: "Scola gli spaghetti e versali nella padella del guanciale, dove è rimasto il grasso fuso; saltali a fuoco vivo per una trentina di secondi, così che si insaporiscano e cedano amido al condimento." },
        { titolo: "Mantecatura", testo: "Spegni il fuoco, sposta la padella dal fornello e aspetta un minuto buono, finché il fondo non è soltanto tiepido: l'albume coagula a temperatura più bassa del tuorlo, sicché una padella ancora rovente trasformerebbe la crema in frittata. Versa allora la crema sulla pasta e mescola con energia per una ventina di secondi, allungando con l'acqua di cottura rimasta un cucchiaio alla volta, finché la salsa non vela gli spaghetti e risulta lucida e scorrevole. Unisci da ultimo il guanciale tenuto da parte, serbandone qualche pezzo per la decorazione." }
      ]
    },
    {
      titolo: "Servizio e rimedi",
      passi: [
        { titolo: "In tavola", testo: "Impiatta subito, con il guanciale croccante in superficie, un'ultima grattugiata di pecorino e una macinata di pepe. La carbonara non ammette attese: raffreddandosi la crema si rapprende e la pasta la assorbe, perdendo la scorrevolezza che la definisce." },
        { titolo: "Crema troppo liquida", testo: "Rimetti la padella sul fuoco al minimo per cinque o dieci secondi, mescolando senza sosta e togliendola appena la salsa si addensa; in alternativa, e con meno rischio, aggiungi una manciata di pecorino, che addensa a freddo." },
        { titolo: "Crema impazzita", testo: "Se si è già formato il grumo non c'è rimedio, giacché la proteina coagulata non torna fluida. La volta successiva attendi di più prima di unire le uova e non saltare il passaggio in cui la crema viene stemperata con l'acqua bollente." }
      ]
    }
  ]
});

/* Ricetta aggiunta dalla chat: hamburger di vitello con provola fresca */
window.RICETTARIO.ricette.push({
  id: "hamburger-vitello-provola",
  nutrizione: {
    porzione: "Per hamburger completo",
    peso: 330,
    valori: { energia: 952, grassi: 68.4, saturi: 28.2, carboidrati: 34.5, zuccheri: 8.0, fibre: 1.9, proteine: 47.5, sale: 3.1 },
    nota: "Stima indicativa per un hamburger completo di panino, provola, pancetta, verdure e salsa, calcolata sui valori medi degli ingredienti. Una parte del grasso della carne cola in cottura: i valori reali sono di poco inferiori."
  },
  titolo: "Hamburger di vitello con provola fresca, pancetta croccante e salsa allo yogurt",
  categoria: "secondi",
  sottocategoria: "Hamburger",
  porzioni: { n: 4, nome: "hamburger" },
  descrizione: "Un solo medaglione alto per panino, da cuocere in padella e friggitrice, solo in padella o solo in friggitrice ad aria, con provola fresca fusa, pancetta arrotolata resa croccante, lattuga, pomodoro, cipolla rossa cruda e una salsa di yogurt greco e maionese all’aglio.",
  tempi: { preparazione: "40 min", riposo: "30 min per la salsa" },
  ingredienti: [
    { id: "vitello", nome: "Carne di vitello macinata", q: 600, unita: "g", nota: "Se usi hamburger già formati, te ne servono 4 da 150-180 g: salta l’aggiunta di grasso e, se in etichetta risultano «preparato di carne» con sale, non salarli in cottura." },
    { id: "grasso", nome: "Lardo o grasso di manzo, macinato insieme alla carne", q: 100, unita: "g", nota: "Il vitello è molto magro: senza questa quota un medaglione spesso si asciuga prima di arrivare a cottura al centro." },
    { id: "panini", nome: "brioche o al latte", q: 4, unita: "panino", unitaPlurale: "panini", intero: true },
    { id: "provola", nome: "di provola fresca, spesse 3-4 mm", q: 4, unita: "fetta", unitaPlurale: "fette", intero: true },
    { id: "pancetta", nome: "di pancetta arrotolata stagionata, spesse 2-3 mm", q: 8, unita: "fetta", unitaPlurale: "fette", intero: true, nota: "Due fette per panino. La pancetta è già salata e speziata: per questo il sale sugli hamburger è ridotto. Non va macinata con la carne al posto del grasso, perché il suo sale renderebbe l’impasto compatto ed elastico come una salsiccia." },
    { id: "lattuga", nome: "di lattuga iceberg", q: 4, unita: "foglia", unitaPlurale: "foglie", intero: true },
    { id: "pomodoro", nome: "maturo ma sodo", q: 1, unita: "pomodoro", unitaPlurale: "pomodori", intero: true },
    { id: "cipolla", nome: "rossa", q: 1, unita: "cipolla", unitaPlurale: "cipolle", intero: true },
    { id: "burro", nome: "Burro per tostare i panini", q: 20, unita: "g" },
    { id: "sale_carne", nome: "di sale fino per la carne", q: 0.5, unita: "cucchiaino", nota: "Dose ridotta rispetto al normale perché la pancetta porta già molta sapidità." },
    { id: "pepe", nome: "di pepe nero macinato al momento", q: 1, unita: "cucchiaino" },
    { id: "yogurt", nome: "di yogurt greco intero", q: 4, unita: "cucchiaio", nota: "Per una salsa più fresca e leggera puoi usare solo yogurt: 8 cucchiai, cioè circa un vasetto da 150 g, al posto di yogurt e maionese." },
    { id: "maionese", nome: "di maionese", q: 4, unita: "cucchiaio" },
    { id: "aglio", nome: "d’aglio", q: 1, unita: "spicchio", unitaPlurale: "spicchi", intero: true },
    { id: "olio", nome: "di olio extravergine d’oliva", q: 1, unita: "cucchiaio" },
    { id: "sale_salsa", nome: "di sale fino per la salsa", q: 1, unita: "pizzico" }
  ],
  derivati: [
    { id: "peso_medaglione", unita: "g", prefisso: "circa", calcola: (m) => (m.vitello.q + m.grasso.q) / m.porzioni.q }
  ],
  approfondimento: "Il vitello è una carne magra e dal sapore delicato, e da qui discendono quasi tutte le scelte della ricetta. Il grasso macinato insieme alla carne mantiene succoso un medaglione alto, che deve restare sul fuoco più a lungo di uno smash. La cottura mista divide i compiti fra due strumenti: la padella rovente forma la crosta per conduzione, mentre la friggitrice ad aria porta il centro a cottura in modo uniforme senza bruciare l’esterno. La fossetta al centro evita che il medaglione si gonfi a cupola quando le fibre si contraggono. Poiché vitello e provola fresca sono entrambi miti, il carattere del panino è affidato alla pancetta croccante, che porta sapidità e una consistenza diversa da tutte le altre, alla salsa, con aglio e pepe, e alla cipolla cruda. La pancetta si cuoce partendo da padella fredda perché il grasso si sciolga lentamente e la fetta diventi croccante in modo uniforme, senza bruciarsi fuori e restare gommosa dentro. La provola, infine, è un formaggio a pasta filata: fonde bene, ma raffreddandosi torna gommosa, sicché il panino va mangiato appena composto.",
  procedimento: [
    {
      titolo: "Salsa",
      passi: [
        { titolo: "Preparazione", testo: "In una ciotola mescola {yogurt} di yogurt greco e {maionese} di maionese. Unisci {aglio} grattugiato finissimo, {olio} di olio extravergine, {sale_salsa} di sale e una macinata abbondante di pepe. Copri e lascia riposare in frigo almeno 30 minuti: l’aglio appena grattugiato è aspro, mentre dopo il riposo si ammorbidisce e si distribuisce in tutta la salsa." }
      ]
    },
    {
      titolo: "Hamburger e verdure",
      passi: [
        { titolo: "Impasto", testo: "Se non l’ha già fatto il macellaio, mescola {vitello} di carne con {grasso} di grasso macinato, lavorando il meno possibile e senza aggiungere sale: salato in anticipo, l’impasto diventa compatto ed elastico come quello di una salsiccia." },
        { titolo: "Formatura", testo: "Dividi l’impasto in {porzioni} medaglioni da {peso_medaglione} ciascuno, alti circa 2 cm e un po’ più larghi del panino, perché in cottura si restringono. Premi leggermente il centro di ognuno con il pollice per creare una piccola fossetta, poi tienili in frigo fino al momento di cuocerli." },
        { titolo: "Verdure", testo: "Lava e asciuga {lattuga}, taglia {pomodoro} a fette spesse mezzo centimetro e {cipolla} ad anelli sottilissimi. Se la cipolla ti sembra troppo pungente, lasciala 10 minuti in acqua fredda e asciugala bene. Taglia {provola} sottili e, se appaiono umide, tamponale con carta da cucina." },
        { titolo: "Pancetta", testo: "Disponi {pancetta} in una padella ancora fredda, senza olio, e solo allora accendi a fiamma media. Lasciala cuocere 6-8 minuti, girandola di tanto in tanto, finché il grasso diventa trasparente e le fette sono dorate e croccanti; poi scolala su carta da cucina. Versa in una tazzina il grasso rimasto e tienine da parte un cucchiaio, che servirà per la padella degli hamburger. Se scegli la cottura solo in friggitrice, cuoci invece la pancetta nel cestello a 180 °C per 6-8 minuti, prima degli hamburger." },
        { titolo: "Panini", testo: "Asciuga la padella con carta da cucina, lasciando appena un velo di grasso. Taglia a metà {panini}, spalma {burro} di burro sul lato tagliato e tostali in padella a fiamma media finché sono dorati, prima di alzare il fuoco per la carne: a fiamma alta il burro brucia e rende il pane amaro. Se scegli la cottura solo in friggitrice, tostali invece come indicato nell’opzione 3. Tienili da parte." }
      ]
    },
    {
      titolo: "Cottura, opzione 1: padella e friggitrice",
      passi: [
        { titolo: "Friggitrice", testo: "Accendi la friggitrice ad aria a 180 °C, così da trovarla calda al momento del passaggio." },
        { titolo: "Crosta in padella", testo: "Scalda al massimo una padella di ghisa o di ferro e ungila con un velo del grasso della pancetta tenuto da parte, che dà alla crosta un sapore più ricco. Sala gli hamburger con {sale_carne} di sale e un po’ di pepe solo in questo momento, poi appoggiali nella padella con la fossetta verso l’alto. Cuocili circa 2 minuti per lato, senza schiacciarli mai con la spatula, finché non si forma una crosta scura." },
        { titolo: "Finitura in friggitrice", testo: "Trasferisci gli hamburger nel cestello e cuocili 4-5 minuti a 180 °C. Nell’ultimo minuto appoggia su ciascuno una fetta di provola, che deve fondere senza colare. Se hai un termometro, il centro deve arrivare a circa 70 °C: oltre questa soglia il vitello si asciuga." },
        { titolo: "Riposo", testo: "Lascia riposare gli hamburger un paio di minuti, il tempo di comporre il primo panino." }
      ]
    },
    {
      titolo: "Cottura, opzione 2: solo padella",
      passi: [
        { titolo: "Padella", testo: "Usa una padella di ghisa o di ferro, oppure di acciaio a fondo spesso, abbastanza ampia da contenere gli hamburger senza che si tocchino: le padelle antiaderenti sottili si raffreddano al contatto con la carne e non reggono il calore necessario. Scaldala al massimo per qualche minuto, finché una goccia d’acqua non evapora all’istante, poi ungila con un velo del grasso della pancetta tenuto da parte." },
        { titolo: "Prima faccia", testo: "Sala gli hamburger con {sale_carne} di sale e un po’ di pepe solo in questo momento e appoggiali con la fossetta verso l’alto. Cuocili 2-3 minuti senza muoverli né schiacciarli, finché non si forma una crosta scura e si staccano facilmente dal fondo." },
        { titolo: "Seconda faccia e provola", testo: "Girali e cuocili altri 2 minuti a fiamma alta, poi abbassa a media, appoggia la provola su ciascuno e copri con un coperchio per 3-4 minuti: il vapore completa la cottura interna e intanto fonde il formaggio. Il centro deve arrivare a circa 70 °C." },
        { titolo: "Grasso", testo: "Se cuoci gli hamburger in due giri, prima del secondo togli con carta da cucina il grasso rimasto nella padella: lasciato sul fuoco brucia, fuma e dà un sapore amaro." }
      ]
    },
    {
      titolo: "Cottura, opzione 3: solo friggitrice ad aria",
      passi: [
        { titolo: "Preriscaldamento", testo: "Accendi la friggitrice a 200 °C e lasciala scaldare 5 minuti con il cestello inserito: un cestello già caldo colorisce subito la superficie della carne invece di cuocerla lentamente." },
        { titolo: "Cottura", testo: "Sala gli hamburger con {sale_carne} di sale e un po’ di pepe, ungili con un velo d’olio, che favorisce la doratura, e disponili nel cestello senza carta forno e senza che si tocchino, con la fossetta verso l’alto. Cuocili 10-12 minuti a 200 °C, girandoli una volta a metà cottura." },
        { titolo: "Provola", testo: "Nell’ultimo minuto appoggia la provola su ciascun hamburger e richiudi. Controlla che il centro sia a circa 70 °C. La superficie resterà più chiara che in padella o alla griglia: è il limite di questo metodo, che in cambio non fa fumo e non richiede sorveglianza." },
        { titolo: "Panini e pulizia", testo: "Mentre gli hamburger riposano, tosta i panini con il lato imburrato verso l’alto per 1-2 minuti a 180 °C, controllandoli spesso. Se devi cuocere un secondo giro di hamburger, prima svuota il grasso raccolto sul fondo, che altrimenti fuma." }
      ]
    },
    {
      titolo: "Composizione",
      passi: [
        { titolo: "Assemblaggio", testo: "Sulla metà inferiore del panino appoggia una foglia di lattuga, che protegge il pane dai succhi della carne; sopra metti l’hamburger e appoggia subito due fette di pancetta sulla provola ancora fusa, che le tiene ferme e impedisce che scivolino al primo morso; poi aggiungi il pomodoro e la cipolla. Spalma la salsa sulla metà superiore e chiudi: così la salsa non tocca la carne bollente e non diventa liquida." },
        { titolo: "Servizio", testo: "Servi subito ogni panino appena composto, perché la provola, raffreddandosi, torna compatta e gommosa." }
      ]
    }
  ]
});

/* Ricetta aggiunta dalla chat: brownies light croccanti in friggitrice ad aria */
window.RICETTARIO.ricette.push({
  id: "brownies-light-croccanti-friggitrice",
  nutrizione: {
    porzione: "Per pezzo",
    peso: 37,
    valori: { energia: 131, grassi: 6.3, saturi: 3.2, carboidrati: 14.5, zuccheri: 10.5, fibre: 1.4, proteine: 3.4, sale: 0.1 },
    nota: "Stima indicativa per pezzo, con la granella; senza granella si scende di circa 10 kcal."
  },
  titolo: "Brownies light croccanti in friggitrice ad aria",
  categoria: "dolci-light",
  sottocategoria: "Brownies",
  porzioni: { n: 12, nome: "pezzi" },
  descrizione: "Brownies alleggeriti, con poco burro, cioccolato fondente dolce e un cucchiaio di yogurt greco, una crosticina lucida e friabile in superficie e un interno compatto e umido, dal gusto orientato al dolce più che all’amaro. Si cuociono in friggitrice ad aria in uno stampo quadrato di silicone da 16 × 16 cm, senza carta forno, in uno strato alto circa 2 cm, e danno il meglio serviti freddi. Circa 130 kcal a pezzo con la granella e 120 senza (stima indicativa), contro le 300 circa di un brownie classico di pari dimensioni.",
  tempi: { preparazione: "25 min + 22-26 min in friggitrice", riposo: "30 min per portare uova e yogurt a temperatura ambiente + almeno 1 ora di raffreddamento" },
  ingredienti: [
    { id: "cioccolato", nome: "Cioccolato fondente al 50-55%", q: 50, unita: "g", nota: "Un fondente dolce, al 50-55% di cacao, ha quasi le stesse calorie di un 70% ma è molto meno amaro. Se preferisci un gusto ancora più morbido, puoi usare cioccolato al latte nella stessa dose. Spezzettalo finemente, così si scioglie in modo uniforme e in meno tempo." },
    { id: "burro", nome: "Burro", q: 40, unita: "g", nota: "Sostituisce l’olio: il burro contiene circa l’80% di grasso, perciò 40 g ne apportano all’incirca quanto 30 g di olio, con un sapore più rotondo, e raffreddandosi rassodano l’interno, che risulta più compatto quando si servono i brownies freddi. Meglio un burro di buona qualità, non salato." },
    { id: "uovo", nome: "intere, di taglia media", q: 2, unita: "uovo", intero: true, nota: "Tirale fuori dal frigorifero almeno mezz’ora prima: le uova a temperatura ambiente si montano più in fretta e trattengono meglio l’aria." },
    { id: "zucchero", nome: "Zucchero semolato", q: 100, unita: "g", nota: "Non ridurlo e non sostituirlo con dolcificanti: è lo zucchero sciolto nell’uovo a formare la crosticina croccante. Meglio il semolato di quello di canna, i cui cristalli più grossi si sciolgono con difficoltà." },
    { id: "yogurt", nome: "Yogurt greco magro, ben denso", q: 80, unita: "g", nota: "Usalo a temperatura ambiente e scarta il siero che affiora in superficie: ogni goccia d’acqua in più toglie croccantezza alla crosta." },
    { id: "cacao", nome: "Cacao in polvere alcalinizzato (o amaro)", q: 30, unita: "g", nota: "Il cacao alcalinizzato, detto anche «olandese», è più scuro ma decisamente meno aspro e amaro del cacao naturale, a parità di calorie: in etichetta compare la dicitura «alcalinizzato» o la sigla E501. Va sempre setacciato, perché i grumi non si sciolgono nell’impasto e restano come granelli amari." },
    { id: "farina", nome: "Farina 00", q: 60, unita: "g", nota: "È dosata leggermente più alta del consueto per compensare il cacao ridotto rispetto a una versione più amara, così l’impasto conserva la stessa consistenza." },
    { id: "sale", nome: "abbondante di sale fino", q: 1, unita: "pizzico", nota: "Esalta il cacao e la percezione di dolcezza; in assenza di vaniglia puoi abbondare leggermente." },
    { id: "cacao_stampo", nome: "di cacao per lo stampo", q: 1, unita: "cucchiaino" },
    { id: "granella", nome: "Granella di nocciole (facoltativa)", q: 15, unita: "g", nota: "Va solo in superficie, quindi la dose dipende dall’area dello stampo e non dallo spessore: per questo non raddoppia insieme al resto. Resta croccante più a lungo della crosta, ed è utile soprattutto se prepari i brownies con qualche ora d’anticipo." }
  ],
  approfondimento: "La croccantezza dipende da due condizioni, poca acqua e zucchero ben sciolto. Per questo lo yogurt è dosato con parsimonia, giacché l’acqua che evapora in cottura ammorbidisce la superficie, mentre le uova vengono montate a lungo con lo zucchero, che sciogliendosi migra verso l’alto e forma una sottile crosta simile a una meringa; burro e cioccolato, fusi insieme e aggiunti ancora caldi, completano lo scioglimento. Il burro prende il posto dell’olio: 40 g ne apportano all’incirca la stessa quantità di grasso, con appena 2-3 calorie in più a pezzo, e a differenza dell’olio solidificano raffreddandosi, sicché l’interno risulta più compatto e si taglia meglio, un vantaggio per brownies destinati a essere serviti freddi. Per orientare il gusto verso il dolce si è agito anzitutto sulle fonti dell’amaro, che costano poco in calorie: il cacao è ridotto e, se possibile, alcalinizzato, cioè trattato in modo da perdere buona parte dell’asprezza, mentre il cioccolato è un fondente al 50-55%, di energia quasi identica a un 70% ma assai più morbido; solo in secondo luogo si è aggiunto un poco di zucchero, che oltre ad addolcire rinforza la crosta. La friggitrice ad aria favorisce la crosta, perché l’aria in movimento asciuga in fretta la superficie, ma per la stessa ragione rischia di colorirla prima che l’interno sia cotto: da qui la temperatura di 160 °C, una ventina di gradi sotto quella del forno statico, e il foglio d’alluminio di riserva. Lo stampo di silicone, antiaderente, rende superflua la carta forno; conducendo però il calore meno del metallo, lascia bordi e fondo più morbidi e allunga la cottura di qualche minuto. Lo strato alto circa 2 cm dà un brownie dall’aspetto classico, con un interno più ampio e fondente; la croccantezza si concentra perciò nella crosta e nella granella, che hanno lo stesso spessore di prima ma pesano meno in proporzione al resto. Raddoppiare lo spessore non raddoppia il tempo di cottura, perché il calore penetra anche dai lati, ma lo allunga abbastanza da rendere quasi sempre necessario il foglio d’alluminio. Rispetto a un brownie classico, le calorie sono poco più di un terzo.",
  procedimento: [
    {
      titolo: "Prima di cominciare",
      passi: [
        { titolo: "Ingredienti a temperatura ambiente", testo: "Almeno mezz’ora prima tira fuori dal frigorifero {uovo} e lo yogurt. Intanto pesa tutti gli ingredienti e disponili a portata di mano: una volta montato l’uovo, i passaggi si susseguono senza pause, e un composto montato lasciato fermo perde rapidamente l’aria incorporata." },
        { titolo: "Attrezzatura", testo: "Ti servono una ciotola stretta e alta, perché con due sole uova, in una ciotola larga, le fruste girerebbero in parte a vuoto; le fruste elettriche; un setaccino; una spatola di silicone; una tazza adatta al microonde, o un pentolino per il bagnomaria; uno stecchino di legno; un coltello affilato per il taglio." },
        { titolo: "Stampo", testo: "Spolvera fondo e pareti dello stampo di silicone con {cacao_stampo} di cacao, ruotandolo perché la polvere aderisca ovunque, poi capovolgilo e battilo leggermente per eliminare l’eccesso: la carta forno non serve. Verifica che lo stampo entri nel cestello lasciando almeno un dito di spazio tutt’attorno, perché l’aria deve poter circolare anche ai lati. Le dosi originali sono pensate per uno stampo da 16 × 16 cm e uno strato di circa 2 cm; se cambi il numero di pezzi, cambia di conseguenza la superficie dello stampo oppure cuoci in più riprese, perché uno strato più alto richiederebbe tempi molto diversi." }
      ]
    },
    {
      titolo: "Impasto",
      passi: [
        { titolo: "Sciogliere burro e cioccolato", testo: "Spezzetta {cioccolato} di cioccolato in una tazza, aggiungi {burro} di burro a cubetti e scalda al microonde a intervalli di 20 secondi, mescolando ogni volta; di solito bastano tre o quattro intervalli. In alternativa sciogli tutto a bagnomaria, con l’acqua appena sotto il bollore e senza che il fondo della ciotola la tocchi. Smetti di scaldare quando rimane ancora qualche scaglia intera e lasciala sciogliere mescolando: il cioccolato surriscaldato diventa opaco e granuloso, e il burro che sfrigola comincia a cuocere. Il composto deve risultare liscio e lucido e restare ben caldo al dito fino al momento di usarlo; se nel frattempo si raffredda, riscaldalo per qualche secondo." },
        { titolo: "Montare uovo e zucchero", testo: "Nella ciotola stretta rompi le {uovo}, aggiungi {zucchero} di zucchero e avvia le fruste a bassa velocità per una trentina di secondi, poi passa alla velocità massima per 5-6 minuti: con questa quantità di zucchero serve un po’ più di tempo perché si sciolga. Il composto è pronto quando ha almeno raddoppiato di volume, è passato dal giallo a un color crema chiaro e, sollevando le fruste, ricade formando un nastro che resta visibile in superficie per qualche secondo. Strofina una goccia fra pollice e indice: se senti ancora i granelli di zucchero, monta un altro minuto." },
        { titolo: "Unire burro e cioccolato", testo: "Riporta le fruste alla velocità minima e versa burro e cioccolato caldi a filo sottile, lungo il bordo della ciotola, senza interrompere. Il composto perderà parte del volume e diventerà scuro e lucido: è normale e non va corretto. Il calore del composto scioglie gli ultimi cristalli di zucchero, e proprio da questo dipende la crosta." },
        { titolo: "Unire lo yogurt", testo: "Aggiungi {yogurt} di yogurt greco e mescola con le fruste a bassa velocità per pochi secondi, solo finché non scompaiono le striature bianche. Da qui in avanti metti da parte le fruste." },
        { titolo: "Aggiungere le polveri", testo: "Setaccia direttamente sul composto {cacao} di cacao, {farina} di farina e {sale} di sale. Incorporali con la spatola, con movimenti ampi dal basso verso l’alto, ruotando la ciotola di un quarto di giro a ogni passata, e fermati appena non vedi più tracce di polvere asciutta. Mescolare oltre questo punto sviluppa il glutine della farina e rende il brownie gommoso. L’impasto finito è denso, lucido e cade dalla spatola a grossi nastri; non preoccuparti se è più sostenuto di un comune impasto per torte." }
      ]
    },
    {
      titolo: "Cottura in friggitrice ad aria",
      passi: [
        { titolo: "Preriscaldamento", testo: "Preriscalda la friggitrice a 160 °C per 3 minuti, con il cestello vuoto. Se il tuo modello non ha una funzione apposita, impostalo a 160 °C e lascialo funzionare a vuoto per lo stesso tempo." },
        { titolo: "Stampo nel cestello", testo: "Estrai il cestello caldo, appoggialo su un sottopentola e sistemaci dentro lo stampo vuoto: il silicone è flessibile e, se lo riempissi prima, si deformerebbe durante il trasporto. Versa l’impasto raccogliendolo tutto con la spatola, spingilo fino agli angoli e livellalo; poi batti delicatamente il cestello sul sottopentola due o tre volte, perché le bolle d’aria più grosse salgano in superficie. Distribuisci {granella} di granella, premendola appena perché aderisca." },
        { titolo: "Cottura", testo: "Reinserisci il cestello e cuoci a 160 °C per 22-26 minuti. Nei primi 10 minuti non aprire: la crosta si forma proprio in questa fase e ogni apertura raffredda la camera di cottura. Verso il dodicesimo minuto controlla la superficie: quando è già screpolata e ben colorita, coprila con un foglio d’alluminio rimboccato sotto i bordi dello stampo, così che la ventola non lo sollevi, e prosegui la cottura. Con questo spessore il foglio serve quasi sempre, perché la superficie sarebbe pronta molto prima del centro." },
        { titolo: "Prova di cottura", testo: "Dal ventesimo minuto controlla con uno stecchino infilato al centro: deve uscire con qualche briciola umida attaccata, non pulito e nemmeno coperto d’impasto liquido. A cottura giusta la superficie è asciutta, opaca e screpolata, i bordi si staccano leggermente dalle pareti e il centro, premuto con un dito, cede ancora un poco: si rassoderà raffreddandosi, anche perché il burro solidifica. Se lo stecchino esce bagnato, prosegui a intervalli di 2 minuti. Alla prima prova annota il tempo giusto per la tua friggitrice, perché la potenza effettiva varia molto da un modello all’altro." }
      ]
    },
    {
      titolo: "Raffreddamento, taglio e servizio",
      passi: [
        { titolo: "Primo riposo", testo: "Estrai il cestello e lascia lo stampo al suo interno per 10 minuti. Trasferiscilo poi su una griglia sostenendolo da sotto con una paletta larga o con un tagliere: da caldo il silicone è molle e, sollevato dai bordi, si piegherebbe spaccando il brownie." },
        { titolo: "Raffreddamento completo", testo: "Lascialo raffreddare completamente, senza coprirlo, per almeno un’ora: un coperchio o un canovaccio tratterrebbero il vapore, che condensando ammorbidirebbe subito la crosta. Da caldo, inoltre, l’interno è ancora troppo tenero per essere tagliato in modo netto." },
        { titolo: "Sformatura e taglio", testo: "Piega delicatamente le pareti di silicone per staccarle, capovolgi lo stampo su un tagliere e rigira il brownie con la crosta verso l’alto. Taglialo in {porzioni} pezzi con un coltello affilato, per esempio con tre tagli in un senso e due nell’altro, premendo la lama dall’alto verso il basso invece di segare, e pulendola con un panno umido tra un taglio e l’altro: la crosta resta integra e i bordi vengono netti." },
        { titolo: "Servizio", testo: "Servili freddi, anche a distanza di ore: raffreddandosi l’interno si compatta e il sapore del cacao si assesta. La crosta resta friabile per tutta la giornata; il giorno dopo i brownies sono più morbidi, ma ancora buoni." }
      ]
    },
    {
      titolo: "Conservazione",
      passi: [
        { titolo: "Dove tenerli", testo: "Conservali a temperatura ambiente in una scatola di latta o sotto una campana di vetro, fino a due o tre giorni. Evita i contenitori ermetici di plastica e soprattutto il frigorifero, dove l’umidità ammorbidisce la crosta in poche ore e il burro indurisce l’interno più del dovuto." },
        { titolo: "Per renderli di nuovo croccanti", testo: "Se la crosta si è ammorbidita, passali 2-3 minuti in friggitrice a 150 °C, poi lasciali raffreddare una decina di minuti prima di servirli: il calore asciuga la superficie e, una volta freddi, tornano croccanti." }
      ]
    },
    {
      titolo: "Se qualcosa va storto",
      passi: [
        { titolo: "Niente crosticina lucida", testo: "Di solito lo zucchero non si è sciolto del tutto, perché le uova sono state montate poco o burro e cioccolato erano ormai tiepidi quando li hai aggiunti. Può dipendere anche da uno yogurt troppo acquoso. La volta successiva prolunga la montatura finché lo zucchero non scompare al tatto e unisci burro e cioccolato ben caldi." },
        { titolo: "Superficie scura e interno crudo", testo: "Con uno strato alto è il rischio principale, e significa che la tua friggitrice scalda più della media. La volta successiva abbassa a 150 °C, allunga la cottura di qualche minuto e applica il foglio d’alluminio già al decimo minuto." },
        { titolo: "Asciutti come un biscotto", testo: "La cottura è stata troppo lunga: toglili quando lo stecchino esce ancora con qualche briciola umida, ricordando che il centro continua a rassodarsi fuori dalla friggitrice." },
        { titolo: "Interno gommoso", testo: "L’impasto è stato lavorato troppo dopo l’aggiunta della farina. Incorpora le polveri con la spatola e fermati appena spariscono le tracce asciutte." },
        { titolo: "Attaccati allo stampo", testo: "Sono stati sformati ancora caldi, oppure il cacao non copriva bene il fondo. Aspetta il raffreddamento completo e, se serve, passa la lama di un coltello a punta tonda lungo i bordi prima di piegare le pareti." },
        { titolo: "Ancora troppo amari", testo: "Se usi il cacao comune e il gusto ti sembra troppo deciso, passa a quello alcalinizzato o al cioccolato al latte, che addolciscono senza aggiungere calorie apprezzabili. Per una dolcezza maggiore senza zucchero in più puoi aggiungere 20 g di eritritolo, mantenendo però invariato lo zucchero semolato, da cui dipende la crosta: l’eritritolo addolcisce, ma ha un lieve retrogusto fresco e non forma la crosticina." }
      ]
    }
  ]
});

/* Ricetta aggiunta dalla chat: pizza con farina Scirocco a bordo sottile */
window.RICETTARIO.ricette.push({
  id: "pizza-scirocco-bordo-sottile",
  nutrizione: {
    porzione: "Per pizza (solo impasto)",
    peso: 214,
    valori: { energia: 552, grassi: 5.6, saturi: 0.9, carboidrati: 105.1, zuccheri: 1.5, fibre: 4.1, proteine: 18.9, sale: 3.8 },
    nota: "Stima indicativa del solo impasto cotto, senza condimenti: pomodoro, mozzarella e altri ingredienti vanno aggiunti a parte."
  },
  titolo: "Pizza a bordo sottile con farina Scirocco e lievito secco",
  categoria: "lievitati",
  sottocategoria: "Pizza",
  porzioni: { n: 4, nome: "pizze" },
  descrizione: "4 pizze da circa 30 cm a bordo sottile con la farina Pizza Maestro Scirocco di Molini Riggi: idratazione al 70%, lievito secco e due tempi possibili, 16 ore di frigo oppure tutto in giornata a temperatura ambiente. Fondo strutturato e croccante, mollica morbida, senza effetto biscotto.",
  tempi: { preparazione: "1 h di lavoro", riposo: "16 h in frigo + 3-4 h di appretto, oppure circa 6 h in giornata" },
  ingredienti: [
    { id: "farina", nome: "Farina Pizza Maestro Scirocco (Molini Riggi, tipo 0, W 270-300)", q: 600, unita: "g", nota: "Pensata per la pizza tonda classica, regge fino a 48 ore di frigo e idratazioni fino al 75%. Ha una forza simile a quella di una 00 da 300 W, che in mancanza può sostituirla." },
    {
      id: "acqua",
      nome: "Acqua (totale)",
      unita: "g",
      nota: "Fredda di frigo per l’opzione con il frigo. Per l’opzione in giornata usala a temperatura ambiente, o fresca se la cucina supera i 24 °C.",
      sotto: [
        { id: "acqua_autolisi", nome: "per l'autolisi", q: 380, unita: "g" },
        { id: "acqua_lievito", nome: "per sciogliere il lievito", q: 20, unita: "g" },
        { id: "acqua_finale", nome: "da aggiungere alla fine", q: 20, unita: "g" }
      ]
    },
    { id: "lievito", nome: "Lievito di birra secco", q: 1000, unita: "mg", nota: "Alla dose originale corrisponde a 1 g, circa un quarto di cucchiaino raso, ed è la stessa per entrambe le opzioni: con il frigo il freddo rallenta il lievito, in giornata la lievitazione è più breve. Nell’opzione in giornata, se la cucina supera i 25 °C, scendi a mezzo grammo. Se dopo 16 ore di frigo l’impasto è cresciuto ben oltre i due terzi, la volta dopo riducilo di un terzo; se si è mosso appena, aumentalo di un terzo." },
    { id: "sale", nome: "Sale fino", q: 15, unita: "g" },
    { id: "olio", nome: "Olio extravergine d’oliva", q: 15, unita: "g", nota: "Nel forno di casa, meno caldo di quello a legna, aiuta la crosta a dorarsi e a diventare croccante." }
  ],
  derivati: [
    { id: "peso_panetto", unita: "g", prefisso: "circa", calcola: (m) => (m.farina.q + m.acqua.q + m.sale.q + m.olio.q) / m.porzioni.q }
  ],
  approfondimento: "La Scirocco è una farina tipo 0 di forza media, che dà impasti estensibili: per questo si lascia stendere sottile, bordo compreso, senza ritirarsi, a differenza delle farine più forti pensate per la pizza contemporanea. L’idratazione al 70% è il punto di equilibrio fra struttura e morbidezza: più acqua darebbe un impasto soffice e arioso, meno acqua, nelle cotture di 6-8 minuti di un forno domestico, renderebbe il disco secco come un biscotto. L’autolisi lascia idratare la farina prima che entri in gioco il lievito e rende l’impasto più estensibile, condizione necessaria per un bordo sottile. Le 16 ore di frigo sono il cuore della ricetta: il freddo rallenta il lievito più degli enzimi, sicché l’impasto sviluppa aromi e scompone parte degli zuccheri e dell’amido, a vantaggio del sapore, della doratura e della digeribilità. L’opzione in giornata rinuncia a parte di questi aromi in cambio della rapidità, ma resta una pizza ben fatta, purché i panetti arrivino al forno ben lievitati. Con disco e bordo sottili il rischio principale è l’effetto biscotto, che nasce da una cottura troppo lunga a temperatura troppo bassa: la difesa è una superficie rovente, che cuoce il fondo in pochi minuti mentre il grill finisce il bordo.",
  procedimento: [
    {
      titolo: "Impasto, per entrambe le opzioni",
      passi: [
        { titolo: "Autolisi, all’inizio", testo: "Nella ciotola dell'impastatrice versa {farina} di farina e {acqua_autolisi} d'acqua. Impasta a velocità bassa per circa 2 minuti, finché non resta farina asciutta: non serve un impasto liscio. Copri e lascia riposare 45 minuti." },
        { titolo: "Lievito, dopo 45 minuti", testo: "Sciogli {lievito} di lievito in {acqua_lievito} d'acqua, versalo sull'impasto e impasta a velocità bassa per 3-4 minuti, finché non è del tutto assorbito." },
        { titolo: "Sale, ultima acqua e olio", testo: "Aggiungi {sale} di sale e impasta a velocità media per circa 6 minuti. Versa a filo {acqua_finale} d'acqua, aspettando che venga assorbita, poi aggiungi {olio} di olio, sempre a filo. Prosegui finché l'impasto non si stacca dalle pareti e si avvolge al gancio, liscio e lucido: in tutto, dall'aggiunta del sale, circa 10-12 minuti. A fine impastatura l'impasto non deve superare i 24 °C." }
      ]
    },
    {
      titolo: "Opzione 1: con 16 ore di frigo",
      passi: [
        { titolo: "Riposo con pieghe, appena finito di impastare", testo: "Trasferisci l'impasto in un contenitore leggermente unto e lascialo un'ora a temperatura ambiente. Ogni 20 minuti, tre volte in tutto, fai un giro di pieghe: con la mano bagnata tira un lembo verso l'alto e ripiegalo sull'impasto, ripetendo sui quattro lati. In quest'ora l'impasto cresce appena, ed è normale." },
        { titolo: "In frigo, dopo un’ora di riposo", testo: "Chiudi bene il contenitore e mettilo in frigo a circa 4 °C per 16 ore. Deve crescere lentamente, fra la metà e i due terzi del volume iniziale. Se ti serve più tempo, puoi lasciarlo fino a 24 ore." },
        { titolo: "Divisione e pirlatura, dopo 16 ore di frigo", testo: "Rovescia l'impasto ancora freddo su un piano appena spolverato di semola e dividilo in {porzioni} panetti da {peso_panetto} ciascuno. Per ciascuno porta i bordi verso il centro, capovolgilo e fallo ruotare sotto la mano a coppa, su un punto non infarinato, finché la superficie non è tesa. Disponili distanziati in un contenitore o su un vassoio coperto, affinché non formino crosta." },
        { titolo: "Appretto, appena formati i panetti", testo: "Lascia lievitare i panetti a temperatura ambiente per 3-4 ore. Sono pronti quando sono cresciuti di circa una volta e mezza e, premuti con un dito, l'incavo risale lentamente." }
      ]
    },
    {
      titolo: "Opzione 2: in giornata, solo a temperatura ambiente",
      passi: [
        { titolo: "Quando iniziare", testo: "Comincia l'impasto circa 7 ore prima di infornare, a una temperatura della cucina intorno ai 20-22 °C. In una cucina più calda i tempi si accorciano, in una più fredda si allungano: regolati sull'aspetto dell'impasto più che sull'orologio." },
        { titolo: "Puntata, appena finito di impastare", testo: "Trasferisci l'impasto in un contenitore leggermente unto e coperto e lascialo 2 ore a temperatura ambiente. Nella prima ora fai tre giri di pieghe, uno ogni 20 minuti, come nell'opzione 1. Alla fine l'impasto deve essere cresciuto di circa la metà." },
        { titolo: "Divisione e pirlatura, dopo 2 ore", testo: "Dividi l'impasto in {porzioni} panetti da {peso_panetto} ciascuno e formali come nell'opzione 1, disponendoli distanziati in un contenitore coperto." },
        { titolo: "Appretto, appena formati i panetti", testo: "Lascia lievitare i panetti a temperatura ambiente per circa 4 ore: 3 se la cucina è calda, fino a 5 se è fresca. Sono pronti quando sono cresciuti di circa una volta e mezza e, premuti con un dito, l'incavo risale lentamente. Rispetto all'opzione con il frigo la pizza avrà un aroma un po' meno complesso: è il prezzo della rapidità." }
      ]
    },
    {
      titolo: "Stesura e cottura",
      passi: [
        { titolo: "Preriscaldamento, un’ora prima della fine dell’appretto", testo: "Accendi il forno alla massima temperatura, statico, con una pietra refrattaria o un acciaio sul ripiano medio-alto, e lascialo scaldare almeno 45-60 minuti: la pietra impiega molto più tempo dell'aria a diventare rovente, e da lei dipende la struttura del fondo." },
        { titolo: "Stesura a bordo sottile", testo: "Su un velo di semola, schiaccia il panetto con i polpastrelli partendo dal centro e spingendo fino a mezzo centimetro dal bordo, poi schiaccia leggermente anche il bordo stesso, così che resti appena accennato. Allarga il disco fino a circa 30 cm sollevandolo e facendolo ruotare sul dorso delle mani. Non usare il mattarello: un disco già sottile, privato anche del gas, cuocerebbe come un biscotto. Se il panetto si ritira, è ancora freddo o poco lievitato: aspetta un'altra mezz'ora." },
        { titolo: "Cottura", testo: "Condisci e fai scivolare la pizza sulla pietra con una pala spolverata di semola. Cuoci 6-8 minuti in tutto, accendendo il grill nell'ultimo minuto. Con i bordi sottili il cornicione si colora prima del solito: sforna appena è dorato, perché ogni minuto in più secca il disco." }
      ]
    },
    {
      titolo: "Se qualcosa non va",
      passi: [
        { titolo: "Troppo secca o biscottata", testo: "Alza l'acqua di 10 g per volta, fino a un massimo di 450 g in totale, e controlla che la pietra sia davvero rovente: una pietra tiepida allunga la cottura e asciuga il disco." },
        { titolo: "Troppo morbida", testo: "Prima di toccare l'impasto, accorcia di un minuto la cottura o sposta la pietra un ripiano più in basso, così che il fondo cuocia di più rispetto al condimento." },
        { titolo: "Disco più sottile", testo: "Imposta 5 pizze invece di 4: i panetti scendono a circa 210 g e il disco diventa più sottile, con la stessa larghezza." }
      ]
    }
  ]
});

/* Sezione «Dolci light» e ricetta aggiunta dalla chat: brownies croccanti con banana o mela e yogurt greco */
(() => {
  const R = window.RICETTARIO;
  if (!R.categorie.some((c) => c.id === "dolci-light")) {
    const i = R.categorie.findIndex((c) => c.id === "dolci");
    R.categorie.splice(i + 1, 0, { id: "dolci-light", nome: "Dolci light" });
  }
})();

window.RICETTARIO.ricette.push({
  id: "brownies-light-banana-mela-yogurt",
  nutrizione: {
    porzione: "Per pezzo",
    peso: 38,
    valori: { energia: 109, grassi: 4.6, saturi: 2.2, carboidrati: 13.3, zuccheri: 9.6, fibre: 1.3, proteine: 3.1, sale: 0.1 },
    nota: "Stima indicativa per pezzo con la banana e la granella; senza granella si scende di circa 10 kcal, con la mela i valori sono quasi identici."
  },
  titolo: "Brownies light croccanti con banana (o mela) e yogurt greco",
  categoria: "dolci-light",
  sottocategoria: "Brownies",
  porzioni: { n: 12, nome: "pezzi" },
  descrizione: "Brownies in cui una banana molto matura, oppure una mela cotta e ridotta in purea densa, prende il posto di gran parte del burro e di un quarto dello zucchero, mentre lo yogurt greco dà umidità e una nota fresca. In superficie resta la crosticina lucida e friabile, sostenuta da una granella di nocciole; l’interno è morbido e umido, più vicino a un fudge che a una torta. Si cuociono in friggitrice ad aria, oppure in forno, nello stampo quadrato di silicone da 16 × 16 cm, in uno strato di circa 2 cm. Circa 100 kcal a pezzo senza granella e 110 con la granella (stima indicativa), contro le 300 circa di un brownie classico di pari dimensioni.",
  tempi: { preparazione: "30 min + 25-30 min di cottura", riposo: "30 min per portare uova e yogurt a temperatura ambiente + almeno 1 ora di raffreddamento" },
  ingredienti: [
    { id: "cioccolato", nome: "Cioccolato fondente al 50-55%", q: 40, unita: "g", nota: "Un fondente dolce, al 50-55% di cacao, ha quasi le stesse calorie di un 70% ma è molto meno amaro, e con la frutta si sposa meglio. Spezzettalo finemente, così si scioglie in modo uniforme e in meno tempo." },
    { id: "burro", nome: "Burro", q: 20, unita: "g", nota: "Metà della dose dei brownies light al burro: il resto della morbidezza lo dà la frutta. Non eliminarlo del tutto, perché serve a sciogliere il cioccolato in modo liscio e a dare all’interno il gusto rotondo di un vero brownie." },
    { id: "uovo", nome: "intere, di taglia media", q: 2, unita: "uovo", intero: true, nota: "Tirale fuori dal frigorifero almeno mezz’ora prima: a temperatura ambiente si montano più in fretta e trattengono meglio l’aria." },
    { id: "zucchero", nome: "Zucchero semolato", q: 80, unita: "g", nota: "Un quinto in meno rispetto ai brownies light al burro, perché la frutta matura addolcisce da sé. Non scendere oltre e non sostituirlo con dolcificanti: è lo zucchero sciolto nell’uovo montato a formare la crosticina." },
    { id: "frutta", nome: "molto matura, con la buccia punteggiata di nero", q: 1, unita: "banana", unitaPlurale: "banane", intero: true, nota: "Una banana media dà circa 110-120 g di polpa. In alternativa, per ogni banana, usa una mela media (circa 180 g, meglio Golden o Renetta) cotta e ridotta in purea densa come spiegato nel procedimento, oppure circa 110 g di purea di mela 100% frutta senza zuccheri aggiunti. La banana dà un gusto più dolce e riconoscibile; la mela è più neutra, lascia emergere il cioccolato e rende l’interno un poco più umido." },
    { id: "yogurt", nome: "Yogurt greco magro, ben denso", q: 60, unita: "g", nota: "Usalo a temperatura ambiente e scarta il siero che affiora in superficie: con la frutta l’impasto contiene già parecchia acqua, e ogni goccia in più toglie croccantezza alla crosta." },
    { id: "cacao", nome: "Cacao in polvere alcalinizzato (o amaro)", q: 25, unita: "g", nota: "Il cacao alcalinizzato, riconoscibile in etichetta dalla dicitura «alcalinizzato» o dalla sigla E501, è più scuro e assai meno aspro di quello naturale, a parità di calorie. Va sempre setacciato." },
    { id: "farina", nome: "Farina 00", q: 50, unita: "g" },
    { id: "sale", nome: "abbondante di sale fino", q: 1, unita: "pizzico", nota: "Esalta il cacao e la percezione di dolcezza." },
    { id: "cannella", nome: "di cannella in polvere (facoltativa, solo con la mela)", q: 1, unita: "pizzico", nota: "Con la mela dà profumo senza calorie apprezzabili; con la banana è superflua." },
    { id: "cacao_stampo", nome: "di cacao per lo stampo", q: 1, unita: "cucchiaino" },
    { id: "granella", nome: "Granella di nocciole (facoltativa, ma consigliata)", q: 15, unita: "g", nota: "In questa versione conta più che in quella al burro, perché la crosta, a causa dell’acqua della frutta, è più sottile e si ammorbidisce prima: la granella resta croccante anche il giorno dopo. Va solo in superficie, quindi la dose dipende dall’area dello stampo." }
  ],
  approfondimento: "Togliere grassi e zucchero da un brownie senza renderlo gommoso o stopposo richiede di sostituirli con qualcosa che ne faccia le veci: il grasso dà morbidezza e scioglievolezza, lo zucchero dolcezza, umidità e struttura. La banana matura e la purea di mela svolgono in parte entrambe le funzioni, perché contengono zuccheri, fibre e pectine che trattengono l’acqua e mantengono l’interno umido; per questo il burro scende a 20 g e lo zucchero a 80 g, con un risparmio di circa un quarto delle calorie rispetto ai brownies light al burro. Il prezzo di questa scelta è l’acqua: una banana ne contiene circa tre quarti del proprio peso, e l’acqua che evapora in cottura è la principale nemica della crosta. Da qui tre accorgimenti, che vanno rispettati tutti. Il primo è montare a lungo le uova con lo zucchero, finché questo non si scioglie del tutto e, migrando in superficie, forma la sottile pellicola simile a una meringa che in cottura diventa crosticina. Il secondo è aggiungere la frutta ridotta a una crema liscia e densa, insieme allo yogurt e soltanto dopo il cioccolato, a velocità minima e per pochi secondi, così da non sgonfiare la spuma; la mela, che cruda sarebbe troppo acquosa e lascerebbe pezzetti umidi, va prima cotta e asciugata. Il terzo è la granella, che garantisce una croccantezza indipendente dall’umidità. Bisogna comunque essere onesti sul risultato: la crosta di questa versione è più sottile e meno duratura di quella dei brownies al burro, dà il meglio nelle prime ore e il giorno dopo va ravvivata con un breve passaggio in friggitrice; in compenso l’interno resta morbido più a lungo, proprio grazie alla frutta. La cottura a temperatura moderata, 160 °C in friggitrice o 170 °C in forno statico, serve a dare all’acqua il tempo di evaporare dal centro prima che la superficie scurisca troppo.",
  procedimento: [
    {
      titolo: "Prima di cominciare",
      passi: [
        { titolo: "Ingredienti a temperatura ambiente", testo: "Almeno mezz’ora prima tira fuori dal frigorifero {uovo} e lo yogurt. Pesa tutti gli ingredienti e disponili a portata di mano: una volta montate le uova i passaggi si susseguono senza pause, e un composto montato lasciato fermo perde l’aria incorporata." },
        { titolo: "Attrezzatura", testo: "Ti servono una ciotola stretta e alta, perché con due sole uova, in una ciotola larga, le fruste girerebbero in parte a vuoto; le fruste elettriche; una forchetta e una ciotolina per la frutta, oppure un frullatore a immersione; un setaccino; una spatola di silicone; una tazza adatta al microonde; uno stecchino di legno; un coltello affilato." },
        { titolo: "Stampo", testo: "Spolvera fondo e pareti dello stampo di silicone con {cacao_stampo} di cacao, ruotandolo perché la polvere aderisca ovunque, poi capovolgilo e battilo leggermente per eliminare l’eccesso: la carta forno non serve. Se cuoci in friggitrice, verifica che lo stampo entri nel cestello lasciando almeno un dito di spazio tutt’attorno. Le dosi originali sono pensate per uno stampo da 16 × 16 cm e uno strato di circa 2 cm; se cambi il numero di pezzi, cambia di conseguenza la superficie dello stampo, perché uno strato più alto richiederebbe tempi molto diversi e, con la frutta, resterebbe crudo al centro." }
      ]
    },
    {
      titolo: "Crema di frutta e yogurt",
      passi: [
        { titolo: "Con la banana", testo: "Sbuccia {frutta} e schiacciala con una forchetta, poi lavorala ancora finché non diventa una crema senza grumi; il frullatore a immersione rende il lavoro più rapido e il risultato più liscio. Aggiungi {yogurt} di yogurt greco e mescola fino a ottenere una crema omogenea. I pezzetti di banana lasciati interi diventerebbero, in cottura, piccole sacche umide e collose." },
        { titolo: "Con la mela: cottura", testo: "Se usi la mela al posto della banana, sbucciala, eliminane il torsolo e tagliala a cubetti di circa 1 cm. Mettili in una ciotola adatta al microonde, coprili con un piattino e cuocili alla massima potenza per 3-4 minuti, mescolando a metà, finché non si schiacciano senza sforzo con la forchetta. In alternativa cuocili in un pentolino coperto, a fuoco basso, con un cucchiaio d’acqua, per circa 10 minuti." },
        { titolo: "Con la mela: purea densa", testo: "Riduci la mela in purea con il frullatore a immersione o con la forchetta, poi, se sul fondo vedi del liquido, rimettila nel microonde scoperta per 30-60 secondi, oppure asciugala in padella a fuoco medio mescolando: è pronta quando, raccolta con un cucchiaio, resta in piedi a cupola senza colare. Lasciala intiepidire, poi unisci {yogurt} di yogurt greco e, se ti piace, {cannella} di cannella. Se usi una purea già pronta, versala in un colino fine per qualche minuto e scarta il liquido che cola." },
        { titolo: "Temperatura giusta", testo: "La crema di frutta e yogurt deve essere a temperatura ambiente quando la userai: se fosse fredda farebbe rapprendere il cioccolato in granelli, se fosse calda cuocerebbe in parte le uova." }
      ]
    },
    {
      titolo: "Impasto",
      passi: [
        { titolo: "Sciogliere burro e cioccolato", testo: "Spezzetta {cioccolato} di cioccolato in una tazza, aggiungi {burro} di burro a cubetti e scalda al microonde a intervalli di 20 secondi, mescolando ogni volta; di solito ne bastano due o tre. Smetti quando rimane ancora qualche scaglia intera e lasciala sciogliere mescolando: il cioccolato surriscaldato diventa opaco e granuloso. Il composto deve restare ben caldo fino al momento di usarlo; se si raffredda, riscaldalo per qualche secondo." },
        { titolo: "Montare uova e zucchero", testo: "Nella ciotola stretta rompi le {uovo}, aggiungi {zucchero} di zucchero e avvia le fruste a bassa velocità per una trentina di secondi, poi passa alla velocità massima per 5-6 minuti. Il composto è pronto quando ha almeno raddoppiato di volume, è diventato color crema chiaro e, sollevando le fruste, ricade formando un nastro che resta visibile in superficie per qualche secondo. Strofina una goccia fra pollice e indice: se senti ancora i granelli di zucchero, monta un altro minuto. Da questo passaggio dipende quasi tutta la crosta." },
        { titolo: "Unire burro e cioccolato", testo: "Riporta le fruste alla velocità minima e versa burro e cioccolato caldi a filo sottile, lungo il bordo della ciotola, senza interrompere. Il composto perderà parte del volume e diventerà scuro e lucido: è normale." },
        { titolo: "Unire la crema di frutta", testo: "Aggiungi la crema di frutta e yogurt in due volte, mescolando con le fruste a velocità minima per pochi secondi ciascuna, solo finché non scompaiono le striature chiare. Da qui in avanti metti da parte le fruste: un impasto con la frutta, lavorato troppo, perde l’aria e diventa compatto." },
        { titolo: "Aggiungere le polveri", testo: "Setaccia direttamente sul composto {cacao} di cacao, {farina} di farina e {sale} di sale. Incorporali con la spatola, con movimenti ampi dal basso verso l’alto, ruotando la ciotola di un quarto di giro a ogni passata, e fermati appena non vedi più tracce di polvere asciutta: mescolare oltre sviluppa il glutine e rende il brownie gommoso. L’impasto finito è morbido e lucido, un poco più fluido di quello dei brownies al burro." }
      ]
    },
    {
      titolo: "Cottura in friggitrice ad aria",
      passi: [
        { titolo: "Preriscaldamento", testo: "Preriscalda la friggitrice a 160 °C per 3 minuti, con il cestello vuoto." },
        { titolo: "Stampo nel cestello", testo: "Estrai il cestello caldo, appoggialo su un sottopentola e sistemaci dentro lo stampo vuoto: il silicone, riempito prima, si deformerebbe durante il trasporto. Versa l’impasto raccogliendolo tutto con la spatola, spingilo fino agli angoli e livellalo; batti delicatamente il cestello due o tre volte, perché le bolle d’aria più grosse salgano in superficie. Distribuisci {granella} di granella, premendola appena perché aderisca." },
        { titolo: "Cottura", testo: "Reinserisci il cestello e cuoci a 160 °C per 25-30 minuti, qualche minuto in più della versione al burro, perché la frutta porta acqua che deve evaporare. Nei primi 10 minuti non aprire: la crosta si forma proprio in questa fase. Verso il dodicesimo minuto controlla la superficie: quando è già screpolata e ben colorita, coprila con un foglio d’alluminio rimboccato sotto i bordi dello stampo, così che la ventola non lo sollevi, e prosegui." },
        { titolo: "Prova di cottura", testo: "Dal ventitreesimo minuto controlla con uno stecchino infilato al centro: deve uscire con qualche briciola umida attaccata, non pulito e nemmeno coperto d’impasto liquido. A cottura giusta la superficie è asciutta, opaca e screpolata, i bordi si staccano leggermente dalle pareti e il centro, premuto con un dito, cede appena. Con la frutta il centro resta per natura un po’ più umido: non scambiarlo per crudo se lo stecchino porta briciole e non impasto. Se esce bagnato, prosegui a intervalli di 2 minuti." }
      ]
    },
    {
      titolo: "In alternativa, cottura in forno",
      passi: [
        { titolo: "Forno e stampo", testo: "Preriscalda il forno statico a 170 °C, con la griglia a metà altezza. Appoggia lo stampo di silicone vuoto su una teglia di metallo, che lo rende stabile e trasmette meglio il calore al fondo, poi riempilo e completa con la granella come sopra." },
        { titolo: "Cottura", testo: "Cuoci per 28-32 minuti, senza aprire lo sportello nei primi 15. Se dopo 20 minuti la superficie è già scura, coprila con un foglio d’alluminio. La prova dello stecchino è la stessa della friggitrice. Il forno ventilato asciuga meglio la crosta ma scurisce prima: se usi quello, abbassa a 160 °C e controlla dal ventesimo minuto." }
      ]
    },
    {
      titolo: "Raffreddamento, taglio e servizio",
      passi: [
        { titolo: "Primo riposo", testo: "Lascia lo stampo nel cestello, o sulla teglia, per 10 minuti, poi trasferiscilo su una griglia sostenendolo da sotto con una paletta larga o un tagliere: da caldo il silicone è molle e, sollevato dai bordi, si piegherebbe spaccando il brownie." },
        { titolo: "Raffreddamento completo", testo: "Lascialo raffreddare del tutto, senza coprirlo, per almeno un’ora: un coperchio tratterrebbe il vapore, che condensando ammorbidirebbe subito la crosta. Con la frutta questa attesa è ancora più importante, perché da caldo l’interno è troppo tenero per essere tagliato." },
        { titolo: "Sformatura e taglio", testo: "Piega le pareti di silicone per staccarle, capovolgi lo stampo su un tagliere e rigira il brownie con la crosta verso l’alto. Taglialo in {porzioni} pezzi con un coltello affilato, con tre tagli in un senso e due nell’altro, premendo la lama dall’alto invece di segare e pulendola con un panno umido tra un taglio e l’altro." },
        { titolo: "Servizio", testo: "Danno il meglio nelle prime ore dopo il raffreddamento, quando la crosta è ancora friabile. Sono ottimi anche con un cucchiaio di yogurt greco a parte, che con la versione alla mela richiama un dolce di mele e cannella." }
      ]
    },
    {
      titolo: "Conservazione",
      passi: [
        { titolo: "Dove tenerli", testo: "Per la giornata tienili a temperatura ambiente, sotto una campana di vetro o in una scatola di latta. Se devono durare di più, passali in frigorifero in un contenitore chiuso, dove si conservano fino a tre giorni: la frutta e lo yogurt li rendono più deperibili dei brownies al burro. In frigorifero la crosta si ammorbidisce, ma l’interno resta umido e diventa quasi cremoso." },
        { titolo: "Per renderli di nuovo croccanti", testo: "Tirali fuori dal frigorifero un quarto d’ora prima, poi passali 3 minuti in friggitrice a 150 °C, o 5 minuti in forno alla stessa temperatura, e lasciali raffreddare una decina di minuti prima di servirli: il calore asciuga la superficie e, una volta tiepidi, tornano croccanti." }
      ]
    },
    {
      titolo: "Se qualcosa va storto",
      passi: [
        { titolo: "Crosta assente o troppo sottile", testo: "Di solito lo zucchero non si è sciolto del tutto, perché le uova sono state montate poco o il cioccolato era ormai tiepido, oppure la frutta era troppo acquosa. La volta successiva prolunga la montatura, asciuga meglio la purea e scola lo yogurt. Se vuoi una superficie ancora più croccante, prima di infornare spolvera la superficie con un cucchiaino raso di zucchero semolato insieme alla granella: aggiunge circa 3 kcal a pezzo e forma una crosticina zuccherina che resiste più a lungo." },
        { titolo: "Interno crudo o colloso", testo: "La frutta era troppa o non abbastanza asciutta, oppure la cottura è stata breve. Usa una sola banana media per la dose originale, asciuga bene la mela e prolunga la cottura di qualche minuto, coprendo con l’alluminio se la superficie scurisce." },
        { titolo: "Puntini o sacche umide nell’interno", testo: "La banana non era ridotta del tutto in crema, oppure la mela è stata usata cruda. La volta successiva frullala insieme allo yogurt." },
        { titolo: "Troppo sapore di banana", testo: "Usa una banana matura ma non nera del tutto, oppure passa alla mela, che è più neutra e lascia emergere il cioccolato." },
        { titolo: "Gommosi o compatti", testo: "L’impasto è stato lavorato troppo dopo l’aggiunta della frutta o della farina. Unisci la crema di frutta con pochi giri di fruste a velocità minima e le polveri a mano, fermandoti appena spariscono le tracce asciutte." },
        { titolo: "Attaccati allo stampo", testo: "Sono stati sformati ancora caldi, oppure il cacao non copriva bene il fondo. Aspetta il raffreddamento completo e, se serve, passa la lama di un coltello a punta tonda lungo i bordi prima di piegare le pareti." }
      ]
    }
  ]
});

/* Sezione «Dolci chetogenici» e ricetta aggiunta dalla chat: torta di mandorle, cacao e yogurt greco */
(() => {
  const R = window.RICETTARIO;
  if (!R.categorie.some((c) => c.id === "dolci-keto")) {
    const i = R.categorie.findIndex((c) => c.id === "dolci-light");
    const j = i >= 0 ? i : R.categorie.findIndex((c) => c.id === "dolci");
    R.categorie.splice(j + 1, 0, { id: "dolci-keto", nome: "Dolci chetogenici" });
  }
})();

window.RICETTARIO.ricette.push({
  id: "torta-keto-mandorle-cacao-yogurt",
  titolo: "Torta chetogenica di mandorle, cacao e yogurt greco (friggitrice ad aria)",
  categoria: "dolci-keto",
  sottocategoria: "Torte",
  stampo: { forma: "tonda", diametro: 22 },
  nutrizione: {
    porzione: "Per fetta (circa 70 g)",
    peso: 69,
    valori: { energia: 200, grassi: 14.9, saturi: 3.7, carboidrati: 3.0, zuccheri: 2.0, polioli: 7.0, fibre: 3.3, proteine: 11.7, sale: 0.3 },
    nota: "Stima indicativa per la dose dello stampo da 22 cm divisa in 10 fette, calcolata sui valori medi degli ingredienti e su un calo di peso in cottura di circa il 10%. I valori per 100 g restano validi anche se cambi stampo. I carboidrati sono netti, cioè escludono fibre e polioli: l’eritritolo non viene metabolizzato. Le cifre dipendono soprattutto dalla farina di mandorle e dal cioccolato: con le etichette dei tuoi prodotti possono variare di qualche punto."
  },
  descrizione: "Adattamento della torta chetogenica cocco e cacao del dott. Lattuada: la farina di mandorle, integrata con un poco di proteine whey, prende il posto del cocco, lo yogurt greco quello della panna, e si aggiungono un poco di cioccolato fondente al 95% fuso e il lievito, che nell’originale mancano. Ne viene una torta umida e compatta al cacao e mandorla, alta circa 2,5 cm, simile a una caprese leggera, cotta in friggitrice ad aria nello stampo tondo di metallo da 22 cm (in alternativa, in forno statico) e conservabile in frigorifero per quattro o cinque giorni. Divisa in 10 fette, ciascuna ha circa 200 kcal, 3 g di carboidrati netti e 12 g di proteine (i valori completi sono nella scheda nutrizionale); la versione originale al cocco e panna arriva a circa 260 kcal e 19 g di grassi saturi a fetta.",
  tempi: { preparazione: "25 min + 30-35 min di cottura", riposo: "30 min per portare uova e yogurt a temperatura ambiente + 30 min nello stampo + almeno 1 ora di raffreddamento" },
  ingredienti: [
    { id: "mandorle", nome: "Farina di mandorle", q: 175, unita: "g", nota: "Meglio fine e di mandorle pelate: quella di mandorle con la buccia, più scura e grossolana, dà una torta più asciutta e rustica. Controlla l’etichetta, perché i carboidrati variano da circa 4 a 8 g per 100 g secondo la marca. Se ne hai di più, puoi usare 250 g di farina di mandorle, togliere la whey e portare l’eritritolo a 80 g: la torta viene un po’ più alta e più calorica, circa 230 kcal a fetta." },
    { id: "whey", nome: "Proteine whey in polvere, neutre", q: 30, unita: "g", nota: "Integrano la farina di mandorle mancante senza aggiungere carboidrati. Non vanno aumentate oltre la dose indicata: in quantità maggiore assorbono troppo liquido e, coagulando in cottura, rendono la torta gommosa. Meglio neutre, perché quelle aromatizzate contengono spesso sucralosio, che è preferibile non scaldare oltre i 120 °C, e meglio concentrate che isolate, che in forno danno una consistenza più elastica. Non sostituirle con farina di riso, Manitoba o latte in polvere: al loro posto porterebbero da 15 a oltre 20 g di carboidrati in più." },
    { id: "uovo", nome: "di taglia media, a temperatura ambiente", q: 4, unita: "uovo", intero: true, nota: "La farina di mandorle non contiene glutine e non assorbe molto liquido, sicché sono le proteine dell’uovo, insieme a quelle della whey, a reggere la struttura della torta mentre cresce." },
    { id: "yogurt", nome: "Yogurt greco intero (5% di grassi), bianco e senza zuccheri, per esempio Fage Total 5%", q: 200, unita: "g", nota: "Sostituisce la panna con circa un terzo delle calorie e compensa il liquido che la whey assorbe. Se in superficie c’è un po’ di siero, mescolalo allo yogurt invece di scartarlo: in questa torta l’umidità serve. Il magro va bene, ma rende la torta un poco più asciutta. Usalo a temperatura ambiente." },
    { id: "eritritolo", nome: "Eritritolo in cristalli finissimi o a velo", q: 70, unita: "g", nota: "Dolcifica circa il 70% dello zucchero e non apporta carboidrati utili né calorie. In cristalli finissimi si scioglie mentre monti le uova, quindi non serve frullarlo; quello in cristalli grossi, invece, va ridotto in polvere per un minuto nel macinacaffè. In questa torta non ricristallizza, perché l’acqua di uova e yogurt basta a tenerlo sciolto. Se usi un preparato di eritritolo e stevia, segui l’equivalenza indicata in etichetta." },
    { id: "cacao", nome: "Cacao amaro in polvere", q: 20, unita: "g" },
    { id: "cioccolato", nome: "Cioccolato fondente al 95%", q: 40, unita: "g", nota: "Si aggiunge fuso. Il burro di cacao, quasi metà del suo peso, avvolge le proteine di uova e whey e rende la mollica più tenera e meno elastica; raffreddandosi, dà alla fetta la consistenza umida e compatta di una caprese, e il sapore di cioccolato si fa più pieno di quello del solo cacao. Costa circa 24 kcal e meno di mezzo grammo di carboidrati a fetta. Non usare un fondente sotto l’85%: i carboidrati salirebbero in fretta, perché quel che manca al cacao è zucchero." },
    { id: "lievito", nome: "Lievito per dolci", q: 8, unita: "g", nota: "Circa mezza bustina da 15-16 g, che è dosata per 500 g di farina: pesalo sulla bilancia, oppure conta due cucchiaini rasi. Contiene un po’ di amido, circa 3 g di carboidrati in tutto, già compresi nella stima." },
    { id: "vaniglia", nome: "di estratto di vaniglia", q: 1, unita: "cucchiaino" },
    { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico" },
    { id: "stevia", nome: "di stevia liquida (facoltative)", q: 3, unita: "goccia", unitaPlurale: "gocce", intero: true, nota: "Solo per correggere la dolcezza dopo aver assaggiato l’impasto: abbondante, la stevia lascia un retrogusto amarognolo." }
  ],
  approfondimento: "La ricetta di partenza regge perché la «farina di cocco» che usa è, con ogni probabilità, il cocco rapè, cioè il cocco grattugiato essiccato: con la vera farina di cocco sgrassata, che assorbe quattro o cinque volte il proprio peso di liquidi, quelle dosi darebbero un blocco asciutto. Il cocco rapè, però, è grasso per oltre il 60%, e quel grasso è quasi tutto saturo; sommato alla panna, porta ogni fetta a circa 19 g di grassi saturi. La farina di mandorle ha quasi le stesse calorie e gli stessi carboidrati del cocco, ma un grasso in prevalenza monoinsaturo, perciò i saturi crollano senza che cambi il bilancio della chetosi. Il risparmio di calorie viene invece dallo yogurt greco, che dà umidità e morbidezza come la panna con circa un terzo dell’energia, e dalla whey, che prende il posto di una parte della farina di mandorle con circa un quarto delle sue calorie; l’acidità dello yogurt, inoltre, reagisce con il lievito e aiuta la torta a crescere. La whey, tuttavia, va dosata con misura: assorbe molto liquido e in cottura coagula, sicché oltre la dose indicata la torta diventerebbe gommosa. Per questo la ricetta non sostituisce grammo per grammo la farina mancante, ma mantiene uova e yogurt della dose piena e accetta una torta un po’ più bassa. Il cioccolato al 95% fuso compensa il difetto che la whey rischia di portare: il suo burro di cacao avvolge le proteine e ne limita l’effetto gommoso, e raffreddandosi dà alla fetta una consistenza umida e compatta, al prezzo di poche calorie e quasi nessun carboidrato in più. Poiché la farina di mandorle non contiene glutine, la struttura è affidata alle uova, montate all’inizio per incorporare aria, alle proteine della whey e al lievito. La cottura in friggitrice ad aria chiede alcune attenzioni che il forno non richiede. Il calore arriva soprattutto dall’alto, da una resistenza vicinissima e spinto da una ventola potente: la superficie si colora e si asciuga molto prima che il centro sia cotto, e le mandorle, ricche di grassi e proteine, scuriscono più in fretta di una farina comune. Da qui la temperatura di 145-150 °C, una decina di gradi sotto quella del forno, il foglio d’alluminio dopo 12-15 minuti e lo spazio libero attorno allo stampo, senza il quale l’aria non scalda i lati. Lo stampo di metallo è preferibile a una vaschetta di silicone, perché conduce meglio il calore e i bordi cuociono di pari passo con il centro; con uno strato di 2,5 cm, inoltre, la cottura è più breve che in una torta alta, e conviene fermarla presto, perché uno strato sottile passa in pochi minuti da morbido a secco.",
  procedimento: [
    {
      titolo: "Prima di cominciare",
      passi: [
        { titolo: "Ingredienti a temperatura ambiente", testo: "Almeno mezz’ora prima tira fuori dal frigorifero {uovo} e {yogurt} di yogurt greco. Le uova a temperatura ambiente si montano più in fretta e trattengono più aria; lo yogurt freddo, invece, raffredderebbe il composto e lo renderebbe più denso, e la torta crescerebbe meno." },
        { titolo: "Stampo", testo: "Usa lo stampo tondo di metallo antiaderente da 22 cm con il manico a filo. Ritaglia un disco di carta forno della misura del fondo e appoggialo dentro; ungi le pareti con un velo di burro invece di foderarle, perché sono antiaderenti e la carta che sporge potrebbe essere sollevata dalla ventola fino alla resistenza. Appoggia lo stampo vuoto nel cestello e controlla che tutto attorno resti qualche centimetro di spazio per l’aria; poi toglilo, perché durante il preriscaldamento si scalderebbe e l’impasto, versato in uno stampo rovente, comincerebbe a cuocere dai bordi prima di essere livellato." },
        { titolo: "Pesare tutto", testo: "Pesa tutti gli ingredienti e disponili a portata di mano. Prepara anche un foglio di alluminio un po’ più largo dello stampo: ti servirà a metà cottura, e conviene averlo già pronto per aprire il cestello il meno possibile." }
      ]
    },
    {
      titolo: "Impasto",
      passi: [
        { titolo: "Fondere il cioccolato", testo: "Spezzetta finemente {cioccolato} di cioccolato al 95% in una ciotolina e fondilo a bagnomaria, senza che la ciotola tocchi l’acqua, oppure nel microonde a bassa potenza, a intervalli di 20 secondi, mescolando ogni volta. Toglilo dal calore quando restano ancora due o tre pezzetti e mescola finché non si sciolgono anche quelli: così non si surriscalda. Lascialo da parte: mentre monti le uova si intiepidirà da solo." },
        { titolo: "Montare le uova", testo: "Rompi {uovo} in una ciotola capiente, aggiungi {eritritolo} di eritritolo, {sale} di sale e {vaniglia} di estratto di vaniglia e monta con le fruste elettriche a velocità media per 3-4 minuti, finché il composto non è chiaro, spumoso e più che raddoppiato di volume, e l’eritritolo non si sente più sotto le dita. È l’aria incorporata in questo passaggio, insieme al lievito, a dare leggerezza a una torta che non ha glutine." },
        { titolo: "Aggiungere lo yogurt", testo: "Unisci {yogurt} di yogurt greco e lavora con le fruste a velocità minima per pochi secondi, solo finché non è incorporato: insistere farebbe perdere l’aria appena montata." },
        { titolo: "Aggiungere il cioccolato", testo: "Tocca il cioccolato fuso: deve essere appena tiepido, poco più caldo della pelle. Se scotta ancora, aspetta qualche minuto, perché smonterebbe le uova; se invece ha cominciato a rapprendersi ai bordi, scaldalo per pochi secondi. Versalo a filo nella spuma, mescolando con la spatola dal basso verso l’alto, finché il composto non ha un colore uniforme. Se uova e yogurt fossero ancora freddi, il cioccolato si rapprenderebbe in scagliette invece di amalgamarsi: per questo devono essere a temperatura ambiente." },
        { titolo: "Preriscaldare la friggitrice", testo: "Accendi ora la friggitrice a 145-150 °C, vuota, e lasciala scaldare per 3-4 minuti, il tempo di preparare le polveri: quando l’impasto sarà pronto dovrà essere già calda, perché una volta unito il lievito, che comincia ad agire a contatto con lo yogurt, l’impasto va cotto subito." },
        { titolo: "Preparare le polveri", testo: "In un’altra ciotola versa {mandorle} di farina di mandorle e sbriciola con le dita gli eventuali grumi. Setacciaci sopra {whey} di proteine whey, {cacao} di cacao e {lievito} di lievito, poi mescola con un cucchiaio finché il colore non è uniforme. La farina di mandorle, grassa e umida, non passa bene dal setaccio: per questo si setacciano soltanto le altre polveri. Mescolare la whey a secco con le altre polveri, invece di versarla da sola nel liquido, evita che formi grumi gommosi." },
        { titolo: "Unire le polveri", testo: "Versa le polveri sulla spuma di uova in tre riprese, incorporandole ogni volta con una spatola, con movimenti ampi dal basso verso l’alto e ruotando la ciotola, finché non spariscono le tracce asciutte. L’impasto risulterà denso ma morbido, simile a una crema spessa: non deve colare, ma nemmeno restare compatto. Se ti sembra troppo sodo, perché la whey assorbe in fretta il liquido, aggiungi un cucchiaio di yogurt, senza lasciarlo riposare. Non mescolare più del necessario." },
        { titolo: "Assaggiare", testo: "Assaggia una punta d’impasto. Deve risultare un po’ più dolce di come vuoi la torta, perché in cottura l’amaro di cacao e cioccolato si fa più deciso e il freddo del frigorifero attenua la dolcezza. Se non basta, aggiungi {stevia} di stevia liquida e mescola con due passate di spatola." }
      ]
    },
    {
      titolo: "Cottura in friggitrice ad aria",
      passi: [
        { titolo: "Livellare e cuocere", testo: "Versa l’impasto nello stampo, livellalo con il dorso della spatola e batti lo stampo un paio di volte sul piano per far uscire le bolle più grosse. Mettilo nel cestello caldo e avvia la cottura a 145-150 °C, impostando il timer della friggitrice su 35 minuti: è il tempo totale, dall’inizio alla fine, e da qui in avanti tutti i tempi si contano da questo momento." },
        { titolo: "Al minuto 12-15: coprire con l’alluminio", testo: "Quando sul timer sono passati 12-15 minuti e la superficie ha preso colore, senza fermare la cottura, apri il cestello, abbassa il manico dello stampo verso l’esterno e copri la torta con il foglio di alluminio, ripiegandolo bene sotto il bordo perché la ventola non lo sollevi: un foglio libero può volare contro la resistenza. Lascia il manico fuori dal foglio, ti servirà per estrarre lo stampo. Richiudi in fretta: ogni apertura raffredda la camera di cottura." },
        { titolo: "Al minuto 25: prova dello stecchino", testo: "La torta resta coperta per altri 10-20 minuti circa, quindi la cottura dura 30-35 minuti in tutto, primi 12-15 compresi. Quando sul timer sono passati 25 minuti dall’inizio, cioè circa 10 minuti dopo averla coperta, fai la prima prova: infila uno stecchino di legno al centro, attraverso l’alluminio. La torta è cotta se lo stecchino esce con qualche briciola umida attaccata; se porta via impasto crudo e lucido, continua la cottura e ripeti la prova ogni 3-4 minuti; se il timer arriva a zero prima che la torta sia pronta, aggiungi 5 minuti, senza superare in tutto i 40. Con uno strato di 2,5 cm non aspettare che lo stecchino esca del tutto asciutto: la torta continua a cuocere nello stampo caldo, e pochi minuti in più bastano a renderla secca. Se alla fine la superficie ti sembra pallida, togli l’alluminio negli ultimi 3 minuti." },
        { titolo: "Cupola e crepe", testo: "È possibile che la torta si gonfi un po’ a cupola e si crepi in superficie, perché il calore dall’alto forma la crosta mentre l’interno sta ancora crescendo. Non è un difetto di cottura e si appiattisce in parte raffreddandosi. Se vuoi una superficie più regolare, la volta successiva cuoci a 140 °C e allunga di qualche minuto." },
        { titolo: "In alternativa, in forno", testo: "Se preferisci il forno, cuoci in forno statico preriscaldato a 160 °C, con la griglia a metà altezza, per 30-35 minuti in tutto, contati da quando inforni. Al minuto 20 guarda la superficie attraverso il vetro e, se è già scura, coprila con un foglio di alluminio appoggiato sopra; al minuto 25 fai la prima prova dello stecchino." }
      ]
    },
    {
      titolo: "Raffreddamento, taglio e conservazione",
      passi: [
        { titolo: "Riposo nello stampo", testo: "Estrai il cestello e solleva lo stampo per il manico, con una presina perché anche il filo è bollente; appoggialo su una griglia e lascia la torta nello stampo per almeno 30 minuti: lo stampo non si apre, quindi va capovolta, e da calda, senza glutine, si spezzerebbe. Quando lo stampo è appena tiepido passa la lama di un coltello a punta tonda lungo il bordo, capovolgi la torta su un piatto, togli il disco di carta e rigirala su un secondo piatto." },
        { titolo: "Raffreddamento completo", testo: "Lasciala raffreddare del tutto, per almeno un’ora, prima di tagliarla: da tiepida l’interno è ancora molle e le fette si sbriciolano. Il giorno dopo è ancora più buona, perché l’umidità si distribuisce in modo uniforme e il sapore di cacao e mandorla si fa più pieno." },
        { titolo: "Taglio", testo: "Taglia la torta in 10 fette con un coltello a lama lunga e liscia, pulendolo tra un taglio e l’altro. Le stime nutrizionali della descrizione si riferiscono a 10 fette nello stampo da 22 cm." },
        { titolo: "Conservazione", testo: "Contenendo uova e yogurt, va conservata in frigorifero, in un contenitore chiuso o avvolta nella pellicola: si mantiene per quattro o cinque giorni. Tirala fuori un quarto d’ora prima di mangiarla, perché fredda è più compatta e meno profumata. Si può anche congelare a fette separate da carta forno, per due mesi, e scongelarne una alla volta in frigorifero." }
      ]
    },
    {
      titolo: "Se qualcosa va storto",
      passi: [
        { titolo: "Superficie bruciata, centro crudo", testo: "La temperatura era troppo alta o l’alluminio è arrivato tardi. La volta dopo scendi a 140 °C e copri già dopo 10-12 minuti." },
        { titolo: "Torta gommosa o elastica", testo: "La whey era troppa, oppure era isolata invece che concentrata, o la torta è stata cotta troppo a lungo. Anche dimenticare il cioccolato, che con il suo burro di cacao ammorbidisce la mollica, la rende più elastica. Non superare la dose indicata, preferisci una whey concentrata e neutra e fermati alle prime briciole umide sullo stecchino." },
        { titolo: "Scagliette o puntini di cioccolato nell’impasto", testo: "Il cioccolato si è rappreso a contatto con un composto troppo freddo, oppure era esso stesso già freddo. In cottura le scagliette si sciolgono in parte e non compromettono la torta; la volta dopo usa uova e yogurt a temperatura ambiente e versa il cioccolato appena tiepido, non freddo." },
        { titolo: "Torta bassa e pesante", testo: "Le uova erano fredde o sono state montate poco, il cioccolato era troppo caldo e le ha smontate, oppure le polveri sono state incorporate mescolando troppo a lungo. Controlla anche che il lievito non sia scaduto." },
        { titolo: "Centro umido e colloso", testo: "La cottura è stata breve. La volta dopo prolunga di 3-5 minuti, sempre con l’alluminio sopra." },
        { titolo: "Torta asciutta e sabbiosa", testo: "È stata cotta troppo, oppure la farina di mandorle era grossolana o con la buccia. Con questo spessore bastano pochi minuti di troppo: anticipa la prova dello stecchino e prova con una farina più fine, o con lo yogurt intero se hai usato il magro." },
        { titolo: "Poco dolce o retrogusto fresco", testo: "Il primo caso si corregge aumentando l’eritritolo fino a 90 g, oppure con qualche goccia di stevia in più. La sensazione di fresco in bocca è tipica dell’eritritolo: sostituirne 15 g con qualche goccia di stevia la attenua." }
      ]
    }
  ]
});

/* Ricetta aggiunta dalla chat: nuvola chetogenica al cioccolato */
window.RICETTARIO.ricette.push({
  id: "nuvola-keto-cioccolato",
  nutrizione: {
    porzione: "Per porzione",
    peso: 119,
    valori: { energia: 185, grassi: 12.4, saturi: 4.2, carboidrati: 3.4, zuccheri: 2.3, fibre: 2.7, proteine: 14.4, sale: 0.7, polioli: 15.0 },
    nota: "Stima indicativa per una delle 2 porzioni, calcolata sui valori medi degli ingredienti e su un calo di peso in cottura di circa il 15%. I carboidrati sono netti, cioè escludono fibre e polioli: l’eritritolo non viene metabolizzato."
  },
  titolo: "Nuvola chetogenica al cioccolato",
  categoria: "dolci-keto",
  sottocategoria: "Nuvole e soufflé",
  porzioni: { n: 2, nome: "porzioni" },
  descrizione: "Adattamento della nuvola cheto del dott. Lattuada: albumi montati a neve con un poco di farina di mandorle e pezzetti di cioccolato al 90%, cotti in forno ventilato per meno di 20 minuti. Fuori è dorata, dentro soffice come un soufflé. Rispetto all’originale, il cioccolato al 90% sostituisce le gocce da pasticceria, che da sole porterebbero circa 15 g di carboidrati, e l’eritritolo a velo affianca la stevia per rendere la schiuma più stabile. È un dolce da mangiare in giornata, meglio tiepido: non si conserva per più giorni. Ogni porzione ha circa 185 kcal, 3 g di carboidrati netti, 12 g di grassi (di cui circa 4 g saturi) e 14 g di proteine (stima indicativa).",
  tempi: { preparazione: "20 min + 15-18 min di cottura", riposo: "30 min per portare l’albume a temperatura ambiente + 5 min dopo la cottura" },
  ingredienti: [
    { id: "albume", nome: "Albume pastorizzato in brick, a temperatura ambiente", q: 200, unita: "g", nota: "Il brick permette di pesare esattamente la dose senza avanzi. In alternativa servono gli albumi di 6 uova medie, circa 33 g ciascuno, e restano 6 tuorli da usare altrove; separali con cura, perché anche una traccia di tuorlo, essendo grassa, impedisce agli albumi di montare." },
    { id: "eritritolo", nome: "Eritritolo a velo", q: 30, unita: "g", nota: "Non è nella ricetta originale, che usa solo gocce di stevia. Si scioglie nel velo d’acqua che avvolge le bolle d’aria e lo rende più denso, facendo in parte il lavoro dello zucchero in una meringa: la schiuma regge meglio l’aggiunta della farina e la nuvola si abbassa meno dopo la cottura. Se lo hai in cristalli, frullalo per un minuto." },
    { id: "stevia", nome: "di stevia liquida (facoltative)", q: 5, unita: "goccia", unitaPlurale: "gocce", intero: true, nota: "Servono solo a regolare la dolcezza: con l’eritritolo ne bastano poche, invece delle 20 della ricetta originale, ed è meglio così, perché la stevia abbondante lascia un retrogusto amarognolo." },
    { id: "mandorle", nome: "Farina di mandorle fine", q: 20, unita: "g" },
    { id: "cioccolato", nome: "Cioccolato fondente al 90%, tritato a pezzetti", q: 25, unita: "g", nota: "Sostituisce le gocce di cioccolato fondente della ricetta originale: quelle da pasticceria hanno di solito il 45-55% di cacao e sono zuccherate per circa metà del peso, sicché 25 g porterebbero da soli circa 15 g di carboidrati, metà della quota di una giornata chetogenica. Con il 90% scendono a circa 3,5 g." },
    { id: "vaniglia", nome: "di estratto di vaniglia", q: 1, unita: "cucchiaino" },
    { id: "limone", nome: "di succo di limone", q: 5, unita: "goccia", unitaPlurale: "gocce", intero: true, nota: "L’acidità rende più resistenti le proteine dell’albume, che montano in una schiuma più stabile e meno incline a smontarsi." },
    { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico" }
  ],
  approfondimento: "Una nuvola è una schiuma di albumi solidificata dal calore: le proteine, sbattute, si dispongono attorno alle bolle d’aria e in forno coagulano, fissandole. In una meringa classica lo zucchero rende stabile questa schiuma, perché sciogliendosi nel sottile velo d’acqua fra una bolla e l’altra lo addensa e ne rallenta lo scolo; la ricetta originale, dolcificata solo con poche gocce di stevia, ne è priva, ed è per questo che una nuvola senza zucchero si abbassa e diventa gommosa nel giro di qualche ora. Le modifiche servono a compensare almeno in parte questa mancanza: il pizzico di sale e le gocce di limone irrobustiscono le proteine, l’eritritolo a velo, aggiunto a poco a poco come lo zucchero di una meringa, addensa il velo d’acqua, e l’albume a temperatura ambiente monta più in fretta e più in volume. Il limite, tuttavia, resta: senza zucchero la nuvola è stabile per poche ore, non per giorni, e va considerata un dolce da preparare al momento. Il cambiamento più importante non riguarda però la consistenza ma la chetosi: le gocce di cioccolato da pasticceria, zuccherate, sono l’unico ingrediente della ricetta originale incompatibile con un limite di 30 g di carboidrati, e il cioccolato al 90% le sostituisce con lo stesso peso e circa un quarto dei carboidrati. Il forno ventilato a temperatura alta e la cottura breve servono a fissare in fretta la superficie, che si dora e trattiene il vapore, lasciando l’interno umido e soffice come quello di un soufflé.",
  procedimento: [
    {
      titolo: "Prima di cominciare",
      passi: [
        { titolo: "Albume a temperatura ambiente", testo: "Almeno mezz’ora prima tira fuori dal frigorifero {albume} di albume. Freddo monta più lentamente e in un volume minore." },
        { titolo: "Forno e teglia", testo: "Accendi subito il forno ventilato a 180 °C, perché la schiuma pronta non può aspettare che si scaldi: ogni minuto di attesa le fa perdere aria. Fodera una teglia con carta forno." },
        { titolo: "Ciotola pulita", testo: "Usa una ciotola di vetro o di acciaio ben pulita e asciutta, e passa sul fondo e sulle fruste un pezzetto di carta da cucina inumidito con qualche goccia di limone: anche un velo di grasso impedisce agli albumi di montare. Evita le ciotole di plastica, che trattengono facilmente tracce di unto." },
        { titolo: "Cioccolato", testo: "Trita {cioccolato} di cioccolato al 90% al coltello in pezzetti grandi come gocce di cioccolato, scartando la polvere più fine, che colorerebbe e appesantirebbe la schiuma. Mettili in una ciotolina, aggiungi un cucchiaino della farina di mandorle e mescola: la farina li avvolge e li aiuta a restare sospesi invece di scendere sul fondo. Tieni la ciotolina in frigorifero finché non servono, così non si sciolgono a contatto con le mani." }
      ]
    },
    {
      titolo: "La schiuma",
      passi: [
        { titolo: "Avviare la montatura", testo: "Versa l’albume nella ciotola con {sale} di sale e {limone} di succo di limone e monta con le fruste elettriche a velocità media per uno o due minuti, finché non diventa una schiuma bianca, fitta e opaca, senza più liquido sul fondo." },
        { titolo: "Aggiungere l’eritritolo", testo: "Porta le fruste alla velocità massima e aggiungi {eritritolo} di eritritolo a velo un cucchiaio alla volta, aspettando qualche secondo tra un’aggiunta e l’altra, nell’arco di circa un minuto. Versato tutto insieme sgonfierebbe la schiuma. Unisci poi {vaniglia} di estratto di vaniglia e, se vuoi, {stevia} di stevia." },
        { titolo: "Neve ferma", testo: "Continua a montare per altri due o tre minuti, finché gli albumi non sono lucidi e sodi: sollevando le fruste devono formare punte dritte che non si piegano, e la ciotola capovolta non deve lasciar scivolare la schiuma. Fermati appena ci arrivi, perché montati oltre diventano granulosi e, paradossalmente, si smontano più in fretta." }
      ]
    },
    {
      titolo: "Impasto e formatura",
      passi: [
        { titolo: "Incorporare la farina", testo: "Setaccia il resto della farina di mandorle sopra la schiuma in due riprese e incorporala ogni volta con una spatola, con pochi movimenti ampi dal basso verso l’alto, ruotando la ciotola di un quarto di giro a ogni passata. Fermati appena non vedi più tracce di farina: ogni passata in più fa uscire aria." },
        { titolo: "Aggiungere il cioccolato", testo: "Unisci i pezzetti di cioccolato freddi con tre o quattro passate di spatola, sempre dal basso verso l’alto." },
        { titolo: "Formare la nuvola", testo: "Con la spatola trasferisci la schiuma sulla teglia e forma una sola nuvola larga circa 20 cm e alta 3-4 cm, oppure 6 nuvolette con un cucchiaio grande, ben distanziate. Muovi la superficie con il dorso del cucchiaio in onde e punte: le creste si doreranno più delle valli, ed è l’aspetto tipico di questo dolce. Inforna subito." }
      ]
    },
    {
      titolo: "Cottura e servizio",
      passi: [
        { titolo: "Cottura", testo: "Cuoci a 180 °C ventilato per 15-18 minuti la nuvola grande, oppure 10-12 minuti le nuvolette, senza aprire il forno nei primi 10 minuti: un colpo d’aria fredda la farebbe sgonfiare. È pronta quando la superficie è dorata e, toccata leggermente, risulta asciutta e un po’ elastica. Se le punte scuriscono troppo prima del tempo, abbassa a 170 °C." },
        { titolo: "Riposo", testo: "Spegni il forno, lascia la teglia sul piano per 5 minuti, poi stacca la nuvola dalla carta con una spatola larga e trasferiscila sul piatto. Si abbassa un poco raffreddandosi: è normale." },
        { titolo: "Servizio", testo: "Dividila in {porzioni} porzioni e servila tiepida o appena fredda, quando l’interno è più soffice e il cioccolato ancora morbido. È ottima anche con un cucchiaio di yogurt greco intero a parte, che aggiunge circa 15 kcal e un grammo scarso di carboidrati." },
        { titolo: "Conservazione", testo: "Dà il meglio entro un paio d’ore dalla cottura. Se ne avanza, tienila a temperatura ambiente sotto una campana o in un contenitore chiuso e mangiala in giornata: in frigorifero assorbe umidità e diventa gommosa. Per ravvivarla, passala 3 minuti in friggitrice o in forno a 150 °C." }
      ]
    },
    {
      titolo: "Se qualcosa va storto",
      passi: [
        { titolo: "Gli albumi non montano", testo: "Nella ciotola c’era una traccia di grasso o di tuorlo, oppure l’albume era freddo. Ricomincia con una ciotola pulita come indicato e albume a temperatura ambiente." },
        { titolo: "La schiuma si smonta aggiungendo la farina", testo: "Gli albumi non erano abbastanza fermi, oppure la farina è stata mescolata troppo a lungo. La volta dopo verifica le punte dritte prima di proseguire e incorpora la farina con il minimo di passate." },
        { titolo: "Il cioccolato è sceso sul fondo", testo: "I pezzetti erano troppo grandi o non infarinati. Tritali più fini, senza arrivare alla polvere, e passali nella farina di mandorle." },
        { titolo: "Nuvola bassa e gommosa", testo: "Di solito la cottura è stata troppo breve, o il forno è stato aperto presto, oppure è stata conservata in frigorifero. Cuocila finché la superficie non è asciutta e mangiala in giornata." },
        { titolo: "Retrogusto fresco o amarognolo", testo: "Il fresco è tipico dell’eritritolo, l’amarognolo della stevia: sposta l’equilibrio fra i due, per esempio 20 g di eritritolo e qualche goccia di stevia in più, oppure il contrario." }
      ]
    }
  ]
});

/* Ricetta aggiunta dalla chat: patate al forno croccanti (da un'idea di @mik.lore, rivista) */
window.RICETTARIO.ricette.push({
  id: "patate-al-forno-croccanti",
  titolo: "Patate al forno croccanti fuori e morbide dentro",
  categoria: "contorni",
  sottocategoria: "Patate",
  porzioni: { n: 10, nome: "etti di patate" },
  descrizione: "Cubetti di patata sbollentati in acqua salata con un pizzico di bicarbonato, scossi nell’olio finché gli spigoli si sfrangiano e poi arrostiti su una teglia già rovente, senza carta forno, con aglio in camicia, parmigiano e un sale aromatizzato al rosmarino e alla salvia aggiunti solo alla fine. Ne risulta una crosta spessa, ruvida e dorata su più lati, attorno a un interno compatto e cremoso. Rielaborazione della ricetta pubblicata su Instagram da mik.lore, con la cottura alternativa in friggitrice ad aria.",
  tempi: { preparazione: "20 min + 45 min di cottura in forno (oppure 2 giri da 20 min in friggitrice ad aria)" },
  ingredienti: [
    { id: "patate", nome: "Patate a pasta gialla, peso da sbucciate", q: 1000, unita: "g", nota: "Comprane circa 1,1-1,2 kg, perché buccia e scarti pesano un 10-15%. Le varietà a pasta gialla tengono bene la forma durante la sbollentatura; quelle farinose, a pasta bianca, danno un interno più soffice e una crosta ancora più ruvida, ma si sfaldano prima: in quel caso togli un minuto alla bollitura." },
    { id: "sale_acqua", nome: "Sale grosso per l’acqua di cottura", q: 25, unita: "g", nota: "Circa 10 g per litro d’acqua: le patate si insaporiscono fino al centro, cosa che il sale aggiunto alla fine non può fare." },
    { id: "bicarbonato", nome: "di bicarbonato di sodio", q: 0.5, unita: "cucchiaino", nota: "Facoltativo ma decisivo per la crosta. Non superare la dose: in eccesso lascia un retrogusto saponoso e fa disfare i cubetti." },
    { id: "olio", nome: "Olio extravergine d’oliva", q: 60, unita: "g", nota: "Sono circa 4 cucchiai e mezzo, cioè il «tanto» della ricetta originale tradotto in una dose: un terzo va a scaldarsi nella teglia, il resto serve a condire le patate." },
    { id: "aglio", nome: "d’aglio, con la buccia", q: 3, unita: "spicchio", unitaPlurale: "spicchi", intero: true },
    { id: "rosmarino", nome: "di rosmarino fresco", q: 2, unita: "rametto", unitaPlurale: "rametti", intero: true },
    { id: "salvia", nome: "di salvia fresca", q: 6, unita: "foglia", unitaPlurale: "foglie", intero: true },
    { id: "sale_fino", nome: "di sale fino per il sale aromatizzato", q: 0.5, unita: "cucchiaino", nota: "Poco, perché le patate sono già salate dall’acqua di cottura e il parmigiano ne aggiunge altro. Se hai un sale aromatizzato pronto, usane la stessa quantità al posto di sale, rosmarino e salvia." },
    { id: "pepe", nome: "di pepe nero macinato al momento", q: 0.5, unita: "cucchiaino" },
    { id: "parmigiano", nome: "Parmigiano Reggiano grattugiato", q: 40, unita: "g", nota: "Grattugiato fine, così fonde in pochi minuti e forma una crosticina invece di grumi bruciati." }
  ],
  derivati: [
    { id: "olio_teglia", unita: "g", prefisso: "circa", calcola: (m) => m.olio.q / 3 },
    { id: "olio_condimento", unita: "g", prefisso: "circa", calcola: (m) => (m.olio.q * 2) / 3 }
  ],
  nutrizione: {
    porzione: "Per 100 g di patate cotte",
    valori: { energia: 195, grassi: 9.5, saturi: 2.1, carboidrati: 21.6, zuccheri: 1.1, fibre: 2.1, proteine: 4.4, sale: 0.8 },
    nota: "Stima indicativa per 100 g di patate cotte, calcolata sulle patate pesate da sbucciate, su tutto l’olio della ricetta (in realtà una parte resta nella teglia), sul sale assorbito dall’acqua di cottura e su un calo di peso in cottura di circa un terzo."
  },
  approfondimento: "La crosta di una patata arrosto è amido: se in superficie ce n’è poco, l’esterno si limita a colorirsi e resta liscio e coriaceo; se ce n’è molto, gelatinizzato e poi disidratato, forma uno strato spesso e friabile. Ogni passaggio serve ad aumentarlo. La partenza in acqua fredda porta il calore al centro gradualmente, sicché il cubetto cuoce in modo uniforme invece di sfaldarsi fuori mentre dentro è ancora crudo. Il bicarbonato rende l’acqua leggermente alcalina, e in un ambiente alcalino la pectina che tiene insieme le cellule della patata si scioglie più in fretta: la superficie si ammorbidisce mentre l’interno resta sodo. Scuotendo poi i cubetti nell’olio, quello strato esterno si sfrangia in una pastella di amido e grasso che, in forno, frigge letteralmente sulla patata. La teglia già rovente e la mancanza di carta forno fanno il resto, perché il metallo caldo cede calore per contatto e avvia subito la doratura sul fondo; per la stessa ragione le patate vanno lasciate in pace per i primi venti minuti, finché la crosta non si stacca da sola. Le erbe tritate e il parmigiano entrano solo alla fine, perché quaranta minuti a 220 °C li brucerebbero rendendoli amari.",
  procedimento: [
    {
      titolo: "Preparazione",
      passi: [
        { titolo: "Forno e teglia", testo: "Sposta la griglia sul secondo livello dal basso, dove il fondo della teglia riceve più calore e le patate si dorano anche sotto. Versa {olio_teglia} di olio in una teglia di metallo, non di vetro né di ceramica, che si scaldano lentamente e non formano crosta. Per un chilo di patate serve una teglia di circa 30 × 40 cm, perché i cubetti devono stare in un solo strato senza toccarsi; se non ce l’hai, usane due. Inforna la teglia vuota con l’olio e accendi il forno statico a 220 °C: si scalderà insieme al forno mentre prepari le patate." },
        { titolo: "Taglio", testo: "Sbuccia {patate} di patate ed elimina con cura le parti verdi e gli eventuali germogli, che contengono solanina, una sostanza amara e, in quantità, tossica. Taglia le patate a cubetti di circa 2,5 cm di lato, il più possibile uguali, perché cuociano tutti nello stesso tempo. Non metterle in ammollo e non sciacquarle: l’amido in superficie è proprio quello che ti serve." },
        { titolo: "Sale aromatizzato", testo: "Stacca gli aghi da {rosmarino} di rosmarino e tritali finissimi insieme a {salvia} di salvia, poi mescolali con {sale_fino} di sale fino e {pepe} di pepe. Tieni da parte questo sale aromatizzato: andrà sulle patate solo a fine cottura." }
      ]
    },
    {
      titolo: "Sbollentatura",
      passi: [
        { titolo: "Acqua fredda", testo: "Metti i cubetti in una pentola ampia e coprili con acqua fredda che li superi di almeno tre dita, circa 2,5 litri per un chilo di patate. Aggiungi {sale_acqua} di sale grosso e {bicarbonato} di bicarbonato e mescola." },
        { titolo: "Cottura", testo: "Porta a bollore a fiamma alta, poi abbassa quanto basta per un bollore vivace ma non tumultuoso, che sbatterebbe i cubetti l’uno contro l’altro. Calcola 7-8 minuti dalla ripresa del bollore. Le patate sono pronte quando gli spigoli appaiono appena smussati e la punta di un coltello entra senza sforzo nei primi millimetri ma trova ancora resistenza al centro: devono essere cotte fuori e crude dentro, perché finiranno di cuocere in forno." },
        { titolo: "Asciugatura", testo: "Scolale con delicatezza e lasciale nello scolapasta per 2-3 minuti, finché smettono di fumare vistosamente. Poi rimettile nella pentola vuota, ancora calda e fuori dal fuoco, per un altro minuto: l’umidità superficiale evapora. È un passaggio importante, perché in forno l’acqua rimasta sulla superficie dovrebbe evaporare prima che la doratura possa cominciare." }
      ]
    },
    {
      titolo: "Condimento",
      passi: [
        { titolo: "Scuotere le patate", testo: "Versa {olio_condimento} di olio sulle patate nella pentola, chiudi con il coperchio e scuoti energicamente per 10-15 secondi, tenendo fermo il coperchio con un canovaccio. In alternativa mescola con vigore con un cucchiaio di legno. Gli spigoli si sfrangeranno e ogni cubetto risulterà avvolto da una pastella densa e opaca di amido e olio: non è un errore, è la futura crosta. Non salare a questo punto: l’acqua di cottura ha già insaporito le patate." }
      ]
    },
    {
      titolo: "Cottura in forno",
      passi: [
        { titolo: "Teglia rovente", testo: "Quando il forno è a 220 °C da almeno 5 minuti, estrai la teglia con i guanti e appoggiala su un piano resistente al calore. Rovescia le patate nell’olio caldo, che deve sfrigolare, raschiando dalla pentola anche la pastella rimasta, e distribuiscile subito in un solo strato, distanziate, con una faccia piatta a contatto con il fondo. Niente carta forno: è il contatto diretto con il metallo rovente a formare la crosta sul fondo, mentre la teglia calda e l’olio impediscono alle patate di attaccarsi." },
        { titolo: "Prima fase", testo: "Inforna per 20 minuti senza aprire e senza muovere le patate. In questo tempo il fondo dei cubetti forma una crosta che, una volta pronta, si stacca da sola; mosse prima, invece, le patate si attaccano e si rompono." },
        { titolo: "Girare e aggiungere l’aglio", testo: "Estrai la teglia e gira le patate con una spatola di metallo sottile, facendola scorrere raso sul fondo perché la crosta venga via insieme alla patata invece di restare attaccata. Aggiungi {aglio} d’aglio, schiacciati appena con il palmo della mano ma lasciati nella loro buccia, che li protegge dal bruciare. Inforna per altri 15 minuti." },
        { titolo: "Finitura", testo: "Gira di nuovo le patate, cospargile in modo uniforme con {parmigiano} di parmigiano e con il sale aromatizzato e inforna per 7-10 minuti, finché il formaggio non è fuso e dorato e i cubetti non appaiono ben coloriti e croccanti su più lati. Se a questo punto sono ancora chiare, prolunga di qualche minuto, oppure accendi il grill per 2-3 minuti senza allontanarti, perché il parmigiano passa in fretta da dorato a bruciato." },
        { titolo: "Servizio", testo: "Assaggia una patata e aggiungi sale solo se serve, ricordando che l’acqua di cottura, il parmigiano e il sale aromatizzato ne hanno già portato a sufficienza. Servi subito: la croccantezza dura 10-15 minuti, poi il vapore che sale dall’interno ammorbidisce la crosta. L’aglio, diventato dolce e cremoso, si spreme dalla buccia direttamente sulle patate." },
        { titolo: "Con un forno diverso", testo: "In forno ventilato usa 200 °C e gli stessi tempi, controllando la doratura dal trentesimo minuto, perché la ventilazione colorisce prima. Se preferisci restare sui 200 °C statici della ricetta originale, allunga la cottura di 5-10 minuti: le patate verranno comunque buone, ma con una crosta un po’ meno spessa." }
      ]
    },
    {
      titolo: "In alternativa, cottura in friggitrice ad aria",
      passi: [
        { titolo: "Preparazione", testo: "Segui i passaggi di taglio, sale aromatizzato, sbollentatura e asciugatura come sopra. Al momento di condire, però, versa nella pentola tutto l’olio, cioè {olio}, perché non c’è una teglia da scaldare, e scuoti allo stesso modo." },
        { titolo: "Cottura", testo: "Preriscalda la friggitrice a 200 °C per 3 minuti. Disponi le patate nel cestello, senza carta forno, in uno strato che non superi la metà dell’altezza: con un chilo di patate servono di solito due giri. Cuoci per 18-22 minuti, scuotendo il cestello ogni 6-7 minuti, e aggiungi l’aglio alla prima scossa." },
        { titolo: "Finitura", testo: "Quando le patate sono dorate, versale in una ciotola calda, condiscile con la parte di parmigiano e di sale aromatizzato che spetta a quel giro, mescola e rimettile nel cestello per 2 minuti, quanto basta a fondere il formaggio: cosparso direttamente nel cestello, il parmigiano verrebbe sollevato e disperso dalla ventola. Se hai cotto in due giri, alla fine rimetti tutte le patate insieme nel cestello per 2 minuti, così da servirle ugualmente calde e croccanti." }
      ]
    },
    {
      titolo: "Se qualcosa va storto",
      passi: [
        { titolo: "Si attaccano alla teglia", testo: "La teglia non era abbastanza calda, le patate sono state girate prima che la crosta si formasse oppure la teglia ha un rivestimento rovinato. Aspetta qualche minuto in più prima di girarle: una crosta pronta si stacca quasi da sola." },
        { titolo: "Pallide e molli", testo: "Di solito la teglia era troppo affollata, e le patate hanno cotto nel loro vapore invece di arrostire, oppure non erano state asciugate bene dopo la sbollentatura, o ancora il forno non era a temperatura. Distanziale, usa due teglie se serve e non saltare il minuto nella pentola calda." },
        { titolo: "Si sfaldano o diventano purè", testo: "Sono state sbollentate troppo a lungo, a un bollore troppo violento o con più bicarbonato del dovuto, oppure si trattava di patate molto farinose. La volta successiva riduci la bollitura di un minuto e controllale spesso con il coltello." },
        { titolo: "Parmigiano o erbe bruciati", testo: "Sono stati aggiunti troppo presto, oppure la teglia era troppo vicina alla resistenza superiore. Uniscili solo negli ultimi 7-10 minuti e tieni la griglia nella metà bassa del forno." }
      ]
    },
    {
      titolo: "Conservazione",
      passi: [
        { titolo: "Avanzi", testo: "Conserva le patate avanzate in frigorifero, in un contenitore chiuso, per non più di due giorni. Per renderle di nuovo croccanti ripassale in friggitrice ad aria a 200 °C per 4-5 minuti, oppure in forno a 220 °C per 8-10 minuti su una teglia già calda; evita il microonde, che le scalda ma le rende molli." }
      ]
    }
  ]
});

/* Ricetta aggiunta dalla chat: medaglioni di patate croccanti (da un'idea di @mik.lore, rivista) */
window.RICETTARIO.ricette.push({
  id: "medaglioni-patate-croccanti",
  titolo: "Medaglioni di patate croccanti al pecorino e burro alla salvia",
  categoria: "contorni",
  sottocategoria: "Patate",
  porzioni: { n: 12, nome: "medaglioni" },
  descrizione: "Dischi sottili di patate grattugiate, strizzate a fondo e legate soltanto dal loro amido, recuperato dall’acqua di strizzatura, e dal pecorino; il condimento è un burro nocciola profumato di salvia e rosmarino. Si cuociono su una teglia già rovente e si girano a metà, così da risultare dorati e croccanti su entrambe le facce, con il centro appena morbido. Con la dose base se ne ottengono 12, da 8 cm di diametro, sufficienti come contorno per 3 persone. Rielaborazione della ricetta pubblicata su Instagram da mik.lore, con la cottura alternativa in friggitrice ad aria.",
  tempi: { preparazione: "30 min + 25 min di cottura in forno (oppure 2 giri da 15 min in friggitrice ad aria)" },
  ingredienti: [
    { id: "patate", nome: "Patate, peso da sbucciate", q: 400, unita: "g", nota: "Meglio farinose, a pasta bianca, che liberano più amido e legano meglio; vanno bene anche quelle a pasta gialla. Comprane circa 450 g per tener conto degli scarti." },
    { id: "burro", nome: "Burro", q: 30, unita: "g", nota: "Va portato a burro nocciola: cuocendolo finché la schiuma si placa, l’acqua che contiene evapora, e un grasso senza acqua rende i medaglioni più croccanti, oltre a dar loro un profumo tostato." },
    { id: "salvia", nome: "di salvia fresca", q: 4, unita: "foglia", unitaPlurale: "foglie", intero: true },
    { id: "rosmarino", nome: "di rosmarino fresco", q: 1, unita: "rametto", unitaPlurale: "rametti", intero: true },
    { id: "pecorino", nome: "Pecorino romano grattugiato fine", q: 50, unita: "g", nota: "Oltre a dare sapore funziona da legante: fondendo tiene insieme i fili di patata e in superficie forma una crosticina. Se lo preferisci più delicato, puoi sostituirlo in parte con parmigiano." },
    { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico", nota: "Solo un pizzico: il pecorino è molto sapido e porta già quasi tutto il sale necessario." },
    { id: "pepe", nome: "di pepe nero macinato al momento", q: 0.5, unita: "cucchiaino" },
    { id: "olio", nome: "Olio extravergine d’oliva per spennellare", q: 15, unita: "g", nota: "Circa un cucchiaio: sostituisce lo spruzzo d’olio della ricetta originale, ma va steso su entrambe le facce, perché è il grasso a contatto con il calore a rendere croccante la superficie." }
  ],
  nutrizione: {
    porzione: "Per medaglione",
    peso: 24,
    valori: { energia: 72, grassi: 4.5, saturi: 2.2, carboidrati: 5.3, zuccheri: 0.3, fibre: 0.5, proteine: 1.9, sale: 0.2 },
    nota: "Stima indicativa per medaglione cotto, calcolata sulle patate pesate da sbucciate e su un calo di peso, fra strizzatura e cottura, di circa un quarto."
  },
  approfondimento: "Questi medaglioni non contengono né uova né farina, quindi a tenerli insieme sono soltanto l’amido delle patate e il pecorino fuso; e la croccantezza, a sua volta, dipende quasi interamente da quanta acqua si riesce a eliminare prima e durante la cottura. Per questo la patata grattugiata si strizza in un canovaccio, con molta più forza di quanto permetterebbero le mani, e dal liquido raccolto si recupera l’amido che si deposita sul fondo, restituendolo all’impasto come legante naturale. Per la stessa ragione il burro si porta a nocciola: il burro crudo contiene circa il 15% di acqua, che in forno produrrebbe vapore e ammorbidirebbe i dischi. Lo spessore conta più della temperatura: un disco di mezzo centimetro si asciuga e si dora fino al centro, mentre uno di un centimetro resta morbido anche dopo un’ora, ed è la causa più comune di medaglioni che non diventano croccanti. La teglia già rovente, infine, avvia subito la doratura del fondo, e girarli a metà cottura dà a entrambe le facce lo stesso contatto con il metallo caldo.",
  procedimento: [
    {
      titolo: "Preparazione",
      passi: [
        { titolo: "Forno e teglia", testo: "Sposta la griglia sul secondo livello dal basso, appoggiaci sopra una teglia di metallo vuota e accendi il forno statico a 220 °C: la teglia si scalderà insieme al forno. Ritaglia un foglio di carta forno della stessa misura della teglia, su cui formerai i medaglioni." },
        { titolo: "Burro nocciola alle erbe", testo: "In un pentolino fai sciogliere {burro} di burro a fiamma medio-bassa con {salvia} di salvia e {rosmarino} di rosmarino. Il burro prima schiumerà e crepiterà, mentre l’acqua evapora; dopo 3-4 minuti il crepitio si attenua, la schiuma si placa e sul fondo compaiono puntini color nocciola, con un profumo tostato. A quel punto togli subito dal fuoco, perché da nocciola a bruciato passa meno di un minuto. Estrai le erbe, che saranno diventate croccanti: sbriciola la salvia e trita finemente gli aghi di rosmarino, poi rimettili nel burro e lascialo intiepidire." }
      ]
    },
    {
      titolo: "Patate",
      passi: [
        { titolo: "Grattugiare", testo: "Sbuccia {patate} di patate e grattugiale con i fori grossi della grattugia, o con il disco a fili del robot, su un canovaccio pulito steso dentro una ciotola. Lavora senza pause: la patata grattugiata a contatto con l’aria ingrigisce in pochi minuti." },
        { titolo: "Strizzare", testo: "Chiudi il canovaccio a fagotto e torcilo con forza sopra la ciotola, stringendo a più riprese finché non esce quasi più liquido: dovresti ricavarne circa un quarto del peso delle patate, cioè quasi mezzo bicchiere per la dose base. Non risparmiare la forza: ogni cucchiaio d’acqua rimasto è vapore che in forno ostacola la croccantezza." },
        { titolo: "Recuperare l’amido", testo: "Lascia riposare il liquido nella ciotola per 3-4 minuti: sul fondo si deposita uno strato bianco e compatto di amido. Versa via con delicatezza l’acqua torbida in superficie, tenendo l’amido, e rovescia sopra le patate strizzate." }
      ]
    },
    {
      titolo: "Impasto e formatura",
      passi: [
        { titolo: "Condire", testo: "Unisci alle patate e all’amido il burro con le erbe, {pecorino} di pecorino, {sale} di sale e {pepe} di pepe. Mescola con le mani, sciogliendo eventuali grumi d’amido, finché ogni filo di patata non è lucido e ben condito." },
        { titolo: "Formare i medaglioni", testo: "Appoggia un coppapasta da 8 cm sulla carta forno, riempilo con una cucchiaiata abbondante d’impasto, circa un dodicesimo del totale, e premilo con il dorso del cucchiaio fino a uno spessore di circa mezzo centimetro, pressando bene ai bordi perché non si sfrangino in cottura. Sfila il coppapasta e ripeti, distanziando i medaglioni di un paio di centimetri: ne otterrai {porzioni}. Se non hai un coppapasta, forma delle palline e schiacciale sulla carta con il fondo di un bicchiere unto d’olio, oppure usa come stampo il bordo di un barattolo senza fondo o di una scatoletta pulita." },
        { titolo: "Ungere", testo: "Spennella la superficie dei medaglioni con metà di {olio} d’olio, senza dimenticare i bordi, che sono la parte più croccante." }
      ]
    },
    {
      titolo: "Cottura in forno",
      passi: [
        { titolo: "Prima faccia", testo: "Quando il forno è a temperatura da almeno 5 minuti, estrai la teglia rovente con i guanti, fai scivolare sopra la carta forno con i medaglioni, tirandola per un lembo, e inforna subito. Cuoci per 15 minuti, senza aprire, finché i bordi non sono bruni e, sollevandone uno con la spatola, il fondo appare dorato." },
        { titolo: "Girare", testo: "Gira i medaglioni uno per uno con una spatola sottile, spennellali con l’olio rimasto e inforna per altri 8-10 minuti, finché anche la seconda faccia non è dorata e croccante. Se alcuni, quelli ai bordi della teglia, sono già pronti, toglili prima." },
        { titolo: "Servizio", testo: "Lasciali riposare un paio di minuti sulla teglia, perché il pecorino si rassodi e la crosta si consolidi, poi servili subito: la croccantezza dura una decina di minuti. In forno ventilato usa 200 °C e controllali già dopo 12 minuti dalla prima faccia." }
      ]
    },
    {
      titolo: "In alternativa, cottura in friggitrice ad aria",
      passi: [
        { titolo: "Preparazione", testo: "Prepara burro e impasto come sopra e forma i medaglioni direttamente su un disco di carta forno forata, delle dimensioni del cestello, oppure su più dischi se lavori in due giri. Spennellali con metà dell’olio." },
        { titolo: "Cottura", testo: "Preriscalda la friggitrice a 200 °C per 3 minuti, poi adagia nel cestello la carta con i medaglioni, senza sovrapporli: di solito ne entrano 5 o 6 per volta. Cuoci per 10 minuti, girali, spennellali con l’olio rimasto ed elimina la carta, così che la seconda faccia appoggi direttamente sulla griglia; prosegui per 4-6 minuti, finché non sono dorati su entrambi i lati." }
      ]
    },
    {
      titolo: "Se qualcosa va storto",
      passi: [
        { titolo: "Restano morbidi", testo: "Quasi sempre sono troppo spessi o le patate non sono state strizzate abbastanza. Tienili sotto il centimetro, anzi intorno al mezzo centimetro, e torci il canovaccio finché non esce più nulla. Contano anche la teglia preriscaldata e il passaggio a burro nocciola." },
        { titolo: "Si sbriciolano", testo: "Manca il legante: forse hai scartato l’amido depositato sul fondo, oppure i medaglioni non sono stati pressati a sufficienza. Se ti capita ancora, aggiungi all’impasto un cucchiaino di amido di mais o di fecola." },
        { titolo: "Bruciati fuori e crudi dentro", testo: "Erano troppo spessi per quella temperatura, oppure la teglia stava troppo in basso, vicino alla resistenza inferiore. Assottigliali, oppure abbassa a 200 °C e allunga la cottura di qualche minuto." },
        { titolo: "Si attaccano", testo: "Sono stati girati prima che il fondo avesse formato la crosta. Aspetta che si stacchino facilmente facendo scivolare sotto la spatola." }
      ]
    },
    {
      titolo: "Conservazione",
      passi: [
        { titolo: "Avanzi", testo: "Si conservano in frigorifero, in un contenitore chiuso, per un giorno o due. Ripassali in friggitrice a 190 °C per 3-4 minuti, oppure in forno a 220 °C per 5-6 minuti, finché non tornano croccanti. L’impasto crudo, invece, non si conserva: ingrigisce e perde acqua, quindi va formato e cotto subito." }
      ]
    }
  ]
});

/* Ricette aggiunte dalla chat: torta soffice alle mandorle e agrumi e lingue di gatto, entrambe chetogeniche */
window.RICETTARIO.ricette.push({
  id: "torta-soffice-mandorle-agrumi-cheto",
  titolo: "Torta soffice chetogenica alle mandorle e agrumi, con glassa al cioccolato",
  categoria: "dolci-keto",
  sottocategoria: "Torte",
  stampo: { forma: "tonda", diametro: 22 },
  descrizione: "Torta soffice senza farina e senza zucchero, adatta a un regime chetogenico: farina di mandorle e proteine whey al posto della farina, eritritolo al posto dello zucchero, uova separate con gli albumi montati per dare leggerezza, scorza di limone e d’arancia per il profumo. In superficie una semplice glassa di cioccolato fondente al 95%, addolcita con la stevia e coperta di mandorle tostate e sbriciolate: il suo amaro bilancia la dolcezza dell’eritritolo e la freschezza degli agrumi. Nello stampo da 22 cm la torta risulta alta circa 3,5-4 cm e se ne ricavano 10 fette da circa 75 g, con poco più di 3 g di carboidrati netti ciascuna.",
  tempi: { preparazione: "30 min + 35-40 min di cottura + 15 min per glassa e mandorle", riposo: "30 min per portare le uova a temperatura ambiente + almeno 1 ora di raffreddamento + 30 min perché la glassa si rapprenda" },
  ingredienti: [
    { id: "uovo", nome: "medie (circa 55 g senza guscio ciascuno), a temperatura ambiente", q: 5, unita: "uovo", intero: true, nota: "Vanno separate: i tuorli legano l’impasto, gli albumi montati gli danno leggerezza. Separale ancora fredde, perché il tuorlo freddo si rompe meno facilmente, poi lasciale a temperatura ambiente." },
    { id: "mandorle", nome: "Farina di mandorle pelate, finissima", q: 160, unita: "g", nota: "Usa quella di mandorle pelate: quella con la buccia dà una mollica più scura e pesante. Se è grumosa, passala in un setaccio a maglia larga, perché in uno fine non passerebbe. Fra gli ingredienti è la fonte principale di nichel." },
    { id: "whey", nome: "Proteine whey in polvere, neutre", q: 40, unita: "g", nota: "Vanno bene le concentrate (WPC) o le isolate (WPI); le concentrate danno una mollica un po’ più morbida. Evita la caseina, che assorbe molta più acqua e asciuga la torta. Se le tue proteine sono aromatizzate e già dolcificate, togli circa 20 g di eritritolo; e il sucralosio, che molte contengono, è preferibile non scaldarlo oltre i 120 °C." },
    { id: "eritritolo", nome: "Eritritolo a velo", q: 90, unita: "g", nota: "Un terzo va nei tuorli, il resto negli albumi. Se hai quello granulare, riducilo in polvere nel frullatore o nel macinacaffè: i cristalli interi non si sciolgono negli albumi e restano croccanti nella mollica." },
    { id: "olio", nome: "Olio extravergine d’oliva dal fruttato leggero (o burro fuso e intiepidito)", q: 75, unita: "g", nota: "Un olio delicato non copre gli agrumi. Con il burro il gusto è più rotondo, ma la torta, servita fredda, risulta un po’ più compatta." },
    { id: "succo", nome: "Succo di limone filtrato", q: 25, unita: "g", nota: "È il succo di circa mezzo limone: puoi spremere lo stesso di cui grattugi la scorza." },
    { id: "limone", nome: "solo la scorza grattugiata (sceglilo non trattato)", q: 1, unita: "limone", intero: true },
    { id: "arancia", nome: "solo la scorza grattugiata (sceglila non trattata)", q: 1, unita: "arancia", intero: true, nota: "Grattugia soltanto la parte colorata: quella bianca sottostante è amara." },
    { id: "lievito", nome: "Lievito istantaneo per dolci", q: 8, unita: "g", nota: "Mezza bustina da 16 g." },
    { id: "sale", nome: "abbondante di sale fino", q: 1, unita: "pizzico" },
    { id: "cioccolato", nome: "Cioccolato fondente al 95%, per la glassa", q: 100, unita: "g", nota: "Alla dose per lo stampo da 22 cm è una tavoletta intera. Il cacao è fra gli alimenti più ricchi di nichel, più ancora delle mandorle: chi deve limitarlo tenga conto che la glassa ne aggiunge parecchio." },
    { id: "olio_cocco", nome: "di olio di cocco, per la glassa", q: 1, unita: "cucchiaino", nota: "Rende più fluido il cioccolato al 95%, che da fuso è molto denso, e a temperatura ambiente torna solido, quindi la glassa rapprende asciutta." },
    { id: "stevia", nome: "di stevia liquida", q: 5, unita: "goccia", unitaPlurale: "gocce", intero: true, nota: "Dose di partenza: la forza cambia da una marca all’altra, quindi assaggia e regola. Le polveri vendute come stevia sono quasi tutte eritritolo e nel cioccolato lascerebbero granelli." },
    { id: "mandorle_cop", nome: "Mandorle intere, per la copertura", q: 40, unita: "g", nota: "Con la buccia danno un contrasto di colore più bello e un gusto più tostato; pelate sono più delicate. Vanno tostate e poi sbriciolate a pezzetti di 2-4 mm, non ridotte in farina." }
  ],
  derivati: [
    { id: "eritritolo_tuorli", unita: "g", calcola: (m) => m.eritritolo.q / 3 },
    { id: "eritritolo_albumi", unita: "g", calcola: (m) => m.eritritolo.q - m.eritritolo_tuorli.q }
  ],
  nutrizione: {
    porzione: "Per fetta (circa 75 g)",
    peso: 75,
    valori: { energia: 309, grassi: 26.4, saturi: 6.6, carboidrati: 3.2, zuccheri: 1.6, polioli: 9.0, fibre: 3.7, proteine: 12.3, sale: 0.3 },
    nota: "Stima indicativa per la dose dello stampo da 22 cm, che pesa circa 755 g con la copertura (610 g di torta cotta e 145 g fra glassa e mandorle), divisa in 10 fette; il calo di peso in cottura della torta è di circa l’11%. La copertura aggiunge circa 1 g di carboidrati netti per fetta, perché il cioccolato al 95% contiene pochissimo zucchero, anche se il valore varia secondo la marca. Senza glassa e mandorle la fetta torna a circa 60 g, 220 kcal e 2 g di carboidrati netti. I valori per 100 g restano validi anche se cambi stampo. I carboidrati sono netti, cioè escludono fibre e polioli: l’eritritolo non viene metabolizzato e la stevia non apporta calorie. Le cifre dipendono soprattutto dalla farina di mandorle e dalle proteine: con le etichette dei tuoi prodotti possono variare di qualche punto."
  },
  approfondimento: "In una torta senza farina di frumento manca il glutine, la rete elastica che di solito trattiene i gas e sostiene la mollica: qui il suo compito passa alle proteine dell’uovo e a quelle del siero, che coagulando in cottura fissano la struttura, mentre la leggerezza viene soprattutto dall’aria incorporata negli albumi montati e solo in parte dal lievito. Per questo le uova si separano: i tuorli, montati con un terzo dell’eritritolo, emulsionano l’olio e legano la farina di mandorle in una base densa, e gli albumi, montati con il resto, formano la schiuma che va incorporata senza smontarla. L’eritritolo si comporta in modo diverso dallo zucchero, ed è utile saperlo. Non caramellizza, sicché la doratura si deve alle mandorle e alle proteine del siero, che però si colorano in fretta: è questa, e non un rischio che l’eritritolo bruci, la ragione della temperatura moderata di 165 °C. Inoltre non trattiene l’umidità come lo zucchero, perciò un dolce con eritritolo si asciuga prima di uno tradizionale, e l’olio è dosato con generosità proprio per compensare. Le dosi derivano da una versione di prova per uno stampo da 18 cm, moltiplicata per 1,67, cioè un po’ più del rapporto fra le superfici, che è di circa 1,5: la torta da 22 cm risulta così leggermente più alta, sui 3,5-4 cm, ed è all’incirca il massimo che una mollica senza glutine sostiene senza diventare compatta. Con il calcolatore puoi passare a un altro stampo: le dosi cambiano in proporzione alla superficie e l’altezza resta la stessa, mentre il tempo di cottura cresce di poco. Le pareti dello stampo, infine, restano senza grasso per la stessa ragione per cui si lasciano asciutte nel pan di Spagna: l’impasto vi aderisce e, arrampicandosi, cresce in altezza invece di scivolare verso il basso. La glassa è soltanto cioccolato fuso con un cucchiaino di olio di cocco, che lo rende più facile da stendere e a temperatura ambiente torna solido, sicché la superficie rapprende asciutta e opaca. Niente eritritolo, che nei grassi non si scioglie e resterebbe in granelli: per addolcire bastano poche gocce di stevia liquida.",
  semplice: [
    {
      titolo: "In breve",
      passi: [
        { titolo: "Preparare", testo: "Separa {uovo} e lascia tuorli e albumi a temperatura ambiente per mezz’ora. Accendi il forno statico a 165 °C, fodera il fondo dello stampo con carta forno e lascia le pareti asciutte, senza ungerle." },
        { titolo: "Polveri", testo: "Mescola {mandorle} di farina di mandorle, {whey} di proteine, {lievito} di lievito e {sale} di sale." },
        { titolo: "Tuorli", testo: "Monta i tuorli con {eritritolo_tuorli} di eritritolo per 3-4 minuti, versa {olio} di olio a filo, poi aggiungi la scorza di {limone} e di {arancia} e {succo} di succo di limone. Unisci le polveri: verrà una crema densa." },
        { titolo: "Albumi", testo: "Con le fruste ben pulite monta gli albumi, aggiungendo {eritritolo_albumi} di eritritolo un cucchiaio alla volta, fino a una schiuma lucida con punte morbide." },
        { titolo: "Unire", testo: "Mescola un quarto degli albumi alla crema per ammorbidirla, poi incorpora il resto in due volte, dal basso verso l’alto, senza smontarli." },
        { titolo: "Cuocere", testo: "Versa nello stampo e cuoci per 35-40 minuti, senza aprire il forno nei primi 25. È pronta quando lo stecchino esce asciutto." },
        { titolo: "Raffreddare", testo: "Lasciala 10 minuti nel forno spento con lo sportello socchiuso, poi falla raffreddare del tutto prima di sformarla." },
        { titolo: "Mandorle", testo: "Tosta {mandorle_cop} di mandorle in padella, a fuoco medio-basso, per 4-5 minuti, finché profumano. Quando sono fredde, sbriciolale grossolanamente con il coltello." },
        { titolo: "Glassa", testo: "Sciogli {cioccolato} di cioccolato con {olio_cocco} di olio di cocco e addolcisci con {stevia} di stevia liquida, assaggiando." },
        { titolo: "Coprire", testo: "Stendi la glassa sulla torta fredda, spargi subito le mandorle e lascia rapprendere 30 minuti in un luogo fresco." }
      ]
    }
  ],
  procedimento: [
    {
      titolo: "Prima di cominciare",
      passi: [
        { titolo: "Separare le uova", testo: "Separa {uovo} ancora fredde di frigorifero: metti gli albumi in una ciotola ampia di vetro o d’acciaio, perfettamente pulita e asciutta, e i tuorli in un’altra. Basta una traccia di tuorlo o di grasso a impedire agli albumi di montare, perciò se un tuorlo si rompe raccoglilo con un pezzo di guscio. Copri le ciotole e lasciale a temperatura ambiente per circa mezz’ora: gli albumi non più freddi montano più in fretta e raggiungono un volume maggiore." },
        { titolo: "Forno e stampo", testo: "Sistema la griglia a metà altezza e accendi il forno statico a 165 °C. Fodera il fondo dello stampo a cerniera con un disco di carta forno, chiudendolo fra la base e l’anello, e lascia le pareti asciutte, senza ungerle né infarinarle: l’impasto, che non ha glutine, vi si aggrappa mentre cresce e sale più alto e più regolare. A fine cottura basterà passare un coltello lungo il bordo. Le dosi originali sono per uno stampo da 22 cm: se il tuo è diverso, impostane la misura nel calcolatore." },
        { titolo: "Polveri e agrumi", testo: "In una ciotola mescola con una frusta {mandorle} di farina di mandorle, {whey} di proteine, {lievito} di lievito e {sale} di sale, schiacciando gli eventuali grumi. Grattugia la scorza di {limone} e di {arancia}, soltanto la parte colorata, e spremi e filtra {succo} di succo di limone." }
      ]
    },
    {
      titolo: "Impasto",
      passi: [
        { titolo: "Montare i tuorli", testo: "Aggiungi ai tuorli {eritritolo_tuorli} di eritritolo e montali con le fruste elettriche a velocità media per 3-4 minuti, finché il composto non diventa chiaro, gonfio e cremoso." },
        { titolo: "Emulsionare l’olio", testo: "Senza fermare le fruste, versa {olio} di olio a filo sottile, come per una maionese, così che l’emulsione si formi senza separarsi. Unisci poi le scorze e il succo di limone, tenendone da parte mezzo cucchiaino per gli albumi." },
        { titolo: "Aggiungere le polveri", testo: "Unisci le polveri in due volte e incorporale con una spatola, o con le fruste alla velocità minima, solo finché non vedi più farina asciutta. Otterrai una crema molto densa, quasi una pasta: è normale, si ammorbidirà con gli albumi." },
        { titolo: "Pulire le fruste", testo: "Lava le fruste con acqua calda e detersivo e asciugale con cura: anche un velo di grasso o di tuorlo impedirebbe agli albumi di montare." },
        { titolo: "Montare gli albumi", testo: "Monta gli albumi con il mezzo cucchiaino di succo tenuto da parte, partendo a velocità media. Quando sono bianchi e spumosi, passa alla velocità alta e aggiungi {eritritolo_albumi} di eritritolo un cucchiaio alla volta, a pochi secondi di distanza. Fermati quando la schiuma è lucida e compatta e, sollevando le fruste, forma punte che si piegano appena in cima, a becco d’uccello: di solito bastano 4-6 minuti. Non andare oltre, perché albumi troppo sodi diventano opachi e granulosi, si incorporano a fatica e in forno si sgonfiano." },
        { titolo: "Incorporare gli albumi", testo: "Prendi circa un quarto degli albumi e mescolalo con decisione alla crema di tuorli: questa prima parte serve soltanto ad ammorbidirla, ed è inevitabile che si smonti. Aggiungi il resto degli albumi in due volte e incorporalo con la spatola, con movimenti lenti dal basso verso l’alto, ruotando la ciotola di un quarto di giro a ogni passata. Fermati appena spariscono le striature bianche: l’impasto deve restare gonfio e soffice." }
      ]
    },
    {
      titolo: "Cottura",
      passi: [
        { titolo: "Infornare", testo: "Versa l’impasto nello stampo, livellalo delicatamente con la spatola e batti lo stampo una sola volta sul piano, per far salire le bolle d’aria più grosse. Inforna subito." },
        { titolo: "Cuocere", testo: "Cuoci a 165 °C per 35-40 minuti, senza aprire il forno nei primi 25: un colpo d’aria fredda, quando la struttura non si è ancora fissata, fa abbassare la torta. Se dopo 25 minuti la superficie è già ben dorata, appoggiaci sopra un foglio d’alluminio. Con uno stampo più grande, a parità di altezza, calcola qualche minuto in più." },
        { titolo: "Prova di cottura", testo: "La torta è pronta quando la superficie è dorata e, premuta al centro con un dito, torna su; uno stecchino infilato al centro deve uscire asciutto o con qualche briciola, non umido. Se esce bagnato, prosegui a intervalli di 3 minuti." },
        { titolo: "Raffreddare", testo: "Spegni il forno e lascia la torta all’interno, con lo sportello socchiuso, per 10 minuti: il passaggio graduale al freddo ne limita il calo di volume. Poi mettila su una gratella, ancora nello stampo, per altri 15 minuti; passa la lama di un coltello lungo il bordo, apri la cerniera e lasciala raffreddare del tutto prima di tagliarla, perché da calda la mollica di mandorle è fragile e si sbriciola." },
      ]
    },
    {
      titolo: "Glassa al cioccolato e mandorle",
      passi: [
        { titolo: "Mandorle", testo: "Tosta {mandorle_cop} di mandorle in una padella senza grassi, a fuoco medio-basso, per 4-5 minuti, finché profumano. Lasciale raffreddare e tritale grossolanamente al coltello." },
        { titolo: "Glassa", testo: "Sciogli {cioccolato} di cioccolato a pezzetti con {olio_cocco} di olio di cocco, a bagnomaria o nel microonde a intervalli di 30 secondi, mescolando. Aggiungi {stevia} di stevia liquida, assaggia e regola la dolcezza." },
        { titolo: "Coprire", testo: "Quando la torta è del tutto fredda, versaci sopra la glassa e stendila fino ai bordi con una spatola o con il dorso di un cucchiaio. Spargi subito le mandorle, così restano attaccate." },
        { titolo: "Rapprendere", testo: "Lascia rapprendere per circa 30 minuti in un luogo fresco. Taglia con un coltello passato sotto l’acqua calda e asciugato." },
        { titolo: "Servire", testo: "Dallo stampo da 22 cm si ricavano 10 fette da circa 75 g. Il giorno dopo la mollica è più compatta e il profumo degli agrumi più pieno." }
      ]
    },
    {
      titolo: "Conservazione",
      passi: [
        { titolo: "Dove tenerla", testo: "Si conserva sotto una campana di vetro, in un luogo fresco, per due giorni, oppure in frigorifero, ben chiusa, per 4-5 giorni; in questo caso toglila mezz’ora prima di servirla. Si congela bene a fette avvolte singolarmente, per circa un mese." }
      ]
    },
    {
      titolo: "Se qualcosa va storto",
      passi: [
        { titolo: "Bassa e compatta", testo: "Gli albumi si sono smontati mentre li incorporavi, oppure erano stati montati troppo e non si sono amalgamati. Può dipendere anche da un lievito vecchio. La volta successiva fermati alle punte morbide e incorporali con movimenti più lenti." },
        { titolo: "Sgonfia al centro", testo: "Di solito la torta era poco cotta, o il forno è stato aperto troppo presto. Prolunga la cottura finché lo stecchino non esce asciutto e lasciala raffreddare nel forno spento." },
        { titolo: "Asciutta o gommosa", testo: "La cottura è stata troppo lunga, oppure hai usato caseina o proteine isolate molto asciuganti. Prova con le whey concentrate e sforna la torta quando lo stecchino esce con qualche briciola." },
        { titolo: "Retrogusto fresco", testo: "È tipico dell’eritritolo, e si avverte di più quando il dolce è freddo. Puoi ridurlo di 15-20 g, oppure sostituirlo con una miscela di eritritolo e stevia, che addolcisce di più a parità di peso." },
        { titolo: "Superficie scura e interno crudo", testo: "Il tuo forno scalda più del dovuto: la volta successiva abbassa a 155-160 °C, allunga di qualche minuto e copri con l’alluminio già dal ventesimo minuto." },
        { titolo: "Glassa granulosa", testo: "Il cioccolato si è surriscaldato oppure vi è finita una goccia d’acqua. Se è solo addensato, aggiungi un altro cucchiaino di olio di cocco e mescola." }
      ]
    }
  ]
});

/* Variante della torta soffice con farina d’avena al posto di quella di mandorle (non chetogenica) */
window.RICETTARIO.ricette.push({
  id: "torta-soffice-avena-agrumi",
  titolo: "Torta soffice all’avena e agrumi, con glassa al cioccolato",
  categoria: "dolci-light",
  sottocategoria: "Torte",
  stampo: { forma: "tonda", diametro: 22 },
  descrizione: "Variante della torta soffice chetogenica alle mandorle e agrumi, con la farina d’avena al posto della farina di mandorle. Resta senza zucchero, con eritritolo, proteine whey e uova separate, e mantiene la glassa asciutta di cioccolato fondente al 95%, addolcita con la stevia, con le mandorle tostate e sbriciolate; la mollica però è più leggera e meno grassa, dal gusto più rustico di cereale, e il succo d’arancia, che compensa la sete della farina d’avena, rende più vivo il profumo degli agrumi. Non è più chetogenica: ogni fetta da circa 80 g porta circa 11 g di carboidrati netti, contro i 3 della versione alle mandorle, ma ha meno calorie. Nello stampo da 22 cm se ne ricavano 10 fette.",
  tempi: { preparazione: "30 min + 40-45 min di cottura + 15 min per glassa e mandorle", riposo: "30 min per portare le uova a temperatura ambiente + almeno 1 ora di raffreddamento + 30 min perché la glassa si rapprenda" },
  ingredienti: [
    { id: "uovo", nome: "medie (circa 55 g senza guscio ciascuno), a temperatura ambiente", q: 5, unita: "uovo", intero: true, nota: "Vanno separate: i tuorli legano l’impasto, gli albumi montati gli danno leggerezza. Separale ancora fredde, perché il tuorlo freddo si rompe meno facilmente, poi lasciale a temperatura ambiente." },
    { id: "avena", nome: "Farina d’avena finissima", q: 140, unita: "g", nota: "È meno di quella di mandorle perché assorbe molti più liquidi: con lo stesso peso la torta verrebbe asciutta e pesante. Se la ricavi dai fiocchi d’avena, frullali a lungo, a più riprese, e setacciali, rimettendo nel frullatore i pezzetti rimasti nel setaccio. Per un gusto più tostato puoi scaldarla in padella a fuoco basso per 3-4 minuti, mescolando, e lasciarla raffreddare. L’avena è naturalmente priva di glutine ma spesso contaminata: per un celiaco serve quella certificata senza glutine. Come le mandorle, anche l’avena è ricca di nichel." },
    { id: "whey", nome: "Proteine whey in polvere, neutre", q: 40, unita: "g", nota: "Vanno bene le concentrate (WPC) o le isolate (WPI); le concentrate danno una mollica un po’ più morbida. Evita la caseina, che assorbe molta più acqua e asciuga la torta. Se le tue proteine sono aromatizzate e già dolcificate, togli circa 20 g di eritritolo; e il sucralosio, che molte contengono, è preferibile non scaldarlo oltre i 120 °C." },
    { id: "eritritolo", nome: "Eritritolo a velo", q: 90, unita: "g", nota: "Un terzo va nei tuorli, il resto negli albumi. Se hai quello granulare, riducilo in polvere nel frullatore o nel macinacaffè: i cristalli interi non si sciolgono negli albumi e restano croccanti nella mollica." },
    { id: "olio", nome: "Olio extravergine d’oliva dal fruttato leggero (o burro fuso e intiepidito)", q: 85, unita: "g", nota: "È qualche grammo in più che nella versione alle mandorle, perché la farina d’avena, a differenza di quella di mandorle, non porta grassi propri e da sola darebbe una mollica asciutta. Un olio delicato non copre gli agrumi. Con il burro il gusto è più rotondo, ma la torta, servita fredda, risulta un po’ più compatta." },
    { id: "succo", nome: "Succo di limone filtrato", q: 25, unita: "g", nota: "È il succo di circa mezzo limone: puoi spremere lo stesso di cui grattugi la scorza." },
    { id: "succo_arancia", nome: "Succo d’arancia filtrato", q: 60, unita: "g", nota: "È poco meno del succo di un’arancia media: spremi quella di cui grattugi la scorza. Serve a dare all’impasto il liquido che la farina d’avena assorbe; senza, la crema di tuorli diventerebbe una pasta troppo soda per accogliere gli albumi senza smontarli." },
    { id: "limone", nome: "solo la scorza grattugiata (sceglilo non trattato)", q: 1, unita: "limone", intero: true },
    { id: "arancia", nome: "solo la scorza grattugiata (sceglila non trattata)", q: 1, unita: "arancia", intero: true, nota: "Grattugia soltanto la parte colorata: quella bianca sottostante è amara." },
    { id: "lievito", nome: "Lievito istantaneo per dolci", q: 10, unita: "g", nota: "Circa due terzi di bustina da 16 g: un po’ più che nella versione alle mandorle, perché l’impasto con l’avena è più pesante." },
    { id: "sale", nome: "abbondante di sale fino", q: 1, unita: "pizzico" },
    { id: "cioccolato", nome: "Cioccolato fondente al 95%, per la glassa", q: 100, unita: "g", nota: "Alla dose per lo stampo da 22 cm è una tavoletta intera. Il cacao è fra gli alimenti più ricchi di nichel, più ancora delle mandorle: chi deve limitarlo tenga conto che la glassa ne aggiunge parecchio." },
    { id: "olio_cocco", nome: "di olio di cocco, per la glassa", q: 1, unita: "cucchiaino", nota: "Rende più fluido il cioccolato al 95%, che da fuso è molto denso, e a temperatura ambiente torna solido, quindi la glassa rapprende asciutta." },
    { id: "stevia", nome: "di stevia liquida", q: 5, unita: "goccia", unitaPlurale: "gocce", intero: true, nota: "Dose di partenza: la forza cambia da una marca all’altra, quindi assaggia e regola. Le polveri vendute come stevia sono quasi tutte eritritolo e nel cioccolato lascerebbero granelli." },
    { id: "mandorle_cop", nome: "Mandorle intere, per la copertura", q: 40, unita: "g", nota: "Con la buccia danno un contrasto di colore più bello e un gusto più tostato; pelate sono più delicate. Vanno tostate e poi sbriciolate a pezzetti di 2-4 mm, non ridotte in farina." }
  ],
  derivati: [
    { id: "eritritolo_tuorli", unita: "g", calcola: (m) => m.eritritolo.q / 3 },
    { id: "eritritolo_albumi", unita: "g", calcola: (m) => m.eritritolo.q - m.eritritolo_tuorli.q }
  ],
  nutrizione: {
    porzione: "Per fetta (circa 80 g)",
    peso: 80,
    valori: { energia: 277, grassi: 20.0, saturi: 6.2, carboidrati: 10.6, zuccheri: 1.7, polioli: 9.0, fibre: 3.5, proteine: 10.6, sale: 0.2 },
    nota: "Stima indicativa per la dose dello stampo da 22 cm, che pesa circa 800 g con la copertura (circa 655 g di torta cotta e 145 g fra glassa e mandorle), divisa in 10 fette. I carboidrati sono netti, cioè escludono fibre e polioli: l’eritritolo non viene metabolizzato e la stevia non apporta calorie. Quasi 8 degli 11 g di carboidrati netti della fetta vengono dalla farina d’avena, appena 1 dalla copertura. Senza glassa e mandorle la fetta scende a circa 65 g, 190 kcal e 10 g di carboidrati netti. I valori per 100 g restano validi anche se cambi stampo."
  },

  approfondimento: "La farina d’avena cambia l’equilibrio dell’impasto in due direzioni opposte. Da un lato è ricca di amido e di fibre solubili, i beta-glucani, che in cottura assorbono acqua e gelificano: la mollica trova così un sostegno che la farina di mandorle, fatta per metà di grassi, non dava, e risulta più leggera e meno fragile. Dall’altro proprio questa sete d’acqua la rende facile da seccare, ed è per questo che la dose di farina scende da 160 a 140 g, l’olio sale a 85 g e si aggiunge il succo d’arancia: senza questi ritocchi la torta verrebbe asciutta e stopposa, come spesso accade ai dolci d’avena. Anche qui manca il glutine, perciò la leggerezza continua a dipendere dagli albumi montati, che vanno incorporati senza smontarli, e dalle proteine dell’uovo e del siero, che coagulando fissano la struttura; il lievito, leggermente aumentato, aiuta a sollevare un impasto più pesante. La cottura si allunga di qualche minuto perché l’amido deve gelificare del tutto: una mollica d’avena poco cotta resta gommosa al centro. Le pareti dello stampo restano senza grasso, come nel pan di Spagna, perché l’impasto vi si aggrappa e cresce in altezza. La glassa è soltanto cioccolato fuso con un cucchiaino di olio di cocco, che lo rende più facile da stendere e a temperatura ambiente torna solido, sicché la superficie rapprende asciutta e opaca. Niente eritritolo, che nei grassi non si scioglie e resterebbe in granelli: per addolcire bastano poche gocce di stevia liquida.",
  semplice: [
    {
      titolo: "In breve",
      passi: [
        { titolo: "Preparare", testo: "Separa {uovo} e lascia tuorli e albumi a temperatura ambiente per mezz’ora. Accendi il forno statico a 165 °C, fodera il fondo dello stampo con carta forno e lascia le pareti asciutte, senza ungerle." },
        { titolo: "Polveri", testo: "Mescola {avena} di farina d’avena, {whey} di proteine, {lievito} di lievito e {sale} di sale." },
        { titolo: "Tuorli", testo: "Monta i tuorli con {eritritolo_tuorli} di eritritolo per 3-4 minuti, versa {olio} di olio a filo, poi aggiungi la scorza di {limone} e di {arancia}, {succo} di succo di limone e {succo_arancia} di succo d’arancia. Unisci le polveri: verrà una crema densa ma morbida." },
        { titolo: "Albumi", testo: "Con le fruste ben pulite monta gli albumi, aggiungendo {eritritolo_albumi} di eritritolo un cucchiaio alla volta, fino a una schiuma lucida con punte morbide." },
        { titolo: "Unire", testo: "Mescola un quarto degli albumi alla crema per ammorbidirla, poi incorpora il resto in due volte, dal basso verso l’alto, senza smontarli." },
        { titolo: "Cuocere", testo: "Versa nello stampo e cuoci per 40-45 minuti, senza aprire il forno nei primi 25. È pronta quando lo stecchino esce asciutto." },
        { titolo: "Raffreddare", testo: "Lasciala 10 minuti nel forno spento con lo sportello socchiuso, poi falla raffreddare del tutto prima di sformarla." },
        { titolo: "Mandorle", testo: "Tosta {mandorle_cop} di mandorle in padella, a fuoco medio-basso, per 4-5 minuti, finché profumano. Quando sono fredde, sbriciolale grossolanamente con il coltello." },
        { titolo: "Glassa", testo: "Sciogli {cioccolato} di cioccolato con {olio_cocco} di olio di cocco e addolcisci con {stevia} di stevia liquida, assaggiando." },
        { titolo: "Coprire", testo: "Stendi la glassa sulla torta fredda, spargi subito le mandorle e lascia rapprendere 30 minuti in un luogo fresco." }
      ]
    }
  ],
  procedimento: [
    {
      titolo: "Prima di cominciare",
      passi: [
        { titolo: "Separare le uova", testo: "Separa {uovo} ancora fredde di frigorifero: metti gli albumi in una ciotola ampia di vetro o d’acciaio, perfettamente pulita e asciutta, e i tuorli in un’altra. Basta una traccia di tuorlo o di grasso a impedire agli albumi di montare, perciò se un tuorlo si rompe raccoglilo con un pezzo di guscio. Copri le ciotole e lasciale a temperatura ambiente per circa mezz’ora: gli albumi non più freddi montano più in fretta e raggiungono un volume maggiore." },
        { titolo: "Forno e stampo", testo: "Sistema la griglia a metà altezza e accendi il forno statico a 165 °C. Fodera il fondo dello stampo a cerniera con un disco di carta forno, chiudendolo fra la base e l’anello, e lascia le pareti asciutte, senza ungerle né infarinarle: l’impasto, che non ha glutine, vi si aggrappa mentre cresce e sale più alto e più regolare. A fine cottura basterà passare un coltello lungo il bordo. Le dosi originali sono per uno stampo da 22 cm: se il tuo è diverso, impostane la misura nel calcolatore." },
        { titolo: "Polveri e agrumi", testo: "In una ciotola mescola con una frusta {avena} di farina d’avena, {whey} di proteine, {lievito} di lievito e {sale} di sale, schiacciando gli eventuali grumi. Grattugia la scorza di {limone} e di {arancia}, soltanto la parte colorata, spremi e filtra {succo} di succo di limone e, a parte, {succo_arancia} di succo d’arancia." }
      ]
    },
    {
      titolo: "Impasto",
      passi: [
        { titolo: "Montare i tuorli", testo: "Aggiungi ai tuorli {eritritolo_tuorli} di eritritolo e montali con le fruste elettriche a velocità media per 3-4 minuti, finché il composto non diventa chiaro, gonfio e cremoso." },
        { titolo: "Emulsionare l’olio", testo: "Senza fermare le fruste, versa {olio} di olio a filo sottile, come per una maionese, così che l’emulsione si formi senza separarsi. Unisci poi le scorze, il succo d’arancia e quello di limone, tenendo da parte mezzo cucchiaino di succo di limone per gli albumi." },
        { titolo: "Aggiungere le polveri", testo: "Unisci le polveri in due volte e incorporale con una spatola, o con le fruste alla velocità minima, solo finché non vedi più farina asciutta. Otterrai una crema densa: è normale, si ammorbidirà con gli albumi. Se però dopo un paio di minuti di riposo, mentre l’avena assorbe i liquidi, diventa così soda da non scendere dalla spatola, aggiungi un cucchiaio di succo d’arancia o d’acqua." },
        { titolo: "Pulire le fruste", testo: "Lava le fruste con acqua calda e detersivo e asciugale con cura: anche un velo di grasso o di tuorlo impedirebbe agli albumi di montare." },
        { titolo: "Montare gli albumi", testo: "Monta gli albumi con il mezzo cucchiaino di succo tenuto da parte, partendo a velocità media. Quando sono bianchi e spumosi, passa alla velocità alta e aggiungi {eritritolo_albumi} di eritritolo un cucchiaio alla volta, a pochi secondi di distanza. Fermati quando la schiuma è lucida e compatta e, sollevando le fruste, forma punte che si piegano appena in cima, a becco d’uccello: di solito bastano 4-6 minuti. Non andare oltre, perché albumi troppo sodi diventano opachi e granulosi, si incorporano a fatica e in forno si sgonfiano." },
        { titolo: "Incorporare gli albumi", testo: "Prendi circa un quarto degli albumi e mescolalo con decisione alla crema di tuorli: questa prima parte serve soltanto ad ammorbidirla, ed è inevitabile che si smonti. Aggiungi il resto degli albumi in due volte e incorporalo con la spatola, con movimenti lenti dal basso verso l’alto, ruotando la ciotola di un quarto di giro a ogni passata. Fermati appena spariscono le striature bianche: l’impasto deve restare gonfio e soffice." }
      ]
    },
    {
      titolo: "Cottura",
      passi: [
        { titolo: "Infornare", testo: "Versa l’impasto nello stampo, livellalo delicatamente con la spatola e batti lo stampo una sola volta sul piano, per far salire le bolle d’aria più grosse. Inforna subito." },
        { titolo: "Cuocere", testo: "Cuoci a 165 °C per 40-45 minuti, senza aprire il forno nei primi 25: un colpo d’aria fredda, quando la struttura non si è ancora fissata, fa abbassare la torta. Se dopo 25 minuti la superficie è già ben dorata, appoggiaci sopra un foglio d’alluminio. Con uno stampo più grande, a parità di altezza, calcola qualche minuto in più." },
        { titolo: "Prova di cottura", testo: "La torta è pronta quando la superficie è dorata e, premuta al centro con un dito, torna su; uno stecchino infilato al centro deve uscire asciutto o con qualche briciola, non umido. Se esce bagnato, prosegui a intervalli di 3 minuti." },
        { titolo: "Raffreddare", testo: "Spegni il forno e lascia la torta all’interno, con lo sportello socchiuso, per 10 minuti: il passaggio graduale al freddo ne limita il calo di volume. Poi mettila su una gratella, ancora nello stampo, per altri 15 minuti; passa la lama di un coltello lungo il bordo, apri la cerniera e lasciala raffreddare del tutto prima di tagliarla, perché da calda la mollica, ancora umida di vapore, si schiaccia sotto la lama." },
      ]
    },
    {
      titolo: "Glassa al cioccolato e mandorle",
      passi: [
        { titolo: "Mandorle", testo: "Tosta {mandorle_cop} di mandorle in una padella senza grassi, a fuoco medio-basso, per 4-5 minuti, finché profumano. Lasciale raffreddare e tritale grossolanamente al coltello." },
        { titolo: "Glassa", testo: "Sciogli {cioccolato} di cioccolato a pezzetti con {olio_cocco} di olio di cocco, a bagnomaria o nel microonde a intervalli di 30 secondi, mescolando. Aggiungi {stevia} di stevia liquida, assaggia e regola la dolcezza." },
        { titolo: "Coprire", testo: "Quando la torta è del tutto fredda, versaci sopra la glassa e stendila fino ai bordi con una spatola o con il dorso di un cucchiaio. Spargi subito le mandorle, così restano attaccate." },
        { titolo: "Rapprendere", testo: "Lascia rapprendere per circa 30 minuti in un luogo fresco. Taglia con un coltello passato sotto l’acqua calda e asciugato." },
        { titolo: "Servire", testo: "Dallo stampo da 22 cm si ricavano 10 fette da circa 80 g. Il giorno dopo la mollica è più compatta e il profumo degli agrumi più pieno." }
      ]
    },
    {
      titolo: "Conservazione",
      passi: [
        { titolo: "Dove tenerla", testo: "Si conserva sotto una campana di vetro, in un luogo fresco, per due giorni, oppure in frigorifero, ben chiusa, per 4-5 giorni; in questo caso toglila mezz’ora prima di servirla. Si congela bene a fette avvolte singolarmente, per circa un mese." }
      ]
    },
    {
      titolo: "Se qualcosa va storto",
      passi: [
        { titolo: "Bassa e compatta", testo: "Gli albumi si sono smontati mentre li incorporavi, oppure erano stati montati troppo e non si sono amalgamati. Può dipendere anche da un lievito vecchio. La volta successiva fermati alle punte morbide e incorporali con movimenti più lenti." },
        { titolo: "Sgonfia al centro", testo: "Di solito la torta era poco cotta, o il forno è stato aperto troppo presto. Prolunga la cottura finché lo stecchino non esce asciutto e lasciala raffreddare nel forno spento." },
        { titolo: "Asciutta o stopposa", testo: "La cottura è stata troppo lunga, la farina d’avena era più grossa del necessario, oppure hai usato caseina o proteine isolate molto asciuganti. Usa una farina finissima, prova con le whey concentrate e sforna quando lo stecchino esce con qualche briciola." },
        { titolo: "Gommosa al centro", testo: "L’amido dell’avena non ha finito di gelificare: la torta era poco cotta. La volta successiva prolunga la cottura di 5 minuti, coprendo la superficie con l’alluminio se scurisce troppo." },
        { titolo: "Retrogusto fresco", testo: "È tipico dell’eritritolo, e si avverte di più quando il dolce è freddo. Puoi ridurlo di 15-20 g, oppure sostituirlo con una miscela di eritritolo e stevia, che addolcisce di più a parità di peso." },
        { titolo: "Superficie scura e interno crudo", testo: "Il tuo forno scalda più del dovuto: la volta successiva abbassa a 155-160 °C, allunga di qualche minuto e copri con l’alluminio già dal ventesimo minuto." },
        { titolo: "Glassa granulosa", testo: "Il cioccolato si è surriscaldato oppure vi è finita una goccia d’acqua. Se è solo addensato, aggiungi un altro cucchiaino di olio di cocco e mescola." }
      ]
    }
  ]
});

window.RICETTARIO.ricette.push({
  id: "lingue-di-gatto-mandorle-cheto",
  titolo: "Lingue di gatto chetogeniche alle mandorle e limone",
  categoria: "dolci-keto",
  sottocategoria: "Biscotti",
  porzioni: { n: 30, nome: "biscotti" },
  descrizione: "Cialde sottili e friabili senza farina e senza zucchero, adatte a un regime chetogenico: farina di mandorle e proteine del siero al posto della farina, eritritolo al posto dello zucchero, albumi e burro fuso come nella ricetta classica. Con la dose base se ne ottengono circa 30, lunghe 7-8 cm, in due teglie, con meno di mezzo grammo di carboidrati netti ciascuna.",
  tempi: { preparazione: "20 min + 11-14 min di cottura per teglia", riposo: "20-30 min in frigorifero per la pastella + 10 min di raffreddamento" },
  ingredienti: [
    { id: "albume", nome: "di uova medie, a temperatura ambiente (circa 35 g ciascuno)", q: 4, unita: "albume", unitaPlurale: "albumi", intero: true, nota: "Corrispondono a circa 140 g. I tuorli avanzati si conservano in frigorifero per un giorno o due, coperti con la pellicola a contatto: puoi usarli per una crema o in una carbonara." },
    { id: "eritritolo", nome: "Eritritolo a velo impalpabile", q: 80, unita: "g", nota: "Deve essere finissimo: i cristalli interi non si sciolgono negli albumi, rendono la pastella granulosa e in cottura possono ricristallizzare in puntini bianchi. Se hai quello granulare, frullalo fino a ridurlo in polvere." },
    { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico" },
    { id: "mandorle", nome: "Farina di mandorle pelate, finissima", q: 70, unita: "g", nota: "Fra gli ingredienti è la fonte principale di nichel." },
    { id: "whey", nome: "Proteine whey isolate (WPI) in polvere, neutre", q: 35, unita: "g", nota: "Le isolate, quasi prive di grassi e di lattosio, danno la cialda più sottile e croccante. La caseina assorbe molta più acqua: la pastella diventa più densa, si allarga meno e dà biscotti più spessi e meno friabili. Se le proteine sono già dolcificate, togli circa 15 g di eritritolo." },
    { id: "burro", nome: "Burro, fuso e lasciato intiepidire", q: 60, unita: "g", nota: "Deve essere liquido ma non caldo, sotto i 35 °C: caldo cuocerebbe in parte gli albumi e renderebbe la pastella troppo fluida. In alternativa puoi usare la stessa quantità di olio extravergine delicato, con biscotti un po’ meno friabili e meno profumati." },
    { id: "limone", nome: "grande, solo la scorza grattugiata (sceglilo non trattato)", q: 1, unita: "limone", intero: true }
  ],
  derivati: [
    { id: "n_teglie", unita: "teglia", unitaPlurale: "teglie", calcola: (m) => Math.max(1, Math.ceil(m.porzioni.q / 15)) }
  ],
  nutrizione: {
    porzione: "Per biscotto (circa 9 g)",
    peso: 9.3,
    valori: { energia: 36, grassi: 3.0, saturi: 1.1, carboidrati: 0.3, zuccheri: 0.2, polioli: 2.7, fibre: 0.2, proteine: 2.0, sale: 0.05 },
    nota: "Stima indicativa per la dose base, che dà circa 280 g di biscotti dopo un calo di peso in cottura di circa il 28%, dovuto all’acqua degli albumi che evapora. I carboidrati sono netti, cioè escludono fibre e polioli: l’eritritolo non viene metabolizzato, ma pesa circa 29 g ogni 100 g di biscotti."
  },
  approfondimento: "La lingua di gatto classica si regge su parti quasi uguali di burro, zucchero, albumi e farina, e la sua croccantezza nasce da due fatti: la pastella è abbastanza fluida da allargarsi in forno in uno strato sottilissimo, e lo zucchero, perdendo l’acqua, solidifica in una struttura vetrosa. In questa versione la farina è sostituita da mandorle e proteine del siero, che non formano glutine ma coagulano e si asciugano in una lamina rigida, e lo zucchero dall’eritritolo, che non caramellizza ma, raffreddandosi, ricristallizza e contribuisce alla friabilità. La doratura dei bordi si deve perciò alle mandorle e alle proteine, che si colorano rapidamente e consigliano 160 °C invece dei 190 °C circa della ricetta tradizionale: a questa temperatura la cialda fa in tempo ad asciugarsi fino al centro prima che i bordi scuriscano. Gli albumi non vanno montati, perché l’aria incorporata farebbe gonfiare le cialde, che risulterebbero spesse e morbide. Il riposo in frigorifero idrata le proteine e rapprende il burro, sicché la pastella, più consistente, si allarga in modo regolare; per la stessa ragione la teglia deve essere fredda a ogni infornata. Le cialde, infine, escono dal forno ancora flessibili e diventano croccanti solo raffreddandosi, quando l’ultimo vapore si è disperso e l’eritritolo ha ripreso la sua forma cristallina.",
  semplice: [
    {
      titolo: "In breve",
      passi: [
        { titolo: "Preparare", testo: "Lascia {albume} a temperatura ambiente; fondi {burro} di burro e lascialo intiepidire. Accendi il forno statico a 160 °C e fodera la teglia con carta forno." },
        { titolo: "Pastella", testo: "Mescola a mano gli albumi con {eritritolo} di eritritolo a velo e {sale} di sale, senza montarli. Aggiungi {mandorle} di farina di mandorle e {whey} di proteine, poi il burro a filo e la scorza di {limone}: deve venire una crema liscia." },
        { titolo: "Riposo", testo: "Lascia la pastella in frigorifero per 20-30 minuti." },
        { titolo: "Formare", testo: "Con la sac à poche forma strisce lunghe 7 cm, distanziate 4-5 cm, e appiattiscile con il dorso di un cucchiaino inumidito fino a 1,5-2 mm di spessore: circa 15 per teglia, quindi {n_teglie} in tutto." },
        { titolo: "Cuocere", testo: "Cuoci per 11-14 minuti, finché i bordi non sono dorati e il centro è ancora chiaro. Lascia 2 minuti sulla teglia, poi su una gratella: diventano croccanti raffreddandosi." },
        { titolo: "Teglie successive", testo: "Tra un’infornata e l’altra tieni la pastella in frigorifero e forma le strisce sempre su una teglia fredda." }
      ]
    }
  ],
  procedimento: [
    {
      titolo: "Prima di cominciare",
      passi: [
        { titolo: "Ingredienti", testo: "Separa le uova e tieni da parte {albume}, lasciandoli a temperatura ambiente per mezz’ora; metti i tuorli in frigorifero, coperti. Fai fondere {burro} di burro a fuoco dolce o al microonde e lascialo intiepidire. Se il tuo eritritolo è granulare, frullane {eritritolo} fino a ridurlo in polvere impalpabile." },
        { titolo: "Forno e teglie", testo: "Accendi il forno statico a 160 °C, con la griglia a metà altezza. Prepara due fogli di carta forno, o un tappetino di silicone e un foglio, della misura della teglia: alternandoli, potrai formare l’infornata successiva mentre cuoce la precedente. Con la dose base servono {n_teglie}, da circa 15 biscotti ciascuna." },
        { titolo: "Sac à poche", testo: "Prepara una sac à poche con bocchetta liscia da 8-10 mm; in mancanza va bene un sacchetto robusto per alimenti con un angolo tagliato." }
      ]
    },
    {
      titolo: "Pastella",
      passi: [
        { titolo: "Albumi ed eritritolo", testo: "In una ciotola mescola con la frusta a mano gli albumi con {eritritolo} di eritritolo e {sale} di sale per circa un minuto, finché l’eritritolo non si è sciolto e il composto è appena schiumoso. Non montarli: l’aria incorporata farebbe gonfiare le cialde." },
        { titolo: "Polveri", testo: "Mescola a parte {mandorle} di farina di mandorle e {whey} di proteine, schiacciando i grumi, e aggiungile agli albumi in due volte, lavorando con la frusta finché la pastella non è liscia." },
        { titolo: "Burro e scorza", testo: "Versa il burro tiepido a filo, mescolando di continuo perché si incorpori senza separarsi, e infine aggiungi la scorza grattugiata di {limone}. La pastella deve risultare liscia, lucida e cremosa, come uno yogurt denso." },
        { titolo: "Riposo", testo: "Copri la ciotola e mettila in frigorifero per 20-30 minuti, poi trasferisci la pastella nella sac à poche." }
      ]
    },
    {
      titolo: "Formatura e cottura",
      passi: [
        { titolo: "Formare le strisce", testo: "Sulla carta forno forma strisce lunghe circa 7 cm, tenendo la bocchetta inclinata e vicina al foglio, e distanziale di 4-5 cm, perché in cottura si allargano: ne stanno circa 15 per teglia. Questa pastella si allarga meno di quella classica, perché le proteine assorbono parte del liquido: perciò appiattisci ogni striscia con il dorso di un cucchiaino inumidito d’acqua, fino a uno spessore di 1,5-2 mm, che è ciò che decide la croccantezza. Se non hai la sac à poche, deponi un cucchiaino scarso di pastella per biscotto e stendilo allo stesso modo, in una lingua lunga 6-7 cm." },
        { titolo: "Cuocere", testo: "Inforna una teglia alla volta e cuoci per 11-14 minuti, finché i bordi non sono dorati per 3-4 mm e il centro ha preso un colore biondo chiaro. Negli ultimi minuti resta vicino al forno: mandorle e proteine passano in fretta da dorate a bruciate." },
        { titolo: "Raffreddare", testo: "Sforna e lascia le cialde sulla teglia per 2 minuti, poi staccale con una spatola sottile e trasferiscile su una gratella: da calde sono flessibili e diventano croccanti nel giro di qualche minuto. Se le vuoi curve, appoggiale ancora calde su un mattarello." },
        { titolo: "Infornate successive", testo: "Tra un’infornata e l’altra tieni la sac à poche in frigorifero e forma le strisce soltanto su una teglia fredda o sul secondo foglio di carta forno: su una teglia ancora calda il burro si scioglie subito e le strisce si allargano fino a toccarsi." },
        { titolo: "Controllo", testo: "Se, una volta fredde, le cialde sono ancora morbide al centro, rimettile in forno a 160 °C per 3-4 minuti e lasciale raffreddare di nuovo." }
      ]
    },
    {
      titolo: "Conservazione",
      passi: [
        { titolo: "Dove tenerle", testo: "Conservale in una scatola di latta o in un barattolo a chiusura ermetica, lontano dall’umidità, per una o due settimane. Se si ammorbidiscono, ripassale in forno a 150 °C per 3 minuti e lasciale raffreddare." }
      ]
    },
    {
      titolo: "Se qualcosa va storto",
      passi: [
        { titolo: "Si allargano troppo e si uniscono", testo: "La pastella, il burro o la teglia erano troppo caldi, oppure è stato saltato il riposo. Rimetti la pastella in frigorifero per un quarto d’ora e distanzia di più le strisce." },
        { titolo: "Spesse e morbide", testo: "Gli albumi sono stati montati, le strisce erano troppo grosse, oppure hai usato la caseina. Forma strisce più sottili e prolunga la cottura di un minuto." },
        { titolo: "Bordi scuri e centro chiaro", testo: "Le strisce erano irregolari o il forno scalda più del dovuto. Abbassa a 150 °C e allunga di un paio di minuti." },
        { titolo: "Pastella granulosa o puntini bianchi", testo: "L’eritritolo non era abbastanza fine: la volta successiva frullalo più a lungo, fino a una polvere impalpabile." }
      ]
    }
  ]
});

window.RICETTARIO.ricette.push({
  id: "caprese-cioccolato-95-arancia-cheto",
  titolo: "Torta caprese chetogenica al cioccolato 95% e arancia",
  categoria: "dolci-keto",
  sottocategoria: "Torte",
  stampo: { forma: "tonda", diametro: 22 },
  descrizione: "Caprese senza farina e senza zucchero, adatta a un regime chetogenico: cioccolato fondente al 95%, farina di mandorle, uova intere e olio extravergine al posto del burro, con l’eritritolo e la stevia al posto dello zucchero e la scorza d’arancia per il profumo. È bassa e umida, con una crosticina sottile; dallo stampo da 22 cm si ricavano 12 fette da circa 60 g, con circa 2,5 g di carboidrati netti ciascuna.",
  tempi: { preparazione: "25 min + 28-32 min di cottura", riposo: "30 min per portare le uova a temperatura ambiente + almeno 2 ore di raffreddamento, meglio una notte" },
  ingredienti: [
    { id: "cioccolato", nome: "Cioccolato fondente al 95%", q: 150, unita: "g", nota: "Pesalo, perché il formato delle barrette varia. Insieme alle mandorle è la fonte principale di nichel della ricetta." },
    { id: "mandorle", nome: "Farina di mandorle", q: 200, unita: "g", nota: "Quella di mandorle pelate dà una mollica più fine; quella con la buccia, più rustica, è altrettanto adatta, perché qui il colore lo dà il cioccolato. Se è grumosa, sgranala con le dita." },
    { id: "uovo", nome: "medie, intere (circa 55 g senza guscio ciascuno), a temperatura ambiente", q: 4, unita: "uovo", intero: true, nota: "Non vanno separate: si montano intere con l’eritritolo." },
    { id: "eritritolo", nome: "Eritritolo a velo", q: 150, unita: "g", nota: "Se hai quello granulare, riducilo in polvere nel frullatore: i cristalli interi si sciolgono male nelle uova e restano croccanti nella mollica." },
    { id: "olio", nome: "Olio extravergine d’oliva", q: 60, unita: "g", nota: "Sostituisce il burro. Va bene quello che usi tutti i giorni: cioccolato e arancia ne coprono quasi del tutto il sapore." },
    { id: "arancia", nome: "solo la scorza grattugiata (sceglile non trattate)", q: 2, unita: "arancia", intero: true, nota: "Grattugia soltanto la parte colorata: quella bianca sottostante è amara. Il succo non serve: porterebbe acqua e zuccheri dando poco aroma." },
    { id: "lievito", nome: "Lievito istantaneo per dolci", q: 5, unita: "g" },
    { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico" },
    { id: "stevia", nome: "di stevia liquida", q: 10, unita: "goccia", unitaPlurale: "gocce", intero: true, nota: "Dose di partenza: la forza cambia da una marca all’altra, quindi assaggia e regola prima di unire le uova. Se abbondante, lascia un retrogusto di liquirizia." }
  ],
  nutrizione: {
    porzione: "Per fetta (circa 60 g)",
    peso: 60,
    valori: { energia: 240, grassi: 21.2, saturi: 5.7, carboidrati: 2.5, zuccheri: 1.4, polioli: 12, fibre: 3.6, proteine: 7.3, sale: 0.2 },
    nota: "Stima indicativa per la dose dello stampo da 22 cm, che pesa circa 730 g da cotta, divisa in 12 fette; per energia, grassi, carboidrati e proteine del cioccolato sono stati usati i valori del Perugina Nero 95%. I valori per 100 g restano validi anche se cambi stampo. I carboidrati sono netti, cioè escludono fibre e polioli: l’eritritolo non viene metabolizzato e la stevia non apporta calorie. In quantità elevate, però, l’eritritolo può dare gonfiore o effetto lassativo."
  },
  approfondimento: "La caprese non lievita come una torta soffice e non deve farlo: le mandorle e il cioccolato, ricchi di grassi, la mantengono densa e umida, mentre le uova intere montate le danno quel tanto di aria che le impedisce di diventare un mattone. L’eritritolo non trattiene l’acqua come lo zucchero, perciò il margine fra una torta umida e una asciutta è più stretto che nella ricetta tradizionale, e la cottura va interrotta un po’ prima di quanto suggerirebbe l’istinto. Per la stessa ragione la whey non compare fra gli ingredienti: le proteine del siero coagulano in cottura e tendono ad asciugare la mollica, e il guadagno sarebbe modesto. Chi la vuole comunque può sostituire 30 g di farina di mandorle con 30 g di whey neutra o al cacao, aggiungendo un cucchiaio d’acqua e anticipando di un paio di minuti la prova dello stecchino: ne ricava circa 1,5 g di proteine in più per fetta. Oltre questa dose la torta perde il suo carattere. L’arancia, invece, è un’aggiunta senza controindicazioni: il suo aroma sta negli oli essenziali della scorza, che si sciolgono nei grassi, e lasciarla qualche minuto nell’olio tiepido lo distribuisce in tutto l’impasto. La sua nota fresca alleggerisce inoltre l’amaro di un cioccolato al 95%.",
  semplice: [
    {
      titolo: "In breve",
      passi: [
        { titolo: "Preparare", testo: "Lascia {uovo} a temperatura ambiente per mezz’ora. Accendi il forno statico a 170 °C, fodera il fondo dello stampo con carta forno e ungi le pareti." },
        { titolo: "Profumare l’olio", testo: "Intiepidisci {olio} di olio e lasciaci la scorza di {arancia} per 5 minuti." },
        { titolo: "Cioccolato", testo: "Sciogli {cioccolato} di cioccolato, unisci l’olio con la scorza e {stevia} di stevia. Assaggia, correggi e lascia intiepidire." },
        { titolo: "Uova", testo: "Monta le uova intere con {eritritolo} di eritritolo e {sale} di sale per 6-7 minuti, finché sono chiare e gonfie." },
        { titolo: "Unire", testo: "Incorpora il cioccolato tiepido a filo, poi in due volte {mandorle} di farina di mandorle mescolata con {lievito} di lievito, dal basso verso l’alto." },
        { titolo: "Cuocere", testo: "Cuoci per 28-32 minuti: lo stecchino deve uscire con qualche briciola umida, non asciutto." },
        { titolo: "Raffreddare", testo: "Lasciala raffreddare del tutto nello stampo prima di sformarla. Il giorno dopo è migliore." }
      ]
    }
  ],
  procedimento: [
    {
      titolo: "Prima di cominciare",
      passi: [
        { titolo: "Uova", testo: "Togli {uovo} dal frigorifero mezz’ora prima: a temperatura ambiente montano meglio e non raffreddano di colpo il cioccolato, che altrimenti si rapprenderebbe in grumi." },
        { titolo: "Forno e stampo", testo: "Sistema la griglia a metà altezza e accendi il forno statico a 170 °C. Fodera il fondo dello stampo a cerniera con un disco di carta forno e ungi le pareti con un velo d’olio. Le dosi originali sono per uno stampo da 22 cm: se il tuo è diverso, impostane la misura nel calcolatore." },
        { titolo: "Polveri", testo: "Mescola {mandorle} di farina di mandorle con {lievito} di lievito, sgranando i grumi con le dita, così il lievito si distribuirà in modo uniforme." }
      ]
    },
    {
      titolo: "Cioccolato all’arancia",
      passi: [
        { titolo: "Profumare l’olio", testo: "Lava e asciuga {arancia} e grattugiane la scorza, soltanto la parte colorata. Intiepidisci {olio} di olio in un pentolino, senza farlo scaldare oltre il punto in cui puoi ancora toccarlo, spegni e lascia la scorza in infusione per 5 minuti: gli oli essenziali passeranno nel grasso. Non filtrarlo." },
        { titolo: "Sciogliere il cioccolato", testo: "Spezzetta {cioccolato} di cioccolato e scioglilo a bagnomaria, con l’acqua che freme appena e non tocca la ciotola, oppure al microonde a impulsi di 20 secondi, mescolando ogni volta. Fai attenzione che non vi cadano gocce d’acqua, perché basterebbero a renderlo granuloso." },
        { titolo: "Unire e dolcificare", testo: "Versa l’olio con la scorza nel cioccolato e mescola finché il composto è fluido e lucido. Aggiungi {stevia} di stevia, poche per volta, e assaggia: resterà ancora amaro, perché quasi tutta la dolcezza arriverà dall’eritritolo montato con le uova. Lascia intiepidire." }
      ]
    },
    {
      titolo: "Impasto",
      passi: [
        { titolo: "Montare le uova", testo: "Rompi le uova in una ciotola ampia, aggiungi {eritritolo} di eritritolo e {sale} di sale e monta con le fruste elettriche ad alta velocità per 6-7 minuti. Il composto deve diventare chiaro, gonfio e almeno raddoppiato: sollevando le fruste, deve ricadere in un nastro che resta visibile per un paio di secondi." },
        { titolo: "Incorporare il cioccolato", testo: "Controlla che il cioccolato sia tiepido e ancora fluido: troppo caldo cuocerebbe le uova, troppo freddo si addenserebbe prima di amalgamarsi. Versalo a filo lungo il bordo della ciotola e incorporalo con una spatola, dal basso verso l’alto, ruotando la ciotola a ogni passata." },
        { titolo: "Aggiungere le mandorle", testo: "Unisci le polveri in due volte, con lo stesso movimento, e fermati appena non vedi più farina asciutta. L’impasto perderà parte del volume ed è normale: deve risultare denso e cremoso, e scendere lentamente dalla spatola." }
      ]
    },
    {
      titolo: "Cottura",
      passi: [
        { titolo: "Infornare", testo: "Versa l’impasto nello stampo, livellalo con la spatola e inforna subito, prima che le uova perdano l’aria." },
        { titolo: "Cuocere", testo: "Cuoci a 170 °C per 28-32 minuti, senza aprire il forno nei primi 20. La superficie deve asciugarsi e formare una crosticina opaca, spesso con qualche crepa, che nella caprese è un pregio e non un difetto." },
        { titolo: "Prova di cottura", testo: "Comincia a controllare al ventottesimo minuto. Lo stecchino infilato al centro deve uscire con qualche briciola umida: se è coperto di impasto liquido, prosegui a intervalli di 2 minuti; se esce del tutto asciutto, la torta è già un po’ troppo cotta." },
        { titolo: "Raffreddare", testo: "Metti lo stampo su una gratella e lascia raffreddare la torta del tutto, per almeno 2 ore, prima di aprire la cerniera: da calda è molto fragile, perché non c’è glutine a tenerla insieme e il cioccolato è ancora fuso. È normale che cali leggermente al centro." },
        { titolo: "Servire", testo: "Dallo stampo da 22 cm si ricavano 12 fette da circa 60 g. Se vuoi, spolverala poco prima di servirla con un velo di eritritolo a velo e altra scorza d’arancia. Il giorno dopo la mollica è più compatta e il profumo più pieno." }
      ]
    },
    {
      titolo: "In friggitrice ad aria",
      passi: [
        { titolo: "Stampo", testo: "Usa uno stampo che entri nel cestello lasciando spazio tutto intorno, per far circolare l’aria, e impostane la misura nel calcolatore. Prepara l’impasto allo stesso modo e preriscalda la friggitrice a 150 °C per 5 minuti." },
        { titolo: "Cuocere", testo: "Cuoci a 150 °C per 25-30 minuti, coprendo con un foglio d’alluminio ben fissato allo stampo se la superficie scurisce troppo. I tempi sono indicativi, perché cambiano molto da un modello all’altro: comincia la prova dello stecchino al ventiduesimo minuto." }
      ]
    },
    {
      titolo: "Conservazione",
      passi: [
        { titolo: "Dove tenerla", testo: "Si conserva sotto una campana di vetro per due giorni, oppure in frigorifero, ben chiusa, per 4-5 giorni; in questo caso toglila mezz’ora prima di servirla, perché da fredda il cioccolato la indurisce. Si congela bene a fette avvolte singolarmente, per circa un mese." }
      ]
    },
    {
      titolo: "Se qualcosa va storto",
      passi: [
        { titolo: "Asciutta e friabile", testo: "La cottura è stata troppo lunga. La volta successiva sforna la torta 3 minuti prima; per rimediare, servila con un cucchiaio di yogurt greco o di panna montata senza zucchero." },
        { titolo: "Bassa e pesante", testo: "Le uova erano poco montate, oppure si sono smontate mentre incorporavi il cioccolato. Prolunga la montata finché il composto non forma il nastro e mescola meno." },
        { titolo: "Cioccolato a grumi", testo: "Il cioccolato era troppo freddo, oppure vi è caduta dell’acqua mentre si scioglieva. Se si è solo addensato, scaldalo per pochi secondi prima di unirlo alle uova." },
        { titolo: "Troppo amara", testo: "Un cioccolato al 95% contiene pochissimo zucchero. Aumenta la stevia di qualche goccia, piuttosto che l’eritritolo, che in dose maggiore ricristallizza e lascia una sensazione fresca in bocca." }
      ]
    }
  ]
});

/* Versioni semplici: i passi essenziali di ogni ricetta, senza spiegazioni, alternative e rimedi,
   che restano nella versione completa. Si scelgono con l'interruttore «Semplice / Completa». */
(() => {
  const sez = (titolo, ...passi) => ({ titolo, passi: passi.map((testo) => ({ testo })) });
  const S = {
    "torta-fredda-pan-di-stelle-nocciola": [
      sez("Crema",
        "Mescola a mano, con la frusta, {mascarpone} di mascarpone freddo e {zucchero} di zucchero a velo per circa un minuto, finché la crema è liscia. Non usare le fruste elettriche.",
        "Metti la crema in una sac à poche e tienila in frigo per 30 minuti."),
      sez("Strati (da ripetere tre volte)",
        "Appoggia l’anello dello stampo sul piatto da portata e versa {latte} di latte in un piatto fondo.",
        "Bagna i Pan di Stelle nel latte per un secondo e mezzo e copri il fondo, spezzandone qualcuno per riempire i vuoti.",
        "Stendi {crema_strato} di crema, livellala e metti la torta in congelatore per 10-15 minuti, finché la crema non si attacca più al dito.",
        "Ammorbidisci {nutella_strato} di Nutella al microonde per 5-10 secondi e stendila sulla crema in un velo sottile.",
        "Ripeti biscotti, crema, pausa al freddo e Nutella fino ad avere tre strati: in tutto userai {biscotti_base} di biscotti."),
      sez("Riposo e servizio",
        "Riduci in polvere nel mixer {biscotti_polvere} di Pan di Stelle e setacciala sull’ultimo velo di Nutella.",
        "Copri e lascia in frigo almeno 6-8 ore, meglio una notte.",
        "Togli l’anello, spezza a mano {biscotti_top} di Pan di Stelle e distribuiscili sopra solo al momento di servire. Taglia con un coltello scaldato sotto l’acqua calda."),
    ],
    "panini-semola-lievito-secco": [
      sez("Giorno 1: impasto",
        "Nell’impastatrice impasta {semola} di Russello, {farina} di farina e {acqua_autolisi} d’acqua per 2 minuti a velocità bassa, poi lascia riposare coperto per 45 minuti.",
        "Aggiungi {lievito} di lievito e {miele} di miele sciolti in {acqua_lievito} d’acqua e impasta per 3-4 minuti; poi unisci {sale} di sale e impasta per 8-10 minuti a velocità media, finché l’impasto si stacca dalle pareti. Se è liscio e ben incordato, aggiungi a filo {acqua_finale} d’acqua, poco alla volta; se è molle, lasciala fuori.",
        "Lascialo un’ora in un contenitore unto, facendo un giro di pieghe ogni 20 minuti, poi chiudilo e mettilo in frigo per 16 ore."),
      sez("Giorno 2: formatura e cottura",
        "Dividi l’impasto ancora freddo in pezzi da circa 98 g, arrotondali e mettili su due teglie con carta forno, distanziati. La prima teglia lievita subito a temperatura ambiente, la seconda dopo 30 minuti di frigo.",
        "Dopo circa un’ora e un quarto accendi il forno statico a 240 °C, con una pietra refrattaria o una teglia rovesciata sul ripiano medio.",
        "Dopo circa 2 ore, quando i panini sono quasi raddoppiati, spennellali d’acqua, incidili e cuocili 10 minuti a 240 °C e poi 10-12 minuti a 210 °C, con lo sportello socchiuso negli ultimi 3 minuti. Cuoci la seconda teglia allo stesso modo.",
        "Lasciali raffreddare su una griglia per almeno mezz’ora prima di tagliarli."),
    ],
    "panini-semola-saccorosso-lievito-secco": [
      sez("Giorno 1: impasto",
        "Nell’impastatrice impasta {semola} di semola rimacinata, {farina} di Saccorosso e {acqua_autolisi} d’acqua per 2 minuti a velocità bassa, poi lascia riposare coperto per un’ora.",
        "Aggiungi {lievito} di lievito e {miele} di miele sciolti in {acqua_lievito} d’acqua e impasta per 3-4 minuti; poi unisci {sale} di sale e impasta per 8-10 minuti a velocità media, finché l’impasto si avvolge al gancio. Se è duro, aggiungi a filo {acqua_finale} d’acqua.",
        "Lascialo un’ora in un contenitore unto, facendo un giro di pieghe ogni 20 minuti, poi chiudilo e mettilo in frigo per 16 ore."),
      sez("Giorno 2: formatura e cottura",
        "Dividi l’impasto ancora freddo in pezzi da 100 g, arrotondali e mettili su due teglie con carta forno, distanziati. La prima teglia lievita subito a temperatura ambiente, la seconda dopo 30 minuti di frigo.",
        "Dopo circa un’ora e un quarto accendi il forno statico a 240 °C, con una pietra refrattaria o una teglia rovesciata sul ripiano medio.",
        "Dopo circa 2 ore, quando i panini sono quasi raddoppiati, spennellali d’acqua, incidili e cuocili 10 minuti a 240 °C e poi 10-12 minuti a 210 °C, con lo sportello socchiuso negli ultimi 3 minuti. Cuoci la seconda teglia allo stesso modo.",
        "Lasciali raffreddare su una griglia per almeno mezz’ora prima di tagliarli."),
    ],
    "cantucci-proteici-yogurt-greco": [
      sez("Impasto",
        "Un’ora prima tira fuori dal frigo {uovo}. Tosta {mandorle} di mandorle nel forno a 170 °C per 7-8 minuti, lasciale raffreddare e spezzale grossolanamente.",
        "Sciogli {burro} di burro e lascialo intiepidire. Strofina fra le dita {zucchero} di zucchero con la scorza grattugiata di {limone} e di {arancia}.",
        "Sbatti lo zucchero con le uova, unisci {whey} di whey a cucchiaiate, poi il burro a filo.",
        "Aggiungi {farina} di farina mescolata con {lievito} di lievito e {sale} di sale, impasta solo finché non resta farina asciutta e incorpora le mandorle.",
        "Avvolgi l’impasto nella pellicola e lascialo un’ora in frigo; negli ultimi 15 minuti riaccendi il forno statico a 170 °C."),
      sez("Cottura",
        "Forma {n_filoni} da {impasto_filone} ciascuno, larghi 5-6 cm e alti 2 cm, e cuocili per 22-25 minuti, finché sono sodi e appena dorati.",
        "Lasciali intiepidire 10 minuti e intanto abbassa il forno a 140 °C. Tagliali in obliquo in fette di un centimetro e mezzo: ne verranno circa {porzioni}.",
        "Cuoci le fette a 140 °C per 20 minuti, girandole a metà, poi spegni e lasciale nel forno per 15 minuti con lo sportello socchiuso.",
        "Falle raffreddare su una griglia: diventano croccanti solo da fredde."),
    ],
    "cantucci-proteici-semola": [
      sez("Impasto",
        "Accendi il forno statico a 170 °C, tosta {mandorle} di mandorle per 7-8 minuti, lasciale raffreddare e tritale grossolanamente.",
        "Sbatti {uovo} con {zucchero} di zucchero, poi unisci {yogurt} di yogurt greco, {olio} di olio a filo e la scorza grattugiata di {limone}.",
        "A parte mescola {farina} di semola rimacinata, {whey} di whey, {latte_polvere} di latte in polvere, {lievito} di lievito e {sale} di sale; versali nella crema, impasta per un minuto e aggiungi le mandorle.",
        "Lascia riposare coperto per 15 minuti, poi forma {n_filoni} da {impasto_filone} ciascuno, alti un paio di centimetri."),
      sez("Cottura",
        "Cuoci i filoni a 170 °C per circa 25 minuti, finché sono sodi.",
        "Lasciali intiepidire 10 minuti, abbassa il forno a 140 °C e tagliali in obliquo in fette di un centimetro e mezzo: ne verranno circa {porzioni}.",
        "Cuoci le fette a 140 °C per 20-25 minuti, girandole a metà, poi falle raffreddare su una griglia."),
    ],
    "carbonara-uova-intere": [
      sez("Preparazione",
        "Porta a bollore circa 4 litri d’acqua e salala con {sale} di sale grosso.",
        "Taglia {guanciale} di guanciale a listarelle e mettilo in una padella fredda, senza olio; accendi a fuoco medio-basso e cuocilo per 8-10 minuti, finché è croccante. Toglilo e lascia il grasso nella padella.",
        "In una ciotola sbatti {uova} con {pecorino} di pecorino grattugiato fine e {pepe} di pepe, fino a ottenere una crema."),
      sez("Cottura",
        "Cuoci {pasta} di spaghetti un minuto in meno del tempo indicato e metti da parte {acqua_cottura} di acqua di cottura.",
        "Versa nella crema due cucchiai di acqua di cottura bollente, mescolando.",
        "Salta la pasta nel grasso del guanciale per 30 secondi, poi spegni, togli la padella dal fornello e aspetta un minuto.",
        "Aggiungi la crema e mescola con energia, allungando con l’acqua di cottura un cucchiaio alla volta finché è cremosa. Unisci il guanciale e servi subito."),
    ],
    "hamburger-vitello-provola": [
      sez("Preparazione",
        "Mescola {yogurt} di yogurt greco, {maionese} di maionese, {aglio} d’aglio grattugiato, {olio} di olio, {sale_salsa} di sale e un po’ di pepe; tieni la salsa in frigo per 30 minuti.",
        "Mescola {vitello} di carne con {grasso} di grasso, senza sale, e forma {porzioni} medaglioni da {peso_medaglione}, alti 2 cm, con una fossetta al centro.",
        "Lava {lattuga} di lattuga e affetta {pomodoro} e {cipolla} ad anelli sottili.",
        "Cuoci {pancetta} di pancetta in una padella fredda, a fuoco medio, finché è croccante.",
        "Spalma {burro} di burro sui panini tagliati a metà e tostali in padella."),
      sez("Cottura",
        "Scalda al massimo una padella di ghisa o di ferro, sala gli hamburger con {sale_carne} di sale e pepe e cuocili 2-3 minuti senza toccarli.",
        "Girali, cuoci altri 2 minuti, poi abbassa la fiamma, appoggia sopra {provola} di provola e copri per 3-4 minuti.",
        "In friggitrice ad aria, invece: 10-12 minuti a 200 °C, girandoli a metà, con la provola nell’ultimo minuto."),
      sez("Composizione",
        "Sul pane metti lattuga, hamburger con la provola, pancetta, pomodoro e cipolla; spalma la salsa sulla metà superiore e servi subito."),
    ],
    "brownies-light-croccanti-friggitrice": [
      sez("Impasto",
        "Mezz’ora prima tira fuori dal frigo {uovo} e lo yogurt. Spolvera lo stampo di silicone da 16 × 16 cm con {cacao_stampo} di cacao.",
        "Sciogli {cioccolato} di cioccolato con {burro} di burro al microonde, 20 secondi alla volta, mescolando.",
        "Monta le uova con {zucchero} di zucchero alla massima velocità per 5-6 minuti, finché sono chiare e raddoppiate.",
        "A velocità minima versa a filo il cioccolato caldo, poi aggiungi {yogurt} di yogurt greco.",
        "Setaccia sopra {cacao} di cacao, {farina} di farina e {sale} di sale e incorporali con la spatola, fermandoti appena non vedi più polvere."),
      sez("Cottura",
        "Preriscalda la friggitrice a 160 °C, metti lo stampo nel cestello, versa l’impasto e cospargi {granella} di granella.",
        "Cuoci per 22-26 minuti; verso il dodicesimo, se la superficie è già colorita, coprila con un foglio d’alluminio. È pronto quando lo stecchino esce con qualche briciola umida.",
        "Lascialo raffreddare per almeno un’ora senza coprirlo, poi sformalo e taglialo in {porzioni} pezzi."),
    ],
    "pizza-scirocco-bordo-sottile": [
      sez("Impasto",
        "Nell’impastatrice impasta {farina} di farina con {acqua_autolisi} d’acqua per 2 minuti e lascia riposare coperto per 45 minuti.",
        "Aggiungi {lievito} di lievito sciolto in {acqua_lievito} d’acqua e impasta per 3-4 minuti.",
        "Unisci {sale} di sale e impasta per 6 minuti, poi aggiungi a filo {acqua_finale} d’acqua e {olio} di olio, finché l’impasto è liscio e si stacca dalle pareti."),
      sez("Lievitazione",
        "Lascia l’impasto un’ora a temperatura ambiente, con un giro di pieghe ogni 20 minuti, poi chiudilo e mettilo in frigo per 16 ore.",
        "Dividilo in {porzioni} panetti da {peso_panetto}, arrotondali e lasciali lievitare coperti per 3-4 ore a temperatura ambiente.",
        "Se vuoi farla in giornata, senza frigo: comincia 7 ore prima di infornare, lascia l’impasto 2 ore, con le pieghe nella prima, poi forma i panetti e lasciali lievitare per circa 4 ore."),
      sez("Cottura",
        "Un’ora prima accendi il forno al massimo, statico, con la pietra refrattaria sul ripiano medio-alto.",
        "Allarga ogni panetto con le dita fino a 30 cm, schiacciando anche il bordo; non usare il mattarello.",
        "Condisci e cuoci sulla pietra per 6-8 minuti, con il grill acceso nell’ultimo minuto."),
    ],
    "brownies-light-banana-mela-yogurt": [
      sez("Preparazione",
        "Mezz’ora prima tira fuori dal frigo {uovo} e lo yogurt. Spolvera lo stampo di silicone da 16 × 16 cm con {cacao_stampo} di cacao.",
        "Schiaccia {frutta} fino a farne una crema liscia e mescolala con {yogurt} di yogurt greco. Con la mela, invece, cuocila a cubetti al microonde per 3-4 minuti, riducila in purea densa e aggiungi lo yogurt e {cannella} di cannella.",
        "Sciogli {cioccolato} di cioccolato con {burro} di burro al microonde, 20 secondi alla volta, mescolando."),
      sez("Impasto",
        "Monta le uova con {zucchero} di zucchero alla massima velocità per 5-6 minuti, finché sono chiare e raddoppiate.",
        "A velocità minima versa a filo il cioccolato caldo, poi la crema di frutta in due volte.",
        "Setaccia sopra {cacao} di cacao, {farina} di farina e {sale} di sale e incorporali con la spatola, senza insistere."),
      sez("Cottura",
        "Preriscalda la friggitrice a 160 °C, metti lo stampo nel cestello, versa l’impasto e cospargi {granella} di granella.",
        "Cuoci per 25-30 minuti, coprendo con l’alluminio verso il dodicesimo se la superficie è già scura; lo stecchino deve uscire con qualche briciola umida. In forno: statico a 170 °C per 28-32 minuti.",
        "Lascialo raffreddare per almeno un’ora senza coprirlo, poi sformalo e taglialo in {porzioni} pezzi."),
    ],
    "torta-keto-mandorle-cacao-yogurt": [
      sez("Impasto",
        "Mezz’ora prima tira fuori dal frigo {uovo} e {yogurt} di yogurt greco. Metti un disco di carta forno sul fondo dello stampo da 22 cm e ungi le pareti.",
        "Fondi {cioccolato} di cioccolato al 95% e lascialo intiepidire.",
        "Monta le uova con {eritritolo} di eritritolo, {sale} di sale e {vaniglia} di vaniglia per 3-4 minuti, finché sono più che raddoppiate.",
        "Unisci lo yogurt con pochi giri di fruste, poi il cioccolato tiepido a filo, mescolando con la spatola.",
        "Accendi la friggitrice a 145-150 °C. Mescola {mandorle} di farina di mandorle con {whey} di whey, {cacao} di cacao e {lievito} di lievito setacciati e incorporali in tre volte con la spatola. Assaggia e, se serve, aggiungi {stevia} di stevia."),
      sez("Cottura",
        "Versa l’impasto nello stampo, livellalo e cuoci in friggitrice a 145-150 °C per 30-35 minuti in tutto.",
        "Fra il dodicesimo e il quindicesimo minuto copri la torta con un foglio d’alluminio ben rimboccato sotto il bordo; dal venticinquesimo fai la prova dello stecchino, che deve uscire con qualche briciola umida. In forno: statico a 160 °C per 30-35 minuti.",
        "Lasciala 30 minuti nello stampo, sformala e falla raffreddare per un’ora prima di tagliarla in 10 fette. Si conserva in frigo per quattro o cinque giorni."),
    ],
    "nuvola-keto-cioccolato": [
      sez("Preparazione",
        "Mezz’ora prima tira fuori dal frigo {albume} di albume. Accendi il forno ventilato a 180 °C e fodera una teglia con carta forno.",
        "Trita {cioccolato} di cioccolato a pezzetti, mescolalo con un cucchiaino della farina di mandorle e tienilo in frigo."),
      sez("Impasto",
        "In una ciotola pulita e sgrassata monta l’albume con {sale} di sale e {limone} di succo di limone finché è spumoso.",
        "Aggiungi {eritritolo} di eritritolo un cucchiaio alla volta, poi {vaniglia} di vaniglia e {stevia} di stevia, e monta finché la neve è ferma e lucida.",
        "Incorpora con la spatola il resto della farina di mandorle ({mandorle} in tutto) e poi il cioccolato, con pochi movimenti dal basso verso l’alto."),
      sez("Cottura",
        "Forma sulla teglia una nuvola larga 20 cm e alta 3-4 cm, oppure 6 nuvolette, e inforna subito: 15-18 minuti la grande, 10-12 le piccole, senza aprire nei primi 10.",
        "Lasciala riposare 5 minuti, staccala dalla carta e servila tiepida, divisa in {porzioni}."),
    ],
    "patate-al-forno-croccanti": [
      sez("Preparazione",
        "Accendi il forno statico a 220 °C con dentro, sul secondo livello dal basso, una teglia di metallo con {olio_teglia} di olio.",
        "Sbuccia {patate} di patate e tagliale a cubetti di 2,5 cm.",
        "Mettile in acqua fredda con {sale_acqua} di sale grosso e {bicarbonato} di bicarbonato, porta a bollore e cuoci per 7-8 minuti: devono essere morbide fuori e ancora sode al centro.",
        "Scolale, lasciale asciugare 2-3 minuti, poi rimettile nella pentola con {olio_condimento} di olio e scuotile con il coperchio chiuso, finché i bordi si sfrangiano.",
        "Trita gli aghi di {rosmarino} di rosmarino e {salvia} di salvia e mescolali con {sale_fino} di sale fino e {pepe} di pepe."),
      sez("Cottura",
        "Versa le patate nella teglia rovente, in un solo strato, e cuoci per 20 minuti senza toccarle.",
        "Girale, aggiungi {aglio} d’aglio con la buccia e cuoci per altri 15 minuti.",
        "Girale ancora, cospargi {parmigiano} di parmigiano e il trito di erbe e cuoci per 7-10 minuti, finché sono dorate. Servile subito.",
        "In friggitrice ad aria, invece: metti tutto l’olio nella pentola, poi cuoci a 200 °C per 18-22 minuti, in due giri, scuotendo il cestello ogni 6-7 minuti; parmigiano ed erbe negli ultimi 2 minuti."),
    ],
    "medaglioni-patate-croccanti": [
      sez("Preparazione",
        "Accendi il forno statico a 220 °C con una teglia vuota dentro, sul secondo livello dal basso.",
        "Fai sciogliere {burro} di burro con {salvia} di salvia e {rosmarino} di rosmarino finché la schiuma si placa e il burro diventa color nocciola; trita le erbe e rimettile nel burro.",
        "Grattugia {patate} di patate con i fori grossi, strizzale con forza in un canovaccio e, dopo 3-4 minuti, recupera l’amido depositato sul fondo del liquido.",
        "Mescola patate, amido, burro, {pecorino} di pecorino, {sale} di sale e {pepe} di pepe.",
        "Su un foglio di carta forno forma {porzioni} medaglioni con un coppapasta da 8 cm, spessi mezzo centimetro e ben pressati, e spennellali con metà di {olio} di olio."),
      sez("Cottura",
        "Fai scivolare la carta sulla teglia rovente e cuoci per 15 minuti; girali, spennellali con l’olio rimasto e cuoci per altri 8-10 minuti, finché sono dorati.",
        "In friggitrice ad aria, invece: 10 minuti a 200 °C, poi girali e cuoci per altri 4-6 minuti."),
    ],
  };
  for (const r of window.RICETTARIO.ricette) if (!r.semplice && S[r.id]) r.semplice = S[r.id];
})();

/* Dolci senza zucchero portati dal Protocollo SOFIA (aggiunti lì il 17 dicembre 2026):
   torte con farina 00, eritritolo e stevia, due monoporzioni e una sbriciolata */
(() => {
  const R = window.RICETTARIO;
  const ERITRITOLO = "Se lo hai granulare, riducilo in polvere nel frullatore o nel macinacaffè: i cristalli interi si sciolgono male e restano croccanti nella mollica. Dolcifica circa il 70% dello zucchero; in quantità abbondanti può gonfiare, perciò meglio una fetta alla volta.";
  const STEVIA = "La stevia pura è circa 200-300 volte più dolce dello zucchero: ne basta una punta, e una punta in più lascia un retrogusto amaro, di liquirizia. Con un dolcificante già pronto di eritritolo e stevia, usa al posto di entrambi la quantità che la confezione indica per lo zucchero equivalente.";
  const OLIO = "Un olio delicato non copre i profumi del dolce. Tieni da parte un velo d’olio per le pareti dello stampo.";
  const LIEVITO = "Mezza bustina da 16 g.";
  const NOTA_NUTRI = "I carboidrati sono netti, cioè escludono fibre e polioli: l’eritritolo non viene metabolizzato e la stevia non apporta calorie. Con la farina 00 il dolce non è chetogenico, ma resta senza zuccheri aggiunti. I valori per 100 g restano validi anche se cambi stampo; le cifre sono stime calcolate sui valori medi degli ingredienti.";
  const FRIGGITRICE_STAMPO = "Nel cestello entra in genere uno stampo da 18 cm: imposta questa misura nel calcolatore, che riduce le dosi a circa due terzi.";

  R.ricette.push(
    /* ---------- Torta soffice agli agrumi con farina 00 ---------- */
    {
      id: "torta-soffice-agrumi-farina",
      titolo: "Torta soffice agli agrumi con eritritolo e stevia",
      categoria: "dolci-light",
      sottocategoria: "Torte",
      stampo: { forma: "tonda", diametro: 22 },
      descrizione: "Torta soffice senza zucchero, con farina 00, uova separate e albumi montati, profumata di scorza di limone e d’arancia. Eritritolo e una punta di stevia sostituiscono lo zucchero. È la sorella non chetogenica della torta alle mandorle: più leggera nei grassi, ma con circa 12 g di carboidrati netti per fetta. Nello stampo da 22 cm se ne ricavano 10 fette da circa 54 g.",
      tempi: { preparazione: "30 min + 35-40 min di cottura", riposo: "30 min per portare le uova a temperatura ambiente + almeno 1 ora di raffreddamento" },
      ingredienti: [
        { id: "uovo", nome: "medie (circa 55 g senza guscio ciascuno), a temperatura ambiente", q: 5, unita: "uovo", intero: true, nota: "Vanno separate: i tuorli legano l’impasto, gli albumi montati gli danno leggerezza. Separale ancora fredde, perché il tuorlo freddo si rompe meno facilmente, poi lasciale a temperatura ambiente." },
        { id: "farina", nome: "Farina 00", q: 150, unita: "g" },
        { id: "eritritolo", nome: "Eritritolo a velo", q: 60, unita: "g", nota: "Un terzo va nei tuorli, il resto negli albumi. " + ERITRITOLO },
        { id: "stevia", nome: "di cucchiaino di stevia pura in polvere (circa 0,1 g)", q: 1, unita: "punta", unitaPlurale: "punte", intero: true, nota: STEVIA },
        { id: "olio", nome: "Olio extravergine d’oliva dal fruttato leggero", q: 75, unita: "g", nota: OLIO },
        { id: "acqua", nome: "Acqua", q: 50, unita: "g", nota: "Ammorbidisce la crema di tuorli, che con la farina 00 e senza zucchero verrebbe troppo soda." },
        { id: "succo", nome: "Succo di limone filtrato", q: 25, unita: "g", nota: "È il succo di circa mezzo limone: spremi lo stesso di cui grattugi la scorza." },
        { id: "limone", nome: "non trattato, solo la scorza grattugiata", q: 1, unita: "limone", intero: true },
        { id: "arancia", nome: "non trattata, solo la scorza grattugiata", q: 1, unita: "arancia", intero: true, nota: "Grattugia soltanto la parte colorata: quella bianca sottostante è amara." },
        { id: "lievito", nome: "Lievito istantaneo per dolci", q: 8, unita: "g", nota: LIEVITO },
        { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico" }
      ],
      derivati: [
        { id: "eritritolo_tuorli", unita: "g", calcola: (m) => m.eritritolo.q / 3 },
        { id: "eritritolo_albumi", unita: "g", calcola: (m) => m.eritritolo.q - m.eritritolo_tuorli.q }
      ],
      nutrizione: {
        porzione: "Per fetta (circa 54 g)",
        peso: 54,
        valori: { energia: 155, grassi: 10.0, saturi: 1.9, carboidrati: 11.9, zuccheri: 0.5, polioli: 6.0, fibre: 0.3, proteine: 5.1, sale: 0.3 },
        nota: "Stima indicativa per la dose dello stampo da 22 cm, che pesa circa 535 g da cotta, divisa in 10 fette. " + NOTA_NUTRI
      },
      approfondimento: "La struttura è quella di una chiffon semplificata. I tuorli, montati con un terzo dell’eritritolo, emulsionano l’olio e l’acqua e accolgono la farina in una crema morbida; gli albumi, montati con il resto, formano la schiuma che solleva la torta e che va incorporata senza smontarla. Il glutine della farina 00 fissa poi la struttura in cottura, ed è per questo che la mollica regge meglio di quella senza farina. L’eritritolo, a differenza dello zucchero, non caramellizza e non trattiene l’umidità: la superficie resta chiara, sicché la cottura si giudica con lo stecchino e non dal colore, e la torta si asciuga un po’ prima di una tradizionale. La stevia completa la dolcezza, perché l’eritritolo da solo, a queste dosi, addolcisce meno dello zucchero; ma va dosata con mano leggera, perché in eccesso diventa amara.",
      semplice: [
        {
          titolo: "In breve",
          passi: [
            { titolo: "Preparare", testo: "Separa {uovo} e lascia tuorli e albumi a temperatura ambiente per mezz’ora. Accendi il forno statico a 170 °C, fodera il fondo dello stampo con carta forno e ungi le pareti." },
            { titolo: "Polveri", testo: "Setaccia {farina} di farina con {lievito} di lievito e {sale} di sale." },
            { titolo: "Tuorli", testo: "Monta i tuorli con {eritritolo_tuorli} di eritritolo e {stevia} di stevia per 3-4 minuti. Versa a filo {olio} di olio, poi {acqua} d’acqua, {succo} di succo di limone e la scorza di {limone} e di {arancia}. Unisci le polveri." },
            { titolo: "Albumi", testo: "Con le fruste pulite monta gli albumi, aggiungendo {eritritolo_albumi} di eritritolo un cucchiaio alla volta, fino a punte morbide e lucide." },
            { titolo: "Unire", testo: "Mescola un quarto degli albumi all’impasto, poi incorpora il resto in due volte, dal basso verso l’alto." },
            { titolo: "Cuocere", testo: "Cuoci per 35-40 minuti senza aprire il forno nei primi 25, finché lo stecchino esce asciutto. Lasciala 10 minuti nel forno spento e socchiuso, poi falla raffreddare prima di tagliarla." }
          ]
        }
      ],
      procedimento: [
        {
          titolo: "Prima di cominciare",
          passi: [
            { titolo: "Separare le uova", testo: "Separa {uovo} ancora fredde di frigorifero: gli albumi in una ciotola ampia di vetro o d’acciaio, perfettamente pulita e asciutta, i tuorli in un’altra. Basta una traccia di tuorlo o di grasso a impedire agli albumi di montare. Copri le ciotole e lasciale a temperatura ambiente per mezz’ora: gli albumi non più freddi montano più in fretta e di più." },
            { titolo: "Forno e stampo", testo: "Sistema la griglia a metà altezza e accendi il forno statico a 170 °C. Fodera il fondo dello stampo a cerniera con un disco di carta forno, chiudendolo fra la base e l’anello, e ungi le pareti con un velo d’olio steso con la carta da cucina." },
            { titolo: "Polveri e agrumi", testo: "Setaccia insieme {farina} di farina, {lievito} di lievito e {sale} di sale. Grattugia la scorza di {limone} e di {arancia}, soltanto la parte colorata, e spremi e filtra {succo} di succo di limone, tenendone da parte mezzo cucchiaino per gli albumi." }
          ]
        },
        {
          titolo: "Impasto",
          passi: [
            { titolo: "Montare i tuorli", testo: "Aggiungi ai tuorli {eritritolo_tuorli} di eritritolo e {stevia} di stevia e montali con le fruste elettriche a velocità media per 3-4 minuti, finché sono chiari, gonfi e cremosi." },
            { titolo: "Liquidi", testo: "Senza fermare le fruste versa {olio} di olio a filo sottile, come per una maionese, perché l’emulsione non si separi. Aggiungi poi {acqua} d’acqua, il succo di limone e le scorze." },
            { titolo: "Polveri", testo: "Unisci le polveri in due volte e incorporale con una spatola, solo finché non vedi più farina asciutta. Mescolare a lungo svilupperebbe il glutine e renderebbe la torta gommosa." },
            { titolo: "Pulire le fruste", testo: "Lava le fruste con acqua calda e detersivo e asciugale con cura: anche un velo di tuorlo impedirebbe agli albumi di montare." },
            { titolo: "Montare gli albumi", testo: "Monta gli albumi con il mezzo cucchiaino di succo tenuto da parte, partendo a velocità media. Quando sono bianchi e spumosi passa alla velocità alta e aggiungi {eritritolo_albumi} di eritritolo un cucchiaio alla volta. Fermati quando la schiuma è lucida e, sollevando le fruste, forma punte che si piegano appena in cima: di solito bastano 4-6 minuti. Albumi troppo sodi diventano granulosi e si incorporano male." },
            { titolo: "Incorporare", testo: "Mescola con decisione un quarto degli albumi all’impasto, per ammorbidirlo. Aggiungi il resto in due volte e incorporalo con la spatola, con movimenti lenti dal basso verso l’alto, ruotando la ciotola a ogni passata. Fermati appena spariscono le striature bianche." }
          ]
        },
        {
          titolo: "Cottura",
          passi: [
            { titolo: "Infornare", testo: "Versa l’impasto nello stampo, livellalo con delicatezza e batti lo stampo una volta sul piano, per far salire le bolle più grosse. Inforna subito." },
            { titolo: "Cuocere", testo: "Cuoci a 170 °C per 35-40 minuti, senza aprire il forno nei primi 25: un colpo d’aria fredda, quando la struttura non si è ancora fissata, fa abbassare la torta. La superficie resterà piuttosto chiara, perché l’eritritolo non caramellizza." },
            { titolo: "Prova di cottura", testo: "È pronta quando, premuta al centro, torna su e lo stecchino esce asciutto. Se esce umido, prosegui a intervalli di 3 minuti." },
            { titolo: "Raffreddare", testo: "Spegni e lascia la torta nel forno con lo sportello socchiuso per 10 minuti: il passaggio graduale al freddo ne limita il calo. Poi falla raffreddare del tutto su una gratella prima di sformarla e tagliarla in 10 fette." }
          ]
        },
        {
          titolo: "In friggitrice ad aria",
          passi: [
            { titolo: "Stampo", testo: FRIGGITRICE_STAMPO + " Preriscalda la friggitrice a 160 °C per 5 minuti e prepara lo stampo come per il forno." },
            { titolo: "Cuocere", testo: "Prepara l’impasto allo stesso modo e cuoci a 155 °C per 30-35 minuti, senza aprire il cestello nei primi 20. Se la superficie scurisce troppo, coprila con un foglio d’alluminio fermato bene sui bordi, perché l’aria non lo sollevi." },
            { titolo: "Raffreddare", testo: "Lasciala 10 minuti nel cestello a friggitrice spenta, poi falla raffreddare del tutto prima di sformarla." }
          ]
        },
        {
          titolo: "Conservazione",
          passi: [
            { titolo: "Dove tenerla", testo: "Sotto una campana di vetro per 2 giorni, oppure in frigorifero, ben chiusa, per 4 giorni, togliendola mezz’ora prima di servirla. Si congela a fette avvolte una per una." }
          ]
        },
        {
          titolo: "Se qualcosa va storto",
          passi: [
            { titolo: "Bassa e compatta", testo: "Gli albumi si sono smontati mentre li incorporavi, oppure erano troppo sodi. La volta successiva fermati alle punte morbide e incorporali con movimenti più lenti." },
            { titolo: "Sgonfia al centro", testo: "Era poco cotta, o il forno è stato aperto troppo presto. Prolunga la cottura finché lo stecchino esce asciutto." },
            { titolo: "Retrogusto amaro", testo: "C’era troppa stevia: la volta successiva usane meno della punta, oppure aumenta l’eritritolo di 10-15 g e togli la stevia." }
          ]
        }
      ]
    },

    /* ---------- Torta soffice al cacao ---------- */
    {
      id: "torta-soffice-cacao-eritritolo",
      titolo: "Torta soffice al cacao con eritritolo e stevia",
      categoria: "dolci-light",
      sottocategoria: "Torte",
      stampo: { forma: "tonda", diametro: 22 },
      descrizione: "Torta al cacao senza zucchero e senza burro, con uova intere montate a lungo e cacao sciolto nell’acqua calda, che rende la mollica umida e il profumo più intenso. Eritritolo e una punta di stevia sostituiscono lo zucchero. Nello stampo da 22 cm se ne ricavano 10 fette da circa 52 g, con circa 10 g di carboidrati netti ciascuna.",
      tempi: { preparazione: "20 min + 30-35 min di cottura", riposo: "15 min nello stampo + raffreddamento" },
      ingredienti: [
        { id: "uovo", nome: "medie, a temperatura ambiente", q: 4, unita: "uovo", intero: true, nota: "Si montano intere, quindi devono essere a temperatura ambiente: da fredde montano molto meno. Se le hai appena tolte dal frigorifero, tienile 10 minuti in una ciotola d’acqua tiepida." },
        { id: "farina", nome: "Farina 00", q: 120, unita: "g" },
        { id: "cacao", nome: "Cacao amaro in polvere", q: 30, unita: "g", nota: "Più è scuro e di qualità, più la torta sa di cioccolato. Il cacao è fra gli alimenti più ricchi di nichel." },
        { id: "eritritolo", nome: "Eritritolo a velo", q: 70, unita: "g", nota: ERITRITOLO },
        { id: "stevia", nome: "di cucchiaino di stevia pura in polvere (circa 0,1 g)", q: 1, unita: "punta", unitaPlurale: "punte", intero: true, nota: STEVIA },
        { id: "olio", nome: "Olio extravergine d’oliva dal fruttato leggero", q: 60, unita: "g", nota: OLIO },
        { id: "acqua", nome: "Acqua calda", q: 120, unita: "g", nota: "Va appena tolta dal bollitore: scioglie il cacao e ne sprigiona l’aroma." },
        { id: "vaniglia", nome: "di estratto di vaniglia", q: 1, unita: "cucchiaino" },
        { id: "lievito", nome: "Lievito istantaneo per dolci", q: 8, unita: "g", nota: LIEVITO },
        { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico" }
      ],
      nutrizione: {
        porzione: "Per fetta (circa 52 g)",
        peso: 52,
        valori: { energia: 136, grassi: 8.6, saturi: 1.9, carboidrati: 9.9, zuccheri: 0.4, polioli: 7.0, fibre: 1.2, proteine: 4.7, sale: 0.3 },
        nota: "Stima indicativa per la dose dello stampo da 22 cm, che pesa circa 525 g da cotta, divisa in 10 fette. " + NOTA_NUTRI
      },
      approfondimento: "Qui le uova non si separano ma si montano intere, a lungo, come per un pan di Spagna: la leggerezza viene tutta dall’aria incorporata in quei 8-10 minuti, e il lievito la completa. Il cacao sciolto nell’acqua calda fa due cose. Libera gli aromi che, in polvere, restano chiusi, e si idrata prima di entrare nell’impasto: aggiunto secco assorbirebbe l’umidità della mollica e la renderebbe asciutta. La crema va però lasciata intiepidire, perché da calda smonterebbe le uova. L’olio, al posto del burro, mantiene la torta morbida anche fredda, dato che non indurisce a temperatura ambiente.",
      semplice: [
        {
          titolo: "In breve",
          passi: [
            { titolo: "Preparare", testo: "Accendi il forno statico a 170 °C, fodera il fondo dello stampo e ungi le pareti. Sciogli {cacao} di cacao in {acqua} d’acqua calda e lascia intiepidire." },
            { titolo: "Polveri", testo: "Setaccia {farina} di farina con {lievito} di lievito e {sale} di sale." },
            { titolo: "Uova", testo: "Monta {uovo} con {eritritolo} di eritritolo e {stevia} di stevia per 8-10 minuti, finché il composto scrive." },
            { titolo: "Liquidi", testo: "A velocità bassa versa {olio} di olio a filo, poi la crema di cacao e {vaniglia} di vaniglia." },
            { titolo: "Polveri", testo: "Incorpora le polveri in tre volte con la spatola, dal basso verso l’alto." },
            { titolo: "Cuocere", testo: "Cuoci per 30-35 minuti, finché lo stecchino esce asciutto o con qualche briciola umida. Lasciala 15 minuti nello stampo, poi sformala." }
          ]
        }
      ],
      procedimento: [
        {
          titolo: "Prima di cominciare",
          passi: [
            { titolo: "Forno e stampo", testo: "Sistema la griglia a metà altezza e accendi il forno statico a 170 °C. Fodera il fondo dello stampo a cerniera con carta forno e ungi le pareti con un velo d’olio." },
            { titolo: "Crema di cacao", testo: "In una ciotolina versa {cacao} di cacao e aggiungi poco alla volta {acqua} d’acqua calda, mescolando con una frusta fino a una crema liscia e lucida, senza grumi. Lasciala intiepidire mentre prepari il resto." },
            { titolo: "Polveri", testo: "Setaccia insieme {farina} di farina, {lievito} di lievito e {sale} di sale." }
          ]
        },
        {
          titolo: "Impasto",
          passi: [
            { titolo: "Montare le uova", testo: "In una ciotola capiente monta {uovo} intere con {eritritolo} di eritritolo e {stevia} di stevia, a velocità alta, per 8-10 minuti. Sono pronte quando il composto è chiaro, ha almeno triplicato il volume e, sollevando le fruste, ricade a nastro lasciando una traccia che resta in superficie per qualche secondo." },
            { titolo: "Liquidi", testo: "Abbassa la velocità e versa {olio} di olio a filo sottile. Aggiungi la crema di cacao, ormai tiepida, e {vaniglia} di vaniglia, e smetti di montare appena sono amalgamate." },
            { titolo: "Polveri", testo: "Unisci le polveri in tre volte con una spatola, con movimenti lenti dal basso verso l’alto, ruotando la ciotola. Fermati appena non vedi più farina: l’impasto deve restare gonfio." }
          ]
        },
        {
          titolo: "Cottura",
          passi: [
            { titolo: "Cuocere", testo: "Versa nello stampo, livella e inforna subito. Cuoci a 170 °C per 30-35 minuti, senza aprire il forno nei primi 20." },
            { titolo: "Prova di cottura", testo: "Il colore scuro del cacao non aiuta a giudicare: affidati allo stecchino, che deve uscire asciutto o con qualche briciola umida, non bagnato. Una torta al cacao cotta troppo diventa asciutta in fretta." },
            { titolo: "Raffreddare", testo: "Lasciala 15 minuti nello stampo, poi passa un coltello lungo il bordo, aprila e falla raffreddare su una gratella. In superficie, se vuoi, una spolverata di eritritolo a velo al posto dello zucchero a velo." }
          ]
        },
        {
          titolo: "In friggitrice ad aria",
          passi: [
            { titolo: "Stampo", testo: FRIGGITRICE_STAMPO + " Preriscalda la friggitrice a 160 °C per 5 minuti e prepara lo stampo come per il forno." },
            { titolo: "Cuocere", testo: "Cuoci a 155 °C per 25-30 minuti. Se la superficie scurisce troppo, coprila con un foglio d’alluminio fermato bene sui bordi. È pronta quando lo stecchino esce asciutto o con qualche briciola umida." }
          ]
        },
        {
          titolo: "Conservazione",
          passi: [
            { titolo: "Dove tenerla", testo: "Sotto una campana di vetro per 3 giorni. Si congela a fette avvolte una per una." }
          ]
        },
        {
          titolo: "Se qualcosa va storto",
          passi: [
            { titolo: "Bassa e pesante", testo: "Le uova non erano montate abbastanza, oppure la crema di cacao era ancora calda e le ha smontate. Montale più a lungo, finché il composto scrive, e aspetta che la crema sia tiepida." },
            { titolo: "Asciutta", testo: "La cottura è stata troppo lunga: la volta successiva sforna appena lo stecchino esce con qualche briciola umida." }
          ]
        }
      ]
    },

    /* ---------- Torta allo yogurt greco e mirtilli ---------- */
    {
      id: "torta-yogurt-greco-mirtilli",
      titolo: "Torta allo yogurt greco e mirtilli con eritritolo e stevia",
      categoria: "dolci-light",
      sottocategoria: "Torte",
      stampo: { forma: "tonda", diametro: 22 },
      descrizione: "Torta morbida e umida senza zucchero, con yogurt greco nell’impasto, mirtilli interi e scorza di limone. Eritritolo e una punta di stevia sostituiscono lo zucchero. Nello stampo da 22 cm se ne ricavano 10 fette da circa 64 g, con circa 16 g di carboidrati netti ciascuna.",
      tempi: { preparazione: "20 min + 40-45 min di cottura", riposo: "15 min nello stampo + raffreddamento" },
      ingredienti: [
        { id: "uovo", nome: "medie, a temperatura ambiente", q: 3, unita: "uovo", intero: true },
        { id: "yogurt", nome: "Yogurt greco bianco", q: 170, unita: "g", nota: "È un vasetto grande. Toglilo dal frigorifero insieme alle uova: freddo irrigidirebbe l’olio e appesantirebbe l’impasto." },
        { id: "farina", nome: "Farina 00", q: 180, unita: "g", nota: "Tienine da parte un cucchiaio per infarinare i mirtilli." },
        { id: "mirtilli", nome: "Mirtilli, freschi o surgelati", q: 125, unita: "g", nota: "È una vaschetta. Quelli surgelati si usano senza scongelarli, altrimenti perdono il succo e colorano l’impasto di viola. Vanno bene anche lamponi o fragole a pezzetti." },
        { id: "eritritolo", nome: "Eritritolo a velo", q: 60, unita: "g", nota: ERITRITOLO },
        { id: "stevia", nome: "di cucchiaino di stevia pura in polvere (circa 0,1 g)", q: 1, unita: "punta", unitaPlurale: "punte", intero: true, nota: STEVIA },
        { id: "olio", nome: "Olio extravergine d’oliva dal fruttato leggero", q: 50, unita: "g", nota: OLIO },
        { id: "limone", nome: "non trattato, solo la scorza grattugiata", q: 1, unita: "limone", intero: true },
        { id: "lievito", nome: "Lievito istantaneo per dolci", q: 8, unita: "g", nota: LIEVITO },
        { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico" }
      ],
      nutrizione: {
        porzione: "Per fetta (circa 64 g)",
        peso: 64,
        valori: { energia: 147, grassi: 6.9, saturi: 1.4, carboidrati: 15.7, zuccheri: 2.1, polioli: 6.0, fibre: 0.7, proteine: 5.8, sale: 0.3 },
        nota: "Stima indicativa per la dose dello stampo da 22 cm, che pesa circa 645 g da cotta, divisa in 10 fette, con yogurt greco al 2% di grassi. " + NOTA_NUTRI
      },
      approfondimento: "Lo yogurt greco sostituisce una parte del grasso e porta proteine e acidità: le proteine aiutano la mollica a restare umida anche il giorno dopo, e l’acidità reagisce con il lievito dando una spinta in più alla lievitazione. Le uova si montano solo 5 minuti, perché qui la leggerezza dipende soprattutto dal lievito: l’impasto, appesantito da yogurt e frutta, non conserverebbe comunque tutta l’aria di una montata lunga. I mirtilli si infarinano perché la farina crea attorno a loro una pellicola che li trattiene nell’impasto mentre cuoce: senza, scenderebbero sul fondo.",
      semplice: [
        {
          titolo: "In breve",
          passi: [
            { titolo: "Preparare", testo: "Accendi il forno statico a 170 °C, fodera il fondo dello stampo e ungi le pareti. Setaccia {farina} di farina con {lievito} di lievito e {sale} di sale e tienine da parte un cucchiaio." },
            { titolo: "Uova", testo: "Monta {uovo} con {eritritolo} di eritritolo e {stevia} di stevia per 5 minuti. A velocità bassa versa {olio} di olio a filo, poi {yogurt} di yogurt e la scorza di {limone}." },
            { titolo: "Polveri e mirtilli", testo: "Incorpora le polveri con la spatola. Infarina {mirtilli} di mirtilli con il cucchiaio tenuto da parte e uniscili delicatamente." },
            { titolo: "Cuocere", testo: "Cuoci per 40-45 minuti, finché lo stecchino, infilato dove non ci sono mirtilli, esce asciutto. Lasciala 15 minuti nello stampo, poi sformala." }
          ]
        }
      ],
      procedimento: [
        {
          titolo: "Prima di cominciare",
          passi: [
            { titolo: "Forno e stampo", testo: "Sistema la griglia a metà altezza e accendi il forno statico a 170 °C. Fodera il fondo dello stampo a cerniera con carta forno e ungi le pareti con un velo d’olio." },
            { titolo: "Polveri", testo: "Setaccia insieme {farina} di farina, {lievito} di lievito e {sale} di sale, e tieni da parte in una ciotolina un cucchiaio della miscela." }
          ]
        },
        {
          titolo: "Impasto",
          passi: [
            { titolo: "Montare le uova", testo: "Monta {uovo} con {eritritolo} di eritritolo e {stevia} di stevia per 5 minuti, finché sono chiare e spumose." },
            { titolo: "Olio e yogurt", testo: "A velocità bassa versa {olio} di olio a filo, poi aggiungi {yogurt} di yogurt a cucchiaiate e la scorza grattugiata di {limone}, solo la parte gialla." },
            { titolo: "Polveri", testo: "Unisci le polveri in due volte con una spatola, solo finché non vedi più farina asciutta: un impasto lavorato troppo dà una torta gommosa." },
            { titolo: "Mirtilli", testo: "Passa {mirtilli} di mirtilli nel cucchiaio di farina tenuto da parte, rigirandoli finché sono velati, e incorporali con due o tre passate di spatola, senza schiacciarli." }
          ]
        },
        {
          titolo: "Cottura",
          passi: [
            { titolo: "Cuocere", testo: "Versa nello stampo, livella e cuoci a 170 °C per 40-45 minuti. Se dopo 30 minuti la superficie è già dorata, coprila con un foglio d’alluminio." },
            { titolo: "Prova di cottura", testo: "Infila lo stecchino in un punto senza mirtilli: un mirtillo scoppiato lo bagnerebbe anche a torta cotta. Deve uscire asciutto." },
            { titolo: "Raffreddare", testo: "Lasciala 15 minuti nello stampo, poi sformala e falla raffreddare su una gratella." }
          ]
        },
        {
          titolo: "In friggitrice ad aria",
          passi: [
            { titolo: "Stampo", testo: FRIGGITRICE_STAMPO + " Preriscalda la friggitrice a 160 °C per 5 minuti e prepara lo stampo come per il forno." },
            { titolo: "Cuocere", testo: "Cuoci a 155 °C per 35-40 minuti. Se la superficie scurisce troppo, coprila con un foglio d’alluminio fermato bene sui bordi. È pronta quando lo stecchino, infilato dove non ci sono mirtilli, esce asciutto." }
          ]
        },
        {
          titolo: "Conservazione",
          passi: [
            { titolo: "Dove tenerla", testo: "Per lo yogurt e la frutta va in frigorifero, ben chiusa, per 3 giorni; toglila mezz’ora prima di servirla. Si congela a fette avvolte una per una." }
          ]
        },
        {
          titolo: "Se qualcosa va storto",
          passi: [
            { titolo: "Mirtilli sul fondo", testo: "Non erano infarinati, oppure l’impasto era troppo fluido. Infarinali bene e, se l’impasto ti sembra molle, aggiungi un cucchiaio di farina." },
            { titolo: "Umida al centro", testo: "Era poco cotta: lo yogurt e la frutta allungano i tempi. Prosegui a intervalli di 5 minuti, coprendo con l’alluminio." }
          ]
        }
      ]
    },

    /* ---------- Torta di mele e cannella ---------- */
    {
      id: "torta-mele-cannella-eritritolo",
      titolo: "Torta di mele e cannella con eritritolo e stevia",
      categoria: "dolci-light",
      sottocategoria: "Torte",
      stampo: { forma: "tonda", diametro: 22 },
      descrizione: "Torta di mele senza zucchero, con una mela a cubetti nell’impasto e una a fettine disposte a raggiera in superficie, yogurt greco e cannella. Eritritolo e una punta di stevia sostituiscono lo zucchero. Nello stampo da 22 cm se ne ricavano 10 fette da circa 68 g, con circa 16-17 g di carboidrati netti ciascuna.",
      tempi: { preparazione: "25 min + 40-45 min di cottura", riposo: "15 min nello stampo + raffreddamento" },
      ingredienti: [
        { id: "uovo", nome: "medie, a temperatura ambiente", q: 3, unita: "uovo", intero: true },
        { id: "farina", nome: "Farina 00", q: 160, unita: "g" },
        { id: "mele", nome: "medie (circa 300 g da sbucciate)", q: 2, unita: "mela", unitaPlurale: "mele", intero: true, nota: "Meglio mele con un po’ di acidità, come Granny Smith o renette: tengono la forma in cottura e danno più gusto a una torta senza zucchero." },
        { id: "succo", nome: "Succo di limone", q: 20, unita: "g", nota: "Il succo di circa mezzo limone: impedisce alle mele tagliate di annerire." },
        { id: "yogurt", nome: "Yogurt greco bianco", q: 80, unita: "g" },
        { id: "eritritolo", nome: "Eritritolo a velo", q: 60, unita: "g", nota: ERITRITOLO },
        { id: "stevia", nome: "di cucchiaino di stevia pura in polvere (circa 0,1 g)", q: 1, unita: "punta", unitaPlurale: "punte", intero: true, nota: STEVIA },
        { id: "olio", nome: "Olio extravergine d’oliva dal fruttato leggero", q: 50, unita: "g", nota: OLIO },
        { id: "cannella", nome: "di cannella in polvere, più un pizzico per la superficie", q: 1, unita: "cucchiaino" },
        { id: "lievito", nome: "Lievito istantaneo per dolci", q: 8, unita: "g", nota: LIEVITO },
        { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico" }
      ],
      nutrizione: {
        porzione: "Per fetta (circa 68 g)",
        peso: 68,
        valori: { energia: 144, grassi: 6.8, saturi: 1.3, carboidrati: 16.5, zuccheri: 4.0, polioli: 6.0, fibre: 1.0, proteine: 4.7, sale: 0.3 },
        nota: "Stima indicativa per la dose dello stampo da 22 cm, che pesa circa 680 g da cotta, divisa in 10 fette. Gli zuccheri sono quelli naturali delle mele. " + NOTA_NUTRI
      },
      approfondimento: "Le mele si usano in due modi perché svolgono due compiti. I cubetti, mescolati all’impasto, cedono umidità in cottura e rendono la mollica morbida; le fettine in superficie, sovrapposte a raggiera, cuociono quasi al vapore della torta sottostante e danno l’aspetto classico. Senza zucchero la superficie si colora poco, perché l’eritritolo non caramellizza: il colore pallido è normale, e la cottura si verifica con lo stecchino. Lo yogurt greco sostituisce una parte dell’olio e, con la sua acidità, rinforza l’azione del lievito.",
      semplice: [
        {
          titolo: "In breve",
          passi: [
            { titolo: "Preparare", testo: "Accendi il forno statico a 175 °C, fodera il fondo dello stampo e ungi le pareti. Sbuccia {mele}: una a cubetti piccoli, l’altra a fettine sottili, e bagnale con {succo} di succo di limone." },
            { titolo: "Polveri", testo: "Setaccia {farina} di farina con {lievito} di lievito, {cannella} di cannella e {sale} di sale." },
            { titolo: "Impasto", testo: "Monta {uovo} con {eritritolo} di eritritolo e {stevia} di stevia per 5 minuti. Versa a filo {olio} di olio, aggiungi {yogurt} di yogurt, poi le polveri e i cubetti di mela." },
            { titolo: "Cuocere", testo: "Versa nello stampo, disponi sopra le fettine a raggiera e spolvera di cannella. Cuoci per 40-45 minuti, finché lo stecchino esce asciutto. Lasciala 15 minuti nello stampo." }
          ]
        }
      ],
      procedimento: [
        {
          titolo: "Prima di cominciare",
          passi: [
            { titolo: "Forno e stampo", testo: "Sistema la griglia a metà altezza e accendi il forno statico a 175 °C. Fodera il fondo dello stampo a cerniera con carta forno e ungi le pareti con un velo d’olio." },
            { titolo: "Mele", testo: "Sbuccia {mele} e togli il torsolo. Taglia la prima a cubetti di circa 1 cm e la seconda a fettine sottili, di 2-3 mm, tenendole separate. Bagna entrambe con {succo} di succo di limone e mescolale, perché non anneriscano mentre prepari l’impasto." },
            { titolo: "Polveri", testo: "Setaccia insieme {farina} di farina, {lievito} di lievito, {cannella} di cannella e {sale} di sale." }
          ]
        },
        {
          titolo: "Impasto",
          passi: [
            { titolo: "Montare le uova", testo: "Monta {uovo} con {eritritolo} di eritritolo e {stevia} di stevia per 5 minuti, finché sono chiare e spumose." },
            { titolo: "Olio e yogurt", testo: "A velocità bassa versa {olio} di olio a filo, poi aggiungi {yogurt} di yogurt a cucchiaiate." },
            { titolo: "Polveri e mele", testo: "Unisci le polveri in due volte con una spatola, solo finché non vedi più farina asciutta. Aggiungi i cubetti di mela, scolati dal succo in eccesso, e distribuiscili con poche passate." }
          ]
        },
        {
          titolo: "Cottura",
          passi: [
            { titolo: "Decorare", testo: "Versa l’impasto nello stampo e livellalo. Disponi sopra le fettine di mela a raggiera, partendo dal bordo e sovrapponendole leggermente, poi chiudi il centro con le fettine più piccole. Spolvera con un pizzico di cannella." },
            { titolo: "Cuocere", testo: "Cuoci a 175 °C per 40-45 minuti. La superficie resterà piuttosto chiara: è normale, perché senza zucchero non si caramellizza. Se i bordi delle mele scuriscono troppo, copri con l’alluminio." },
            { titolo: "Prova di cottura", testo: "Infila lo stecchino al centro, fra due fettine: deve uscire asciutto." },
            { titolo: "Raffreddare", testo: "Lasciala 15 minuti nello stampo, poi sformala e falla raffreddare su una gratella." }
          ]
        },
        {
          titolo: "In friggitrice ad aria",
          passi: [
            { titolo: "Stampo", testo: FRIGGITRICE_STAMPO + " Preriscalda la friggitrice a 160 °C per 5 minuti e prepara lo stampo come per il forno." },
            { titolo: "Cuocere", testo: "Cuoci a 160 °C per 35-40 minuti. Se la superficie scurisce troppo, coprila con un foglio d’alluminio fermato bene sui bordi. È pronta quando lo stecchino, infilato al centro, esce asciutto." }
          ]
        },
        {
          titolo: "Conservazione",
          passi: [
            { titolo: "Dove tenerla", testo: "Sotto una campana di vetro per 2 giorni, oppure in frigorifero, ben chiusa, per 4. Si congela a fette avvolte una per una." }
          ]
        },
        {
          titolo: "Se qualcosa va storto",
          passi: [
            { titolo: "Umida sotto le mele", testo: "Le mele erano molto succose o tagliate troppo spesse. La volta successiva scolale bene dal succo di limone e prolunga la cottura di 5 minuti." },
            { titolo: "Poco dolce", testo: "Le mele erano molto acide. Puoi aumentare l’eritritolo di 10-15 g, senza aggiungere altra stevia." }
          ]
        }
      ]
    },

    /* ---------- Torta di carote, arancia e cannella ---------- */
    {
      id: "torta-carote-arancia-eritritolo",
      titolo: "Torta di carote, arancia e cannella con eritritolo e stevia",
      categoria: "dolci-light",
      sottocategoria: "Torte",
      stampo: { forma: "tonda", diametro: 22 },
      descrizione: "Torta di carote senza zucchero, con un po’ di mandorle tritate, scorza d’arancia e cannella. Eritritolo e una punta di stevia sostituiscono lo zucchero. Il giorno dopo è ancora più buona. Nello stampo da 22 cm se ne ricavano 10 fette da circa 56 g, con circa 14 g di carboidrati netti ciascuna.",
      tempi: { preparazione: "25 min + 40-45 min di cottura", riposo: "15 min nello stampo + raffreddamento" },
      ingredienti: [
        { id: "uovo", nome: "medie, a temperatura ambiente", q: 3, unita: "uovo", intero: true },
        { id: "carote", nome: "Carote, pesate da pulite", q: 200, unita: "g", nota: "Circa 3 carote medie. Grattugiate con i fori fini si sciolgono nella mollica; con quelli grossi restano a filamenti." },
        { id: "farina", nome: "Farina 00", q: 160, unita: "g" },
        { id: "mandorle", nome: "Mandorle tritate finemente (o farina di mandorle)", q: 30, unita: "g", nota: "Danno sapore e una mollica più morbida. Le mandorle sono fra gli alimenti ricchi di nichel." },
        { id: "eritritolo", nome: "Eritritolo a velo", q: 60, unita: "g", nota: ERITRITOLO },
        { id: "stevia", nome: "di cucchiaino di stevia pura in polvere (circa 0,1 g)", q: 1, unita: "punta", unitaPlurale: "punte", intero: true, nota: STEVIA },
        { id: "olio", nome: "Olio extravergine d’oliva dal fruttato leggero", q: 60, unita: "g", nota: OLIO },
        { id: "arancia", nome: "non trattata, solo la scorza grattugiata", q: 1, unita: "arancia", intero: true },
        { id: "cannella", nome: "di cannella in polvere", q: 1, unita: "cucchiaino" },
        { id: "lievito", nome: "Lievito istantaneo per dolci", q: 8, unita: "g", nota: LIEVITO },
        { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico" }
      ],
      nutrizione: {
        porzione: "Per fetta (circa 56 g)",
        peso: 56,
        valori: { energia: 156, grassi: 9.2, saturi: 1.5, carboidrati: 14.2, zuccheri: 2.0, polioli: 6.0, fibre: 1.5, proteine: 4.7, sale: 0.3 },
        nota: "Stima indicativa per la dose dello stampo da 22 cm, che pesa circa 555 g da cotta, divisa in 10 fette. " + NOTA_NUTRI
      },
      approfondimento: "Le carote grattugiate fini sono l’ingrediente che tiene umida la torta: in cottura cedono lentamente la loro acqua alla mollica, e continuano a farlo anche nelle ore successive, sicché il giorno dopo la torta è più morbida e compatta che appena sfornata. Le mandorle tritate aggiungono grassi buoni e una consistenza meno elastica di quella data dalla sola farina. Senza zucchero la dolcezza percepita dipende molto dagli aromi: la scorza d’arancia e la cannella fanno sembrare la torta più dolce di quanto sia.",
      semplice: [
        {
          titolo: "In breve",
          passi: [
            { titolo: "Preparare", testo: "Accendi il forno statico a 175 °C, fodera il fondo dello stampo e ungi le pareti. Grattugia fini {carote} di carote." },
            { titolo: "Polveri", testo: "Mescola {farina} di farina, {mandorle} di mandorle, {lievito} di lievito, {cannella} di cannella e {sale} di sale." },
            { titolo: "Impasto", testo: "Monta {uovo} con {eritritolo} di eritritolo e {stevia} di stevia per 5 minuti. Versa a filo {olio} di olio, aggiungi le carote e la scorza di {arancia}, poi le polveri." },
            { titolo: "Cuocere", testo: "Cuoci per 40-45 minuti, finché lo stecchino esce asciutto. Lasciala 15 minuti nello stampo, poi sformala." }
          ]
        }
      ],
      procedimento: [
        {
          titolo: "Prima di cominciare",
          passi: [
            { titolo: "Forno e stampo", testo: "Sistema la griglia a metà altezza e accendi il forno statico a 175 °C. Fodera il fondo dello stampo a cerniera con carta forno e ungi le pareti con un velo d’olio." },
            { titolo: "Carote", testo: "Pela {carote} di carote, togli le estremità e grattugiale con la grattugia a fori fini. Non strizzarle: il loro succo serve alla mollica." },
            { titolo: "Polveri", testo: "In una ciotola mescola con una frusta {farina} di farina, {mandorle} di mandorle, {lievito} di lievito, {cannella} di cannella e {sale} di sale." }
          ]
        },
        {
          titolo: "Impasto",
          passi: [
            { titolo: "Montare le uova", testo: "Monta {uovo} con {eritritolo} di eritritolo e {stevia} di stevia per 5 minuti, finché sono chiare e spumose." },
            { titolo: "Olio e carote", testo: "A velocità bassa versa {olio} di olio a filo, poi aggiungi le carote e la scorza grattugiata di {arancia}, solo la parte colorata." },
            { titolo: "Polveri", testo: "Unisci le polveri in due volte con una spatola, solo finché non vedi più farina asciutta." }
          ]
        },
        {
          titolo: "Cottura",
          passi: [
            { titolo: "Cuocere", testo: "Versa nello stampo, livella e cuoci a 175 °C per 40-45 minuti. Se dopo 30 minuti la superficie è già scura, coprila con l’alluminio." },
            { titolo: "Prova di cottura", testo: "È pronta quando lo stecchino esce asciutto: le carote la tengono umida anche a cottura completa, quindi non sfornarla prima." },
            { titolo: "Raffreddare", testo: "Lasciala 15 minuti nello stampo, poi sformala e falla raffreddare su una gratella. Se puoi, aspetta il giorno dopo per tagliarla." }
          ]
        },
        {
          titolo: "In friggitrice ad aria",
          passi: [
            { titolo: "Stampo", testo: FRIGGITRICE_STAMPO + " Preriscalda la friggitrice a 160 °C per 5 minuti e prepara lo stampo come per il forno." },
            { titolo: "Cuocere", testo: "Cuoci a 160 °C per 35-40 minuti. Se la superficie scurisce troppo, coprila con un foglio d’alluminio fermato bene sui bordi. È pronta quando lo stecchino esce asciutto." }
          ]
        },
        {
          titolo: "Conservazione",
          passi: [
            { titolo: "Dove tenerla", testo: "Sotto una campana di vetro per 3 giorni, oppure in frigorifero, ben chiusa, per 5. Si congela a fette avvolte una per una." }
          ]
        },
        {
          titolo: "Se qualcosa va storto",
          passi: [
            { titolo: "Umida e pesante al centro", testo: "Era poco cotta, oppure le carote erano grattugiate grosse e hanno ceduto troppa acqua tutta insieme. Usa i fori fini e prolunga la cottura." }
          ]
        }
      ]
    },

    /* ---------- Ciambella marmorizzata ---------- */
    {
      id: "ciambella-marmorizzata-eritritolo",
      titolo: "Ciambella marmorizzata vaniglia e cacao con eritritolo e stevia",
      categoria: "dolci-light",
      sottocategoria: "Torte",
      stampo: { forma: "tonda", diametro: 24 },
      descrizione: "Ciambella soffice senza zucchero e senza burro, con le venature di cacao su un impasto alla vaniglia. Eritritolo e una punta di stevia sostituiscono lo zucchero. Le dosi sono per uno stampo a ciambella da 22-24 cm; con uno di altra misura imposta nel calcolatore il diametro esterno. Se ne ricavano 12 fette da circa 49 g, con circa 13 g di carboidrati netti ciascuna.",
      tempi: { preparazione: "25 min + 35-40 min di cottura", riposo: "15 min nello stampo + raffreddamento" },
      ingredienti: [
        { id: "uovo", nome: "medie, a temperatura ambiente", q: 4, unita: "uovo", intero: true, nota: "Si montano intere: da fredde montano molto meno." },
        { id: "farina", nome: "Farina 00, più un cucchiaio per lo stampo", q: 200, unita: "g" },
        { id: "cacao", nome: "Cacao amaro in polvere", q: 15, unita: "g" },
        { id: "eritritolo", nome: "Eritritolo a velo", q: 70, unita: "g", nota: ERITRITOLO },
        { id: "stevia", nome: "di cucchiaino di stevia pura in polvere (circa 0,1 g)", q: 1, unita: "punta", unitaPlurale: "punte", intero: true, nota: STEVIA },
        { id: "olio", nome: "Olio extravergine d’oliva dal fruttato leggero", q: 60, unita: "g", nota: OLIO },
        {
          id: "acqua",
          nome: "Acqua (totale)",
          unita: "g",
          sotto: [
            { id: "acqua_impasto", nome: "per l’impasto", q: 90, unita: "g" },
            { id: "acqua_cacao", nome: "calda, per il cacao", q: 30, unita: "g" }
          ]
        },
        { id: "vaniglia", nome: "di estratto di vaniglia", q: 1, unita: "cucchiaino" },
        { id: "lievito", nome: "Lievito istantaneo per dolci", q: 10, unita: "g", nota: "Circa due terzi di bustina da 16 g." },
        { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico" }
      ],
      nutrizione: {
        porzione: "Per fetta (circa 49 g)",
        peso: 49,
        valori: { energia: 132, grassi: 7.0, saturi: 1.4, carboidrati: 13.2, zuccheri: 0.4, polioli: 5.8, fibre: 0.7, proteine: 4.4, sale: 0.3 },
        nota: "Stima indicativa per la dose dello stampo da 22-24 cm, che pesa circa 585 g da cotta, divisa in 12 fette. " + NOTA_NUTRI
      },
      approfondimento: "Un solo impasto diventa due: un terzo si colora con la crema di cacao, il resto resta alla vaniglia. Il cacao va sciolto prima nell’acqua calda perché, aggiunto in polvere, asciugherebbe la parte scura e la renderebbe più compatta di quella chiara; così invece le due parti hanno la stessa consistenza e cuociono allo stesso modo. Le venature nascono dal versare i due impasti a cucchiaiate alternate e dal passare lo stecchino una sola volta: ogni passata in più mescola i colori, finché le venature si confondono in un marrone uniforme.",
      semplice: [
        {
          titolo: "In breve",
          passi: [
            { titolo: "Preparare", testo: "Accendi il forno statico a 170 °C, ungi lo stampo e spolveralo di farina. Sciogli {cacao} di cacao in {acqua_cacao} d’acqua calda." },
            { titolo: "Impasto", testo: "Monta {uovo} con {eritritolo} di eritritolo e {stevia} di stevia per 8-10 minuti. Versa a filo {olio} di olio, poi {acqua_impasto} d’acqua e {vaniglia} di vaniglia. Incorpora {farina} di farina setacciata con {lievito} di lievito e {sale} di sale." },
            { titolo: "Marmorizzare", testo: "Mescola un terzo dell’impasto con la crema di cacao. Versa i due impasti a cucchiaiate alternate e passa una sola volta uno stecchino a zig-zag." },
            { titolo: "Cuocere", testo: "Cuoci per 35-40 minuti, finché lo stecchino esce asciutto. Lasciala 15 minuti nello stampo, poi rovesciala." }
          ]
        }
      ],
      procedimento: [
        {
          titolo: "Prima di cominciare",
          passi: [
            { titolo: "Forno e stampo", testo: "Accendi il forno statico a 170 °C. Ungi bene lo stampo a ciambella con l’olio, anche intorno al foro centrale, spolveralo con un cucchiaio di farina e capovolgilo battendolo, per eliminare quella in eccesso." },
            { titolo: "Crema di cacao", testo: "Sciogli {cacao} di cacao in {acqua_cacao} d’acqua calda, mescolando fino a una crema liscia." },
            { titolo: "Polveri", testo: "Setaccia insieme {farina} di farina, {lievito} di lievito e {sale} di sale." }
          ]
        },
        {
          titolo: "Impasto",
          passi: [
            { titolo: "Montare le uova", testo: "Monta {uovo} intere con {eritritolo} di eritritolo e {stevia} di stevia, a velocità alta, per 8-10 minuti, finché il composto è chiaro, gonfio e ricade a nastro." },
            { titolo: "Liquidi", testo: "A velocità bassa versa {olio} di olio a filo, poi {acqua_impasto} d’acqua e {vaniglia} di vaniglia." },
            { titolo: "Polveri", testo: "Unisci le polveri in tre volte con una spatola, dal basso verso l’alto, senza smontare il composto." },
            { titolo: "Dividere", testo: "Sposta circa un terzo dell’impasto in un’altra ciotola e mescolalo con la crema di cacao, finché il colore è uniforme." }
          ]
        },
        {
          titolo: "Cottura",
          passi: [
            { titolo: "Marmorizzare", testo: "Versa nello stampo l’impasto chiaro e quello al cacao a cucchiaiate alternate, girando intorno alla ciambella. Poi passa uno stecchino lungo, una sola volta, con un movimento a zig-zag che attraversi tutto lo spessore." },
            { titolo: "Cuocere", testo: "Cuoci a 170 °C per 35-40 minuti. È pronta quando lo stecchino esce asciutto." },
            { titolo: "Raffreddare", testo: "Lasciala 15 minuti nello stampo, poi rovesciala su una gratella e falla raffreddare del tutto." }
          ]
        },
        {
          titolo: "In friggitrice ad aria",
          passi: [
            { titolo: "Stampo", testo: "Nel cestello entra in genere uno stampo a ciambella da 18 cm: imposta questa misura nel calcolatore. Preriscalda la friggitrice a 160 °C per 5 minuti e prepara lo stampo come per il forno." },
            { titolo: "Cuocere", testo: "Cuoci a 155 °C per 30-35 minuti. Se la superficie scurisce troppo, coprila con un foglio d’alluminio fermato bene. È pronta quando lo stecchino esce asciutto." }
          ]
        },
        {
          titolo: "Conservazione",
          passi: [
            { titolo: "Dove tenerla", testo: "Sotto una campana di vetro o in un sacchetto per alimenti per 3 giorni. Si congela a fette avvolte una per una." }
          ]
        },
        {
          titolo: "Se qualcosa va storto",
          passi: [
            { titolo: "Venature sparite", testo: "Lo stecchino è passato più di una volta, oppure i due impasti sono stati mescolati nello stampo. Basta una passata." },
            { titolo: "Si attacca allo stampo", testo: "Lo stampo non era unto e infarinato in ogni punto, soprattutto intorno al foro, oppure l’hai rovesciata troppo presto o troppo tardi: 15 minuti sono il momento giusto." }
          ]
        }
      ]
    },

    /* ---------- Sbriciolata al cacao con ricotta e cioccolato ---------- */
    {
      id: "sbriciolata-cacao-ricotta-cioccolato",
      titolo: "Sbriciolata al cacao e nocciole con ricotta di pecora e cioccolato",
      categoria: "dolci-light",
      sottocategoria: "Torte",
      stampo: { forma: "tonda", diametro: 24 },
      descrizione: "Sbriciolata senza zucchero: briciole croccanti al cacao e nocciole tostate, fatte con l’olio, e un ripieno di ricotta di pecora profumata d’arancia, legato da due uova e un po’ di amido, con scaglie di cioccolato fondente al 95%. Si prepara in giornata e si mangia tiepida già mezz’ora dopo averla sfornata, oppure fredda nei giorni successivi. Eritritolo e gocce di stevia sostituiscono lo zucchero. Nello stampo da 24 cm se ne ricavano 12 fette da circa 100 g, con circa 20 g di carboidrati netti ciascuna.",
      tempi: { preparazione: "40 min + 10 min di precottura + 35-40 min di cottura", riposo: "1 ora per sgocciolare la ricotta + 30-40 min prima di tagliarla" },
      ingredienti: [
        { id: "farina", nome: "Farina 00", q: 250, unita: "g" },
        { id: "nocciole", nome: "Nocciole tostate e pelate", q: 50, unita: "g", nota: "Tritate fini, danno alle briciole un sapore di gianduia e più croccantezza. Se le hai crude, tostale in forno a 170 °C per 8-10 minuti e strofinale in un canovaccio per togliere la pellicina. Vanno bene anche le mandorle. Nocciole e mandorle sono ricche di nichel, come il cacao." },
        { id: "cacao", nome: "Cacao amaro in polvere", q: 25, unita: "g", nota: "Se lo trovi, quello olandese (alcalinizzato) è più scuro e meno acido, ma va bene anche quello normale." },
        { id: "eritritolo_base", nome: "Eritritolo, per le briciole", q: 70, unita: "g", nota: "Nelle briciole può restare granulare: i cristalli, che non si sciolgono del tutto, aggiungono croccantezza." },
        { id: "lievito", nome: "di lievito istantaneo per dolci, raso", q: 1, unita: "cucchiaino", nota: "Circa 4 g: poco, perché le briciole devono restare croccanti invece di gonfiarsi come un biscotto morbido." },
        { id: "sale", nome: "di sale fino", q: 2, unita: "pizzico", nota: "Il sale esalta il cioccolato e attenua il retrogusto fresco dell’eritritolo." },
        { id: "caffe", nome: "di caffè solubile (anche decaffeinato)", q: 1, unita: "cucchiaino", nota: "Facoltativo. In questa dose non si sente: rafforza le note di tostato del cacao, che senza zucchero sarebbero più deboli. Se lo ometti, la torta riesce comunque." },
        { id: "uovo_base", nome: "medio, per le briciole", q: 1, unita: "uovo", intero: true },
        { id: "olio", nome: "Olio extravergine d’oliva", q: 90, unita: "g", nota: "Va bene quello che usi tutti i giorni: cacao, nocciole e caffè ne coprono quasi del tutto il sapore. Se il tuo è molto deciso, puoi usarne metà e metà olio di semi di girasole." },
        { id: "vaniglia", nome: "di estratto di vaniglia", q: 1, unita: "cucchiaino" },
        { id: "stevia_base", nome: "di stevia liquida, per le briciole", q: 5, unita: "goccia", unitaPlurale: "gocce", intero: true, nota: "Va sciolta nell’uovo con l’olio, così si distribuisce in tutte le briciole. La forza delle gocce cambia da una marca all’altra: è una dose di partenza, e una goccia di troppo lascia un retrogusto amaro." },
        { id: "ricotta", nome: "Ricotta di pecora, per il ripieno", q: 500, unita: "g", nota: "Più cremosa e saporita di quella vaccina: è la ricotta dei cannoli. Con quella vaccina la ricetta riesce comunque, ma il ripieno è più neutro." },
        { id: "uovo_ripieno", nome: "medie, per il ripieno", q: 2, unita: "uovo", intero: true, nota: "Insieme all’amido legano il ripieno in cottura: rapprende come una crostata di ricotta, sicché la torta si taglia già tiepida, senza bisogno di riposare in frigorifero." },
        { id: "amido", nome: "di amido di mais (maizena), per il ripieno", q: 2, unita: "cucchiaio", nota: "Circa 20 g. Assorbe il siero della ricotta che resta dopo un’ora di sgocciolatura e rende il ripieno compatto anche da caldo." },
        { id: "eritritolo_ripieno", nome: "Eritritolo a velo, per il ripieno", q: 60, unita: "g", nota: "Nel ripieno deve essere a velo, altrimenti resta granuloso nella crema." },
        { id: "stevia_ripieno", nome: "di stevia liquida, per il ripieno", q: 5, unita: "goccia", unitaPlurale: "gocce", intero: true, nota: "Dose di partenza: assaggia la crema e regola." },
        { id: "arancia", nome: "non trattata, solo la scorza grattugiata, per il ripieno", q: 1, unita: "arancia", intero: true, nota: "Ricotta, arancia e cioccolato sono l’accostamento dei cannoli siciliani. Grattugia soltanto la parte colorata." },
        { id: "cioccolato", nome: "Cioccolato fondente al 95%, per il ripieno", q: 100, unita: "g", nota: "È una tavoletta intera. Quasi senza zucchero e molto amaro: in mezzo alla crema dolce di ricotta fa da contrasto, come le scaglie nei cannoli." }
      ],
      nutrizione: {
        porzione: "Per fetta (circa 100 g)",
        peso: 100,
        valori: { energia: 309, grassi: 20.7, saturi: 7.6, carboidrati: 20.4, zuccheri: 2.6, polioli: 10.8, fibre: 2.8, proteine: 9.9, sale: 0.4 },
        nota: "Stima indicativa per la dose dello stampo da 24 cm, che pesa circa 1.200 g da cotta, divisa in 12 fette, con ricotta di pecora e cioccolato al 95%. È la più ricca di queste torte: conviene considerarla un dolce da occasione. I carboidrati sono netti, cioè escludono fibre e polioli: l’eritritolo non viene metabolizzato e la stevia non apporta calorie. Con la farina 00 non è un dolce chetogenico, ma resta senza zuccheri aggiunti: gli zuccheri indicati sono quelli naturali della ricotta e del cioccolato. I valori per 100 g restano validi anche se cambi stampo; le cifre sono stime calcolate sui valori medi degli ingredienti."
      },
      approfondimento: "Una buona sbriciolata chiede tre cose: briciole croccanti, un ripieno cremoso che si tagli bene e un fondo che non si inzuppi. Le briciole nascono dall’olio sbattuto con l’uovo: versato sulle polveri e lavorato con la punta delle dita, avvolge la farina in modo irregolare, e i grumi che si formano diventano in forno briciole croccanti; il poco lievito impedisce loro di gonfiarsi, e il quarto d’ora in congelatore fa sì che quelle della copertura restino in rilievo. Le nocciole tostate, il caffè e un po’ più di sale lavorano sul sapore: il sale e il caffè non si riconoscono, ma fanno sembrare il cioccolato più intenso, e compensano le note di tostato che lo zucchero, caramellizzando, avrebbe dato e che l’eritritolo non dà. Il ripieno è legato da due uova e dall’amido di mais, come in una crostata di ricotta: le uova rapprendono in cottura e l’amido assorbe il siero, perciò basta un’ora di sgocciolatura e la torta si taglia già tiepida, senza la notte in frigorifero che richiede un ripieno legato soltanto dalla ricotta. Il fondo resta asciutto grazie alla precottura di 10 minuti, che lo sigilla prima che riceva il ripieno. Da calda, infine, la torta fa sentire meno la lieve sensazione di fresco dell’eritritolo, che invece si nota di più a freddo: per questo anche nei giorni successivi conviene scaldare la fetta qualche minuto.",
      semplice: [
        {
          titolo: "In breve",
          passi: [
            { titolo: "Ricotta", testo: "Metti {ricotta} di ricotta a sgocciolare in un colino, in frigorifero, per almeno un’ora; se la compri al mattino, lasciala lì fino al pomeriggio." },
            { titolo: "Briciole", testo: "Accendi il forno statico a 180 °C e fodera lo stampo. Mescola {farina} di farina, {nocciole} di nocciole tritate fini, {cacao} di cacao, {eritritolo_base} di eritritolo, {lievito} di lievito, {sale} di sale e {caffe} di caffè. Sbatti {uovo_base} con {olio} di olio, {vaniglia} di vaniglia e {stevia_base} di stevia, versalo sulle polveri e lavora con la punta delle dita fino a briciole grosse." },
            { titolo: "Base", testo: "Compatta poco più di metà delle briciole sul fondo, con un bordo di 2 cm, e precuoci 10 minuti. Metti le briciole rimaste in congelatore." },
            { titolo: "Ripieno", testo: "Schiaccia la ricotta con la forchetta e mescolala con {uovo_ripieno}, {amido} di amido, {eritritolo_ripieno} di eritritolo a velo, {stevia_ripieno} di stevia e la scorza di {arancia}. Unisci {cioccolato} di cioccolato tritato." },
            { titolo: "Cuocere", testo: "Versa il ripieno sulla base, copri con le briciole rimaste senza premerle e cuoci 35-40 minuti, finché il ripieno è rappreso." },
            { titolo: "Servire", testo: "Aspetta 30-40 minuti e tagliala: si mangia tiepida, oppure fredda nei giorni dopo. Si conserva in frigorifero." }
          ]
        }
      ],
      procedimento: [
        {
          titolo: "Prima di cominciare",
          passi: [
            { titolo: "Sgocciolare la ricotta", testo: "Metti {ricotta} di ricotta in un colino a maglia fine appoggiato su una ciotola, coprila e lasciala sgocciolare in frigorifero per almeno un’ora. Se la compri al mattino e prepari la torta nel pomeriggio, lasciala sgocciolare tutto quel tempo, sempre in frigorifero: perderà più siero e il ripieno verrà ancora più compatto. Butta il siero raccolto." },
            { titolo: "Forno e stampo", testo: "Sistema la griglia nella parte bassa del forno, perché il fondo cuocia bene, e accendi il forno statico a 180 °C. Fodera fondo e pareti dello stampo a cerniera con carta forno: bagnata e strizzata, si adatta meglio alle pareti." },
            { titolo: "Nocciole", testo: "Trita {nocciole} di nocciole tostate nel mixer, a impulsi brevi, fino a una granella fine, quasi una farina. Fermati prima che diventino una pasta oleosa." }
          ]
        },
        {
          titolo: "Briciole",
          passi: [
            { titolo: "Polveri", testo: "In una ciotola ampia mescola con una frusta {farina} di farina, le nocciole tritate, {cacao} di cacao, {eritritolo_base} di eritritolo, {lievito} di lievito, {sale} di sale e {caffe} di caffè solubile, finché il colore è uniforme." },
            { titolo: "Liquidi", testo: "In una tazza sbatti con una forchetta {uovo_base} con {olio} di olio, {vaniglia} di vaniglia e {stevia_base} di stevia, finché l’olio non si separa più in gocce." },
            { titolo: "Sbriciolare", testo: "Versa i liquidi a filo sulle polveri, mescolando con la forchetta, poi lavora con la punta delle dita, sfregando e sollevando, finché ottieni grumi irregolari, alcuni come piselli e altri come nocciole. Se resta molta polvere asciutta, aggiungi uno o due cucchiai d’acqua fredda, uno alla volta; se invece il composto è unto e tende a diventare un impasto, aggiungi un cucchiaio di farina. Non impastare: deve restare sbriciolato." },
            { titolo: "Dividere", testo: "Prendi poco più di metà delle briciole, circa 300 g con la dose per 24 cm, per la base. Stendi le altre su un piatto e mettile in congelatore mentre la base precuoce e prepari il ripieno, circa un quarto d’ora: il freddo rapprende in parte l’olio e le rassoda, così in forno restano in rilievo e croccanti invece di appiattirsi." }
          ]
        },
        {
          titolo: "Base",
          passi: [
            { titolo: "Compattare", testo: "Distribuisci le briciole della base nello stampo e premile con il fondo di un bicchiere, poi risali lungo le pareti con le dita fino a formare un bordo di circa 2 cm. Il fondo deve essere compatto e uniforme, senza buchi da cui possa passare il ripieno." },
            { titolo: "Precuocere", testo: "Bucherella il fondo con una forchetta e cuoci a 180 °C per 10 minuti, finché è asciutto al tatto. Intanto prepara il ripieno; il forno resta acceso." }
          ]
        },
        {
          titolo: "Ripieno",
          passi: [
            { titolo: "Crema di ricotta", testo: "Schiaccia la ricotta sgocciolata con una forchetta, poi lavorala con la spatola insieme a {uovo_ripieno}, {amido} di amido di mais, {eritritolo_ripieno} di eritritolo a velo, {stevia_ripieno} di stevia e la scorza grattugiata di {arancia}, finché la crema è liscia e senza grumi di amido. Mescola, non montare: l’aria farebbe gonfiare e crepare la superficie. Se la vuoi vellutata come quella dei cannoli, puoi prima passare la ricotta al setaccio, ma non è indispensabile." },
            { titolo: "Assaggiare", testo: "Assaggia la crema: deve sembrarti un po’ più dolce del necessario, perché le scaglie di cioccolato al 95% la bilanceranno. Se serve, aggiungi un cucchiaio di eritritolo o una goccia di stevia." },
            { titolo: "Cioccolato", testo: "Trita {cioccolato} di cioccolato a scaglie di mezzo centimetro e incorporalo nella crema con poche passate." }
          ]
        },
        {
          titolo: "Comporre e cuocere",
          passi: [
            { titolo: "Ripieno", testo: "Versa la crema sulla base precotta e livellala con la spatola, lasciandola dentro il bordo di briciole." },
            { titolo: "Copertura", testo: "Spargi sul ripieno le briciole prese dal congelatore, spezzando con le dita solo quelle troppo grandi e senza premerle: più restano irregolari e in rilievo, più la superficie sarà croccante." },
            { titolo: "Cuocere", testo: "Cuoci a 180 °C per 35-40 minuti. È pronta quando le briciole sono asciutte e croccanti al tatto e il ripieno, scuotendo appena lo stampo, non ondeggia più al centro. Il cacao scurisce le briciole fin dall’inizio, quindi giudica dalla consistenza, non dal colore." },
            { titolo: "Servire", testo: "Lasciala nello stampo per 30-40 minuti, poi sformala e tagliala in 12 fette: tiepida è già compatta e si taglia bene. Quella che avanza, una volta fredda, va in frigorifero." }
          ]
        },
        {
          titolo: "In friggitrice ad aria",
          passi: [
            { titolo: "Stampo", testo: "Nel cestello entra in genere uno stampo da 18 cm: imposta questa misura nel calcolatore, che riduce le dosi a poco più della metà." },
            { titolo: "Precuocere", testo: "Preriscalda la friggitrice a 160 °C per 5 minuti e precuoci la base per 8 minuti." },
            { titolo: "Cuocere", testo: "Aggiungi ripieno e briciole e cuoci a 160 °C per 30-35 minuti, finché il ripieno è rappreso. Se le briciole scuriscono troppo, coprile con un foglio d’alluminio fermato bene sui bordi. Lasciala 20-30 minuti nello stampo prima di tagliarla." }
          ]
        },
        {
          titolo: "Conservazione",
          passi: [
            { titolo: "In frigorifero", testo: "Una volta fredda, coperta, si conserva in frigorifero per 3-4 giorni: il ripieno è di ricotta e uova, quindi fuori dal frigo non va lasciata per più di qualche ora." },
            { titolo: "Per mangiarla calda", testo: "Nei giorni successivi puoi mangiarla fredda, oppure scaldare la fetta in friggitrice ad aria a 150 °C per 3-4 minuti, o in forno a 160 °C per 5-6: le briciole, ammorbidite dal frigorifero, tornano croccanti, e da calda si sente meno la sensazione di fresco dell’eritritolo." },
            { titolo: "In congelatore", testo: "Si congela a fette avvolte una per una, per un mese; scongelale in frigorifero e scaldale come sopra." }
          ]
        },
        {
          titolo: "Se qualcosa va storto",
          passi: [
            { titolo: "Fondo molle", testo: "La base non è stata precotta o aveva dei buchi, oppure la ricotta era molto bagnata. Precuoci sempre la base e compatta bene il fondo." },
            { titolo: "Un impasto invece delle briciole", testo: "Le hai lavorate troppo, oppure la farina ha assorbito meno olio del solito. Aggiungi un cucchiaio di farina, metti il composto in frigorifero per 15 minuti e sbriciolalo di nuovo con le dita." },
            { titolo: "Ripieno molle al taglio", testo: "Era poco cotto, oppure è stato tagliato appena sfornato. Prolunga la cottura finché il centro non ondeggia più e aspetta almeno mezz’ora." },
            { titolo: "Ripieno crepato", testo: "La crema è stata montata invece che mescolata, oppure è cotta troppo. Sfornala appena il centro è rappreso." }
          ]
        }
      ]
    },

    /* ---------- Tortino al cioccolato dal cuore morbido ---------- */
    {
      id: "tortino-cioccolato-cuore-morbido-tazza",
      titolo: "Tortino al cioccolato dal cuore morbido, in tazza",
      categoria: "dolci-light",
      sottocategoria: "Monoporzioni",
      porzioni: { n: 1, nome: "tortini", singolare: "tortino" },
      descrizione: "Tortino senza farina e senza zuccheri aggiunti, pronto in 3 minuti al microonde o in 10 in friggitrice: un uovo, cacao e due quadratini di fondente che restano fusi al centro. Ha circa 4,5 g di carboidrati netti, quindi va bene anche in chetogenica.",
      tempi: { preparazione: "2 min + 1 min di cottura al microonde", riposo: "1 min" },
      ingredienti: [
        { id: "uovo", nome: "medio", q: 1, unita: "uovo", intero: true },
        { id: "cacao", nome: "Cacao amaro in polvere", q: 10, unita: "g", nota: "Circa 2 cucchiai rasi." },
        { id: "cioccolato", nome: "Cioccolato fondente almeno all’85%", q: 15, unita: "g", nota: "Circa 2 quadratini: sono il cuore fuso." },
        { id: "eritritolo", nome: "Eritritolo a velo", q: 8, unita: "g", nota: "Circa un cucchiaio: è una dose indicativa, da regolare secondo il gusto. In alternativa una punta di stevia." }
      ],
      nutrizione: {
        porzione: "Per tortino (circa 65 g)",
        peso: 65,
        valori: { energia: 195, grassi: 13.8, saturi: 7.0, carboidrati: 4.5, zuccheri: 2.1, polioli: 8.0, fibre: 5.0, proteine: 10.8, sale: 0.2 },
        nota: "Stima indicativa per un tortino, con cioccolato all’85% e 8 g di eritritolo. I carboidrati sono netti, cioè escludono fibre e polioli: l’eritritolo non viene metabolizzato."
      },
      approfondimento: "Non c’è farina: la struttura la dà soltanto l’uovo, che coagula in pochi secondi intorno al cioccolato. Il microonde scalda prima i bordi e per ultimo il centro, sicché fermando la cottura al momento giusto si ha un esterno rappreso e un cuore in cui il cioccolato è appena fuso. Il margine però è stretto: con 10-15 secondi in più anche il centro coagula e il tortino diventa una spugna. Per lo stesso motivo va mangiato subito, perché raffreddandosi il cuore si rassoda.",
      semplice: [
        {
          titolo: "In breve",
          passi: [
            { titolo: "Impasto", testo: "In una tazza grande sbatti {uovo} con {cacao} di cacao e {eritritolo} di eritritolo per 20 secondi." },
            { titolo: "Cuore", testo: "Spingi {cioccolato} di cioccolato al centro, senza mescolare." },
            { titolo: "Cuocere", testo: "Cuoci nel microonde a 800 W per 60 secondi, lascia riposare 1 minuto e mangialo subito." }
          ]
        }
      ],
      procedimento: [
        {
          titolo: "Al microonde",
          passi: [
            { titolo: "Impasto", testo: "In una tazza grande, adatta al microonde, sbatti con una forchetta {uovo} con {cacao} di cacao e {eritritolo} di eritritolo per circa 20 secondi, finché non restano grumi di cacao." },
            { titolo: "Cuore", testo: "Spingi {cioccolato} di cioccolato al centro dell’impasto, affondandolo con un dito, senza mescolare: deve restare circondato dall’impasto." },
            { titolo: "Cuocere", testo: "Cuoci nel microonde a 800 W per 60 secondi esatti. Se il tuo forno è più potente, parti da 45-50 secondi e aggiungi 10 secondi alla volta finché i bordi sono rappresi e il centro è ancora lucido." },
            { titolo: "Servire", testo: "Lascia riposare 1 minuto e mangialo subito: fuori ha una crosticina, dentro il cioccolato è fuso. Raffreddandosi si indurisce, quindi va preparato al momento." }
          ]
        },
        {
          titolo: "In friggitrice ad aria",
          passi: [
            { titolo: "Impasto", testo: "Prepara l’impasto allo stesso modo in un pirottino di ceramica o in una tazza da forno che entri nel cestello, e affonda il cioccolato al centro." },
            { titolo: "Cuocere", testo: "Cuoci nella friggitrice già calda a 170 °C per 6-7 minuti: i bordi devono essere rappresi e il centro tremare ancora. Ogni modello scalda in modo diverso, quindi la prima volta controlla dopo 6 minuti." }
          ]
        },
        {
          titolo: "Se qualcosa va storto",
          passi: [
            { titolo: "Spugnoso e senza cuore", testo: "È cotto troppo: anche 10 secondi contano. La volta successiva accorcia la cottura." },
            { titolo: "Crudo sopra", testo: "È cotto troppo poco: aggiungi 10 secondi alla volta." }
          ]
        }
      ]
    },

    /* ---------- Tortina all’arancia intera e avena ---------- */
    {
      id: "tortina-arancia-intera-avena",
      titolo: "Tortina all’arancia intera e avena",
      categoria: "dolci-light",
      sottocategoria: "Monoporzioni",
      porzioni: { n: 1, nome: "tortine", singolare: "tortina" },
      descrizione: "Tortina monoporzione senza zucchero fatta frullando un’arancia intera, buccia compresa, con un uovo e farina d’avena. Il profumo e buona parte della dolcezza vengono dall’arancia, quindi basta poco dolcificante. Si prepara in 5 minuti nel frullatore e va bene anche a colazione, con uno yogurt greco accanto.",
      tempi: { preparazione: "5 min + 20-25 min di cottura", riposo: "10 min di raffreddamento" },
      ingredienti: [
        { id: "arancia", nome: "piccola (circa 90 g), con la buccia, non trattata", q: 1, unita: "arancia", intero: true, nota: "Deve essere non trattata, perché la buccia si mangia. La buccia dà un leggero amaro, come nella marmellata d’arance: se non piace, toglila per metà prima di frullare." },
        { id: "avena", nome: "Farina d’avena (o fiocchi d’avena frullati fini)", q: 50, unita: "g" },
        { id: "uovo", nome: "medio", q: 1, unita: "uovo", intero: true },
        { id: "eritritolo", nome: "Eritritolo a velo", q: 20, unita: "g", nota: "Dose indicativa, da regolare secondo il gusto." },
        { id: "stevia", nome: "di cucchiaino di stevia pura in polvere", q: 1, unita: "punta", unitaPlurale: "punte", intero: true },
        { id: "lievito", nome: "di lievito istantaneo per dolci", q: 0.5, unita: "cucchiaino" },
        { id: "sale", nome: "di sale fino", q: 1, unita: "pizzico" }
      ],
      nutrizione: {
        porzione: "Per tortina (circa 170 g)",
        peso: 170,
        valori: { energia: 298, grassi: 8.5, saturi: 2.2, carboidrati: 37.9, zuccheri: 8.5, polioli: 20.0, fibre: 7.7, proteine: 14.1, sale: 1.0 },
        nota: "Stima indicativa per una tortina. I carboidrati sono netti, cioè escludono fibre e polioli: l’eritritolo non viene metabolizzato e la stevia non apporta calorie. Con l’avena e la frutta non è un dolce chetogenico, ma è una colazione completa se accompagnata da uno yogurt greco."
      },
      approfondimento: "Frullare l’arancia intera porta nell’impasto non solo il succo ma anche la buccia, ricca di oli essenziali e di pectina. Gli oli danno un profumo che nessuna scorza grattugiata eguaglia, e la pectina, insieme all’amido dell’avena, lega l’impasto e lo mantiene umido. Gli zuccheri naturali del frutto fanno il resto, ed è per questo che il dolcificante è poco. La tortina da calda è fragile, perché l’amido dell’avena si assesta solo raffreddando: per questo va lasciata intiepidire prima di sformarla.",
      semplice: [
        {
          titolo: "In breve",
          passi: [
            { titolo: "Preparare", testo: "Accendi il forno statico a 180 °C e fodera uno stampino da 12-14 cm." },
            { titolo: "Frullare", testo: "Taglia a pezzi {arancia}, senza estremità né semi, e frullala fino a una crema. Aggiungi {uovo}, {avena} di farina d’avena, {eritritolo} di eritritolo, {stevia} di stevia, {lievito} di lievito e {sale} di sale e frulla pochi secondi." },
            { titolo: "Cuocere", testo: "Cuoci per 20-25 minuti, finché lo stecchino esce asciutto. Lasciala intiepidire 10 minuti prima di sformarla." }
          ]
        }
      ],
      procedimento: [
        {
          titolo: "In forno",
          passi: [
            { titolo: "Forno e stampino", testo: "Accendi il forno statico a 180 °C. Fodera con carta forno uno stampino tondo da 12-14 cm, oppure usane uno di silicone." },
            { titolo: "Arancia", testo: "Lava bene {arancia}, strofinando la buccia, togli le due estremità e gli eventuali semi e tagliala a pezzi, con tutta la buccia." },
            { titolo: "Frullare", testo: "Frulla l’arancia nel mixer fino a ottenere una crema liscia, senza pezzetti di buccia. Aggiungi {uovo}, {avena} di farina d’avena, {eritritolo} di eritritolo, {stevia} di stevia, {lievito} di lievito e {sale} di sale e frulla ancora pochi secondi, solo finché è tutto amalgamato." },
            { titolo: "Cuocere", testo: "Versa nello stampino e cuoci 20-25 minuti, finché è dorata e uno stecchino al centro esce asciutto." },
            { titolo: "Raffreddare", testo: "Lasciala intiepidire 10 minuti prima di sformarla: da calda si rompe facilmente." }
          ]
        },
        {
          titolo: "In friggitrice ad aria",
          passi: [
            { titolo: "Preparare", testo: "Accendi la friggitrice a 160 °C per 3 minuti e fodera uno stampino da 12-14 cm che entri nel cestello. Prepara l’impasto allo stesso modo." },
            { titolo: "Cuocere", testo: "Cuoci a 160 °C per 15-18 minuti. Se la superficie scurisce troppo, coprila con un foglio d’alluminio. È pronta quando lo stecchino al centro esce asciutto." }
          ]
        },
        {
          titolo: "Conservazione",
          passi: [
            { titolo: "Dove tenerla", testo: "In frigorifero, ben chiusa, per 2 giorni. Si congela." }
          ]
        },
        {
          titolo: "Se qualcosa va storto",
          passi: [
            { titolo: "Troppo amara", testo: "La buccia era spessa o molto amara: la volta successiva togline metà prima di frullare." },
            { titolo: "Umida al centro", testo: "L’arancia era grande e succosa: prolunga la cottura di 5 minuti, oppure aggiungi un cucchiaio di farina d’avena." }
          ]
        }
      ]
    }
  );
})();
