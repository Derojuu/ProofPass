'use client'

import { useState } from 'react'

const FAQS = [
  {
    q: 'Does ProofPass ever see my personal data?',
    a: 'No. The zero-knowledge proof is generated entirely in your browser. Your birthdate, ID number and documents never leave your device — only a compact cryptographic proof is sent on-chain.',
  },
  {
    q: 'What exactly is verified on Stellar?',
    a: 'A Soroban smart contract receives the proof and checks it against the circuit, then records a verification pass for your wallet address. The data behind the claim is never part of the transaction.',
  },
  {
    q: 'Why is this relevant for Africa?',
    a: 'Many African markets are onboarding millions to mobile money and cross-border payments under strict KYC/AML rules, often without strong data-protection infrastructure. ProofPass lets providers satisfy compliance while users keep custody of their data.',
  },
  {
    q: 'Which zero-knowledge stack do you use?',
    a: 'Noir expresses the circuit (e.g. age ≥ threshold) and generates UltraHonk proofs client-side. Stellar’s BN254 and Poseidon host functions, added in Protocol 25/26, make verifying those proofs on-chain efficient.',
  },
  {
    q: 'Do I need to install an app?',
    a: 'No. ProofPass runs in the browser and works on low-end mobile devices. You only need a Freighter wallet to hold your on-chain compliance pass.',
  },
  {
    q: 'Is this production-ready?',
    a: 'ProofPass is a hackathon project demonstrating an end-to-end private compliance flow on Stellar. The README is explicit about which parts are live on testnet and which are simulated for the demo.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="faq-section">
      <div className="faq-section__inner">
        <div>
          <span className="text-title">Questions</span>
          <h2 className="headline-l" style={{ marginTop: 12 }}>
            Have questions?
          </h2>
          <p className="headline-sub" style={{ marginTop: 12 }}>
            How privacy and compliance coexist in ProofPass — answered in one place.
          </p>
        </div>

        <div className="faq-list">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={item.q} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className="faq-toggle" aria-hidden>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <div className="faq-answer" hidden={!isOpen}>
                  <p>{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FAQ
