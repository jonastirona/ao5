/** Format analytics times as S.CC or M:SS.CC, rounded to the nearest hundredth. */
export function formatTime(ms: number): string {
  // Round before splitting so a carry advances the minute.
  const centiseconds = Math.round(ms / 10)
  const minutes = Math.floor(centiseconds / 6000)
  const seconds = ((centiseconds % 6000) / 100).toFixed(2)
  if (minutes === 0) return seconds
  return `${minutes}:${seconds.padStart(5, '0')}`
}
