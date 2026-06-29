import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { AbyssModal } from './components/AbyssModal'
import { BottomDecor, TopDecor } from './components/BackgroundDecor'
import { DepthGauge } from './components/DepthGauge'
import { Icon } from './components/Icon'
import { LoadingScreen } from './components/LoadingScreen'
import { Navbar } from './components/Navbar'
import { RebootOverlay } from './components/RebootOverlay'
import { SectionHeading } from './components/SectionHeading'
import { SystemBackplane } from './components/SystemBackplane'
import { TelemetryDashboard } from './components/TelemetryDashboard'
import { portfolioData } from './data'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}

function App() {
  const { scrollYProgress } = useScroll()
  const [isLoading, setIsLoading] = useState(true)
  const [isAbyssOpen, setIsAbyssOpen] = useState(false)
  const [isRebooting, setIsRebooting] = useState(false)
  const [audioEnabled, setAudioEnabled] = useState(false)
  const windAudioRef = useRef<HTMLAudioElement | null>(null)
  const abyssAudioRef = useRef<HTMLAudioElement | null>(null)
  const heroStats = useMemo(() => portfolioData.hero.stats, [])

  useEffect(() => {
    document.title = portfolioData.meta.title

    const metaDescription = document.querySelector('meta[name="description"]')

    if (metaDescription) {
      metaDescription.setAttribute('content', portfolioData.meta.description)
    }
  }, [])

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setIsLoading(false)
    }, 2400)

    return () => window.clearTimeout(timeoutId)
  }, [])

  useEffect(() => {
    const robotArt = String.raw`
          [^^]
         /|__|\
        /_|__|_\
          /  \
         /____\
        /_/  \_\
    `

    console.log(robotArt)
    console.log(
      '%cHalo sesama engineer! Tertarik dengan kode di balik web ini atau ingin kolaborasi proyek IoT bareng? Mari terhubung!',
      'color:#52f7ff;font-size:14px;font-weight:700;padding:8px 0;text-shadow:0 0 10px rgba(82,247,255,0.4);'
    )
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsAbyssOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isLoading || isAbyssOpen || isRebooting ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isLoading, isAbyssOpen, isRebooting])

  useEffect(() => {
    const wind = windAudioRef.current
    const abyss = abyssAudioRef.current

    if (!wind || !abyss) {
      return
    }

    wind.loop = true
    abyss.loop = true
  }, [])

  const updateSoundscape = useCallback((progress: number) => {
    const wind = windAudioRef.current
    const abyss = abyssAudioRef.current

    if (!wind || !abyss) {
      return
    }

    const mix = Math.max(0, Math.min(1, (progress - 0.22) / 0.58))
    wind.volume = audioEnabled ? (1 - mix) * 0.35 : 0
    abyss.volume = audioEnabled ? mix * 0.45 : 0
  }, [audioEnabled])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    updateSoundscape(latest)
  })

  useEffect(() => {
    const wind = windAudioRef.current
    const abyss = abyssAudioRef.current

    if (!wind || !abyss) {
      return
    }

    if (audioEnabled) {
      updateSoundscape(scrollYProgress.get())
      void wind.play().catch(() => undefined)
      void abyss.play().catch(() => undefined)
      return
    }

    wind.pause()
    abyss.pause()
    wind.volume = 0
    abyss.volume = 0
  }, [audioEnabled, scrollYProgress, updateSoundscape])

  const handleEmergencyStop = () => {
    if (isRebooting) {
      return
    }

    setIsAbyssOpen(false)
    setIsRebooting(true)
    window.scrollTo(0, 0)

    window.setTimeout(() => {
      setIsRebooting(false)
    }, 1050)
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-journey text-white transition-colors duration-700">
      <SystemBackplane />
      <LoadingScreen isLoading={isLoading} />
      <RebootOverlay isActive={isRebooting} />
      <DepthGauge />
      <AbyssModal isOpen={isAbyssOpen} onClose={() => setIsAbyssOpen(false)} />
      <audio ref={windAudioRef} src={portfolioData.soundscape.windUrl} preload="auto" />
      <audio ref={abyssAudioRef} src={portfolioData.soundscape.abyssUrl} preload="auto" />
      <Navbar
        nav={portfolioData.nav}
        name={portfolioData.hero.heading}
        isAudioEnabled={audioEnabled}
        onToggleAudio={() => setAudioEnabled((current) => !current)}
      />

      <main className="overflow-x-hidden md:pr-24 lg:pr-28 xl:pr-32">
        <section
          id="home"
          className="relative z-0 isolate overflow-hidden px-4 pb-24 pt-16 scroll-mt-24 sm:px-6 lg:px-8 lg:pb-32 lg:pt-24"
        >
          <TopDecor />
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:items-end">
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="relative z-10 max-w-3xl rounded-[2rem] border border-white/8 bg-[linear-gradient(135deg,rgba(1,4,8,0.9),rgba(7,16,27,0.78))] p-6 pt-6 shadow-[0_18px_50px_rgba(1,4,8,0.38)] backdrop-blur-md sm:p-8 lg:pt-10"
            >
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-bio/85">
                From Peak to Deep
              </p>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                {portfolioData.hero.heading}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                {portfolioData.hero.tagline}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                {portfolioData.hero.supportingText}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                {portfolioData.hero.ctas.map((cta) => (
                  <a
                    key={cta.href}
                    href={cta.href}
                    className={
                      cta.variant === 'primary'
                        ? 'inline-flex items-center justify-center rounded-full border border-bio/40 bg-bio/10 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-bio/20'
                        : 'inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10'
                    }
                  >
                    {cta.label}
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative z-10 grid gap-4"
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl"
                >
                  <p className="text-xs uppercase tracking-[0.28em] text-bio/75">{stat.label}</p>
                  <p className="mt-3 text-lg font-medium leading-7 text-slate-100">{stat.value}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section
          id="about"
          className="relative isolate overflow-hidden px-4 py-20 scroll-mt-24 sm:px-6 lg:px-8"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.65 }}
              className="group relative mx-auto w-full max-w-sm"
            >
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/10 via-bio/10 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-glass backdrop-blur-xl">
                <div className="absolute inset-4 rounded-[1.5rem] border border-white/10" />
                <img
                  src={portfolioData.about.image}
                  alt={portfolioData.about.alt}
                  className="portfolio-image h-[420px] w-full rounded-[1.5rem] object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out"
                />
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              <SectionHeading
                eyebrow={portfolioData.about.eyebrow}
                title={portfolioData.about.title}
                description={portfolioData.about.bio}
              />

              <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
                <p className="text-sm font-medium leading-7 text-slate-100">
                  {portfolioData.about.status}
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {portfolioData.about.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="rounded-2xl border border-white/10 bg-slate-950/30 p-4 text-sm leading-7 text-slate-300"
                    >
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section
          id="projects"
          className="relative isolate overflow-hidden px-4 py-20 scroll-mt-24 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={portfolioData.projects.eyebrow}
              title={portfolioData.projects.title}
              description={portfolioData.projects.description}
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {portfolioData.projects.items.map((project, index) => (
                <motion.article
                  key={project.title}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  transition={{ duration: 0.65, delay: index * 0.08 }}
                  className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-glass backdrop-blur-xl"
                >
                  <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/40">
                    <img
                      src={project.image}
                      alt={project.alt}
                      className="portfolio-image h-72 w-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out sm:h-80"
                    />
                  </div>

                  <div className="p-2 pt-6">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-bio/20 bg-bio/10 px-3 py-1 text-xs font-medium text-bio"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-slate-300">{project.summary}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="relative isolate overflow-hidden px-4 py-20 scroll-mt-24 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={portfolioData.skills.eyebrow}
              title={portfolioData.skills.title}
              description={portfolioData.skills.description}
            />

            <div className="mt-10">
              <TelemetryDashboard items={portfolioData.skills.items} />
            </div>
          </div>
        </section>

        <section
          id="timeline"
          className="relative isolate overflow-hidden px-4 py-20 scroll-mt-24 sm:px-6 lg:px-8"
        >
          <BottomDecor />
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow={portfolioData.timeline.eyebrow}
              title={portfolioData.timeline.title}
              description={portfolioData.timeline.description}
              align="center"
            />

            <div className="relative mx-auto mt-16 max-w-4xl">
              <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-white/30 via-bio/45 to-bio/10 sm:left-1/2 sm:-translate-x-1/2" />

              <div className="space-y-8">
                {portfolioData.timeline.items.map((item, index) => (
                  <motion.div
                    key={`${item.year}-${item.title}`}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    variants={fadeUp}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                    className={`relative pl-14 sm:pl-0 ${
                      index % 2 === 0 ? 'sm:pr-[52%]' : 'sm:pl-[52%]'
                    }`}
                  >
                    <div className="absolute left-[11px] top-6 h-4 w-4 rounded-full border border-bio/40 bg-slate-950 shadow-[0_0_18px_rgba(82,247,255,0.35)] sm:left-1/2 sm:-translate-x-1/2" />
                    <article className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs font-semibold uppercase tracking-[0.28em] text-bio/80">
                          {item.depth}
                        </span>
                        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                          {item.year}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{item.detail}</p>
                    </article>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65 }}
                className="relative mt-12 flex flex-col items-center gap-4 rounded-[2rem] border border-bio/20 bg-bio/5 px-6 py-8 text-center shadow-glow"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-bio/30 bg-slate-950/80 text-bio">
                  <Icon name="submarine" className="h-10 w-10" />
                </div>
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-white">
                    {portfolioData.timeline.endpoint.title}
                  </p>
                  <p className="text-sm text-slate-300">
                    {portfolioData.timeline.endpoint.subtitle}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section
          id="gallery"
          className="relative isolate overflow-hidden px-4 py-20 scroll-mt-24 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow={portfolioData.gallery.eyebrow}
              title={portfolioData.gallery.title}
              description={portfolioData.gallery.description}
            />

            <div className="mt-10 columns-1 gap-6 sm:columns-2 xl:columns-3">
              {portfolioData.gallery.items.map((item, index) => (
                <motion.figure
                  key={item.src}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className="group mb-6 break-inside-avoid overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/5 p-3 shadow-glass backdrop-blur-xl"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="portfolio-image h-full w-full rounded-[1.3rem] object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out"
                  />
                  <figcaption className="px-2 pb-2 pt-4 text-sm leading-7 text-slate-300">
                    {item.caption}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="relative isolate overflow-hidden px-4 pb-20 pt-16 scroll-mt-24 sm:px-6 lg:px-8 lg:pb-24"
        >
          <BottomDecor />
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-slate-950/45 p-8 shadow-glass backdrop-blur-xl sm:p-10">
            <SectionHeading
              eyebrow={portfolioData.contact.eyebrow}
              title={portfolioData.contact.title}
              description={portfolioData.contact.description}
            />

            <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-bio/80">Email</p>
                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="mt-3 inline-block text-2xl font-semibold tracking-tight text-white transition-colors duration-300 hover:text-bio"
                >
                  {portfolioData.contact.email}
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {portfolioData.contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-medium text-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-bio/30 hover:text-bio"
                  >
                    <Icon name={social.icon} />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-monoDisplay text-[10px] uppercase tracking-[0.3em] text-red-300/75">
                  Industrial Control
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-400">
                  Emergency stop simulates a full system reboot and returns the journey to the summit.
                </p>
              </div>

              <button
                type="button"
                onClick={handleEmergencyStop}
                className="industrial-shell inline-flex items-center gap-3 self-start rounded-full border border-red-400/25 bg-[radial-gradient(circle_at_top,rgba(248,113,113,0.42),transparent_62%),linear-gradient(180deg,rgba(127,29,29,0.95),rgba(69,10,10,0.96))] px-6 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-red-50 transition-transform duration-200 hover:scale-[1.02] hover:text-white"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-red-500 shadow-[inset_0_2px_4px_rgba(255,255,255,0.28),0_10px_18px_rgba(127,29,29,0.45)]">
                  <Icon name="power" className="h-5 w-5" />
                </span>
                Emergency Stop
              </button>
            </div>
          </div>

          <div className="relative mx-auto mt-10 flex max-w-6xl justify-center">
            <button
              type="button"
              onClick={() => setIsAbyssOpen(true)}
              className="group relative inline-flex h-6 w-6 items-center justify-center rounded-full border border-bio/10 bg-transparent text-bio/60 transition-all duration-500 hover:scale-110 hover:border-bio/30 hover:text-bio focus-visible:scale-110 focus-visible:border-bio/35 focus-visible:text-bio"
              aria-label="Open hidden abyssal poem"
            >
              <span className="absolute h-1.5 w-1.5 rounded-full bg-current shadow-[0_0_14px_rgba(82,247,255,0.95)] transition-transform duration-500 group-hover:scale-125" />
              <span className="absolute h-4 w-4 rounded-full border border-current/20 opacity-50" />
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
