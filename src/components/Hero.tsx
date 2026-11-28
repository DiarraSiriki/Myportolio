import { frontTech, backTech, profile, socials } from "@/data/profile"
import { TechnologyIcon } from "@/components/TechnologyIcon"
import portrait from "@/assets/photo identity.png"

export function Hero() {
  return (
    <section className="min-h-[600px] border-b border-line px-6 pb-6 pt-[72px] max-[900px]:min-h-0 max-[600px]:px-4 max-[600px]:pb-6">
      <div className="mx-auto grid min-h-[504px] max-w-[1180px] grid-cols-[1.12fr_0.88fr] items-center gap-9 py-12 max-[900px]:grid-cols-1 max-[900px]:gap-[26px] max-[600px]:py-8">
        <div>
          <span className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-2 text-xs font-semibold text-accent before:h-[7px] before:w-[7px] before:flex-none before:rounded-full before:bg-accent before:content-['']">Disponible pour un stage</span>
          <h1 className="m-0 max-w-[720px] font-display text-[clamp(48px,7vw,82px)] leading-[0.98] tracking-[-0.065em] max-[600px]:text-[clamp(42px,14vw,62px)]">Développeur<br /><em className="not-italic text-accent">front-end &amp; back-end</em></h1>
          <p className="mb-[22px] mt-[18px] max-w-[520px] text-[19px] leading-relaxed text-muted max-[600px]:text-base">{profile.subtitle}</p>
          <div className="flex gap-2.5 max-[600px]:flex-col">
            <a className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-[18px] text-sm font-semibold text-[#181512] no-underline transition-transform hover:-translate-y-0.5 hover:bg-[#d99a77] max-[600px]:w-full" href="#projets">Voir mes projets</a>
            <a className="inline-flex min-h-12 items-center justify-center rounded-lg bg-surface px-[18px] text-sm font-semibold no-underline transition-colors hover:bg-line max-[600px]:w-full" href={profile.gitHub} target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <div className="mt-4 flex gap-[18px] text-[13px] text-muted [&_a]:underline-offset-4 [&_a:hover]:text-accent" aria-label="Réseaux">
            {socials.map((social) => <a key={social.label} href={social.href}>{social.label}</a>)}
          </div>
        </div>
        <div className="grid min-h-[400px] grid-rows-[1fr_auto] gap-3.5 rounded-[20px] bg-[radial-gradient(circle_at_75%_22%,color-mix(in_srgb,var(--color-bg)_88%,transparent),transparent_44%),var(--color-surface)] p-[22px] shadow-[0_24px_70px_rgba(0,0,0,0.12)] max-[900px]:min-h-[380px] max-[600px]:min-h-[360px] max-[600px]:p-[18px]" aria-label="Technologies principales">
          <div className="grid place-items-center">
            <span className="block h-40 w-40 overflow-hidden rounded-full bg-text shadow-[16px_16px_0_var(--color-accent-soft)] max-[600px]:h-[140px] max-[600px]:w-[140px]">
              <img className="h-full w-full scale-110 object-cover object-top" src={portrait} alt="Portrait de Diarrassouba" />
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
            <article className="rounded-xl bg-bg p-3.5">
              <h2 className="mb-2.5 mt-0 text-[13px] text-accent">Front-end</h2>
              <div className="flex flex-wrap gap-1.5">{frontTech.slice(0, 6).map((tech) => <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-[7px] py-[5px] text-[10px] text-muted" key={tech}><TechnologyIcon name={tech} className="size-3 shrink-0" />{tech}</span>)}</div>
            </article>
            <article className="rounded-xl bg-bg p-3.5">
              <h2 className="mb-2.5 mt-0 text-[13px] text-accent">Back-end</h2>
              <div className="flex flex-wrap gap-1.5">{backTech.slice(0, 6).map((tech) => <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-[7px] py-[5px] text-[10px] text-muted" key={tech}><TechnologyIcon name={tech} className="size-3 shrink-0" />{tech}</span>)}</div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
