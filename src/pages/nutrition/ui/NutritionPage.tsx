import { useMemo, useState } from 'react'
import type { Meal, MealTypeKey } from '../../../app/model/types'
import { ACCENT } from '../../../shared/const/theme'
import { FOODS } from '../../../shared/const/foods'
import { MEAL_TYPES } from '../../../shared/const/mealTypes'
import { MacroBar } from '../../../shared/ui/MacroBar'

export function NutritionPage({
  meals,
  allMeals,
  saveMeals,
  today,
  nutrition,
  profile,
}: {
  meals: Meal[]
  allMeals: Meal[]
  saveMeals: (v: Meal[]) => void
  today: string
  nutrition: { cal: number; protein: number; carbs: number; fat: number }
  profile: { targetCal: number; targetProtein: number }
}) {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<(typeof FOODS)[number] | null>(null)
  const [amount, setAmount] = useState('100')
  const [mealType, setMealType] = useState<MealTypeKey>('breakfast')

  const filtered = useMemo(
    () => FOODS.filter((f) => f.name.toLowerCase().includes(search.toLowerCase())),
    [search],
  )

  const addItem = () => {
    if (!selected) return
    const grams = parseFloat(amount) || 100
    const newItem = { foodId: selected.id, amount: grams }

    const existing = meals.find((m) => m.mealType === mealType)
    let updated: Meal[]
    if (existing) {
      updated = allMeals.map((m) => (m.id === existing.id ? { ...m, items: [...m.items, newItem] } : m))
    } else {
      updated = [...allMeals, { id: String(Date.now()), date: today, mealType, items: [newItem] }]
    }

    saveMeals(updated)
    setSelected(null)
    setSearch('')
    setAmount('100')
  }

  const removeItem = (mealId: string, itemIdx: number) => {
    const updated = allMeals
      .map((m) => {
        if (m.id !== mealId) return m
        const items = m.items.filter((_, i) => i !== itemIdx)
        return { ...m, items }
      })
      .filter((m) => m.items.length > 0)
    saveMeals(updated)
  }

  return (
    <div style={{ padding: '24px 16px' }}>
      <div style={{ fontSize: 22, fontWeight: 900, color: 'white', marginBottom: 4 }}>Питание</div>
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>
        Цель: {profile.targetCal} ккал · {profile.targetProtein}г белка
      </div>

      <div
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 16,
          padding: '14px 16px',
          marginBottom: 20,
        }}
      >
        <MacroBar
          label={`Калории (${Math.round(nutrition.cal)})`}
          value={nutrition.cal}
          max={profile.targetCal}
          color={ACCENT}
        />
        <MacroBar
          label={`Белок (${Math.round(nutrition.protein)}г)`}
          value={nutrition.protein}
          max={profile.targetProtein}
          color="#4CAF50"
        />
        <MacroBar label={`Углеводы (${Math.round(nutrition.carbs)}г)`} value={nutrition.carbs} max={550} color="#2196F3" />
        <MacroBar label={`Жиры (${Math.round(nutrition.fat)}г)`} value={nutrition.fat} max={110} color="#FF9800" />
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 14, overflowX: 'auto', paddingBottom: 4 }}>
        {MEAL_TYPES.map((mt) => (
          <button
            key={mt.key}
            onClick={() => setMealType(mt.key)}
            style={{
              flexShrink: 0,
              padding: '8px 14px',
              borderRadius: 20,
              border: `1px solid ${mealType === mt.key ? ACCENT : 'rgba(255,255,255,0.1)'}`,
              background: mealType === mt.key ? `${ACCENT}22` : 'transparent',
              color: mealType === mt.key ? ACCENT : 'rgba(255,255,255,0.5)',
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            {mt.emoji} {mt.label}
          </button>
        ))}
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="🔍 Поиск продуктов..."
        style={{
          width: '100%',
          padding: '12px 16px',
          borderRadius: 12,
          border: '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(255,255,255,0.04)',
          color: 'white',
          fontSize: 15,
          outline: 'none',
          boxSizing: 'border-box',
          marginBottom: 10,
        }}
      />

      <div style={{ maxHeight: 260, overflowY: 'auto', marginBottom: 20 }}>
        {filtered.map((food) => {
          const sel = selected?.id === food.id
          const grams = parseFloat(amount) || 100
          const preview = sel ? { cal: (food.cal * grams) / 100, p: (food.p * grams) / 100 } : null

          return (
            <div
              key={food.id}
              onClick={() => setSelected(sel ? null : food)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '11px 13px',
                borderRadius: 11,
                marginBottom: 6,
                background: sel ? `${ACCENT}18` : 'rgba(255,255,255,0.04)',
                border: `1px solid ${sel ? `${ACCENT}55` : 'rgba(255,255,255,0.06)'}`,
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: 22, marginRight: 10 }}>{food.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, color: 'white', fontWeight: 500 }}>{food.name}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>
                  {food.cal} ккал · {food.p}г белка / 100г
                  {sel && preview && (
                    <span style={{ color: ACCENT }}>
                      {' '}
                      → {Math.round(preview.cal)} ккал, {Math.round(preview.p)}г белка
                    </span>
                  )}
                </div>
              </div>
              {sel && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }} onClick={(e) => e.stopPropagation()}>
                  <input
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    style={{
                      width: 54,
                      padding: '6px 8px',
                      borderRadius: 8,
                      border: `1px solid ${ACCENT}`,
                      background: 'rgba(0,0,0,0.5)',
                      color: 'white',
                      fontSize: 15,
                      textAlign: 'center',
                      outline: 'none',
                    }}
                  />
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>г</span>
                  <button
                    onClick={addItem}
                    style={{
                      padding: '6px 14px',
                      background: ACCENT,
                      color: 'white',
                      border: 'none',
                      borderRadius: 9,
                      fontWeight: 800,
                      fontSize: 16,
                      cursor: 'pointer',
                    }}
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {meals.map((meal) => (
        <div key={meal.id} style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, color: ACCENT, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>
            {MEAL_TYPES.find((m) => m.key === meal.mealType)?.emoji} {MEAL_TYPES.find((m) => m.key === meal.mealType)?.label}
          </div>
          {meal.items.map((item, i) => {
            const food = FOODS.find((f) => f.id === item.foodId)
            if (!food) return null
            return (
              <div
                key={`${meal.id}:${i}`}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '8px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}
              >
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>
                  {food.emoji} {food.name}{' '}
                  <span style={{ color: 'rgba(255,255,255,0.3)' }}>({item.amount}г)</span>
                </span>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>{Math.round((food.cal * item.amount) / 100)} ккал</span>
                  <button
                    onClick={() => removeItem(meal.id, i)}
                    style={{
                      fontSize: 14,
                      color: 'rgba(255,255,255,0.2)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '2px 6px',
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
