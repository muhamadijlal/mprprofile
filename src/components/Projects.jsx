import { Reveal } from '../hooks/scroll.jsx'
import { Co, Section, SecHead, Wrap } from './ui.jsx'
import { clients, projects, quotes } from '../data/content.js'
import { asset } from '../data/assets.js'

function Row({ items, rev }) {
  const list = [...items, ...items]
  return (
    <div className="marquee-wrap overflow-hidden" aria-hidden={rev ? 'true' : undefined}>
      <ul className={`marquee gap-3 pr-3 ${rev ? 'rev' : ''}`}>
        {list.map((c, i) => (
          <li key={i} className="whitespace-nowrap border border-lns bg-panel px-5 py-2.5 font-display text-[clamp(20px,2vw,26px)] font-semibold uppercase leading-none tracking-[.02em] text-fg transition-colors hover:border-accent"><Co name={c} /></li>
        ))}
      </ul>
    </div>
  )
}

export default function Projects() {
  const half = Math.ceil(clients.length / 2)
  return (
    <Section id="proyek" tone="dark" className="py-[clamp(70px,9vw,130px)]">
      <Wrap>
        <SecHead no="05" title="Dipercaya pabrik, mal, dan fasilitas publik" sub="Daftar proyek dan klien yang telah kami tangani, sebagian besar di Karawang, Purwakarta, Subang, Garut, dan Sukabumi." className="mb-[clamp(36px,5vw,64px)]" />

        <Reveal className="border border-lns bg-panel" role="table" aria-label="Daftar proyek">
          <div role="row" className="hidden grid-cols-[56px_1.2fr_1.6fr] gap-4 border-b border-lns bg-[rgba(190,225,255,.1)] px-5 py-3.5 font-mono text-xs uppercase tracking-[.1em] sm:grid">
            <span>No.</span><span>Klien</span><span>Pekerjaan</span>
          </div>
          {projects.map(([c, w], i) => (
            <div key={c} role="row" className="grid grid-cols-[36px_1fr] items-baseline gap-x-3 gap-y-0.5 border-b border-ln px-5 py-3.5 transition-colors last:border-0 hover:bg-[rgba(190,225,255,.07)] sm:grid-cols-[56px_1.2fr_1.6fr] sm:gap-4">
              <span className="font-mono text-[13px] text-accent">0{i + 1}</span>
              <b className="font-display text-[clamp(22px,2.2vw,28px)] font-semibold uppercase tracking-[.02em]"><Co name={c} /></b>
              <span className="col-start-2 text-[15px] text-dim sm:col-start-auto">{w}</span>
            </div>
          ))}
        </Reveal>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-7 md:grid-cols-2">
          {quotes.map(([q, who], i) => (
            <Reveal as="blockquote" key={who} delay={(i % 2) * 0.08} className="border-l-[3px] border-accent py-1.5 pl-[22px]">
              <p className="text-[17.5px] leading-[1.55]">{q}</p>
              <div className="mt-4 flex items-center gap-3">
                <img src={asset('img/client_1.png')} alt="" width="40" height="40" loading="lazy" className="size-10 rounded-full" />
                <cite className="font-display text-[clamp(20px,2vw,24px)] font-semibold not-italic uppercase leading-tight tracking-[.02em] text-fg"><Co name={who} /></cite>
              </div>
            </Reveal>
          ))}
        </div>
      </Wrap>

      <Reveal className="mt-16 space-y-3">
        <h3 className="mx-auto mb-5 max-w-[1200px] px-[clamp(28px,5vw,56px)] font-display text-[clamp(26px,2.8vw,36px)] font-semibold leading-none">Klien lainnya</h3>
        <Row items={clients.slice(0, half)} />
        <Row items={clients.slice(half)} rev />
      </Reveal>
    </Section>
  )
}
