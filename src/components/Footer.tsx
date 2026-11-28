export function Footer() {
  return (
    <footer className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-6 text-[13px] text-muted max-[600px]:h-16 max-[600px]:px-4">
      <span>Diarrassouba © {new Date().getFullYear()}</span>
      <a className="underline-offset-4 hover:text-accent" href="https://github.com/DiarraSiriki" target="_blank" rel="noreferrer">GitHub</a>
    </footer>
  )
}
