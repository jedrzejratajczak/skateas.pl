import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { locations } from '@/content/locations';

export function Locations() {
  return (
    <ul className="m-auto flex w-full max-w-[1000px] flex-wrap justify-center gap-4">
      {locations.map(location => (
        <li
          key={location.name}
          className="flex w-[200px] min-w-[200px] flex-col items-center justify-center gap-3 rounded-[20px] bg-surface-raised py-10 font-roboto text-xs text-white sm:text-base md:w-[250px] xl:w-[350px] xl:gap-5 xl:text-xl"
        >
          <Image
            alt=""
            src="/home/icons/location.svg"
            width={28}
            height={28}
            unoptimized
            className="mb-2 md:scale-[1.2] xl:scale-[1.5]"
          />
          <p>{location.name}</p>
          <Button href={location.mapUrl} tone="mint" arrow>
            Zobacz na mapie
            <span className="sr-only">: {location.name}</span>
          </Button>
        </li>
      ))}
    </ul>
  );
}
