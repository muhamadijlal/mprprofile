import { useRef } from 'react'
import HvacScene from './HvacScene.jsx'
import { Btn, Section, Wrap } from './ui.jsx'
import { Parallax, Reveal, useScrollRatio } from '../hooks/scroll.jsx'
import { WA } from '../data/content.js'
import { asset } from '../data/assets.js'

export default function Hero() {
  // Saat hero tergulir, unit 3D berputar & sedikit terbuka
  const state = useRef({ explode: 0, focus: [], yaw: 0 })
  useScrollRatio((p) => { state.current.yaw = p * 1.6; state.current.explode = Math.min(0.5, p * 0.9) })

  return (
    <Section id="home" tone="dark" className="overflow-hidden pb-16 pt-[110px] md:flex md:min-h-[100svh] md:items-center md:pb-8 md:pt-[85px]">
      {/* foto latar parallax */}
      <Parallax className="pointer-events-none absolute inset-0 overflow-hidden" innerClassName="absolute inset-x-0 -top-[15%] h-[130%]" speed={0.28}>
        <img src={asset('img/hvac_0.jpeg')} alt="" className="size-full object-cover opacity-[.13] grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-bp/50 via-bp/70 to-bp" />
      </Parallax>

      <Wrap wide className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-[clamp(30px,4vw,64px)] lg:grid-cols-[1.5fr_.7fr]">
        <Parallax speed={0.1}>
          <Reveal className="mb-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-[clamp(16px,2vw,32px)]">
            <span className="sec-no font-display text-[clamp(48px,5vw,76px)] font-medium leading-[.8]" aria-hidden="true">01</span>
            <span className="inline-flex items-stretch border border-lns font-display uppercase" aria-hidden="true">
              <span className="bg-mark px-3.5 py-1 text-[clamp(24px,2.8vw,36px)] font-bold leading-none text-bp">PT</span>
              <span className="px-4 py-1 text-[clamp(24px,2.8vw,36px)] font-semibold leading-none tracking-[.03em]">Mitra Pratama Engineering</span>
            </span>
          </Reveal>
          <Reveal as="h1" className="font-display text-[clamp(46px,min(7.2vw,9.6vh),132px)] font-bold leading-[.98]">
            Sistem udara<br className="hidden sm:inline" />{' '}
            yang <em className="hl relative whitespace-nowrap not-italic text-mark">dirancang,</em><br className="hidden sm:inline" />{' '}
            dipasang, dan dirawat<br className="hidden sm:inline" />{' '}
            dengan presisi.
          </Reveal>
          <Reveal delay={0.1} className="[@media(min-width:1024px)_and_(max-height:800px)]:hidden">
            <p className="mt-5 max-w-[56ch] text-[clamp(17px,1.5vw,21px)] opacity-90">
              Kami dikenal andal dan tepat dalam menganalisis masalah, menjunjung kejujuran dan profesionalisme, serta menyediakan suku cadang elektrikal dan tata udara dengan harga kompetitif.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-7 flex flex-wrap gap-3.5">
            <Btn href={WA} target="_blank" rel="noopener">Konsultasi via WhatsApp <span aria-hidden="true">→</span></Btn>
            <Btn href="#layanan" variant="ghost">Lihat layanan</Btn>
          </Reveal>
          <Reveal delay={0.3}>
            <dl className="mt-8 grid w-full grid-cols-1 border border-ln sm:inline-grid sm:w-auto sm:grid-cols-[auto_auto_auto]">
              {[['Pengalaman', 'Lebih dari 10 tahun'], ['Layanan', '24/7'], ['Berkantor di', 'Karawang, Jawa Barat']].map(([t, d], i) => (
                <div key={t} className={`px-5 py-3 ${i < 2 ? 'border-b border-ln sm:border-b-0 sm:border-r' : ''}`}>
                  <dt className="font-mono text-[11.5px] uppercase tracking-[.1em] text-dim">{t}</dt>
                  <dd className="font-display sm:whitespace-nowrap text-[clamp(17px,1.9vw,25px)] font-semibold leading-tight">{d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Parallax>

        <Parallax speed={-0.06}>
          <Reveal delay={0.15} className="relative pt-9">
            {/* garis dimensi */}
            <svg className="absolute left-0 top-0 h-5 w-full fill-none stroke-lns" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
              <path className="dim-path" vectorEffect="non-scaling-stroke" d="M0 10H400M0 2V18M400 2V18M8 10l8-4v8zM392 10l-8-4v8z" />
            </svg>
            <span className="absolute left-1/2 top-[-4px] -translate-x-1/2 whitespace-nowrap bg-bp px-3 font-mono text-[11.5px] tracking-[.08em] text-dim">
              GAMBAR 01 — UNIT LUAR (OUTDOOR) HVAC
            </span>
            <div className="frame frame-scene aspect-[4/4.6] !p-0">
              <HvacScene stateRef={state} className="size-full" />
              <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
            </div>
            <p className="mt-3 font-mono text-[11.5px] text-dim">Model 3D interaktif. Gerakkan kursor untuk memutar, gulir untuk membongkar.</p>
          </Reveal>
        </Parallax>
      </Wrap>
    </Section>
  )
}
