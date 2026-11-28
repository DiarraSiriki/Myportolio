import { profile } from "@/data/profile"

export function Contact() {
  return (
    <section className="mx-auto mb-[18px] flex min-h-[190px] max-w-[1180px] items-end justify-between gap-[30px] rounded-[18px] bg-blue-panel p-[30px] max-[600px]:mx-4 max-[600px]:mb-4 max-[600px]:min-h-[220px] max-[600px]:flex-col max-[600px]:items-start max-[600px]:justify-between max-[600px]:px-[22px] max-[600px]:py-[26px]" id="contact">
      <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">Contact</p><h2 className="m-0 max-w-[760px] font-display text-[clamp(36px,5vw,56px)] tracking-[-0.055em]">Tu peux m’écrire, même si ton projet en est encore au début.</h2></div>
      <a className="shrink-0 rounded-full bg-accent px-[18px] py-3 font-semibold text-[#181512] no-underline transition-colors hover:bg-[#d99a77]" href={`mailto:${profile.email}`}>M’écrire</a>
    </section>
  )
}
