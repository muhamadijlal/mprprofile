import { Reveal } from '../hooks/scroll.jsx'
import { Btn, Section, Wrap } from './ui.jsx'
import { WA, contact } from '../data/content.js'
import { asset } from '../data/assets.js'

export default function Contact() {
  return (
    <>
      <Section id="kontak" tone="dark" className="py-[clamp(70px,9vw,130px)]">
        <Wrap>
          <Reveal className="relative grid grid-cols-[minmax(0,1fr)] gap-[clamp(30px,5vw,70px)] border border-lns bg-panel p-[clamp(28px,5vw,64px)] lg:grid-cols-[1.2fr_.8fr]">
            <span className="absolute -left-0.5 -top-0.5 size-5 border-2 border-r-0 border-b-0 border-mark" />
            <span className="absolute -bottom-0.5 -right-0.5 size-5 border-2 border-l-0 border-t-0 border-mark" />
            <div>
              <h2 className="max-w-[18ch] font-display text-[clamp(34px,4.4vw,58px)] font-semibold leading-[1.02]">Ada sistem pendingin yang perlu diperiksa atau dibangun?</h2>
              <p className="mt-4 max-w-[56ch] text-dim">Spesialis HVAC, tata udara, instalasi elektrikal, serta pembuatan dan perawatan chiller industri dan komersial. Ceritakan kebutuhan Anda, dan kami akan menjadwalkan survei lokasi.</p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Btn href={WA} target="_blank" rel="noopener">WhatsApp {contact.phone} <span aria-hidden="true">→</span></Btn>
                <Btn href={`mailto:${contact.emails[0]}`} variant="ghost">{contact.emails[0]}</Btn>
              </div>
            </div>
            <dl className="content-start border-t border-ln">
              {[
                ['Alamat', <>{contact.address}</>],
                ['Telepon / WhatsApp', <a key="p" href="tel:+6281314695936" className="font-mono text-sm">{contact.phone}</a>],
                ['Email', <span key="e" className="grid font-mono text-sm leading-[1.9]">{contact.emails.map((m) => <a key={m} href={`mailto:${m}`}>{m}</a>)}</span>],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-ln py-4">
                  <dt className="mb-1 font-mono text-xs uppercase tracking-[.1em] text-dim">{k}</dt>
                  <dd className="text-[15.5px] [&_a]:border-b [&_a]:border-ln [&_a]:no-underline [&_a]:transition-colors hover:[&_a]:border-mark hover:[&_a]:text-mark [&_a]:w-fit">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Wrap>
      </Section>

      <footer className="tone-dark tone-deep border-t border-ln py-8 text-sm text-dim">
        <Wrap className="flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <img src={asset('img/logo.png')} alt="MPE" width="72" height="32" className="h-[38px] w-auto" />
            <span className="border-l border-ln pl-4 font-display text-[22px] font-semibold uppercase leading-none tracking-[.03em] text-fg"><span className="mr-1.5 bg-mark px-1.5 text-bp">PT</span>Mitra Pratama Engineering</span>
          </div>
          <p>© {new Date().getFullYear()} PT Mitra Pratama Engineering. Hak cipta dilindungi undang-undang.</p>
          <p className="font-mono text-xs tracking-[.08em]">LEMBAR 01 DARI 01 · SKALA 1:1</p>
        </Wrap>
      </footer>
    </>
  )
}
