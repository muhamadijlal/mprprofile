import { useEffect, useState } from 'react'
import { Reveal } from '../hooks/scroll.jsx'
import { Frame, Section, SecHead, Wrap } from './ui.jsx'
import { certs, faqs } from '../data/content.js'
import { asset } from '../data/assets.js'

export default function TeamFaq() {
  const [open, setOpen] = useState(null)
  const [faqOpen, setFaqOpen] = useState(0) // hanya satu pertanyaan terbuka pada satu waktu
  useEffect(() => {
    if (open === null) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null) }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <Section id="legalitas" tone="light" className="py-[clamp(70px,9vw,130px)]">
        <Wrap>
          <SecHead no="06" title="Sertifikat dan legalitas kami" className="mb-[clamp(36px,5vw,64px)]" />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-3">
            {certs.map(([src, cap], i) => (
              <Reveal as="figure" key={src} delay={i * 0.08} className="flex flex-col">
                <button
                  type="button" onClick={() => setOpen(i)} aria-label={`Perbesar: ${cap}`}
                  className="group relative flex h-[clamp(300px,34vw,400px)] cursor-zoom-in items-center justify-center border border-lns bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-accent"
                >
                  <img src={asset(src)} alt={cap} loading="lazy" className="max-h-full max-w-full object-contain" />
                  <span className="absolute bottom-2 right-2 bg-bp px-2 py-1 font-mono text-[11.5px] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">Perbesar</span>
                </button>
                <figcaption className="mt-3.5 font-mono text-xs leading-relaxed text-dim">{cap}</figcaption>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </Section>

      <Section id="tim" tone="light2" className="py-[clamp(70px,9vw,130px)]">
        <Wrap className="grid grid-cols-[minmax(0,1fr)] items-start gap-[clamp(36px,6vw,90px)] lg:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <h2 className="max-w-[16ch] font-display text-[clamp(34px,4.4vw,58px)] font-semibold leading-[1.02]">Kenali tim berpengalaman kami</h2>
            <p className="mt-4 max-w-[52ch] text-dim">Para profesional dengan keahlian tinggi di bidang HVAC, instalasi mekanikal, dan sistem pendingin industri, siap memberi solusi yang efisien, andal, dan sesuai standar teknik terbaru.</p>
            <div className="mt-9 flex items-center gap-5">
              <Frame src={asset('img/Syahrial_Prasetya.png')} alt="Syahrial Prasetya, Direktur" corners="tr" className="aspect-square w-[120px] shrink-0" />
              <div>
                <b className="block font-display text-[28px] font-semibold leading-[1.1]">Syahrial Prasetya</b>
                <span className="text-[15px] text-dim">Direktur PT Mitra Pratama Engineering</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} id="faq">
            <h2 className="mb-7 font-display text-[clamp(34px,4.4vw,58px)] font-semibold leading-[1.02]">Pertanyaan umum</h2>
            <div className="border-b border-ln">
              {faqs.map(([q, a], i) => (
                <details key={q} open={faqOpen === i} className="border-t border-ln">
                  <summary onClick={(e) => { e.preventDefault(); setFaqOpen(faqOpen === i ? null : i) }} className="relative cursor-pointer py-[18px] pr-10 text-[17.5px] font-medium">
                    {q}
                    <span className="plus absolute right-1 top-1/2 -translate-y-1/2 font-mono text-[22px] text-accent transition-transform duration-300" aria-hidden="true">+</span>
                  </summary>
                  <p className="max-w-[60ch] pb-5 pr-10 text-dim">{a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </Wrap>
      </Section>
      {open !== null && (
        <div
          role="dialog" aria-modal="true" aria-label={certs[open][1]}
          className="fixed inset-0 z-[60] grid place-items-center bg-[rgba(7,31,61,.94)] p-6"
          onClick={() => setOpen(null)}
        >
          <img src={asset(certs[open][0])} alt={certs[open][1]} className="max-h-[88vh] max-w-full bg-white object-contain p-3" onClick={(e) => e.stopPropagation()} />
          <button type="button" autoFocus onClick={() => setOpen(null)} aria-label="Tutup" className="absolute right-5 top-5 size-11 border border-white/60 font-mono text-xl text-white hover:bg-white hover:text-bp">×</button>
          <p className="absolute bottom-4 left-1/2 max-w-[90vw] -translate-x-1/2 text-center font-mono text-xs text-[#a9c6e6]">{certs[open][1]}</p>
        </div>
      )}
    </>
  )
}
