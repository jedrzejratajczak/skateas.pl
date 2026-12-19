import type { Item } from './lessons';

export const trips = {
  title: 'Wyjazdy',
  subtitle: 'jednodniowe',
  lead: 'Jednodniowe wypady na skateparki w innych miastach, np. do Rawicza, Leszna i Opola. Nowe przeszkody, nowe miejsca i dzień w gronie ludzi, którzy kochają deskę.',
  audience:
    'Wyjazdy są otwarte dla każdego, kto chce aktywnie spędzić dzień, zobaczyć ciekawe miejsca w Polsce i pojeździć na różnych skateparkach.',
  details: [
    {
      title: 'Terminy',
      text: 'Terminy wyjazdów ogłaszamy na Facebooku i Instagramie. Obserwuj nas, żeby nie przegapić najbliższego.'
    },
    {
      title: 'Cena',
      text: 'Cena zależy od miejsca. Napisz, który wyjazd Cię interesuje, a podamy szczegóły.'
    },
    {
      title: 'Zapisy',
      text: 'Miejsce zarezerwujesz najszybciej przez WhatsApp. Zgodę na wycieczkę pobierzesz poniżej.'
    }
  ] satisfies Item[]
};

export const workshops = {
  title: 'Warsztaty',
  subtitle: 'deskorolkowe',
  lead: 'Warsztaty dla grup 10-15 osób: dla szkół, kolonii, eventów i na urodziny. Program dopasowujemy do wieku i poziomu uczestników, jednorazowo albo w kilku terminach.',
  provisions: [
    {
      title: 'Kompletny sprzęt',
      text: 'Deskorolki, kaski i ochraniacze dla wszystkich uczestników.'
    },
    {
      title: 'Opieka instruktorów',
      text: 'Zajęcia prowadzą wykwalifikowani instruktorzy.'
    },
    {
      title: 'Program pod grupę',
      text: 'Trening dopasowany do początkujących i bardziej zaawansowanych.'
    },
    {
      title: 'Przeszkody',
      text: 'Zapewniamy przeszkody, żeby nauka i zabawa były ciekawsze.'
    }
  ] satisfies Item[],
  birthday:
    'Warsztaty sprawdzą się też jako atrakcja na urodziny. Dodatkowe atrakcje ustalamy indywidualnie.',
  inquiry:
    'Napisz, ile osób weźmie udział, w jakim są wieku, jakie terminy Wam pasują i czy potrzebujesz przeszkód albo konkretnej lokalizacji. Przygotujemy ofertę.'
};

export const cooperationPage = {
  title: 'Współpraca',
  subtitle: 'dla organizacji',
  lead: 'Zapraszamy do współpracy miasta, fundacje, stowarzyszenia i inne organizacje, zwłaszcza w okresie wakacyjnym. Razem przygotujemy warsztaty, zajęcia i eventy skateboardowe, które zachęcają dzieci i młodzież do ruchu.',
  formats: [
    {
      title: 'Warsztaty',
      text: 'Jednorazowe albo cykliczne, dla grup dzieci i młodzieży.'
    },
    {
      title: 'Zajęcia',
      text: 'Regularne zajęcia z jazdy na deskorolce przez cały okres wakacyjny.'
    },
    {
      title: 'Eventy i pokazy',
      text: 'Eventy skateboardowe z pokazami jazdy na deskorolce.'
    }
  ] satisfies Item[]
};
