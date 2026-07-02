import { Reveal } from '../useReveal.jsx'

export default function SectionHead({ kicker, title, desc }) {
  return (
    <Reveal className="mx-auto mb-[50px] max-w-[640px] text-center">
      <span className="mb-1 block font-han text-[1.4rem] text-orange-deep">{kicker}</span>
      <h2 className="font-han text-[clamp(2rem,4.4vw,3rem)] leading-[1.05] text-ink">{title}</h2>
      {desc && <p className="mt-3.5 text-[1.05rem] font-medium text-ink-soft">{desc}</p>}
    </Reveal>
  )
}
