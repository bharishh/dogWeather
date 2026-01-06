export function getDogAdvice(temp, code) {
    if (code >= 61 && code <= 80) return "Pluie : manteau conseillé 🧥";
    if (temp < 5) return "Il fait froid, sortie courte 🥶";
    if (temp > 25) return "Attention à la chaleur 🥵";
    return "Parfait pour une balade 🐾";
}