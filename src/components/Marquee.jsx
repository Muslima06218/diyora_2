export default function Marquee() {
  const line = (
    <span className="flex items-center gap-10 font-han text-[1.05rem] tracking-wide">
      라면 <span className="text-orange-brand">RAMEN</span> · 김치 KIMCHI · 짜장 JJAJANG · 스낵 SNACKS · 음료 DRINKS · 신라면 SHIN · 삼양 SAMYANG ·
    </span>
  )
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-ink py-[13px] text-cream" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {line}
        {line}
      </div>
    </div>
  )
}
