
window.projectsConfig = {
  enabled: true,

  title: "Photography Projects",

  subtitle: {
    it: "Oltre la singola fotografia.",
    en: "Beyond a single photograph."
  },

  introduction: {
    it: "Progetti fotografici, percorsi personali e racconti visivi che si sviluppano attraverso più immagini. Ogni progetto nasce da una domanda, un'emozione o dal desiderio di osservare il mondo da una prospettiva diversa.",

    en: "Photographic projects, personal journeys and visual narratives unfolding through multiple images. Each project begins with a question, an emotion or the desire to observe the world from a different perspective."
  },

  statusLabels: {
    ongoing: {
      it: "Progetto in evoluzione",
      en: "Ongoing project"
    },
    completed: {
      it: "Progetto concluso",
      en: "Completed project"
    },
    memorial: {
      it: "Progetto commemorativo",
      en: "Memorial project"
    },
    upcoming: {
      it: "Prossimamente",
      en: "Coming soon"
    }
  }
};

window.projects = [
  {
    id: "01",
    slug: "the-unnoticed",
    title: "The Unnoticed",
    category: "Still Life & Visual Research",
    status: "ongoing",
    year: "2026",
    src: "the-unnoticed.jpg",
    collection: "the-unnoticed",

    subtitle: {
      it: "La bellezza delle piccole cose",
      en: "The beauty of ordinary things"
    },

    it: `Un progetto nato dal desiderio di osservare con occhi nuovi gli oggetti che accompagnano silenziosamente le nostre giornate.

Un cucchiaio, una ciotola, un ventilatore, una lampadina e una formina per biscotti diventano occasioni per esplorare il tempo, la luce, la geometria e lo spazio negativo.

Il progetto esplora anche il confine tra fotografia, postproduzione e interpretazione digitale assistita dall'intelligenza artificiale, attraverso il confronto trasparente tra gli scatti originali e le versioni definitive.

Non si tratta di rendere straordinario ciò che è ordinario, ma di imparare a riconoscere ciò che spesso non vediamo.`,

    en: `A project born from the desire to look with fresh eyes at the objects that quietly accompany our everyday lives.

A spoon, a bowl, a fan, a light bulb and a cookie cutter become opportunities to explore time, light, geometry and negative space.

The project also explores the boundaries between photography, post-production and AI-assisted digital interpretation through transparent comparisons between original photographs and final images.

It is not about making ordinary things extraordinary, but learning to recognise what we often fail to see.`,

    photos: [
      "traces-of-time.jpg",
      "quiet-rituals.jpg",
      "silent-geometry.jpg",
      "the-quiet-glow.jpg",
      "the-shape-of-absence.jpg"
    ],

    journal: [
      "the-beauty-of-ordinary-things"
    ],

    behindTheScenes: [
      "the-making-of-the-unnoticed"
    ]
  },

  {
    id: "02",
    slug: "where-silence-bears-witness",
    title: "Where Silence Bears Witness",
    category: "History & Memory",
    status: "completed",
    location: "Auschwitz, Poland",
    src: "the-steps-that-never-returned.jpg",

    subtitle: {
      it: "Dove il silenzio testimonia",
      en: "Photography and remembrance"
    },

    it: `Un percorso fotografico dedicato alla memoria delle vittime della Shoah e della persecuzione nazista.

Attraverso gli spazi, gli oggetti e le testimonianze materiali conservate ad Auschwitz, queste immagini invitano a fermarsi e a riflettere.

Non cercano di trasformare il dolore in bellezza. Cercano di contribuire alla conservazione della memoria.

Perché ci sono storie che non possiamo permetterci di dimenticare.`,

    en: `A photographic journey dedicated to the memory of the victims of the Holocaust and Nazi persecution.

Through spaces, objects and material testimonies preserved at Auschwitz, these images invite us to stop and reflect.

They do not seek to transform suffering into beauty. They seek to contribute to the preservation of memory.

Because there are stories we cannot afford to forget.`,

    photos: [
      "the-geometry-of-silence.jpg",
      "the-weight-of-silence.jpg",
      "the-steps-that-never-returned.jpg"
    ],

    journal: [
      "where-silence-bears-witness"
    ],

    behindTheScenes: []
  },

  {
    id: "03",
    slug: "in-loving-memory-of-kira",
    title: "In Loving Memory of Kira",
    category: "Personal Stories",
    status: "memorial",
    year: "2026",
    src: "the-eyes-that-know.jpg",
    collection: "beyond-words",

    subtitle: {
      it: "La storia di un amore senza condizioni",
      en: "The story of unconditional love"
    },

    it: `Ci sono fotografie che nascono dal desiderio di raccontare il mondo. Altre dal bisogno di custodire ciò che amiamo.

Questo progetto è dedicato a Kira, alla sua presenza nella mia vita e all'amore che mi ha insegnato a conoscere.

Attraverso fotografie e parole, racconta il tempo trascorso insieme, la fragilità, la malattia, la speranza e il dolore della separazione.

Non vuole essere soltanto il racconto di una perdita.

Vuole essere la testimonianza di un amore che continua a esistere nella memoria.

In memoria di Kira, 24 dicembre 2026.`,

    en: `Some photographs are born from the desire to tell the story of the world. Others from the need to preserve what we love.

This project is dedicated to Kira, to her presence in my life and to the love she taught me to understand.

Through photographs and words, it tells the story of our time together, vulnerability, illness, hope and the pain of separation.

It is not intended merely as the story of a loss.

It is a testimony to a love that continues to exist in memory.

In loving memory of Kira, 24 December 2026.`,

    photos: [
      "the-eyes-that-know.jpg",
      "a-ribbon-of-hope.jpg",
      "the-things-you-left-behind.jpg"
    ],

    journal: [
      "the-ones-who-stay",
      "beyond-the-pink-ribbon",
      "the-things-you-left-behind"
    ],

    behindTheScenes: []
  },

  {
    id: "04",
    slug: "the-language-of-human-connection",
    title: "The Language of Human Connection",
    category: "Human Connections",
    status: "ongoing",
    year: "2026",
    src: "the-art-of-walking-together.jpg",
    collection: "human-fragments",

    subtitle: {
      it: "Il linguaggio dei legami umani",
      en: "The silent language of human bonds"
    },

    it: `Una ricerca fotografica dedicata ai gesti attraverso i quali gli esseri umani comunicano senza parole.

Mani che si incontrano, abbracci, passi condivisi e piccole manifestazioni di vicinanza.

Il progetto esplora il bisogno universale di essere visti, compresi e accompagnati.

Perché alcune delle conversazioni più profonde avvengono nel silenzio.`,

    en: `A photographic exploration of the gestures through which human beings communicate without words.

Hands reaching for each other, embraces, shared footsteps and small expressions of closeness.

The project explores the universal need to be seen, understood and accompanied.

Because some of the most profound conversations take place in silence.`,

    photos: [
      "the-art-of-walking-together.jpg",
      "where-the-world-fades.jpg"
    ],

    journal: [
      "the-language-of-human-connection"
    ],

    behindTheScenes: []
  },

  {
    id: "05",
    slug: "the-poetry-of-transit",
    title: "The Poetry of Transit",
    category: "Urban Documentary",
    status: "ongoing",
    year: "2026",
    src: "a-trace-of-yellow.jpg",
    collection: "in-transit",

    subtitle: {
      it: "La poesia del viaggio quotidiano",
      en: "The poetry of everyday journeys"
    },

    it: `Treni, tram, stazioni, strade e viaggiatori.

Luoghi di passaggio che diventano piccoli teatri della quotidianità.

Questo progetto osserva ciò che accade tra una partenza e un arrivo: gli sguardi distratti, le attese, i riflessi sui finestrini e gli incontri destinati a durare soltanto un istante.

Perché anche quando crediamo di essere semplicemente in viaggio, siamo parte di una storia.`,

    en: `Trains, trams, stations, streets and travellers.

Places of passage that become small theatres of everyday life.

This project observes what happens between departure and arrival: distracted gazes, waiting, reflections in windows and encounters destined to last only a moment.

Because even when we believe we are simply travelling, we are part of a story.`,

    photos: [
      "a-trace-of-yellow.jpg",
      "urban-crossroads.jpg",
      "timeless-tracks.jpg",
      "between-departures.jpg",
      "the-silent-guardian.jpg",
      "in-transit.jpg",
      "the-quiet-traveller.jpg",
      "stillness-in-motion.jpg",
      "between-light-and-motion.jpg"
    ],

    journal: [],
    behindTheScenes: []
  }
];
