import { useEffect, useRef } from 'react'
import { Reveal, clamp, prefersReducedMotion } from '../hooks/scroll.jsx'

export const PAD = 'px-[clamp(28px,5vw,56px)]'

export function Section({ id, tone = 'dark', className = '', children, ...rest }) {
  const t = tone === 'dark' ? 'tone-dark' : tone === 'deep' ? 'tone-dark tone-deep' : tone === 'light2' ? 'tone-light tone-light2' : 'tone-light'
  return (
    <section id={id} className={`${t} relative ${className}`} {...rest}>
      {children}
    </section>
  )
}

export function Wrap({ className = '', wide = false, children }) {
  return <div className={`mx-auto w-full ${wide ? 'max-w-[1560px]' : 'max-w-[1200px]'} ${PAD} ${className}`}>{children}</div>
}

export function SecHead({ no, title, sub, className = '', compact = false, subClass = '' }) {
  return (
    <Reveal className={`flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-[clamp(18px,3vw,44px)] ${className}`}>
      <SecNo className={`font-display font-medium leading-[.8] ${compact ? 'text-[clamp(48px,5vw,76px)]' : 'text-[clamp(56px,8vw,112px)]'}`}>{no}</SecNo>
      <div>
        <h2 className={`font-display font-semibold leading-[1.02] ${compact ? 'max-w-[26ch] text-[clamp(32px,3.3vw,46px)]' : 'max-w-[22ch] text-[clamp(34px,4.4vw,58px)]'}`}>{title}</h2>
        {sub && <p className={`mt-4 max-w-[62ch] text-dim ${subClass}`}>{sub}</p>}
      </div>
    </Reveal>
  )
}

/** Nomor seksi: outline yang terisi warna aksen seiring di-scroll. */
export function SecNo({ children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (prefersReducedMotion()) { el.style.setProperty('--fill', '1'); return }
    let raf = 0
    const update = () => {
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      el.style.setProperty('--fill', clamp((vh * 0.92 - r.top) / (vh * 0.45)).toFixed(3))
    }
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  return <span ref={ref} className={`sec-no sec-scrub ${className}`} aria-hidden="true">{children}</span>
}

/** Garis tepi yang "digambar" berurutan mengelilingi kotak induk (induk harus relative). */
export function Draw({ delay = 0.3, soft = false }) {
  return (
    <span className={`draw ${soft ? 'soft' : ''}`} style={{ '--dd': `${delay}s` }} aria-hidden="true">
      <i className="t" /><i className="r" /><i className="b" /><i className="l" />
    </span>
  )
}

/** Crosshair + koordinat mengikuti kursor di atas kotak induk (hanya perangkat dengan mouse). */
export function Crosshair() {
  const root = useRef(null)
  const hl = useRef(null)
  const vl = useRef(null)
  const tag = useRef(null)
  useEffect(() => {
    const host = root.current.parentElement
    if (!host || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    host.classList.add('cross-host')
    const move = (e) => {
      const r = host.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      hl.current.style.transform = `translate3d(0, ${y}px, 0)`
      vl.current.style.transform = `translate3d(${x}px, 0, 0)`
      const t = tag.current
      t.textContent = `X ${String(Math.round(x)).padStart(4, '0')}  Y ${String(Math.round(y)).padStart(4, '0')}`
      const tx = x + 14 + t.offsetWidth > r.width ? x - 14 - t.offsetWidth : x + 14
      const ty = y + 14 + t.offsetHeight > r.height ? y - 14 - t.offsetHeight : y + 14
      t.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
      root.current.style.opacity = '1'
    }
    const leave = () => { root.current.style.opacity = '0' }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => { host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave); host.classList.remove('cross-host') }
  }, [])
  return (
    <div ref={root} className="pointer-events-none absolute inset-0 z-[4] overflow-hidden opacity-0 transition-opacity duration-200" aria-hidden="true">
      <span ref={hl} className="absolute left-0 top-0 h-px w-full bg-accent opacity-60" />
      <span ref={vl} className="absolute left-0 top-0 h-full w-px bg-accent opacity-60" />
      <span ref={tag} className="absolute left-0 top-0 whitespace-nowrap border border-accent bg-[var(--bgc)] px-1.5 py-0.5 font-mono text-[11.5px] text-fg" />
    </div>
  )
}

export function Frame({ src, alt, className = '', imgClass = '', corners = 'all', loading = 'lazy' }) {
  return (
    <div className={`frame ${className}`}>
      <img src={src} alt={alt} loading={loading} className={imgClass} />
      <Crosshair />
      <span className="corner tl" />
      <span className="corner tr" />
      {corners === 'all' && <><span className="corner bl" /><span className="corner br" /></>}
    </div>
  )
}

export function Btn({ href, variant = 'primary', children, ...rest }) {
  const base = 'inline-flex w-full items-center justify-between gap-3 border px-6 py-[15px] sm:w-auto sm:justify-start font-mono text-[13.5px] tracking-[.04em] no-underline transition duration-200'
  const v = variant === 'primary'
    ? 'border-mark bg-mark font-medium text-bp hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_var(--fg)] active:translate-x-0 active:translate-y-0 active:shadow-none'
    : 'border-fg text-fg hover:bg-fg hover:text-[var(--bgc)]'
  return (
    <a href={href} className={`${base} ${v}`} {...rest}>
      {children}
    </a>
  )
}

/** Nama perusahaan klien; awalan "PT" diberi warna aksen. */
export function Co({ name, className = '' }) {
  const m = /^(PT)\s+(.*)$/.exec(name)
  return (
    <span className={className}>
      {m ? <><span className="mr-[.3em] text-accent">{m[1]}</span>{m[2]}</> : name}
    </span>
  )
}
