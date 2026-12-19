export type Item = { title: string; text: string };

export type LessonPage = {
  title: string;
  subtitle: string;
  lead: string;
  audienceTitle: string;
  audienceSubtitle: string;
  audience: Item[];
  benefits: Item[];
  termsTitle: string;
  terms: string;
  signupLabel: string;
};

export const groupLessons: LessonPage = {
  title: 'Zajęcia',
  subtitle: 'grupowe',
  lead: 'Regularne zajęcia w grupie rówieśników pod okiem instruktora. Dzieci uczą się jazdy krok po kroku, a przy okazji współpracy i nowych znajomości.',
  audienceTitle: 'Grupa',
  audienceSubtitle: 'na każdym poziomie',
  audience: [
    {
      title: 'Podstawowa',
      text: 'Dla dzieci, które dopiero zaczynają: od stania na desce po płynną jazdę do przodu.'
    },
    {
      title: 'Średnio zaawansowana',
      text: 'Dla tych, którzy pewnie stoją na desce, odpychają się, skręcają i może znają pierwsze triki.'
    },
    {
      title: 'Zaawansowana',
      text: 'Dla jeżdżących pewnie i znających kilka trików: doskonalenie techniki i trudniejsze triki.'
    }
  ],
  benefits: [
    {
      title: 'Sprawność i równowaga',
      text: 'Jazda na desce poprawia koordynację, równowagę i ogólną sprawność.'
    },
    {
      title: 'Pewność siebie',
      text: 'Każdy opanowany trik i pokonana przeszkoda dodaje odwagi, także poza deską.'
    },
    {
      title: 'Cierpliwość',
      text: 'Postępy wymagają czasu, więc dzieci uczą się systematyczności i niepoddawania się.'
    },
    {
      title: 'Nowe znajomości',
      text: 'W grupie łatwo o przyjaźnie, współpracę i szacunek dla innych.'
    }
  ],
  termsTitle: 'Terminy',
  terms:
    'Terminy zajęć grupowych ustalamy na bieżąco, tak żeby pasowały uczestnikom. Zapisz dziecko przez formularz albo napisz na WhatsApp, a skontaktujemy się z Tobą i ustalimy szczegóły.',
  signupLabel: 'Zapisz na zajęcia grupowe'
};

export const individualLessons: LessonPage = {
  title: 'Zajęcia',
  subtitle: 'indywidualne',
  lead: 'Lekcje jeden na jeden z pełną uwagą instruktora i programem dopasowanym do umiejętności. Dla dzieci i dorosłych: początkujących i tych, którzy chcą szybciej szlifować technikę i triki.',
  audienceTitle: 'Dla kogo',
  audienceSubtitle: 'są lekcje',
  audience: [
    {
      title: 'Początkujący',
      text: 'Pierwsze kroki na desce w spokojnym tempie, bez presji grupy.'
    },
    {
      title: 'Zaawansowani',
      text: 'Praca nad konkretną techniką i wybranymi trikami.'
    },
    {
      title: 'W 2-3 osoby',
      text: 'Lekcja dla 2-3 osób kosztuje 100 zł od osoby.'
    }
  ],
  benefits: [
    {
      title: 'Szybsze postępy',
      text: 'Pełna uwaga instruktora przez całą lekcję, więc postępy przychodzą szybciej.'
    },
    {
      title: 'Program pod cel',
      text: 'Plan lekcji dopasowany do poziomu i tego, czego uczestnik chce się nauczyć.'
    },
    {
      title: 'Elastyczne terminy',
      text: 'Termin ustalamy tak, żeby pasował do Waszego grafiku.'
    },
    {
      title: 'Pewność siebie',
      text: 'Każdy opanowany trik dodaje odwagi, na desce i poza nią.'
    }
  ],
  termsTitle: 'Terminy',
  terms:
    'Terminy zajęć indywidualnych ustalamy elastycznie, pod Twój grafik. W zgłoszeniu podaj dni, które Wam pasują, a dopasujemy termin.',
  signupLabel: 'Zapisz na zajęcia indywidualne'
};

export const locationsNote =
  'Lokalizację najbliższych zajęć przekażemy telefonicznie z wyprzedzeniem.';
