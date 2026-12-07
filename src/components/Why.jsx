import { CountUp, Parallax, Reveal } from '../hooks/scroll.jsx'
import { Section, Wrap } from './ui.jsx'
import { checks } from '../data/content.js'
import { asset } from '../data/assets.js'

const stats = [
  [<CountUp key="a" to={10} suffix="+" />, 'tahun pengalaman'],
  [<span key="b">24/7</span>, 'layanan'],
  [<CountUp key="c" to={19} />, 'klien industri dan komersial'],
  [<CountUp key="d" to={3} />, 'sertifikat kompetensi dan K3'],
]

export default function Why() {
  return (
    <Section id="alasan" tone="light2" className="overflow-hidden py-[clamp(70px,9vw,130px)]">
      <Wrap className="grid grid-cols-[minmax(0,1fr)] items-center gap-[clamp(30px,5vw,80px)] lg:grid-cols-[.8fr_1.2fr]">
        <Parallax speed={-0.07} className="mx-auto w-full max-w-[440px]">
          <div className="frame aspect-[3/4]">
            <img src={asset('img/good_quality.jpeg')} alt="Teknisi membaca manifold gauge pada unit pendingin dengan pompa vakum" loading="lazy" />
            <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
          </div>
          <p className="mt-3 font-mono text-[11.5px] text-dim">GAMBAR 03 — PENGUJIAN TEKANAN REFRIGERAN</p>
        </Parallax>

        <div>
          <Reveal as="h2" className="max-w-[20ch] font-display text-[clamp(34px,4.4vw,58px)] font-semibold leading-[1.02]">
            Solusi HVAC terpercaya untuk kebutuhan industri modern
          </Reveal>
          <Reveal as="p" delay={0.08} className="mt-4 max-w-[60ch] text-dim">
            Dengan pengalaman lebih dari 10 tahun, banyak klien industri dan komersial mempercayakan layanan HVAC dan elektrikal kepada kami karena kualitas kerja yang konsisten dan layanan yang profesional.
          </Reveal>

          <ul className="mt-8 border-t border-ln">
            {checks.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.06} className="flex gap-[18px] border-b border-ln py-5">
                <span className="mt-[3px] grid size-[30px] shrink-0 place-items-center border-[1.5px] border-accent font-mono text-[15px] text-accent" aria-hidden="true">✓</span>
                <div>
                  <b className="block font-display text-[26px] font-semibold leading-[1.1]">{t}</b>
                  <small className="mt-1 block text-[15px] text-dim">{d}</small>
                </div>
              </Reveal>
            ))}
          </ul>

          <dl className="mt-10 grid grid-cols-2 gap-px border border-ln bg-ln sm:grid-cols-4">
            {stats.map(([n, l], i) => (
              <div key={i} className="bg-panel p-4">
                <dd className="font-display text-[clamp(34px,4vw,48px)] font-semibold leading-none text-accent">{n}</dd>
                <dt className="mt-1.5 text-sm leading-snug text-dim">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </Wrap>
    </Section>
  )
}
