import ArticlePage from '../components/ArticlePage'
import { FaqList } from '../components/FAQ'
import Keeps from '../components/Keeps'
import { SmartLink } from '../components/ui'
import { faqs } from '../content/faqs'
import { DRAFTS, whatsappLink } from '../lib/site'

export default function Questions() {
  return (
    <ArticlePage
      title="Questions and straight answers"
      intro={
        <>
          Prices, cancelling, ownership and how it all works. Can’t find yours?{' '}
          <SmartLink href={whatsappLink(DRAFTS.general)} external className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
            Message us on WhatsApp
          </SmartLink>
          .
        </>
      }
      after={<Keeps />}
    >
      <div className="max-w-[860px]">
        <FaqList items={faqs} />
      </div>
    </ArticlePage>
  )
}
