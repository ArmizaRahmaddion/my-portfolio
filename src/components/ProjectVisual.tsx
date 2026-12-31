import type { Content, ProjectVisual as Kind } from '../content'
import { img } from '../lib/motion'

/** Setiap proyek diperlihatkan lewat tampilan aslinya, atau lewat hal yang dihitungnya */
export function ProjectVisual({ kind, t }: { kind: Kind; t: Content['visuals'] }) {
  if (kind === 'silanka')
    return (
      <div className="relative">
        <img src={img('silankaadmin')} alt={t.silankaAlt} width={946} height={452} loading="lazy" className="v-main w-full rounded-xl" />
        <img src={img('silanka')} alt={t.silankaHomeAlt} width={957} height={455} loading="lazy" className="v-side relative -mt-[8%] ml-auto w-[62%] rotate-3 rounded-lg" />
      </div>
    )
  if (kind === 'digipos')
    return (
      <div className="relative">
        <img src={img('digipos1')} alt={t.digiposAlt} width={1280} height={800} loading="lazy" className="v-main w-[88%] rounded-2xl border-8 border-ink bg-ink" />
        <img src={img('digipos2')} alt={t.digiposTableAlt} width={1280} height={800} loading="lazy" className="v-side relative -mt-[22%] ml-auto w-[58%] rotate-3 rounded-xl border-[6px] border-ink bg-ink" />
      </div>
    )
  if (kind === 'digiternak')
    return (
      <div className="flex items-start justify-center gap-4 md:gap-8">
        <img src={img('digiternak1')} alt={t.digiternakAlt} width={704} height={1434} loading="lazy" className="v-main h-auto w-[44%] max-w-[min(260px,32svh)] -rotate-3 rounded-[24px]" />
        <img src={img('digiternak2')} alt={t.digiternakFeedAlt} width={720} height={1450} loading="lazy" className="v-side mt-10 h-auto w-[44%] max-w-[min(260px,32svh)] rotate-3 rounded-[24px]" />
      </div>
    )
  if (kind === 'bikindigi')
    return (
      <div className="relative">
        <img src={img('bikindigi-depan')} alt={t.bikindigiHomeAlt} width={2160} height={1040} loading="lazy" className="v-main w-full rounded-xl" />
        <img src={img('bikindigi-crm')} alt={t.bikindigiAlt} width={1138} height={661} loading="lazy" className="v-side relative -mt-[8%] ml-auto w-[58%] rotate-3 rounded-lg" />
      </div>
    )
  if (kind === 'nusa') return <img src={img('nusa')} alt={t.nusaAlt} width={1440} height={695} loading="lazy" className="v-main w-full -rotate-2 rounded-xl" />
  if (kind === 'bumil')
    return (
      <ul className="flex items-end justify-center">
        {[
          [t.low, 'w-[26%] bg-lime'],
          [t.mid, 'w-[34%] -ml-[3%] bg-sun'],
          [t.high, 'w-[43%] -ml-[3%] bg-coral'],
        ].map(([label, cls]) => (
          <li key={label} className={`v-disc grid aspect-square place-items-center rounded-full ${cls}`}>
            <span className="display text-[clamp(16px,2.4vw,36px)]">{label}</span>
          </li>
        ))}
      </ul>
    )
  return (
    <div role="img" aria-label={t.phoneAlt} className="v-main mx-auto w-[min(60vw,248px)] rotate-3 rounded-[32px] bg-ink p-2">
      <div className="overflow-hidden rounded-3xl bg-white pb-4">
        <p className="px-4 py-4 font-medium">Asclepius</p>
        <div className="relative mx-3 aspect-square overflow-hidden rounded-xl bg-[#e9b797]">
          <div className="absolute left-[42%] top-[40%] h-[18%] w-[22%] rotate-12 rounded-[48%_52%_60%_40%] bg-[#6b3a2a]" />
          <div className="v-scan absolute inset-x-0 top-0 h-0.5 bg-white" />
          <div className="absolute inset-[24%] rounded-lg border-2 border-white" />
        </div>
        <div className="mx-3 mt-3 grid grid-cols-2 gap-2 text-center text-sm font-medium">
          <span className="rounded-lg bg-ink/8 py-2.5">{t.gallery}</span>
          <span className="rounded-lg bg-ink/8 py-2.5">{t.camera}</span>
          <span className="col-span-2 rounded-lg bg-cobalt py-2.5 text-white">{t.analyze}</span>
        </div>
      </div>
    </div>
  )
}
