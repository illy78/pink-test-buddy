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
    id: 1,
    label: "Débutant",
    badge: "Apprenti Linguiste",
    badgeEmoji: "📖",
    verbs: [
      { infinitive: "Be (Am/Is/Are)", pastSimple: "Was / Were", pastParticiple: "Been", translation: "Être" },
      { infinitive: "Have", pastSimple: "Had", pastParticiple: "Had", translation: "Avoir" },
      { infinitive: "Do", pastSimple: "Did", pastParticiple: "Done", translation: "Faire" },
      { infinitive: "Go", pastSimple: "Went", pastParticiple: "Gone", translation: "Aller" },
      { infinitive: "Eat", pastSimple: "Ate", pastParticiple: "Eaten", translation: "Manger" },
      { infinitive: "Drink", pastSimple: "Drank", pastParticiple: "Drunk", translation: "Boire" },
      { infinitive: "See", pastSimple: "Saw", pastParticiple: "Seen", translation: "Voir" },
      { infinitive: "Speak", pastSimple: "Spoke", pastParticiple: "Spoken", translation: "Parler" },
      { infinitive: "Write", pastSimple: "Wrote", pastParticiple: "Written", translation: "Écrire" },
      { infinitive: "Come", pastSimple: "Came", pastParticiple: "Come", translation: "Venir" },
    ],
  },
  {
    id: 2,
    label: "Intermédiaire",
    badge: "Explorateur Anglais",
    badgeEmoji: "🗺️",
    verbs: [
      { infinitive: "Take", pastSimple: "Took", pastParticiple: "Taken", translation: "Prendre" },
      { infinitive: "Give", pastSimple: "Gave", pastParticiple: "Given", translation: "Donner" },
      { infinitive: "Know", pastSimple: "Knew", pastParticiple: "Known", translation: "Savoir" },
      { infinitive: "Think", pastSimple: "Thought", pastParticiple: "Thought", translation: "Penser" },
      { infinitive: "Find", pastSimple: "Found", pastParticiple: "Found", translation: "Trouver" },
      { infinitive: "Tell", pastSimple: "Told", pastParticiple: "Told", translation: "Dire / Raconter" },
      { infinitive: "Buy", pastSimple: "Bought", pastParticiple: "Bought", translation: "Acheter" },
      { infinitive: "Bring", pastSimple: "Brought", pastParticiple: "Brought", translation: "Apporter" },
      { infinitive: "Begin", pastSimple: "Began", pastParticiple: "Begun", translation: "Commencer" },
      { infinitive: "Break", pastSimple: "Broke", pastParticiple: "Broken", translation: "Casser" },
    ],
  },
  {
    id: 3,
    label: "Expert",
    badge: "Maître des Verbes",
    badgeEmoji: "👑",
    verbs: [
      { infinitive: "Choose", pastSimple: "Chose", pastParticiple: "Chosen", translation: "Choisir" },
      { infinitive: "Forget", pastSimple: "Forgot", pastParticiple: "Forgotten", translation: "Oublier" },
      { infinitive: "Grow", pastSimple: "Grew", pastParticiple: "Grown", translation: "Grandir" },
      { infinitive: "Hide", pastSimple: "Hid", pastParticiple: "Hidden", translation: "Cacher" },
      { infinitive: "Lose", pastSimple: "Lost", pastParticiple: "Lost", translation: "Perdre" },
      { infinitive: "Sing", pastSimple: "Sang", pastParticiple: "Sung", translation: "Chanter" },
      { infinitive: "Swim", pastSimple: "Swam", pastParticiple: "Swum", translation: "Nager" },
      { infinitive: "Throw", pastSimple: "Threw", pastParticiple: "Thrown", translation: "Lancer" },
      { infinitive: "Wear", pastSimple: "Wore", pastParticiple: "Worn", translation: "Porter" },
      { infinitive: "Win", pastSimple: "Won", pastParticiple: "Won", translation: "Gagner" },
    ],
  },
];
