import { useEffect, useRef, useState } from 'react'

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const ease = (t) => t * t * (3 - 2 * t)

export const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function useMedia(query) {
  const [match, setMatch] = useState(() => (typeof matchMedia !== 'undefined' ? matchMedia(query).matches : false))
  useEffect(() => {
    const mq = matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

/**
 * Progres scroll (0..1) untuk wrapper tinggi dengan konten `sticky` di dalamnya.
 * `onProgress` dipanggil tiap frame scroll tanpa memicu render ulang React.
 */
export function usePinned(onProgress, enabled = true) {
  const ref = useRef(null)
  const cb = useRef(onProgress)
  cb.current = onProgress
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    let raf = 0
    const update = () => {
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      cb.current(total > 0 ? clamp(-r.top / total) : 0, total)
    }
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [enabled])
  return ref
}

/** Parallax: speed positif = bergerak lebih lambat dari scroll (kesan jauh), negatif = lebih cepat. */
export function Parallax({ speed = 0.15, className = '', innerClassName = '', children }) {
  const outer = useRef(null)
  const inner = useRef(null)
  useEffect(() => {
    if (prefersReducedMotion()) return
    let raf = 0
    const update = () => {
      const r = outer.current.getBoundingClientRect()
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return
      const c = r.top + r.height / 2 - window.innerHeight / 2
      inner.current.style.transform = `translate3d(0, ${(-c * speed).toFixed(1)}px, 0)`
    }
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [speed])
  return (
    <div ref={outer} className={className}>
      <div ref={inner} className={innerClassName} style={{ willChange: 'transform' }}>{children}</div>
    </div>
  )
}

/** Muncul halus saat masuk viewport. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect() }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`rv ${className}`} style={{ '--d': `${delay}s` }} {...rest}>{children}</Tag>
}

/** Angka menghitung naik saat terlihat. */
export function CountUp({ to, suffix = '', duration = 1400 }) {
  const ref = useRef(null)
  const [n, setN] = useState(prefersReducedMotion() ? to : 0)
  useEffect(() => {
    if (prefersReducedMotion()) return
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const k = clamp((t - t0) / duration)
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))))
        if (k < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [to, duration])
  return <span ref={ref}>{n}{suffix}</span>
}

/** Memanggil cb(scrollY / tinggiViewport, dibatasi 0..1) tiap frame scroll. */
export function useScrollRatio(cb) {
  const ref = useRef(cb)
  ref.current = cb
  useEffect(() => {
    let raf = 0
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => ref.current(clamp(window.scrollY / window.innerHeight))) }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on) }
  }, [])
}
