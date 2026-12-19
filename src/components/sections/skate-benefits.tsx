import { skateboardingBenefits } from '@/content/benefits';

export function SkateBenefits() {
  return (
    <>
      <h3 className="mt-8 mb-4 font-bold">
        Dlaczego warto jeździć na deskorolce?
      </h3>
      <ol className="flex flex-col gap-4">
        {skateboardingBenefits.map((benefit, index) => (
          <li key={benefit.title}>
            <p className="mb-2 font-bold">
              {index + 1}. {benefit.title}
            </p>
            <p>{benefit.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
