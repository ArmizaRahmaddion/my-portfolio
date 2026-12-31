import type { Content } from '../content'

export function Proof({ t }: { t: Content }) {
  const p = t.proof
  return (
    <section className="on-light bg-cream py-24 md:py-32">
      <div className="wrap grid gap-x-8 gap-y-16 md:grid-cols-12">
        <h2 className="display text-[clamp(48px,7vw,112px)] md:col-span-12">{p.title}</h2>
        <div className="md:col-span-5">
          <h3 className="text-xl font-medium text-cobalt">{p.awards}</h3>
          <ul className="mt-6 grid gap-6">
            {p.awardList.map((a) => (
              <li key={a.name}>
                <p className="display text-[clamp(24px,2.4vw,34px)]">{a.name}</p>
                <p className="mt-1 text-soft">{a.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <h3 className="text-xl font-medium text-cobalt">{p.papers}</h3>
          <ul className="mt-6 grid gap-6">
            {p.paperList.map((a) => (
              <li key={a.name}>
                <p lang="en" className="text-xl leading-8">{a.name}</p>
                <p className="mt-1 text-soft">{a.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-ink/15 pt-12 md:col-span-12">
          <h3 className="text-xl font-medium text-cobalt">{p.certs}</h3>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {p.certList.map((c) => (
              <div key={c.issuer}>
                <h4 className="font-medium">{c.issuer}</h4>
                <ul className="mt-3 grid gap-2 text-soft">
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
