export interface StudyMethod {
  id: string;
  title: string;
  shortDescription: string;
  icon: string;
  isPremium: boolean;
  fullGuide: {
    introduction: string;
    steps: string[];
    tips: string[];
    example: string;
  };
}

export const freeMethods: StudyMethod[] = [
  {
    id: "pomodoro",
    title: "Tecnica del Pomodoro",
    shortDescription: "Studia per 25 minuti, pausa di 5. Migliora concentrazione e produttività con sessioni brevi e intense.",
    icon: "Timer",
    isPremium: false,
    fullGuide: {
      introduction: "La Tecnica del Pomodoro è un metodo di gestione del tempo sviluppato da Francesco Cirillo negli anni '80. Utilizza un timer per dividere il lavoro in intervalli di 25 minuti, chiamati 'pomodori', separati da brevi pause.",
      steps: [
        "Scegli un compito da completare",
        "Imposta il timer a 25 minuti",
        "Lavora sul compito fino al suono del timer",
        "Fai una pausa breve di 5 minuti",
        "Dopo 4 pomodori, fai una pausa lunga di 15-30 minuti"
      ],
      tips: [
        "Elimina tutte le distrazioni prima di iniziare",
        "Se ti viene in mente qualcosa, annotalo e continua",
        "Non interrompere mai un pomodoro a metà",
        "Usa la pausa per muoverti e idratati"
      ],
      example: "Esempio pratico: Devi studiare un capitolo di storia. Imposta il timer a 25 minuti e leggi attivamente, sottolineando i concetti chiave. Quando suona, fai 5 minuti di pausa. Ripeti per 4 cicli, poi prenditi 20 minuti per rilassarti."
    }
  },
  {
    id: "feynman",
    title: "Metodo Feynman",
    shortDescription: "Spiega un concetto come se lo insegnassi a un bambino. Se non riesci, non l'hai davvero capito.",
    icon: "Lightbulb",
    isPremium: false,
    fullGuide: {
      introduction: "Il Metodo Feynman, ideato dal premio Nobel Richard Feynman, si basa sul principio che il modo migliore per capire qualcosa è spiegarlo in termini semplici. Se non riesci a spiegare un concetto a un bambino, probabilmente non lo capisci abbastanza bene.",
      steps: [
        "Scegli un concetto che vuoi imparare",
        "Spiega il concetto con parole semplici, come se lo insegnassi a un bambino di 10 anni",
        "Identifica le lacune nella tua spiegazione",
        "Torna al materiale di studio e colma le lacune",
        "Semplifica e usa analogie per rendere la spiegazione ancora più chiara"
      ],
      tips: [
        "Scrivi la spiegazione a mano per fissarla meglio",
        "Usa analogie con oggetti quotidiani",
        "Registrati mentre spieghi per riascoltarti",
        "Insegna davvero a qualcuno per testare la tua comprensione"
      ],
      example: "Esempio pratico: Vuoi capire la fotosintesi. Prova a spiegare: 'Le piante sono come piccole fabbriche che usano la luce del sole come energia, l'acqua e l'aria come ingredienti, e producono il loro cibo (zucchero) e ossigeno come regalo per noi.'"
    }
  },
  {
    id: "pareto",
    title: "Principio 80/20",
    shortDescription: "Il 20% dello sforzo genera l'80% dei risultati. Concentrati sugli argomenti più importanti.",
    icon: "Target",
    isPremium: false,
    fullGuide: {
      introduction: "Il Principio di Pareto, o regola 80/20, afferma che circa l'80% dei risultati deriva dal 20% degli sforzi. Nello studio, significa identificare i concetti chiave che rappresentano la maggior parte del contenuto importante.",
      steps: [
        "Analizza il programma e identifica gli argomenti principali",
        "Scopri quali temi vengono ripetuti più spesso o sono più importanti per l'esame",
        "Concentra il 80% del tempo su quel 20% di contenuti fondamentali",
        "Studia il resto in modo più superficiale",
        "Verifica la tua comprensione dei concetti chiave"
      ],
      tips: [
        "Chiedi al professore quali sono gli argomenti fondamentali",
        "Guarda gli esami degli anni precedenti per capire cosa viene chiesto di più",
        "Crea una mappa dei concetti più importanti",
        "Non cercare di memorizzare tutto: punta alla comprensione profonda del nucleo"
      ],
      example: "Esempio pratico: In un esame di economia con 10 capitoli, noti che 3 capitoli (teoria della domanda, offerta e equilibrio di mercato) coprono il 70% delle domande d'esame. Dedica più tempo a questi tre, e rivedi gli altri più velocemente."
    }
  },
  {
    id: "foglio-unico",
    title: "Metodo del Foglio Unico",
    shortDescription: "Riassumi tutto l'esame in un solo foglio. Crea una mappa mentale che puoi visualizzare durante il test.",
    icon: "FileText",
    isPremium: false,
    fullGuide: {
      introduction: "Il Metodo del Foglio Unico consiste nel condensare tutto il materiale di studio in un unico foglio. Questo processo di sintesi ti costringe a identificare i concetti essenziali e a creare connessioni tra di essi.",
      steps: [
        "Studia tutto il materiale normalmente",
        "Identifica i concetti chiave, formule e definizioni importanti",
        "Organizza le informazioni in categorie logiche",
        "Scrivi tutto su un unico foglio (fronte/retro se necessario)",
        "Usa abbreviazioni, simboli e colori per organizzare le informazioni",
        "Rivedi il foglio più volte prima dell'esame"
      ],
      tips: [
        "Usa colori diversi per categorie diverse",
        "Crea simboli personali che riconosci subito",
        "Includi solo ciò che fatichi a ricordare",
        "Visualizza il foglio mentalmente durante l'esame"
      ],
      example: "Esempio pratico: Per un esame di biologia, crea un foglio con: in alto le definizioni chiave, al centro uno schema del ciclo cellulare con frecce colorate, in basso le formule della genetica. Usa il rosso per le eccezioni alle regole."
    }
  }
];

