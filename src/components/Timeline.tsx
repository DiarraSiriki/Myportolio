export function Timeline() {
  return (
    <section className="mx-auto max-w-[1180px] border-t border-line px-6 py-[60px] max-[600px]:px-4 max-[600px]:py-12" id="parcours">
      <div className="mb-7"><p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">En pratique</p><h2 className="m-0 font-display text-[clamp(36px,5vw,56px)] tracking-[-0.055em]">Ce que je construis</h2></div>
      <div className="grid gap-[22px] [&_article]:grid [&_article]:grid-cols-[180px_240px_1fr] [&_article]:items-start [&_article]:gap-6 [&_article]:border-b [&_article]:border-line [&_article]:py-[18px] [&_article_span]:text-xs [&_article_span]:text-accent [&_h3]:m-0 [&_h3]:font-display [&_p]:m-0 [&_p]:leading-relaxed [&_p]:text-muted max-[900px]:[&_article]:grid-cols-[150px_1fr] max-[900px]:[&_article_p]:col-start-2 max-[600px]:[&_article]:grid-cols-1 max-[600px]:[&_article]:gap-3 max-[600px]:[&_article_p]:col-start-1">
        <article>
          <span>Full-stack</span>
          <h3>Gestion d’école</h3>
          <p>Une application React et NestJS pensée pour les besoins d’une école.</p>
        </article>
        <article>
          <span>Back-end</span>
          <h3>API de gestion de tâches</h3>
          <p>Un projet NestJS avec Prisma, PostgreSQL, Zod et Better Auth.</p>
        </article>
      </div>
    </section>
  )
}
