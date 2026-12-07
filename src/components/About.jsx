import { Reveal } from '../hooks/scroll.jsx'
import { Section, SecHead, Wrap } from './ui.jsx'
import { badges, kbli, legalRows, mission, vision } from '../data/content.js'

function Card({ letter, title, paras, delay }) {
  return (
    <Reveal delay={delay} className="border border-lns bg-panel p-[clamp(24px,3vw,40px)]">
      <h3 className="mb-4 flex items-baseline gap-3 font-display text-[clamp(26px,2.6vw,34px)] font-semibold leading-none">
        <span className="font-mono text-sm text-accent">{letter}.</span>{title}
      </h3>
      {paras.map((p) => <p key={p.slice(0, 12)} className="text-dim [&+p]:mt-3.5">{p}</p>)}
    </Reveal>
  )
}

export default function About() {
  return (
    <Section id="tentang" tone="light" className="py-[clamp(70px,9vw,130px)]">
      <Wrap>
        <SecHead no="02" title="Solusi HVAC andal untuk kenyamanan dan efisiensi bisnis Anda" className="mb-[clamp(36px,5vw,64px)]" />

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
          <Card letter="A" title="Visi" paras={vision} />
          <Card letter="B" title="Misi" paras={mission} delay={0.1} />
        </div>

        {/* Title block gambar teknik = data legalitas */}
        <Reveal className="mt-10 border border-lns bg-panel" role="table" aria-label="Data legalitas perusahaan">
          <div className="border-b border-lns bg-[rgba(10,47,92,.06)] px-[18px] py-3 font-mono text-xs tracking-[.16em]">DATA LEGALITAS PERUSAHAAN</div>
          <div className="grid lg:grid-cols-2">
            <div className="lg:border-r lg:border-ln">
              {legalRows.map(([k, v, mono]) => (
                <div key={k} role="row" className="grid gap-x-4 gap-y-0.5 border-b border-ln px-[18px] py-[11px] text-[15px] sm:grid-cols-[150px_1fr]">
                  <span role="cell" className="pt-[3px] font-mono text-xs uppercase tracking-[.06em] text-dim">{k}</span>
                  <b role="cell" className={`break-words font-medium ${mono ? 'font-mono text-[13px]' : ''}`}>{v}</b>
                </div>
              ))}
            </div>
            <div className="px-[18px] py-[11px]" role="row">
              <span role="cell" className="font-mono text-xs uppercase tracking-[.06em] text-dim">Klasifikasi Usaha</span>
              <ul role="cell" className="mt-3 grid gap-2.5 text-[15px]">
                {kbli.map(([c, t]) => (
                  <li key={c} className="grid grid-cols-[56px_1fr] gap-2">
                    <i className="font-mono text-[13px] not-italic text-accent">{c}</i><span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal as="ul" className="mt-10 flex flex-wrap gap-3">
          {badges.map((b) => (
            <li key={b} className="border border-dashed border-lns px-4 py-2 font-mono text-[13px] uppercase tracking-[.04em]">
              <span className="mr-1 text-accent" aria-hidden="true">◇</span>{b}
            </li>
          ))}
        </Reveal>
      </Wrap>
    </Section>
  )
}