export const premiumMethods: StudyMethod[] = [
  {
    id: "spaced-repetition",
    title: "Spaced Repetition",
    shortDescription: "Ripeti le informazioni a intervalli crescenti per trasferirle nella memoria a lungo termine.",
    icon: "Calendar",
    isPremium: true,
    fullGuide: {
      introduction: "La Ripetizione Spaziata è basata sulla curva dell'oblio di Ebbinghaus. Ripassando le informazioni a intervalli strategici (1 giorno, 3 giorni, 1 settimana, 2 settimane, 1 mese), le trasferisci dalla memoria a breve termine a quella a lungo termine.",
      steps: [
        "Crea flashcard con domande da un lato e risposte dall'altro",
        "Studia tutte le carte il primo giorno",
        "Ripassa dopo 1 giorno le carte difficili, dopo 3 giorni le medie",
        "Aumenta progressivamente gli intervalli per le carte che ricordi bene",
        "Usa app come Anki che calcolano automaticamente gli intervalli"
      ],
      tips: [
        "Non creare troppe carte in un solo giorno",
        "Ogni carta deve contenere UN solo concetto",
        "Includi immagini nelle carte quando possibile",
        "Ripassa ogni giorno, anche solo 10 minuti"
      ],
      example: "Esempio pratico: Studi anatomia. Crea 20 flashcard sui muscoli. Il primo giorno le studi tutte. Il secondo giorno ripeti solo quelle sbagliate. Il quarto giorno ripeti tutto. Dopo una settimana, solo quelle che ancora dimentichi."
    }
  },
  {
    id: "active-recall",
    title: "Active Recall",
    shortDescription: "Invece di rileggere, mettiti alla prova attivamente. Il cervello impara meglio quando si sforza.",
    icon: "Brain",
    isPremium: true,
    fullGuide: {
      introduction: "L'Active Recall è la tecnica di testare attivamente la propria memoria invece di rileggere passivamente. Gli studi dimostrano che recuperare informazioni dalla memoria le rafforza molto più che rileggerle.",
      steps: [
        "Leggi una sezione del materiale una volta",
        "Chiudi il libro e prova a scrivere tutto ciò che ricordi",
        "Confronta con il testo e nota le lacune",
        "Crea domande su ogni sezione e rispondi senza guardare",
        "Ripeti il processo fino a ricordare tutto"
      ],
      tips: [
        "Non barare: chiudi davvero il libro prima di rispondere",
        "Scrivi le risposte, non pensarle soltanto",
        "Più è difficile recuperare l'informazione, più la ricorderai",
        "Combina con la Ripetizione Spaziata per risultati ottimali"
      ],
      example: "Esempio pratico: Dopo aver letto un capitolo di chimica, chiudi il libro. Su un foglio bianco, scrivi tutto ciò che ricordi sulle reazioni chimiche. Poi riapri e segna in rosso ciò che hai dimenticato. Ripeti domani."
    }
  },
  {
    id: "cornell-advanced",
    title: "Cornell Notes Avanzato",
    shortDescription: "Sistema di appunti strutturato con area note, spunti e riassunto per studio attivo.",
    icon: "BookOpen",
    isPremium: true,
    fullGuide: {
      introduction: "Il metodo Cornell divide la pagina in tre sezioni: una colonna stretta a sinistra per le parole chiave, un'area grande a destra per gli appunti, e una sezione in basso per il riassunto. Questa versione avanzata aggiunge tecniche di elaborazione attiva.",
      steps: [
        "Dividi ogni pagina: 6 cm a sinistra (Spunti), il resto a destra (Note), 5 cm in basso (Riassunto)",
        "Durante la lezione, prendi appunti nell'area destra",
        "Subito dopo, scrivi parole chiave e domande nella colonna sinistra",
        "Alla fine della giornata, scrivi un riassunto di 2-3 frasi in basso",
        "Usa la colonna sinistra per auto-testarti coprendo le note"
      ],
      tips: [
        "Lascia spazio tra gli appunti per aggiunte successive",
        "Usa simboli e abbreviazioni personali",
        "Le domande nella colonna sinistra devono essere specifiche",
        "Rivedi gli appunti entro 24 ore dalla lezione"
      ],
      example: "Esempio pratico: Lezione di filosofia su Platone. Note a destra: 'Mondo delle Idee - realtà vera, perfetta. Mondo sensibile - copia imperfetta.' Spunto a sinistra: 'Qual è la differenza tra i due mondi?' Riassunto: 'Per Platone esistono due realtà: quella perfetta delle Idee e quella imperfetta dei sensi.'"
    }
  },
  {
    id: "pianificazione",
    title: "Pianificazione Intelligente",
    shortDescription: "Crea un piano di studio realistico basato sul tempo disponibile e sulla difficoltà degli argomenti.",
    icon: "ClipboardList",
    isPremium: true,
    fullGuide: {
      introduction: "La Pianificazione Intelligente combina la gestione del tempo con l'analisi della difficoltà degli argomenti. Invece di studiare tutto allo stesso modo, allochi più tempo ai temi difficili e meno a quelli semplici.",
      steps: [
        "Lista tutti gli argomenti da studiare",
        "Assegna a ogni argomento un punteggio di difficoltà (1-5)",
        "Calcola il tempo totale disponibile prima dell'esame",
        "Distribuisci il tempo in base alla difficoltà",
        "Crea un calendario con blocchi di studio specifici",
        "Includi giorni di ripasso generale"
      ],
      tips: [
        "Studia gli argomenti difficili quando sei più fresco (mattina per molti)",
        "Non pianificare più di 4-5 ore di studio intenso al giorno",
        "Lascia margine per imprevisti",
        "Rivedi e aggiusta il piano ogni settimana"
      ],
      example: "Esempio pratico: Esame tra 2 settimane, 10 capitoli. Capitoli 3, 7 e 9 sono difficili (3 giorni ciascuno). Gli altri sono medi (1 giorno ciascuno). Ultimi 2 giorni: ripasso generale. Piano: Lun-Mer cap.3, Gio cap.1, Ven cap.2..."
    }
  },
  {
    id: "blurting",
    title: "Metodo Blurting",
    shortDescription: "Scrivi tutto ciò che ricordi di un argomento senza fermarti, poi verifica e ripeti.",
    icon: "Zap",
    isPremium: true,
    fullGuide: {
      introduction: "Il Blurting è una tecnica di Active Recall intensivo. Dopo aver studiato, scrivi tutto ciò che ricordi su un foglio bianco il più velocemente possibile, senza censurarti. Poi confronti con gli appunti e ripeti il processo.",
      steps: [
        "Studia un argomento per 20-30 minuti",
        "Prendi un foglio bianco e imposta un timer di 5 minuti",
        "Scrivi TUTTO ciò che ricordi, senza fermarti a pensare",
        "Confronta con i tuoi appunti usando una penna di colore diverso",
        "Aggiungi in rosso ciò che hai dimenticato",
        "Ripeti il processo finché il foglio è quasi tutto del colore originale"
      ],
      tips: [
        "Non preoccuparti della calligrafia o dell'ordine",
        "Scrivi anche dettagli che sembrano banali",
        "Più veloce scrivi, meno filtri il tuo cervello",
        "Usa questo metodo per argomenti che devi memorizzare"
      ],
      example: "Esempio pratico: Studi il sistema nervoso. Dopo 25 minuti, prendi un foglio bianco. Timer 5 minuti: scrivi 'neuroni, dendriti ricevono segnali, assone trasmette, mielina velocizza...' Confronta con libro. In rosso aggiungi 'sinapsi, neurotrasmettitori, potenziale d'azione'. Ripeti domani."
    }
  }
];

export const allMethods = [...freeMethods, ...premiumMethods];

export function getMethodById(id: string): StudyMethod | undefined {
  return allMethods.find(method => method.id === id);
}
