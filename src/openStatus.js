// Ish vaqti sozlamalaridan "hozir ochiqmi?" holatini hisoblaydi.
// hours_weekday / hours_weekend "10:00 – 22:00" ko'rinishida (tire yoki en-dash).

function parseRange(str) {
  if (!str) return null
  const m = String(str).match(/(\d{1,2}):(\d{2})\D+(\d{1,2}):(\d{2})/)
  if (!m) return null
  const start = +m[1] * 60 + +m[2]
  const end = +m[3] * 60 + +m[4]
  return { start, end, startStr: `${m[1].padStart(2, '0')}:${m[2]}`, endStr: `${m[3].padStart(2, '0')}:${m[4]}` }
}

// { open, time } — open bo'lsa time = yopilish vaqti, aks holda ochilish vaqti.
export function getOpenStatus(settings = {}, now = new Date()) {
  const day = now.getDay() // 0=Yakshanba ... 6=Shanba
  const isWeekend = day === 0 || day === 6
  const range = parseRange(isWeekend ? settings.hours_weekend : settings.hours_weekday)
  if (!range) return null

  const mins = now.getHours() * 60 + now.getMinutes()
  // Yarim tundan oshadigan vaqtni ham hisobga olamiz (masalan 11:00–02:00)
  const open = range.end > range.start
    ? mins >= range.start && mins < range.end
    : mins >= range.start || mins < range.end

  return { open, time: open ? range.endStr : range.startStr }
}
