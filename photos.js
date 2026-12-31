const photos = [
  {
    title: "A Trace of Yellow",
    it: "Una traccia di colore attraversa il silenzio della città.",
    en: "A trace of colour crosses the silence of the city.",
    src: "a-trace-of-yellow.jpg"
  },
  {
    title: "Urban Crossroads",
    it: "Binari e strade si incontrano.",
    en: "Tracks and streets converge.",
    src: "urban-crossroads.jpg"
  },
  {
    title: "Timeless Tracks",
    it: "Il passato continua a viaggiare nel presente.",
    en: "The past travels through the present.",
    src: "timeless-tracks.jpg"
  },
  {
    title: "Between Departures",
    it: "Una pausa tra due partenze.",
    en: "A pause between departures.",
    src: "between-departures.jpg"
  },
  {
    title: "The Silent Guardian",
    it: "Un riflesso inatteso nel viaggio quotidiano.",
    en: "An unexpected reflection in an everyday journey.",
    src: "the-silent-guardian.jpg"
  },
  {
    title: "In Transit",
    it: "Geometrie e luce lungo il percorso.",
    en: "Geometry and light along the way.",
    src: "in-transit.jpg"
  },
  {
    title: "The Quiet Traveller",
    it: "Uno sguardo silenzioso, sospeso tra pensieri e destinazioni.",
    en: "A quiet gaze, suspended between thoughts and destinations.",
    src: "the-quiet-traveller.jpg"
  },
  {
    title: "Carousel Dreams",
    it: "Un piccolo viaggio senza destinazione, dove il tempo gira in tondo e l’immaginazione galoppa libera.",
    en: "A little journey without a destination, where time moves in circles and imagination gallops free.",
    src: "carousel-dreams.jpg"
  },
  {
  title: "Stillness in Motion",
  it: "Un istante di quiete nel cuore della frenesia urbana, mentre tutto intorno continua a muoversi.",
  en: "A moment of stillness amid the urban rush, while everything around keeps moving.",
  src: "stillness-in-motion.jpg"
  },
 {
  title: "Yesterday's Headlines",
  it: "Tra pagine ingiallite e vecchi titoli, il passato continua a raccontare le sue storie.",
  en: "Among yellowed pages and old headlines, the past continues to tell its stories.",
  src: "yesterdays-headlines.jpg",
  collection: "echoes-of-time"
 },
 {
  title: "A Taste of Yesterday",
  it: "Tra insegne d'altri tempi e il profumo del caffè, sopravvive il fascino dei piccoli rituali quotidiani.",
  en: "Among timeless signs and the scent of coffee, the charm of everyday rituals lives on.",
  src: "a-taste-of-yesterday.jpg",
  collection: "echoes-of-time"
 },
 {
  title: "The Paper Keeper",
  it: "Custode di storie stampate, una piccola edicola resiste al tempo in un mondo che corre verso il digitale.",
  en: "A keeper of printed stories, a little newsstand stands the test of time in a world rushing towards the digital age.",
  src: "the-paper-keeper.jpg",
  collection: "echoes-of-time"
 },
 {
  title: "The Silent Voice",
  it: "Una voce che ha attraversato il mondo, oggi affidata al silenzio del bronzo, ma ancora viva nella memoria.",
  en: "A voice that once travelled the world, now entrusted to the silence of bronze, yet still alive in memory.",
  src: "the-silent-voice.jpg",
  collection: "echoes-of-time"
 },
 {
  title: "Street Melodies",
  it: "Tra il rumore dei passi e la frenesia quotidiana, due musicisti regalano alla città una voce diversa.",
  en: "Amid the sound of footsteps and the everyday rush, two musicians give the city a different voice.",
  src: "street-melodies.jpg",
  collection: "human-fragments"
 },
 {
  title: "Between Light and Motion",
  it: "Tra il cielo che si tinge d'oro e la strada che continua a scorrere, la quotidianità incontra per un istante la poesia.",
  en: "Between a golden sky and a road that never stops moving, everyday life meets poetry for a fleeting moment.",
  src: "between-light-and-motion.jpg",
  collection: "in-transit"
 },
 {
  title: "A Silent Dialogue",
  it: "Tra chi osserva e chi è dipinto, tra presente e passato, prende forma un dialogo che non ha bisogno di parole.",
  en: "Between the observer and the painted figures, between present and past, a dialogue unfolds without the need for words.",
  src: "a-silent-dialogue.jpg",
  collection: "human-fragments"
 },
  {
  title: "The Language of Love",
  it: "Un piccolo gesto di tenerezza racconta ciò che nessuna parola potrebbe esprimere.",
  en: "A little gesture of tenderness tells a story that no words could ever express.",
  src: "the-language-of-love.jpg",
  collection: "beyond-words"
 },
 {
  title: "A Curious Soul",
  it: "Uno sguardo curioso, un incontro ravvicinato e la spontaneità di chi osserva il mondo senza pregiudizi.",
  en: "A curious gaze, a close encounter and the spontaneity of a soul discovering the world without prejudice.",
  src: "a-curious-soul.jpg",
  collection: "beyond-words"
 },
 {
  title: "A Gentle Soul",
  it: "In uno sguardo delicato si nasconde la bellezza di un'anima che non ha bisogno di parole per farsi comprendere.",
  en: "Within a gentle gaze lies the beauty of a soul that needs no words to be understood.",
  src: "a-gentle-soul.jpg",
  collection: "beyond-words"
 },
 {
  title: "The Eyes That Know",
  it: "Ci sono occhi che conoscono le nostre fragilità, custodiscono i nostri silenzi e ci amano senza chiederci di essere diversi.",
  en: "Some eyes know our vulnerabilities, hold our silences and love us without asking us to be different.",
  src: "the-eyes-that-know.jpg",
  collection: "beyond-words"
 },
 {
  title: "A Ribbon of Hope",
  it: "Un nastro rosa custodisce una storia di fragilità, coraggio e amore. Perché alcune battaglie si affrontano anche grazie a chi cammina silenziosamente al nostro fianco.",
  en: "A pink ribbon holds a story of vulnerability, courage and love. Because some battles are faced with the help of those who silently walk beside us.",
  src: "a-ribbon-of-hope.jpg",
  collection: "beyond-words"
 },
 {
  title: "Traces of Time",
  it: "Un semplice cucchiaio, una superficie consumata. Le piccole imperfezioni custodiscono la memoria dei gesti quotidiani.",
  en: "A simple spoon, a worn surface. Small imperfections preserve the memory of everyday gestures.",
  src: "traces-of-time.jpg",
  collection: "the-unnoticed"
 },
 {
  title: "Quiet Rituals",
  it: "Nella semplicità dei gesti quotidiani si nasconde una bellezza discreta, fatta di abitudini, familiarità e silenzio.",
  en: "Within the simplicity of everyday gestures lies a quiet beauty, shaped by habits, familiarity and silence.",
  src: "quiet-rituals.jpg",
  collection: "the-unnoticed"
 },
 {
  title: "Silent Geometry",
  it: "Un oggetto comune si trasforma in un equilibrio di linee, simmetrie, luci e ombre.",
  en: "An ordinary object becomes a balance of lines, symmetry, light and shadow.",
  src: "silent-geometry.jpg",
  collection: "the-unnoticed"
 },
 {
  title: "The Quiet Glow",
  it: "Una luce discreta attraversa il silenzio, rivelando la poesia nascosta nelle cose più semplici.",
  en: "A gentle glow crosses the silence, revealing the poetry hidden within the simplest things.",
  src: "the-quiet-glow.jpg",
  collection: "the-unnoticed"
 },
 {
  title: "The Shape of Absence",
  it: "Una forma vuota suggerisce una presenza. A volte anche ciò che manca riesce a raccontare una storia.",
  en: "An empty shape suggests a presence. Sometimes even what is missing can tell a story.",
  src: "the-shape-of-absence.jpg",
  collection: "the-unnoticed"
 },
 {
  title: "Hidden in Bloom",
  it: "Tra petali rosa e rami fioriti, una piccola presenza si confonde con la primavera. La natura custodisce meraviglie silenziose, visibili soltanto a chi si concede il tempo di osservare.",
  en: "Among pink petals and blossoming branches, a quiet presence blends into spring. Nature holds silent wonders, visible only to those who take the time to observe.",
  src: "hidden-in-bloom.jpg",
  collection: "beyond-words"
 },
 {
  title: "A Moment Between Worlds",
  it: "Tra l'eleganza dell'architettura storica di Varsavia e la semplicità della vita quotidiana, tre persone condividono uno spazio, ciascuna immersa nel proprio mondo.",
  en: "Between the elegance of Warsaw's historic architecture and the simplicity of everyday life, three people share a space, each immersed in their own world.",
  src: "a-moment-between-worlds.jpg",
  collection: "human-fragments"
 },
 {
  title: "Beyond the Gaze",
  it: "Uno sguardo diretto, un istante sospeso. Un ritratto che invita a osservare oltre le apparenze, senza bisogno di parole.",
  en: "A direct gaze, a suspended moment. A portrait that invites us to look beyond appearances, without the need for words.",
  src: "beyond-the-gaze.jpg",
  collection: "human-fragments"
 },
 {
  title: "The Art of Walking Together",
  it: "Non importa dove conduca la strada, ma la mano che scegliamo di stringere lungo il cammino.",
  en: "What matters is not where the road leads, but the hand we choose to hold along the way.",
  src: "the-art-of-walking-together.jpg",
  collection: "human-fragments"
 },
 {
  title: "Where the World Fades",
  it: "Quando due persone si stringono, anche una città intera può diventare soltanto uno sfondo.",
  en: "When two people hold each other close, even an entire city can fade into the background.",
  src: "where-the-world-fades.jpg",
  collection: "human-fragments"
 },
 {
  title: "The Geometry of Silence",
  it: "Tra le pareti del corridoio di Auschwitz, linee e prospettive conducono lo sguardo verso un silenzio carico di memoria.",
  en: "Between the walls of a corridor at Auschwitz, lines and perspectives lead the gaze towards a silence filled with memory.",
  src: "the-geometry-of-silence.jpg",
  collection: "urban-geometry"
 },
 {
  title: "Between Glass and Green",
  it: "Tra il rigore delle geometrie architettoniche e la spontaneità della natura nasce un dialogo silenzioso, fatto di linee, riflessi e colori.",
  en: "Between the precision of architectural geometry and the spontaneity of nature, a silent dialogue unfolds through lines, reflections and colours.",
  src: "between-glass-and-green.jpg",
  collection: "urban-geometry"
 },
 {
  title: "When the City Glows",
  it: "Quando cala la notte, la città non smette di vivere. Migliaia di luci ne ridisegnano i contorni, rivelandone un'anima diversa.",
  en: "When night falls, the city does not stop living. Thousands of lights redraw its contours, revealing a different soul.",
  src: "when-the-city-glows.jpg",
  collection: "after-dark"
 },
 {
  title: "When History Meets the Night",
  it: "Quando la notte avvolge la città, le pietre antiche continuano a raccontare storie. Il passato e il presente si incontrano sotto la stessa luce.",
  en: "When night embraces the city, ancient stones continue to tell their stories. Past and present meet beneath the same light.",
  src: "when-history-meets-the-night.jpg",
  collection: "after-dark"
 },
 {
  title: "The Quiet Hours",
  it: "Nelle ore silenziose della notte, la città ritrova un ritmo più lento. Una figura solitaria attraversa uno spazio in cui architettura, luce e silenzio si incontrano.",
  en: "In the quiet hours of the night, the city finds a slower rhythm. A solitary figure crosses a space where architecture, light and silence meet.",
  src: "the-quiet-hours.jpg",
  collection: "after-dark"
 },
 {
  title: "Two Ages, One Night",
  it: "Due epoche, due linguaggi architettonici, un'unica notte. La città custodisce il proprio passato mentre la vita continua ai piedi dei suoi monumenti.",
  en: "Two eras, two architectural languages, one night. The city preserves its past while life continues at the foot of its monuments.",
  src: "two-ages-one-night.jpg",
  collection: "after-dark"
 },
 {
  title: "The Steps That Never Returned",
  it: "Tra le scarpe delle vittime di Auschwitz, una piccola scarpa rossa emerge dal silenzio. Ogni scarpa apparteneva a una persona, a una vita, a una storia che non dobbiamo dimenticare.",
  en: "Among the shoes of the victims of Auschwitz, a small red shoe emerges from the silence. Every shoe belonged to a person, a life, a story we must never forget.",
  src: "the-steps-that-never-returned.jpg",
  collection: "echoes-of-time"
 },
 {
  title: "The Weight of Silence",
  it: "Una catena, un lucchetto, il ferro segnato dal tempo. Ad Auschwitz anche gli oggetti più semplici invitano a riflettere sul significato della libertà e sull'importanza della memoria.",
  en: "A chain, a padlock, iron marked by time. At Auschwitz, even the simplest objects invite us to reflect on the meaning of freedom and the importance of remembrance.",
  src: "the-weight-of-silence.jpg",
  collection: "echoes-of-time"
 },
  {
  title: "The Road into Silence",
  it: "Una strada solitaria si perde nella nebbia, accompagnando lo sguardo verso un silenzio senza confini.",
  en: "A lonely road disappears into the mist, leading the gaze towards a silence without boundaries.",
  src: "the-road-into-silence.jpg",
  collection: "silent-landscapes"
},
{
  title: "Where the World Slows Down",
  it: "Tra alberi spogli e nebbia, il mondo sembra rallentare, lasciando spazio alla quiete.",
  en: "Among bare trees and mist, the world seems to slow down, making room for stillness.",
  src: "where-the-world-slows-down.jpg",
  collection: "silent-landscapes"
},
{
  title: "Beyond the Visible",
  it: "Non tutto ciò che ci attende è visibile. A volte la bellezza risiede proprio nel mistero di ciò che non possiamo vedere.",
  en: "Not everything that lies ahead is visible. Sometimes beauty resides in the mystery of what we cannot see.",
  src: "beyond-the-visible.jpg",
  collection: "silent-landscapes"
},
{
  title: "The Unreachable Fog",
  it: "Una strada che scompare nella nebbia, un orizzonte che sembra allontanarsi a ogni passo. Una riflessione sulla fragilità, sul silenzio e sulla distanza tra ciò che vediamo e ciò che sentiamo.",
  en: "A road disappearing into the fog, a horizon that seems to retreat with every step. A reflection on vulnerability, silence and the distance between what we see and what we feel.",
  src: "the-unreachable-fog.jpg",
  collection: "silent-landscapes"
}
];
photos.push(
  {
    title: "The Beginning",
    it: "Ogni viaggio comincia con un movimento, una direzione e una storia ancora da raccontare.",
    en: "Every journey begins with movement, a direction and a story yet to be told.",
    src: "the-beginning.jpg",
    collection: "in-transit"
  },
  {
    title: "A Place in Transit",
    it: "Un luogo che appartiene per qualche istante a tutti, senza appartenere davvero a nessuno.",
    en: "A place that belongs to everyone for a moment, yet truly belongs to no one.",
    src: "a-place-in-transit.jpg",
    collection: "in-transit"
  },
  {
    title: "The Space Between",
    it: "Tra sedili vuoti e geometrie ricorrenti, uno spazio attraversato ogni giorno da storie diverse.",
    en: "Among empty seats and recurring geometries, a space crossed by different stories every day.",
    src: "the-space-between.jpg",
    collection: "in-transit"
  },
  {
    title: "The Unknown Passenger",
    it: "Una presenza sconosciuta, illuminata dalla luce di un viaggio condiviso.",
    en: "An unknown presence, illuminated by the light of a shared journey.",
    src: "the-unknown-passenger.jpg",
    collection: "in-transit"
  },
  {
    title: "Small Human Traces",
    it: "Non sempre serve un volto per raccontare una presenza umana.",
    en: "A face is not always needed to tell the story of a human presence.",
    src: "small-human-traces.jpg",
    collection: "in-transit"
  },
  {
    title: "Different Horizons",
    it: "Seduti l'uno accanto all'altro, attraversiamo lo stesso spazio osservando mondi differenti.",
    en: "Sitting side by side, we travel through the same space while looking at different worlds.",
    src: "different-horizons.jpg",
    collection: "in-transit"
  },
  {
    title: "A Moment of Rest",
    it: "Una breve tregua, un istante di quiete nel movimento incessante della città.",
    en: "A brief respite, a moment of stillness within the city's constant movement.",
    src: "a-moment-of-rest.jpg",
    collection: "in-transit"
  },
  {
    title: "Elsewhere",
    it: "Fisicamente presenti, eppure altrove. Piccoli universi personali attraversano la città.",
    en: "Physically present, yet elsewhere. Small personal universes travel through the city.",
    src: "elsewhere.jpg",
    collection: "in-transit"
  },
  {
    title: "A World Within",
    it: "Un piccolo spazio privato custodito nel cuore di un viaggio collettivo.",
    en: "A small private space held within the heart of a shared journey.",
    src: "a-world-within.jpg",
    collection: "in-transit"
  },
  {
    title: "Parallel Paths",
    it: "Percorsi vicini, direzioni opposte. Come tante vite che si sfiorano senza incontrarsi davvero.",
    en: "Parallel paths, opposite directions. Like countless lives that brush past one another without truly meeting.",
    src: "parallel-paths.jpg",
    collection: "in-transit"
  }
);

