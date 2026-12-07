import { Reveal } from '../hooks/scroll.jsx'

export const PAD = 'px-[clamp(28px,5vw,56px)]'

export function Section({ id, tone = 'dark', className = '', children, ...rest }) {
  const t = tone === 'dark' ? 'tone-dark' : tone === 'deep' ? 'tone-dark tone-deep' : tone === 'light2' ? 'tone-light tone-light2' : 'tone-light'
  return (
    <section id={id} className={`${t} relative ${className}`} {...rest}>
      {children}
    </section>
  )
}

export function Wrap({ className = '', wide = false, children }) {
  return <div className={`mx-auto w-full ${wide ? 'max-w-[1560px]' : 'max-w-[1200px]'} ${PAD} ${className}`}>{children}</div>
}

export function SecHead({ no, title, sub, className = '', compact = false, subClass = '' }) {
  return (
    <Reveal className={`flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-[clamp(18px,3vw,44px)] ${className}`}>
      <span className={`sec-no font-display font-medium leading-[.8] ${compact ? 'text-[clamp(48px,5vw,76px)]' : 'text-[clamp(56px,8vw,112px)]'}`} aria-hidden="true">{no}</span>
      <div>
        <h2 className={`font-display font-semibold leading-[1.02] ${compact ? 'max-w-[26ch] text-[clamp(32px,3.3vw,46px)]' : 'max-w-[22ch] text-[clamp(34px,4.4vw,58px)]'}`}>{title}</h2>
        {sub && <p className={`mt-4 max-w-[62ch] text-dim ${subClass}`}>{sub}</p>}
      </div>
    </Reveal>
  )
}

export function Frame({ src, alt, className = '', imgClass = '', corners = 'all', loading = 'lazy' }) {
  return (
    <div className={`frame ${className}`}>
      <img src={src} alt={alt} loading={loading} className={imgClass} />
      <span className="corner tl" />
      <span className="corner tr" />
      {corners === 'all' && <><span className="corner bl" /><span className="corner br" /></>}
    </div>
  )
}

export function Btn({ href, variant = 'primary', children, ...rest }) {
  const base = 'inline-flex w-full items-center justify-between gap-3 border px-6 py-[15px] sm:w-auto sm:justify-start font-mono text-[13.5px] tracking-[.04em] no-underline transition duration-200'
  const v = variant === 'primary'
    ? 'border-mark bg-mark font-medium text-bp hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_var(--fg)] active:translate-x-0 active:translate-y-0 active:shadow-none'
    : 'border-fg text-fg hover:bg-fg hover:text-[var(--bgc)]'
  return (
    <a href={href} className={`${base} ${v}`} {...rest}>
      {children}
    </a>
  )
}

/** Nama perusahaan klien; awalan "PT" diberi warna aksen. */
export function Co({ name, className = '' }) {
  const m = /^(PT)\s+(.*)$/.exec(name)
  return (
    <span className={className}>
      {m ? <><span className="mr-[.3em] text-accent">{m[1]}</span>{m[2]}</> : name}
    </span>
  )
}
