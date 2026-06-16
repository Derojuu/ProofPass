import Link from 'next/link'

export function FinalCTA() {
  return (
    <section className="cta-block">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(245,255,0,0.18), transparent 40%), radial-gradient(circle at 10% 90%, rgba(130,82,255,0.5), transparent 45%)',
        }}
      />
      <div className="cta-block__inner">
        <div>
          <h2 className="headline-m">
            Compliance that respects <span className="hero-accent">privacy</span>
          </h2>
          <p className="mt-3 max-w-lg text-[#d2c0ff]">
            Generate a zero-knowledge proof in your browser and verify it on Stellar in
            under a minute.
          </p>
        </div>
        <Link href="/prove" className="btn-yellow">
          Launch ProofPass
        </Link>
      </div>
    </section>
  )
}

export default FinalCTA
