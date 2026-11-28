import { frontTech, backTech, toolsTech } from "@/data/profile"
import { TechnologyIcon } from "@/components/TechnologyIcon"

const skillGroups = [
  { title: "Front-end", items: frontTech },
  { title: "Back-end", items: backTech },
  { title: "Outils & déploiement", items: toolsTech },
]

export function Skills() {
  return (
    <section className="mx-auto max-w-[1180px] px-6 py-[60px] max-[600px]:px-4 max-[600px]:py-12" id="competences">
      <div className="mb-7"><p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">Expertise</p><h2 className="m-0 font-display text-[clamp(36px,5vw,56px)] tracking-[-0.055em]">Compétences</h2></div>
      <div className="grid grid-cols-3 gap-8 max-[900px]:grid-cols-1 max-[900px]:gap-4">
        {skillGroups.map((group) => (
          <article className="min-h-[190px] rounded-[14px] bg-surface p-[22px] max-[900px]:min-h-0" key={group.title}>
            <h3 className="mb-[18px] mt-0 font-display text-xl max-[900px]:mb-6">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => {
                return (
                  <span className="inline-flex items-center gap-2 rounded-md bg-bg px-2.5 py-2 text-sm text-muted" key={item}>
                    <TechnologyIcon name={item} className="size-4 shrink-0" />
                    {item}
                  </span>
                )
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
