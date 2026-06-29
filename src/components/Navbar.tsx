import type { NavItem } from '../data'
import { Icon } from './Icon'

type NavbarProps = {
  nav: NavItem[]
  name: string
  isAudioEnabled: boolean
  onToggleAudio: () => void
}

export function Navbar({ nav, name, isAudioEnabled, onToggleAudio }: NavbarProps) {
  const initials = name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 3)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-6 lg:px-8">
        <a
          href="#home"
          className="inline-flex shrink-0 items-center gap-3 text-sm font-medium tracking-[0.24em] text-white/90"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-bio/30 bg-white/5 text-xs font-semibold text-bio shadow-glow">
            {initials}
          </span>
          <span className="hidden sm:inline">{name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden flex-1 justify-center md:flex">
          <ul className="flex items-center gap-5 text-sm text-slate-200/80 lg:gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors duration-300 hover:text-bio focus-visible:text-bio"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3 lg:gap-4">
          <button
            type="button"
            onClick={onToggleAudio}
            className="industrial-shell inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-slate-100 transition-all duration-300 hover:text-bio"
            aria-label={isAudioEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
            aria-pressed={isAudioEnabled}
          >
            <Icon name={isAudioEnabled ? 'volume' : 'mute'} className="h-5 w-5" />
          </button>

          <a
            href="#contact"
            className="inline-flex h-12 items-center rounded-full border border-white/15 bg-white/5 px-4 text-xs font-semibold uppercase tracking-[0.25em] text-white transition-all duration-300 hover:border-bio/40 hover:text-bio"
          >
            Connect
          </a>
        </div>
      </div>
    </header>
  )
}
