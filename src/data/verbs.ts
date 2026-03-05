export interface Verb {
  infinitive: string;
  pastSimple: string;
  pastParticiple: string;
  translation: string;
}

export interface VerbLevel {
  id: number;
  label: string;
  badge: string;
  badgeEmoji: string;
  verbs: Verb[];
}

export const verbLevels: VerbLevel[] = [
  {
    id: 1, label: "Niveau 1", badge: "Apprenti Linguiste", badgeEmoji: "📖",
    verbs: [
      { infinitive: "Arise", pastSimple: "Arose", pastParticiple: "Arisen", translation: "Survenir" },
      { infinitive: "Awake", pastSimple: "Awoke", pastParticiple: "Awoken", translation: "Se réveiller" },
      { infinitive: "Be", pastSimple: "Was / Were", pastParticiple: "Been", translation: "Être" },
      { infinitive: "Bear", pastSimple: "Bore", pastParticiple: "Borne", translation: "Porter / Supporter" },
      { infinitive: "Beat", pastSimple: "Beat", pastParticiple: "Beaten", translation: "Battre" },
      { infinitive: "Become", pastSimple: "Became", pastParticiple: "Become", translation: "Devenir" },
      { infinitive: "Begin", pastSimple: "Began", pastParticiple: "Begun", translation: "Commencer" },
      { infinitive: "Bend", pastSimple: "Bent", pastParticiple: "Bent", translation: "Plier" },
      { infinitive: "Bet", pastSimple: "Bet", pastParticiple: "Bet", translation: "Parier" },
      { infinitive: "Bite", pastSimple: "Bit", pastParticiple: "Bitten", translation: "Mordre" },
    ],
  },
  {
    id: 2, label: "Niveau 2", badge: "Explorateur", badgeEmoji: "🗺️",
    verbs: [
      { infinitive: "Bleed", pastSimple: "Bled", pastParticiple: "Bled", translation: "Saigner" },
      { infinitive: "Blow", pastSimple: "Blew", pastParticiple: "Blown", translation: "Souffler" },
      { infinitive: "Break", pastSimple: "Broke", pastParticiple: "Broken", translation: "Casser" },
      { infinitive: "Bring", pastSimple: "Brought", pastParticiple: "Brought", translation: "Apporter" },
      { infinitive: "Build", pastSimple: "Built", pastParticiple: "Built", translation: "Construire" },
      { infinitive: "Burn", pastSimple: "Burnt", pastParticiple: "Burnt", translation: "Brûler" },
      { infinitive: "Burst", pastSimple: "Burst", pastParticiple: "Burst", translation: "Éclater" },
      { infinitive: "Buy", pastSimple: "Bought", pastParticiple: "Bought", translation: "Acheter" },
      { infinitive: "Catch", pastSimple: "Caught", pastParticiple: "Caught", translation: "Attraper" },
      { infinitive: "Choose", pastSimple: "Chose", pastParticiple: "Chosen", translation: "Choisir" },
    ],
  },
  {
    id: 3, label: "Niveau 3", badge: "Voyageur", badgeEmoji: "✈️",
    verbs: [
      { infinitive: "Come", pastSimple: "Came", pastParticiple: "Come", translation: "Venir" },
      { infinitive: "Cost", pastSimple: "Cost", pastParticiple: "Cost", translation: "Coûter" },
      { infinitive: "Cut", pastSimple: "Cut", pastParticiple: "Cut", translation: "Couper" },
      { infinitive: "Deal", pastSimple: "Dealt", pastParticiple: "Dealt", translation: "Distribuer / Négocier" },
      { infinitive: "Dig", pastSimple: "Dug", pastParticiple: "Dug", translation: "Creuser" },
      { infinitive: "Do", pastSimple: "Did", pastParticiple: "Done", translation: "Faire" },
      { infinitive: "Draw", pastSimple: "Drew", pastParticiple: "Drawn", translation: "Dessiner" },
      { infinitive: "Dream", pastSimple: "Dreamt", pastParticiple: "Dreamt", translation: "Rêver" },
      { infinitive: "Drink", pastSimple: "Drank", pastParticiple: "Drunk", translation: "Boire" },
      { infinitive: "Drive", pastSimple: "Drove", pastParticiple: "Driven", translation: "Conduire" },
    ],
  },
  {
    id: 4, label: "Niveau 4", badge: "Aventurier", badgeEmoji: "⚔️",
    verbs: [
      { infinitive: "Eat", pastSimple: "Ate", pastParticiple: "Eaten", translation: "Manger" },
      { infinitive: "Fall", pastSimple: "Fell", pastParticiple: "Fallen", translation: "Tomber" },
      { infinitive: "Feed", pastSimple: "Fed", pastParticiple: "Fed", translation: "Nourrir" },
      { infinitive: "Feel", pastSimple: "Felt", pastParticiple: "Felt", translation: "Ressentir" },
      { infinitive: "Fight", pastSimple: "Fought", pastParticiple: "Fought", translation: "Se battre" },
      { infinitive: "Find", pastSimple: "Found", pastParticiple: "Found", translation: "Trouver" },
      { infinitive: "Fly", pastSimple: "Flew", pastParticiple: "Flown", translation: "Voler" },
      { infinitive: "Forget", pastSimple: "Forgot", pastParticiple: "Forgotten", translation: "Oublier" },
      { infinitive: "Forgive", pastSimple: "Forgave", pastParticiple: "Forgiven", translation: "Pardonner" },
      { infinitive: "Freeze", pastSimple: "Froze", pastParticiple: "Frozen", translation: "Geler" },
    ],
  },
  {
    id: 5, label: "Niveau 5", badge: "Chevalier", badgeEmoji: "🛡️",
    verbs: [
      { infinitive: "Get", pastSimple: "Got", pastParticiple: "Got", translation: "Obtenir" },
      { infinitive: "Give", pastSimple: "Gave", pastParticiple: "Given", translation: "Donner" },
      { infinitive: "Go", pastSimple: "Went", pastParticiple: "Gone", translation: "Aller" },
      { infinitive: "Grow", pastSimple: "Grew", pastParticiple: "Grown", translation: "Grandir" },
      { infinitive: "Hang", pastSimple: "Hung", pastParticiple: "Hung", translation: "Pendre / Accrocher" },
      { infinitive: "Have", pastSimple: "Had", pastParticiple: "Had", translation: "Avoir" },
      { infinitive: "Hear", pastSimple: "Heard", pastParticiple: "Heard", translation: "Entendre" },
      { infinitive: "Hide", pastSimple: "Hid", pastParticiple: "Hidden", translation: "Cacher" },
      { infinitive: "Hit", pastSimple: "Hit", pastParticiple: "Hit", translation: "Frapper" },
      { infinitive: "Hold", pastSimple: "Held", pastParticiple: "Held", translation: "Tenir" },
    ],
  },
  {
    id: 6, label: "Niveau 6", badge: "Sage", badgeEmoji: "🧙",
    verbs: [
      { infinitive: "Hurt", pastSimple: "Hurt", pastParticiple: "Hurt", translation: "Blesser" },
      { infinitive: "Keep", pastSimple: "Kept", pastParticiple: "Kept", translation: "Garder" },
      { infinitive: "Kneel", pastSimple: "Knelt", pastParticiple: "Knelt", translation: "S'agenouiller" },
      { infinitive: "Know", pastSimple: "Knew", pastParticiple: "Known", translation: "Savoir" },
      { infinitive: "Lay", pastSimple: "Laid", pastParticiple: "Laid", translation: "Poser" },
      { infinitive: "Lead", pastSimple: "Led", pastParticiple: "Led", translation: "Mener" },
      { infinitive: "Lean", pastSimple: "Leant", pastParticiple: "Leant", translation: "Se pencher" },
      { infinitive: "Learn", pastSimple: "Learnt", pastParticiple: "Learnt", translation: "Apprendre" },
      { infinitive: "Leave", pastSimple: "Left", pastParticiple: "Left", translation: "Partir" },
      { infinitive: "Lend", pastSimple: "Lent", pastParticiple: "Lent", translation: "Prêter" },
    ],
  },
  {
    id: 7, label: "Niveau 7", badge: "Érudit", badgeEmoji: "📚",
    verbs: [
      { infinitive: "Let", pastSimple: "Let", pastParticiple: "Let", translation: "Laisser" },
      { infinitive: "Lie", pastSimple: "Lay", pastParticiple: "Lain", translation: "Être couché" },
      { infinitive: "Light", pastSimple: "Lit", pastParticiple: "Lit", translation: "Allumer" },
      { infinitive: "Lose", pastSimple: "Lost", pastParticiple: "Lost", translation: "Perdre" },
      { infinitive: "Make", pastSimple: "Made", pastParticiple: "Made", translation: "Fabriquer" },
      { infinitive: "Mean", pastSimple: "Meant", pastParticiple: "Meant", translation: "Signifier" },
      { infinitive: "Meet", pastSimple: "Met", pastParticiple: "Met", translation: "Rencontrer" },
      { infinitive: "Pay", pastSimple: "Paid", pastParticiple: "Paid", translation: "Payer" },
      { infinitive: "Put", pastSimple: "Put", pastParticiple: "Put", translation: "Mettre" },
      { infinitive: "Read", pastSimple: "Read", pastParticiple: "Read", translation: "Lire" },
    ],
  },
  {
    id: 8, label: "Niveau 8", badge: "Champion", badgeEmoji: "🏆",
    verbs: [
      { infinitive: "Ride", pastSimple: "Rode", pastParticiple: "Ridden", translation: "Faire du vélo / cheval" },
      { infinitive: "Ring", pastSimple: "Rang", pastParticiple: "Rung", translation: "Sonner" },
      { infinitive: "Rise", pastSimple: "Rose", pastParticiple: "Risen", translation: "Se lever" },
      { infinitive: "Run", pastSimple: "Ran", pastParticiple: "Run", translation: "Courir" },
      { infinitive: "Say", pastSimple: "Said", pastParticiple: "Said", translation: "Dire" },
      { infinitive: "See", pastSimple: "Saw", pastParticiple: "Seen", translation: "Voir" },
      { infinitive: "Sell", pastSimple: "Sold", pastParticiple: "Sold", translation: "Vendre" },
      { infinitive: "Send", pastSimple: "Sent", pastParticiple: "Sent", translation: "Envoyer" },
      { infinitive: "Set", pastSimple: "Set", pastParticiple: "Set", translation: "Fixer / Poser" },
      { infinitive: "Shake", pastSimple: "Shook", pastParticiple: "Shaken", translation: "Secouer" },
    ],
  },
  {
    id: 9, label: "Niveau 9", badge: "Légende", badgeEmoji: "⭐",
    verbs: [
      { infinitive: "Shine", pastSimple: "Shone", pastParticiple: "Shone", translation: "Briller" },
      { infinitive: "Shoot", pastSimple: "Shot", pastParticiple: "Shot", translation: "Tirer" },
      { infinitive: "Show", pastSimple: "Showed", pastParticiple: "Shown", translation: "Montrer" },
      { infinitive: "Shut", pastSimple: "Shut", pastParticiple: "Shut", translation: "Fermer" },
      { infinitive: "Sing", pastSimple: "Sang", pastParticiple: "Sung", translation: "Chanter" },
      { infinitive: "Sit", pastSimple: "Sat", pastParticiple: "Sat", translation: "S'asseoir" },
      { infinitive: "Sleep", pastSimple: "Slept", pastParticiple: "Slept", translation: "Dormir" },
      { infinitive: "Smell", pastSimple: "Smelt", pastParticiple: "Smelt", translation: "Sentir / Odorat" },
      { infinitive: "Speak", pastSimple: "Spoke", pastParticiple: "Spoken", translation: "Parler" },
      { infinitive: "Spell", pastSimple: "Spelt", pastParticiple: "Spelt", translation: "Épeler" },
    ],
  },
  {
    id: 10, label: "Niveau 10", badge: "Maître des Verbes", badgeEmoji: "👑",
    verbs: [
      { infinitive: "Spend", pastSimple: "Spent", pastParticiple: "Spent", translation: "Dépenser" },
      { infinitive: "Stand", pastSimple: "Stood", pastParticiple: "Stood", translation: "Être debout" },
      { infinitive: "Steal", pastSimple: "Stole", pastParticiple: "Stolen", translation: "Voler / Dérober" },
      { infinitive: "Swim", pastSimple: "Swam", pastParticiple: "Swum", translation: "Nager" },
      { infinitive: "Take", pastSimple: "Took", pastParticiple: "Taken", translation: "Prendre" },
      { infinitive: "Teach", pastSimple: "Taught", pastParticiple: "Taught", translation: "Enseigner" },
      { infinitive: "Tell", pastSimple: "Told", pastParticiple: "Told", translation: "Dire / Raconter" },
      { infinitive: "Think", pastSimple: "Thought", pastParticiple: "Thought", translation: "Penser" },
      { infinitive: "Throw", pastSimple: "Threw", pastParticiple: "Thrown", translation: "Jeter" },
      { infinitive: "Understand", pastSimple: "Understood", pastParticiple: "Understood", translation: "Comprendre" },
      { infinitive: "Wake", pastSimple: "Woke", pastParticiple: "Woken", translation: "Se réveiller" },
      { infinitive: "Wear", pastSimple: "Wore", pastParticiple: "Worn", translation: "Porter un vêtement" },
      { infinitive: "Win", pastSimple: "Won", pastParticiple: "Won", translation: "Gagner" },
      { infinitive: "Write", pastSimple: "Wrote", pastParticiple: "Written", translation: "Écrire" },
    ],
  },
];