photos.push(
  {
    title: "The Shadow",
    it: "Talvolta ciò che proiettiamo nel mondo è più grande di ciò che riusciamo a vedere in noi stessi.",
    en: "Sometimes what we project into the world is greater than what we are able to see in ourselves.",
    src: "the-shadow.jpg",
    collection: "human-fragments"
  },
  {
    title: "Traces of Time",
    it: "Graffi, metallo consumato e piccole imperfezioni custodiscono la memoria di una passione vissuta, nota dopo nota.",
    en: "Scratches, worn metal and small imperfections preserve the memory of a passion lived, note by note.",
    src: "traces-of-time-music.jpg",
    collection: "human-fragments"
  },
  {
    title: "Silent Strings",
    it: "Anche nel silenzio, uno strumento custodisce le melodie del passato e quelle che ancora aspettano di nascere.",
    en: "Even in silence, an instrument holds the melodies of the past and those still waiting to be born.",
    src: "silent-strings.jpg",
    collection: "human-fragments"
  },
  {
    title: "Before the Sound",
    it: "Prima che nasca la musica, esiste un dialogo intimo tra il musicista e il suo strumento.",
    en: "Before music is born, there is an intimate dialogue between the musician and his instrument.",
    src: "before-the-sound.jpg",
    collection: "human-fragments"
  },
  {
    title: "The Language of Hands",
    it: "Ci sono mani che hanno imparato a parlare una lingua che non ha bisogno di parole.",
    en: "Some hands have learned to speak a language that needs no words.",
    src: "the-language-of-hands.jpg",
    collection: "human-fragments"
  },
  {
    title: "Six Strings, One Voice",
    it: "Sei corde, infinite possibilità. Una voce che non ha bisogno di parole per raccontare chi siamo.",
    en: "Six strings, endless possibilities. A voice that needs no words to tell the story of who we are.",
    src: "six-strings-one-voice.jpg",
    collection: "human-fragments"
  },
  {
    title: "An Intimate Voice",
    it: "Ci sono emozioni che soltanto attraverso la musica riescono finalmente a trovare una voce.",
    en: "Some emotions can only find their voice through music.",
    src: "an-intimate-voice.jpg",
    collection: "human-fragments"
  },
  {
    title: "Beyond Words",
    it: "Il mondo sembra scomparire. Rimangono soltanto sei corde e tutto ciò che le parole non riescono a raccontare.",
    en: "The world seems to disappear. Only six strings remain, and everything that words cannot express.",
    src: "beyond-words.jpg",
    collection: "human-fragments"
  },
  {
    title: "Alone with Music",
    it: "Anche davanti a un pubblico, si può rimanere meravigliosamente soli con la propria passione.",
    en: "Even in front of an audience, one can remain wonderfully alone with one's passion.",
    src: "alone-with-music.jpg",
    collection: "human-fragments"
  },
  {
    title: "Pure Joy",
    it: "Quando la gioia di fare ciò che si ama diventa più importante della paura di non essere abbastanza.",
    en: "When the joy of doing what you love becomes greater than the fear of not being enough.",
    src: "pure-joy.jpg",
    collection: "human-fragments"
  },
  {
    title: "Louder Than Doubt",
    it: "Non occorre essere privi di dubbi per creare bellezza. A volte basta lasciare che la propria passione abbia una voce più forte.",
    en: "You do not need to be free from doubt to create beauty. Sometimes you simply need to let your passion have a louder voice.",
    src: "louder-than-doubt.jpg",
    collection: "human-fragments"
  }
);

