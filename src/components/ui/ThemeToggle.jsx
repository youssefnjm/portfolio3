import { LuMoon, LuSun } from 'react-icons/lu'

export default function ThemeToggle({ theme, onToggle }) {
  const next = theme === 'dark' ? 'light' : 'dark'
  const Icon = theme === 'dark' ? LuSun : LuMoon
  return (
    <button
      type="button"
      onClick={onToggle}
      title={`Switch to ${next} mode`}
      aria-label={`Switch to ${next} mode`}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-sketch-sm border-2 border-ink text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
    >
      <Icon aria-hidden="true" className="size-4.5" />
    </button>
  )
}
