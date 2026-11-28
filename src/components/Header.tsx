import { useState } from "react"

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    ["Compétences", "#competences"],
    ["Projets", "#projets"],
    ["Parcours", "#parcours"],
  ] as const

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[72px] border-b border-line/70 bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1180px] items-center justify-between px-6 max-[600px]:px-4">
        <a className="font-display text-lg font-extrabold tracking-tight no-underline" href="#accueil" aria-label="Retour à l'accueil">Diarrassouba</a>
        <nav className="hidden gap-8 min-[901px]:flex" aria-label="Navigation principale">
          {links.map(([label, href]) => <a className="text-sm text-muted no-underline transition-colors hover:text-accent" key={href} href={href}>{label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-text px-4 text-[13px] font-semibold text-bg no-underline transition-colors hover:bg-accent max-[900px]:hidden" href="#contact">Me contacter</a>
          <button
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border-0 bg-surface min-[901px]:hidden"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span className="h-px w-4 bg-text" /><span className="h-px w-4 bg-text" />
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="absolute left-4 right-4 top-[72px] flex flex-col gap-1 rounded-xl bg-surface p-2 shadow-xl min-[901px]:hidden" id="mobile-menu" aria-label="Navigation mobile">
          {links.map(([label, href]) => (
            <a className="rounded-lg p-3 no-underline hover:text-accent" key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="rounded-lg p-3 no-underline hover:text-accent" href="#contact" onClick={() => setMenuOpen(false)}>Me contacter</a>
        </nav>
      )}
    </header>
  )
}
