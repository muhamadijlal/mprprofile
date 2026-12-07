import { useCallback, useRef, useState } from 'react'
import HvacScene from './HvacScene.jsx'
import { Crosshair, Section, SecHead, Wrap } from './ui.jsx'
import { clamp, ease, useMedia, usePinned } from '../hooks/scroll.jsx'
import { sceneLabels, services } from '../data/content.js'

// Titik tengah tiap layanan di sepanjang scroll (0..1)
const STOPS = [0.08, 0.42, 0.67, 0.92]

export default function Services() {
  const desktop = useMedia('(min-width: 1024px)')
  const state = useRef({ explode: 0, focus: [], yaw: 0, auto: false })
  const [step, setStep] = useState(0)
  const stepRef = useRef(0)
  const bar = useRef(null)

  // mobile: tidak ada pin, model berputar & membongkar sendiri
  state.current.auto = !desktop

  const wrap = usePinned((p) => {
    // 0–.2 membongkar · .2–.8 tertahan (sorot bagian) · .8–.95 merakit kembali
    const e = p < 0.2 ? p / 0.2 : p < 0.8 ? 1 : 1 - (p - 0.8) / 0.15
    const i = p < 0.3 ? 0 : p < 0.55 ? 1 : p < 0.8 ? 2 : 3
    state.current.explode = ease(clamp(e))
    state.current.focus = services[i].focus
    state.current.yaw = p * Math.PI * 1.15
    if (i !== stepRef.current) { stepRef.current = i; setStep(i) }
    if (bar.current) bar.current.style.transform = `scaleY(${p})`
  }, desktop)

  const goTo = useCallback((i) => {
    const el = wrap.current
    if (!el || !desktop) return
    const total = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: el.offsetTop + total * STOPS[i], behavior: 'smooth' })
  }, [desktop, wrap])

  return (
    <Section id="layanan" tone="dark" className="lg:h-[500vh]" ref={wrap}>
      <div className="flex flex-col py-[clamp(70px,9vw,110px)] lg:sticky lg:top-0 lg:h-screen lg:flex-row lg:items-center lg:py-0 lg:pt-[85px]">
        <Wrap className="grid w-full grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <SecHead compact no="03" title="Komitmen dalam kualitas dan keandalan layanan" sub="Instalasi, perawatan, dan perbaikan sistem HVAC, tata udara, elektrikal, serta chiller industri dan komersial." subClass="[@media(min-width:1024px)_and_(max-height:840px)]:hidden" />

            <div className="relative mt-8 lg:mt-9">
              {/* rel progres */}
              <div className="absolute -left-px bottom-0 top-0 z-10 hidden w-0.5 lg:block">
                <div ref={bar} className="h-full origin-top scale-y-0 bg-mark" />
              </div>
              <ul className="border-l border-ln">
                {services.map((s, i) => {
                  const on = desktop ? step === i : true
                  return (
                    <li key={s.title} className="border-b border-ln first:border-t">
                      <button
                        type="button" onClick={() => goTo(i)} aria-expanded={on}
                        className="flex w-full items-center gap-4 py-3.5 pl-5 text-left"
                      >
                        <span className={`w-10 shrink-0 font-mono text-[13px] transition-colors ${on && desktop ? 'text-mark' : 'text-dim'}`}>{s.no}</span>
                        <span className={`font-display text-[clamp(24px,2.4vw,32px)] font-semibold leading-tight transition-opacity ${on ? 'opacity-100' : 'opacity-55'}`}>{s.title}</span>
                      </button>
                      <div className={`grid transition-[grid-template-rows] duration-500 ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                        <p className="overflow-hidden pl-[76px] text-dim"><span className="block pb-3.5">{s.text}</span></p>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <p className="mt-4 hidden font-mono text-[11.5px] text-dim lg:block [@media(max-height:760px)]:hidden">Gulir untuk membongkar unit. Klik layanan untuk melompat.</p>
            </div>
          </div>

          <div className="frame frame-scene aspect-[4/5] !p-0 lg:aspect-auto lg:h-[min(calc(100vh-85px-72px),680px)]">
            <Crosshair />
            <HvacScene stateRef={state} labels={sceneLabels} className="size-full" autoRotate={false} tilt={false} />
            <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
            <span className="absolute bottom-3 left-4 font-mono text-[11.5px] text-dim">GAMBAR 02 — TAMPAK URAI (EXPLODED VIEW)</span>
          </div>
        </Wrap>
      </div>
    </Section>
  )
}
