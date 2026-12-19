import type { Tone } from '../lib/tone';

export type Question = { title: string; answer: string; tone: Tone };

export const questions: Question[] = [
  {
    title: 'Czy skateboarding jest bezpieczny?',
    answer:
      'Tak, dbamy o bezpieczeństwo! Każdy uczestnik ma obowiązek noszenia kasku oraz ochraniaczy na kolana i łokcie, a instruktorzy pilnują, by wszystko odbywało się w kontrolowanych warunkach. Bezpieczeństwo jest dla nas priorytetem, więc możesz być spokojny! Już na początku przygody uczymy się kontrolowanych upadków.',
    tone: 'blue'
  },
  {
    title: 'Nigdy nie jeździłem(-am) na desce – dam radę?',
    answer:
      'Oczywiście! Zajęcia są dostosowane do poziomu każdej osoby, również tych, które dopiero zaczynają. Instruktorzy prowadzą krok po kroku, więc nauczysz się w swoim tempie, bez presji.',
    tone: 'lilac'
  },
  {
    title: 'Ile zajmie nauka podstawowych trików?',
    answer:
      'To zależy od tego, jak często będziesz trenować i ile czasu chcesz poświęcić. Zwykle po kilku tygodniach można poczuć się pewniej na desce i zaczynają wychodzić pierwsze triki.',
    tone: 'yellow'
  },
  {
    title: 'Czy muszę mieć własną deskorolkę i sprzęt?',
    answer:
      'Nie, nie musisz. Mamy deskorolki i ochraniacze dla tych, którzy dopiero zaczynają lub jeszcze nie mają własnego sprzętu. Ale jeśli masz swoją deskorolkę – śmiało, możesz ją zabrać na zajęcia!',
    tone: 'mint'
  }
];
