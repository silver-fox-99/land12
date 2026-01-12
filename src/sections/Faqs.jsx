import { Accordion, AccordionItem } from '@heroui/react'

const items = [
  {
    title: 'What platforms do you support?',
    content: 'We support MT4, MT5, and our web portal for tracking and managing your portfolio.',
  },
  {
    title: 'How fast are withdrawals?',
    content: 'Withdrawals are processed within 24 hours on business days, with instant status updates in your portal.',
  },
  {
    title: 'Support hours?',
    content: 'Priority support is available 24/5 with escalation paths for high-volume accounts.',
  },
]

export function Faqs() {
  return (
    <section className="faqs" id="faqs">
      <div className="page__shell">
        <div className="faqs__tag">
          <span aria-hidden="true" className="tag__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M17.9166 10.0002C17.9166 14.3724 14.3722 17.9168 9.99998 17.9168C8.64323 17.9168 7.36615 17.5755 6.24998 16.9741C4.69312 16.1352 3.6455 16.9151 2.72158 17.055C2.58143 17.0762 2.44185 17.0253 2.34162 16.9252C2.18949 16.773 2.16053 16.5377 2.24456 16.3397C2.60719 15.485 2.94015 13.8653 2.48615 12.5002C2.22481 11.7143 2.08331 10.8737 2.08331 10.0002C2.08331 5.6279 5.62772 2.0835 9.99998 2.0835C14.3722 2.0835 17.9166 5.6279 17.9166 10.0002Z"
                stroke="#6B6B6B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M7.91669 7.91683C7.91669 6.76624 8.84944 5.8335 10 5.8335C11.1506 5.8335 12.0834 6.76624 12.0834 7.91683C12.0834 8.63091 11.7241 9.26108 11.1764 9.6365C10.6069 10.0267 10 10.5598 10 11.2502"
                stroke="#6B6B6B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M10 13.75H10.0075" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>FAQs</span>
        </div>
        <Accordion
          className="faqs__accordion"
          variant="bordered"
          showDivider={false}
          itemClasses={{
            base: 'faqs__item',
            title: 'faqs__question',
            indicator: 'faqs__indicator',
            content: 'faqs__content',
          }}
        >
          {items.map((item) => (
            <AccordionItem key={item.title} aria-label={item.title} title={item.title}>
              {item.content}
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
