export function change(count, delta) {
  return delta === 0 ? 0 : Math.min(99, Math.max(0, count + delta))
}
