import { prisma } from './prisma'
import { WorkoutGroup } from '@prisma/client'

const FOODS = [
  { id: 1,  name: 'Куриная грудь',     emoji: '🍗', caloriesPer100: 165, proteinPer100: 31,  carbsPer100: 0,  fatPer100: 3.6 },
  { id: 2,  name: 'Говядина',           emoji: '🥩', caloriesPer100: 250, proteinPer100: 26,  carbsPer100: 0,  fatPer100: 17  },
  { id: 3,  name: 'Яйцо',               emoji: '🥚', caloriesPer100: 155, proteinPer100: 13,  carbsPer100: 1,  fatPer100: 11  },
  { id: 4,  name: 'Творог 5%',          emoji: '🫙', caloriesPer100: 121, proteinPer100: 18,  carbsPer100: 3,  fatPer100: 5   },
  { id: 5,  name: 'Греческий йогурт',   emoji: '🥛', caloriesPer100: 97,  proteinPer100: 10,  carbsPer100: 4,  fatPer100: 5   },
  { id: 6,  name: 'Рис варёный',        emoji: '🍚', caloriesPer100: 130, proteinPer100: 2.7, carbsPer100: 28, fatPer100: 0.3 },
  { id: 7,  name: 'Овсянка',            emoji: '🌾', caloriesPer100: 371, proteinPer100: 13,  carbsPer100: 67, fatPer100: 7   },
  { id: 8,  name: 'Гречка варёная',     emoji: '🌿', caloriesPer100: 110, proteinPer100: 4,   carbsPer100: 22, fatPer100: 1   },
  { id: 9,  name: 'Банан',              emoji: '🍌', caloriesPer100: 89,  proteinPer100: 1.1, carbsPer100: 23, fatPer100: 0.3 },
  { id: 10, name: 'Протеин (сухой)',    emoji: '💪', caloriesPer100: 380, proteinPer100: 75,  carbsPer100: 8,  fatPer100: 5   },
  { id: 11, name: 'Тунец конс.',        emoji: '🐟', caloriesPer100: 116, proteinPer100: 26,  carbsPer100: 0,  fatPer100: 1   },
  { id: 12, name: 'Лосось',             emoji: '🐠', caloriesPer100: 208, proteinPer100: 20,  carbsPer100: 0,  fatPer100: 13  },
  { id: 13, name: 'Арах. масло',        emoji: '🥜', caloriesPer100: 588, proteinPer100: 25,  carbsPer100: 20, fatPer100: 50  },
  { id: 14, name: 'Молоко 3.2%',        emoji: '🍼', caloriesPer100: 60,  proteinPer100: 3.2, carbsPer100: 4.7,fatPer100: 3.2 },
  { id: 15, name: 'Хлеб ц/з',           emoji: '🍞', caloriesPer100: 247, proteinPer100: 9,   carbsPer100: 41, fatPer100: 3   },
  { id: 16, name: 'Макароны варёные',   emoji: '🍝', caloriesPer100: 158, proteinPer100: 5.5, carbsPer100: 31, fatPer100: 0.9 },
  { id: 17, name: 'Миндаль',            emoji: '🌰', caloriesPer100: 579, proteinPer100: 21,  carbsPer100: 22, fatPer100: 50  },
  { id: 18, name: 'Творог 0%',          emoji: '🫙', caloriesPer100: 71,  proteinPer100: 18,  carbsPer100: 3,  fatPer100: 0.1 },
]

const EXERCISES = [
  { id: 1,  name: 'Жим лёжа',                group: 'PUSH', muscles: 'Грудь, Трицепс' },
  { id: 2,  name: 'Жим гантелей лёжа',       group: 'PUSH', muscles: 'Грудь' },
  { id: 3,  name: 'Жим над головой',         group: 'PUSH', muscles: 'Дельты, Трицепс' },
  { id: 4,  name: 'Разводка гантелей',       group: 'PUSH', muscles: 'Грудь' },
  { id: 5,  name: 'Трицепс на блоке',        group: 'PUSH', muscles: 'Трицепс' },
  { id: 6,  name: 'Отжимания на брусьях',    group: 'PUSH', muscles: 'Грудь, Трицепс' },
  { id: 7,  name: 'Подтягивания',            group: 'PULL', muscles: 'Спина, Бицепс' },
  { id: 8,  name: 'Тяга штанги в наклоне',   group: 'PULL', muscles: 'Спина' },
  { id: 9,  name: 'Тяга гантели одной рукой',group: 'PULL', muscles: 'Спина' },
  { id: 10, name: 'Тяга верхнего блока',     group: 'PULL', muscles: 'Спина, Бицепс' },
  { id: 11, name: 'Бицепс со штангой',       group: 'PULL', muscles: 'Бицепс' },
  { id: 12, name: 'Становая тяга',           group: 'PULL', muscles: 'Спина, Бицепс бедра' },
  { id: 13, name: 'Приседания со штангой',   group: 'LEGS', muscles: 'Квадрицепс, Ягодицы' },
  { id: 14, name: 'Жим ногами',              group: 'LEGS', muscles: 'Квадрицепс' },
  { id: 15, name: 'Румынская тяга',          group: 'LEGS', muscles: 'Бицепс бедра, Ягодицы' },
  { id: 16, name: 'Выпады',                  group: 'LEGS', muscles: 'Квадрицепс, Ягодицы' },
  { id: 17, name: 'Подъём на икры',          group: 'LEGS', muscles: 'Икры' },
  { id: 18, name: 'Гакк-приседания',         group: 'LEGS', muscles: 'Квадрицепс' },
] as const

export async function ensureSeed() {
  await prisma.user.upsert({
    where: { id: 'default' },
    update: {},
    create: { id: 'default', name: 'Бро' },
  })

  for (const food of FOODS) {
    await prisma.food.upsert({
      where: { id: food.id },
      update: food,
      create: food,
    })
  }

  for (const exercise of EXERCISES) {
    await prisma.exercise.upsert({
      where: { id: exercise.id },
      update: {
        name: exercise.name,
        muscles: exercise.muscles,
        group: WorkoutGroup[exercise.group],
      },
      create: {
        id: exercise.id,
        name: exercise.name,
        muscles: exercise.muscles,
        group: WorkoutGroup[exercise.group],
      },
    })
  }
}
