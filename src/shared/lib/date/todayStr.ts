export function todayStr(): string {
  return new Date().toISOString().split('T')[0]
}
