import { useRef } from 'react'
import { Section, SecHead, Wrap, PAD, Frame, Crosshair } from './ui.jsx'
import { Reveal, useMedia, usePinned } from '../hooks/scroll.jsx'
import { steps } from '../data/content.js'
import { asset } from '../data/assets.js'

function StepCard({ n, title, text }) {
  return (
    <article className="flex h-full flex-col justify-between border border-lns bg-panel p-7">
      <span className="sec-no font-display text-[88px] font-medium leading-[.8]" aria-hidden="true">{n}</span>
      <div className="mt-10">
        <h3 className="font-display text-[clamp(26px,2.6vw,34px)] font-semibold leading-tight">{title}</h3>
        <p className="mt-2.5 text-dim">{text}</p>
      </div>
    </article>
  )
}

function Brands() {
  return (
    <p className="mt-6 font-mono text-[13px] text-dim">
      Merek yang kami gunakan: <b className="font-medium text-fg">Daikin</b> · <b className="font-medium text-fg">Mitsubishi</b> · <b className="font-medium text-fg">Panasonic</b> dan merek terpercaya lainnya.
    </p>
  )
}

export default function Process() {
  const desktop = useMedia('(min-width: 768px)')
  const track = useRef(null)
  const bar = useRef(null)
  const mark = useRef(null)
  const photo = useRef(null)

  const wrap = usePinned((p) => {
    const t = track.current
    if (!t) return
    const max = Math.max(0, t.scrollWidth - t.parentElement.clientWidth)
    t.style.transform = `translate3d(${(-p * max).toFixed(1)}px, 0, 0)`
    if (bar.current) bar.current.style.transform = `scaleX(${p})`
    if (mark.current) mark.current.style.left = `${p * 100}%`
    if (photo.current) photo.current.style.transform = `translate3d(${((0.5 - p) * 12).toFixed(1)}%,0,0) scale(1.25)`
  }, desktop)

  return (
    <Section id="alur" tone="light" className="md:h-[380vh]" ref={wrap}>
      {/* desktop: dipin, kartu bergeser horizontal */}
      <div className="hidden md:sticky md:top-0 md:flex md:h-screen md:flex-col md:justify-center md:overflow-hidden md:pt-[96px]">
        <Wrap className="shrink-0">
          <SecHead no="04" title="Dari survei lokasi sampai serah terima" sub="Setiap proyek berjalan dalam empat langkah yang jelas, dari konsultasi awal hingga layanan purna jual." />
        </Wrap>
        <div className="mt-8 overflow-hidden">
          <div ref={track} className={`flex w-max gap-6 pb-3 ${PAD} will-change-transform`} style={{ paddingLeft: 'max(clamp(28px,5vw,56px), calc((100vw - 1200px) / 2 + clamp(28px,5vw,56px)))' }}>
            {steps.map(([n, t, d]) => (
              <div key={n} className="h-[min(40vh,340px)] w-[min(78vw,400px)] shrink-0"><StepCard n={n} title={t} text={d} /></div>
            ))}
            <div className="flex h-[min(40vh,340px)] w-[min(92vw,760px)] shrink-0 gap-6 pr-[clamp(28px,5vw,56px)]">
              <div className="frame h-full w-[46%] shrink-0">
                <div className="relative size-full overflow-hidden">
                  <img ref={photo} src={asset('img/hvac_.jpeg')} alt="Teknisi mengelas pipa tembaga refrigeran dengan APD lengkap di plafon gedung" className="absolute inset-0 !size-full object-cover object-[50%_35%] will-change-transform" />
                </div>
                <Crosshair />
                <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="font-display text-[clamp(26px,2.6vw,36px)] font-semibold leading-tight">Dikerjakan teknisi bersertifikat, dengan standar K3.</h3>
                <Brands />
              </div>
            </div>
          </div>
        </div>

        {/* penggaris progres */}
        <Wrap className="mt-6 shrink-0">
          <div className="relative h-6 border-b border-lns" style={{ backgroundImage: 'repeating-linear-gradient(90deg, var(--lns) 0 1px, transparent 1px 24px)', backgroundSize: '100% 8px', backgroundRepeat: 'no-repeat', backgroundPosition: 'bottom' }}>
            <div ref={bar} className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-accent" />
            <span ref={mark} className="absolute -bottom-1.5 size-3 -translate-x-1/2 rotate-45 bg-accent" />
          </div>
          <p className="mt-2 font-mono text-[11.5px] text-dim">Gulir untuk melihat langkah berikutnya</p>
        </Wrap>
      </div>

      {/* mobile: daftar vertikal */}
      <div className="py-[clamp(70px,9vw,110px)] md:hidden">
        <Wrap>
          <SecHead no="04" title="Dari survei lokasi sampai serah terima" />
          <div className="mt-8 grid gap-5">
            {steps.map(([n, t, d]) => <Reveal key={n}><StepCard n={n} title={t} text={d} /></Reveal>)}
          </div>
          <Reveal className="mt-8">
            <Frame src={asset('img/hvac_.jpeg')} alt="Teknisi mengelas pipa tembaga refrigeran dengan APD lengkap di plafon gedung" className="aspect-[4/3]" imgClass="object-[50%_35%]" />
            <Brands />
          </Reveal>
        </Wrap>
      </div>
    </Section>
  )
}
