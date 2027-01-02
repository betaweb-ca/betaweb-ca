import { SETUP_FEE } from '../lib/plans'

/** The setup price. Its condition is shown where people pay (/join and Stripe checkout) and in the terms. */
export function SetupPrice() {
  return (
    <>
      <span className="sr-only">Website setup fee of ${SETUP_FEE}, waived: $0</span>
      <span aria-hidden>
        Website setup <s className="opacity-55">${SETUP_FEE}</s> $0
      </span>
    </>
  )
}
