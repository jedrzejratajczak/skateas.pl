import { ContactSection } from '@/components/sections/contact-section';
import { Section } from '@/components/ui/section';
import { Title } from '@/components/ui/title';
import { pricingCards, pricingNotes } from '@/content/pricing';
import { cn } from '@/lib/cn';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  path: '/oferta/cennik',
  title:
    'Cennik zajęć z deskorolki dla dzieci Wrocław | Akademia Skateboardingu',
  description:
    'Cennik zajęć z deskorolki dla dzieci we Wrocławiu. Zajęcia indywidualne i grupowe, nauka jazdy na deskorolce. Sprawdź ceny i zapisz dziecko!',
  keywords:
    'cennik zajęcia deskorolka, cena nauka jazdy deskorolka, zajęcia z deskorolki dla dzieci Wrocław, szkoła deskorolki cennik'
});

export default function PricingPage() {
  return (
    <>
      <Section className="mb-10 flex flex-col gap-8">
        <Title
          level="h1"
          title="Cennik zajęć"
          titleClassName="text-brand-yellow"
        />
        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pricingCards.map(card => (
            <li
              key={card.title}
              className={cn(
                'flex flex-col justify-between rounded-[20px] border-2 bg-surface-raised p-6 text-center',
                card.tone === 'mint' && 'border-brand-mint',
                card.tone === 'yellow' && 'border-brand-yellow',
                card.tone === 'lilac' && 'border-brand-lilac',
                card.tone === 'blue' && 'border-brand-blue',
                card.wide && 'md:col-span-2 lg:col-span-1'
              )}
            >
              <h2 className="mb-4 font-poetsen-one text-xl text-brand-yellow md:text-3xl">
                {card.title}
              </h2>
              {card.pricePoints.map(point => (
                <div
                  key={`${point.description}-${point.price}`}
                  className="mb-4 font-roboto text-white"
                >
                  {point.description && (
                    <p className="mb-2 text-sm md:text-base">
                      {point.description}
                    </p>
                  )}
                  <p className="text-xl font-bold text-brand-lilac md:text-2xl">
                    {point.price}
                  </p>
                </div>
              ))}
              <ul className="space-y-2 text-left font-roboto text-xs text-white md:text-sm">
                {card.features.map(feature => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>
      <Section className="mb-10 flex flex-col gap-6">
        <Title title="Dodatkowe informacje" titleClassName="text-brand-blue" />
        <div className="space-y-4 font-roboto text-xs text-white sm:text-base xl:text-lg">
          {pricingNotes.map(note => (
            <div
              key={note.title}
              className="rounded-[15px] bg-surface-raised p-4"
            >
              <h3
                className={cn(
                  'mb-2 font-bold',
                  note.tone === 'yellow' && 'text-brand-yellow',
                  note.tone === 'mint' && 'text-brand-mint',
                  note.tone === 'lilac' && 'text-brand-lilac',
                  note.tone === 'blue' && 'text-brand-blue'
                )}
              >
                {note.title}
              </h3>
              <p>{note.text}</p>
            </div>
          ))}
        </div>
      </Section>
      <ContactSection />
    </>
  );
}
