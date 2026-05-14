export type Exercise = {
  id: number
  name: string
  group: 'push' | 'pull' | 'legs'
  muscles: string
}

export const EXERCISES: Exercise[] = [
  { id: 1,  name: 'Жим лёжа',                group: 'push', muscles: 'Грудь, Трицепс' },
  { id: 2,  name: 'Жим гантелей лёжа',       group: 'push', muscles: 'Грудь' },
  { id: 3,  name: 'Жим над головой',         group: 'push', muscles: 'Дельты, Трицепс' },
  { id: 4,  name: 'Разводка гантелей',       group: 'push', muscles: 'Грудь' },
  { id: 5,  name: 'Трицепс на блоке',        group: 'push', muscles: 'Трицепс' },
  { id: 6,  name: 'Отжимания на брусьях',    group: 'push', muscles: 'Грудь, Трицепс' },
  { id: 7,  name: 'Подтягивания',            group: 'pull', muscles: 'Спина, Бицепс' },
  { id: 8,  name: 'Тяга штанги в наклоне',   group: 'pull', muscles: 'Спина' },
  { id: 9,  name: 'Тяга гантели одной рукой',group: 'pull', muscles: 'Спина' },
  { id: 10, name: 'Тяга верхнего блока',     group: 'pull', muscles: 'Спина, Бицепс' },
  { id: 11, name: 'Бицепс со штангой',       group: 'pull', muscles: 'Бицепс' },
  { id: 12, name: 'Становая тяга',           group: 'pull', muscles: 'Спина, Бицепс бедра' },
  { id: 13, name: 'Приседания со штангой',   group: 'legs', muscles: 'Квадрицепс, Ягодицы' },
  { id: 14, name: 'Жим ногами',              group: 'legs', muscles: 'Квадрицепс' },
  { id: 15, name: 'Румынская тяга',          group: 'legs', muscles: 'Бицепс бедра, Ягодицы' },
  { id: 16, name: 'Выпады',                  group: 'legs', muscles: 'Квадрицепс, Ягодицы' },
  { id: 17, name: 'Подъём на икры',          group: 'legs', muscles: 'Икры' },
  { id: 18, name: 'Гакк-приседания',         group: 'legs', muscles: 'Квадрицепс' },
]
