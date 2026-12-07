import { useEffect, useRef, useState } from 'react'
import { nav } from '../data/content.js'
import { asset } from '../data/assets.js'

const ids = ['home', 'tentang', 'layanan', 'alur', 'proyek', 'kontak']
const owner = { alur: 'layanan' }

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const bar = useRef(null)

  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      const probe = window.scrollY + window.innerHeight * 0.35
      let cur = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= probe) cur = id
      }
      setActive(owner[cur] || cur)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[rgba(190,225,255,.28)] bg-[rgba(10,47,92,.9)] text-[#eaf4ff] backdrop-blur-md">
      <div className="flex items-center justify-between gap-6 px-[clamp(26px,4vw,62px)] pb-[15px] pt-[26px]">
        <a href="#home" className="flex items-center gap-3.5 no-underline" aria-label="PT Mitra Pratama Engineering">
          <img src={asset('img/logo.png')} alt="MPE" width="84" height="38" className="h-[40px] w-auto" />
          <span className="border-l border-[rgba(190,225,255,.4)] pl-3.5 font-display uppercase leading-[1.05]">
            <b className="block text-[clamp(16px,4.6vw,24px)] font-bold tracking-[.03em] text-white"><span className="mr-1.5 bg-mark px-1.5 text-bp">PT</span>Mitra Pratama</b>
            <span className="block text-[clamp(12px,3.4vw,17px)] font-medium tracking-[.2em] text-[#a9c6e6]">Engineering</span>
          </span>
        </a>

        <button
          className="relative size-11 border border-[rgba(190,225,255,.28)] md:hidden"
          aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        >
          <span className={`absolute left-3 right-3 top-[18px] h-[1.5px] bg-current transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
          <span className={`absolute left-3 right-3 top-[25px] h-[1.5px] bg-current transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
        </button>

        <nav
          aria-label="Utama"
          className={`${open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'}
            fixed left-2.5 right-2.5 top-[88px] flex flex-col border border-[rgba(190,225,255,.9)] bg-bp-deep p-2 transition duration-200
            md:pointer-events-auto md:static md:translate-y-0 md:flex-row md:items-center md:gap-1.5 md:border-0 md:bg-transparent md:p-0 md:opacity-100`}
        >
          {nav.map((n) => (
            <a
              key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}
              aria-current={active === n.id ? 'true' : undefined}
              className={`border px-3 py-3 font-mono text-[13px] tracking-[.04em] no-underline transition md:py-[9px]
                ${active === n.id ? 'border-[rgba(190,225,255,.5)] bg-[rgba(190,225,255,.1)]' : 'border-transparent hover:border-[rgba(190,225,255,.28)] hover:bg-[rgba(190,225,255,.06)]'}`}
            >
              {n.label}
            </a>
          ))}
          <a
            href="#kontak" onClick={() => setOpen(false)}
            className="mt-1.5 border border-[#eaf4ff] px-3 py-3 text-center font-mono text-[13px] tracking-[.04em] no-underline transition hover:bg-[#eaf4ff] hover:text-bp md:ml-2 md:mt-0 md:py-[9px]"
          >
            Kontak Kami
          </a>
        </nav>
      </div>
      <div ref={bar} className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left scale-x-0 bg-mark" aria-hidden="true" />
    </header>
  )
}
