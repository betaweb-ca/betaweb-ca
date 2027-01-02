import { Link } from 'react-router'
import { SETUP_FEE } from '../lib/plans'

/** The setup price. Show SetupNote near it: the offer's condition is in the terms and in the checkout agreement. */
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

export function SetupNote() {
  return (
    <>
      Month to month, plus tax.{' '}
      <Link to="/terms" className="underline decoration-current/40 underline-offset-4 hover:decoration-current">
        Terms apply
      </Link>
    </>
  )
}
