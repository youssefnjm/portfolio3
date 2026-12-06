export default function ThemeToggle({ theme, onToggle }) {
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      onClick={onToggle}
      title={`Switch to ${next} mode`}
      aria-label={`Switch to ${next} mode`}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-sketch-sm border-2 border-ink font-hand text-lg text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
    >
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
  )
}
