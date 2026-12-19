import { site } from './site';

export type PrivacyBlock =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'purpose'; title: string; basis: string; retention: string };

export type PrivacySection = {
  id: string;
  title: string;
  blocks: PrivacyBlock[];
};

export const privacyUpdated = '20 grudnia 2026 r.';

export const privacyIntro =
  'Ta polityka wyjaśnia, jakie dane osobowe przetwarzamy w związku z korzystaniem ze strony skateas.pl i z kontaktem w sprawie zajęć, po co to robimy i jakie masz prawa. Opiera się na RODO (rozporządzeniu Parlamentu Europejskiego i Rady (UE) 2016/679 z 27 kwietnia 2016 r.), ustawie z 10 maja 2018 r. o ochronie danych osobowych, ustawie z 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną oraz ustawie z 12 lipca 2024 r. Prawo komunikacji elektronicznej (Dz.U. 2024 poz. 1221).';

export const privacySections: PrivacySection[] = [
  {
    id: 'administrator',
    title: 'Administrator danych',
    blocks: [
      {
        type: 'list',
        items: [
          'Akademia Skateboardingu Adam Szulc',
          'ul. Lubuska 58/5, 53-514 Wrocław',
          'NIP 6991968199',
          `E-mail: ${site.email}`
        ]
      },
      {
        type: 'p',
        text: 'Administrator nie wyznaczył inspektora ochrony danych. We wszystkich sprawach dotyczących danych osobowych możesz napisać na powyższy adres e-mail albo wysłać list na adres siedziby.'
      }
    ]
  },
  {
    id: 'zakres-danych',
    title: 'Jakie dane zbieramy i skąd je mamy',
    blocks: [
      {
        type: 'p',
        text: 'Dane przekazujesz nam sam, gdy korzystasz z formularzy na stronie albo kontaktujesz się z nami e-mailem, telefonicznie lub przez WhatsApp:'
      },
      {
        type: 'list',
        items: [
          'Formularz zapisu na zajęcia: imię i nazwisko rodzica lub opiekuna, adres e-mail, numer telefonu, imię i nazwisko dziecka, wiek dziecka, opis jego umiejętności na deskorolce, rodzaj zajęć (grupowe lub indywidualne) i opcjonalna wiadomość.',
          'Formularz kontaktowy (także na stronach wyjazdów, warsztatów i współpracy): imię i nazwisko, adres e-mail i treść wiadomości, w tym dane organizacji, terminy czy miejsce, jeśli je podasz.',
          'Kontakt bezpośredni (e-mail, telefon, WhatsApp): dane kontaktowe i treść korespondencji.',
          'Dane techniczne: serwer hostingowy zapisuje standardowe logi zapytań (m.in. adres IP, czas, adres podstrony i informacje o przeglądarce), a przy wysyłce formularza adres IP służy do ograniczenia liczby zgłoszeń, co chroni formularze przed spamem.'
        ]
      },
      {
        type: 'p',
        text: 'Dokumenty papierowe (regulamin, zgoda rodzica na udział w zajęciach wraz z oświadczeniem o stanie zdrowia, numerem PESEL i zgodą na wizerunek oraz zgoda na wycieczkę) nie są zbierane przez stronę. Przekazujesz je instruktorowi w formie papierowej na zasadach opisanych w tych dokumentach.'
      }
    ]
  },
  {
    id: 'cele-i-podstawy',
    title: 'Cele, podstawy prawne i czas przechowywania',
    blocks: [
      {
        type: 'purpose',
        title:
          'Zapisy na zajęcia oraz przygotowanie oferty warsztatów, wyjazdów i współpracy',
        basis:
          'art. 6 ust. 1 lit. b RODO: działania na Twoje żądanie przed zawarciem umowy oraz zawarcie i wykonanie umowy o zajęcia lub wydarzenie, a po zawarciu umowy także art. 6 ust. 1 lit. c RODO: wypełnienie obowiązków podatkowych i księgowych.',
        retention:
          'Przez czas ustalania zapisu lub oferty, a po zawarciu umowy przez czas jej trwania. Dokumenty rozliczeniowe przechowujemy przez okres wymagany przepisami podatkowymi, czyli 5 lat od końca roku kalendarzowego, w którym upłynął termin płatności podatku.'
      },
      {
        type: 'purpose',
        title:
          'Odpowiedzi na pytania z formularza, e-maila, telefonu lub WhatsAppa',
        basis:
          'art. 6 ust. 1 lit. f RODO: nasz prawnie uzasadniony interes polegający na prowadzeniu korespondencji i udzielaniu informacji o zajęciach, albo art. 6 ust. 1 lit. b RODO, gdy pytanie dotyczy zawarcia umowy.',
        retention:
          'Przez czas potrzebny do udzielenia odpowiedzi i prowadzenia rozmowy, a potem tak długo, jak mogą pojawić się dalsze pytania lub roszczenia związane z tą korespondencją.'
      },
      {
        type: 'purpose',
        title: 'Ustalenie, dochodzenie lub obrona przed roszczeniami',
        basis:
          'art. 6 ust. 1 lit. f RODO: prawnie uzasadniony interes administratora.',
        retention:
          'Do upływu terminów przedawnienia roszczeń z Kodeksu cywilnego (co do zasady 6 lat, a dla roszczeń związanych z działalnością gospodarczą 3 lata, z końcem roku kalendarzowego).'
      },
      {
        type: 'purpose',
        title: 'Bezpieczeństwo strony i ochrona formularzy przed spamem',
        basis:
          'art. 6 ust. 1 lit. f RODO: prawnie uzasadniony interes polegający na ochronie strony przed nadużyciami i zapewnieniu jej prawidłowego działania.',
        retention:
          'Zgodnie z czasem przechowywania logów technicznych przez dostawców: logi wysyłki wiadomości w Resend do 30 dni, logi serwera i limity zgłoszeń w Netlify krótkoterminowo.'
      }
    ]
  },
  {
    id: 'dzieci',
    title: 'Dane dzieci',
    blocks: [
      {
        type: 'p',
        text: 'Zajęcia prowadzimy przede wszystkim dla dzieci i młodzieży. Formularz zapisu wypełnia rodzic lub opiekun prawny. Dane dziecka z formularza (imię i nazwisko, wiek i opis umiejętności) wykorzystujemy wyłącznie po to, aby dopasować grupę lub program lekcji i umówić zajęcia. Przez stronę nie zbieramy informacji o stanie zdrowia ani innych danych szczególnych kategorii. Zgoda na zdjęcia i nagrania z zajęć jest częścią papierowej zgody rodzica.'
      }
    ]
  },
  {
    id: 'odbiorcy',
    title: 'Komu przekazujemy dane',
    blocks: [
      {
        type: 'p',
        text: 'Nie sprzedajemy danych i nie przekazujemy ich firmom marketingowym. Korzystamy z dostawców usług technicznych, bez których strona i formularze nie mogłyby działać:'
      },
      {
        type: 'list',
        items: [
          'Netlify, Inc. (USA): hosting strony, dostarczanie zdjęć i funkcja serwerowa obsługująca formularze.',
          'Intuition Machines, Inc. (USA), dostawca hCaptcha: zabezpieczenie formularzy przed spamem i botami.',
          'Resend, Inc. (USA): techniczna wysyłka wiadomości z formularzy na naszą skrzynkę e-mail.',
          `Google (Google Ireland Limited i Google LLC): poczta Gmail pod adresem ${site.email}, na który trafiają zgłoszenia i korespondencja.`,
          'Meta Platforms Ireland Limited i Meta Platforms, Inc.: tylko wtedy, gdy sam zdecydujesz się napisać do nas przez WhatsApp.'
        ]
      },
      {
        type: 'p',
        text: 'Dane mogą też otrzymać organy uprawnione na podstawie przepisów prawa, na przykład organy podatkowe.'
      }
    ]
  },
  {
    id: 'transfer-poza-eog',
    title: 'Przekazywanie danych poza Europejski Obszar Gospodarczy',
    blocks: [
      {
        type: 'p',
        text: `Wymienieni dostawcy mają siedziby w Stanach Zjednoczonych lub korzystają z infrastruktury poza EOG, dlatego dane mogą być przekazywane do USA. Odbywa się to na podstawie decyzji wykonawczej Komisji Europejskiej z 10 lipca 2023 r. stwierdzającej odpowiedni stopień ochrony w ramach EU-US Data Privacy Framework, w którym uczestniczą ci dostawcy, a także standardowych klauzul umownych zatwierdzonych przez Komisję Europejską. Udział dostawców w programie można sprawdzić na stronie dataprivacyframework.gov, a kopię stosowanych zabezpieczeń, w tym standardowych klauzul umownych, otrzymasz, pisząc na ${site.email}.`
      }
    ]
  },
  {
    id: 'cookies',
    title: 'Pliki cookies i zabezpieczenie formularzy',
    blocks: [
      {
        type: 'p',
        text: 'Strona nie używa narzędzi analitycznych, pikseli reklamowych, marketingowych plików cookies ani własnych plików cookies. Czcionki ładujemy z naszego serwera, bez połączeń z Google Fonts.'
      },
      {
        type: 'p',
        text: 'Pliki cookies zapisuje jedynie zabezpieczenie hCaptcha, które ładuje się dopiero wtedy, gdy formularz pojawia się na ekranie. hCaptcha używa technicznych, niezbędnych plików cookies (m.in. hmt_id, hc_accessibility, __cf_bm), które pozwalają odróżnić człowieka od bota.'
      },
      {
        type: 'p',
        text: 'Zgodnie z art. 399 ustawy Prawo komunikacji elektronicznej przechowywanie informacji niezbędnych do świadczenia usługi, o którą prosisz (bezpiecznego wysłania formularza), nie wymaga zgody. Obsługę cookies możesz ograniczyć w ustawieniach przeglądarki, ale może to uniemożliwić wysłanie formularza.'
      }
    ]
  },
  {
    id: 'linki-zewnetrzne',
    title: 'Linki do serwisów zewnętrznych',
    blocks: [
      {
        type: 'p',
        text: 'Na stronie są linki do naszych profili na Facebooku i Instagramie, do lokalizacji w Mapach Google oraz do WhatsAppa. Po kliknięciu przechodzisz do serwisu lub aplikacji, w których obowiązują zasady prywatności ich dostawców (Meta albo Google).'
      }
    ]
  },
  {
    id: 'prawa',
    title: 'Twoje prawa',
    blocks: [
      {
        type: 'p',
        text: 'Na zasadach określonych w RODO masz prawo do:'
      },
      {
        type: 'list',
        items: [
          'dostępu do swoich danych i otrzymania ich kopii (art. 15),',
          'sprostowania danych nieprawidłowych lub niekompletnych (art. 16),',
          'usunięcia danych, gdy nie są już potrzebne lub ustała podstawa ich przetwarzania (art. 17),',
          'ograniczenia przetwarzania (art. 18),',
          'przenoszenia danych przetwarzanych automatycznie na podstawie umowy (art. 20),',
          'sprzeciwu wobec przetwarzania opartego na naszym prawnie uzasadnionym interesie, z przyczyn związanych z Twoją szczególną sytuacją (art. 21).'
        ]
      },
      {
        type: 'p',
        text: `Aby skorzystać z tych praw, napisz na ${site.email}. Masz też prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl), jeśli uważasz, że przetwarzamy Twoje dane niezgodnie z prawem.`
      }
    ]
  },
  {
    id: 'dobrowolnosc',
    title: 'Dobrowolność podania danych i brak profilowania',
    blocks: [
      {
        type: 'p',
        text: 'Podanie danych w formularzach jest dobrowolne, ale bez nich nie odpowiemy na wiadomość, nie przygotujemy oferty ani nie skontaktujemy się w sprawie zapisu. Nie podejmujemy decyzji w sposób wyłącznie zautomatyzowany i nie profilujemy w rozumieniu art. 22 RODO.'
      }
    ]
  },
  {
    id: 'zmiany',
    title: 'Zmiany polityki prywatności',
    blocks: [
      {
        type: 'p',
        text: 'Polityka może się zmieniać razem ze zmianami na stronie lub w przepisach. Aktualna wersja z datą ostatniej aktualizacji jest zawsze dostępna pod adresem skateas.pl/polityka-prywatnosci.'
      }
    ]
  }
];
