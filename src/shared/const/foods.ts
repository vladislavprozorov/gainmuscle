export type Food = {
  id: number
  name: string
  emoji: string
  cal: number
  p: number
  c: number
  f: number
}

export const FOODS: Food[] = [
  { id: 1,  name: 'Куриная грудь',     emoji: '🍗', cal: 165, p: 31,  c: 0,  f: 3.6 },
  { id: 2,  name: 'Говядина',          emoji: '🥩', cal: 250, p: 26,  c: 0,  f: 17  },
  { id: 3,  name: 'Яйцо',              emoji: '🥚', cal: 155, p: 13,  c: 1,  f: 11  },
  { id: 4,  name: 'Творог 5%',         emoji: '🫙', cal: 121, p: 18,  c: 3,  f: 5   },
  { id: 5,  name: 'Греческий йогурт',  emoji: '🥛', cal: 97,  p: 10,  c: 4,  f: 5   },
  { id: 6,  name: 'Рис варёный',       emoji: '🍚', cal: 130, p: 2.7, c: 28, f: 0.3 },
  { id: 7,  name: 'Овсянка',           emoji: '🌾', cal: 371, p: 13,  c: 67, f: 7   },
  { id: 8,  name: 'Гречка варёная',    emoji: '🌿', cal: 110, p: 4,   c: 22, f: 1   },
  { id: 9,  name: 'Банан',             emoji: '🍌', cal: 89,  p: 1.1, c: 23, f: 0.3 },
  { id: 10, name: 'Протеин (сухой)',   emoji: '💪', cal: 380, p: 75,  c: 8,  f: 5   },
  { id: 11, name: 'Тунец конс.',       emoji: '🐟', cal: 116, p: 26,  c: 0,  f: 1   },
  { id: 12, name: 'Лосось',            emoji: '🐠', cal: 208, p: 20,  c: 0,  f: 13  },
  { id: 13, name: 'Арах. масло',       emoji: '🥜', cal: 588, p: 25,  c: 20, f: 50  },
  { id: 14, name: 'Молоко 3.2%',       emoji: '🍼', cal: 60,  p: 3.2, c: 4.7,f: 3.2 },
  { id: 15, name: 'Хлеб ц/з',          emoji: '🍞', cal: 247, p: 9,   c: 41, f: 3   },
  { id: 16, name: 'Макароны варёные',  emoji: '🍝', cal: 158, p: 5.5, c: 31, f: 0.9 },
  { id: 17, name: 'Миндаль',           emoji: '🌰', cal: 579, p: 21,  c: 22, f: 50  },
  { id: 18, name: 'Творог 0%',         emoji: '🫙', cal: 71,  p: 18,  c: 3,  f: 0.1 },
]
