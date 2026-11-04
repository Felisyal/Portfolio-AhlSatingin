// Small text helpers shared by ProjectCard and ProjectModal.

// Turns "Reached **0.981 F1** on…" into text with the starred parts in <strong>.
export function BoldText({ text }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return parts.map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : part))
}

// "Sipat Kilatis — Offline…" → "Sipat Kilatis"
export function shortTitle(title) {
  return title.split(' — ')[0]
}

// "Sipat Kilatis — Offline…" → "SK"
export function getInitials(title) {
  return shortTitle(title)
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}
