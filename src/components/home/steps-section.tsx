import { SkateboardIcon } from '@/components/ui/icons';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { TornEdge } from '@/components/ui/torn-edge';
import { anchors } from '@/content/anchors';
import { steps } from '@/content/home';

export function StepsSection() {
  return (
    <div
      data-surface="light"
      data-fx="steps"
      className="relative my-6 bg-paper text-ink"
    >
      <TornEdge side="top" className="text-paper" />
      <Section id={anchors.steps} className="flex flex-col gap-8 lg:gap-10">
        <SectionHeading title="Jak zacząć" subtitle="w 3 krokach" onLight />
        <div className="relative hidden h-5 overflow-x-clip md:block">
          <div className="absolute inset-x-0 bottom-0.5 border-t-2 border-dashed border-ink/25" />
          <div data-fx="board" className="absolute inset-x-0 bottom-0">
            <SkateboardIcon className="w-12 text-ink" />
          </div>
        </div>
        <ol className="grid gap-5 md:-mt-4 md:grid-cols-3 lg:gap-7">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-3 rounded-card border-2 border-ink bg-paper-card p-6 shadow-hard md:nth-[1]:-rotate-[0.75deg] md:nth-[2]:rotate-[0.5deg] md:nth-[3]:-rotate-[0.5deg] lg:p-7"
            >
              <span
                aria-hidden="true"
                data-fx="number"
                className="-mt-2 font-display text-[4rem] leading-none text-transparent [-webkit-text-stroke:2px_var(--color-ink)]"
              >
                {index + 1}
              </span>
              <span
                aria-hidden="true"
                data-fx="bar"
                className="h-1 w-12 origin-left rounded-full bg-brand-yellow-strong md:hidden"
              />
              <h3 className="font-display text-card">{step.title}</h3>
              <p className="text-body text-ink-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <TornEdge side="bottom" className="text-paper" />
    </div>
  );
}
