// Date helpers =========================

// padStart er en funktion som sætter en minimums længde på
// en string, og fylder den med "" i starten hvis den ikke er lang nok
export function pad(n) {return String(n).padStart(2, "0");}

// "YYYY-MM-DD" (month 0-based)
export function toIso(year, month, day) {
    return `${year}-${pad(month + 1)}-${pad(day)}`;
}

// Laver ISO dato format til dansk daglig brugs format
export function toDanish(iso) {
    if (!iso) return "-";
    const [y, m, d] = iso.split("-");
    return `${d}-${m}-${y}`;
}
