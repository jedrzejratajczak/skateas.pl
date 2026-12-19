# Akademia Skateboardingu

Strona [skateas.pl](https://skateas.pl): statyczny eksport Next.js na Netlify plus jedna funkcja do formularzy.

## Uruchomienie

Wymaga Node 24+ i pnpm 12 (wersja w `packageManager`).

```
pnpm install
pnpm dev
```

| Polecenie | Co robi |
|---|---|
| `pnpm lint` | Biome (lint i format), typy tras Next (`next typegen`) i `tsc` |
| `pnpm format` | poprawki Biome |
| `pnpm test` | testy `node:test` z katalogu `tests/`; testy z `tests/build/` sprawdzają `out/` i bez buildu są pomijane |
| `pnpm build` | statyczny eksport do `out/` |
| `pnpm check` | lint, build i testy po kolei |

## Struktura

```
src/
  app/          strony, metadane, sitemap.ts, robots.ts
  components/
    layout/     menu i stopka
    ui/         klocki wielokrotnego użytku (przycisk, sekcja, tytuł, dialog, karuzela...)
    forms/      pola, hCaptcha, formularz kontaktowy, zapisy na zajęcia
    sections/   sekcje wspólne dla wielu stron
    home/       sekcje strony głównej
  content/      treści i dane (nawigacja, cennik, FAQ, zdjęcia, lokalizacje...)
  lib/          logika bez Reacta: walidacja, szablony maili, loader obrazków
  styles/       globals.css z tokenami kolorów marki
netlify/functions/emails.mts   wysyłka formularzy (hCaptcha + Resend)
tests/          testy, struktura odpowiada src/ i netlify/
```

Treści zmienia się w `src/content/`. Schematy formularzy w `src/lib/forms/schemas.ts` są wspólne dla przeglądarki i funkcji, więc walidacja jest zawsze taka sama po obu stronach.

## Produkcja

- Netlify uruchamia `pnpm check` i publikuje `out/`; nagłówki bezpieczeństwa, cache i przekierowania są w `netlify.toml`, obrazki skaluje Netlify Image CDN.
- Funkcja `/api/emails` potrzebuje zmiennych `HCAPTCHA_SECRET` i `RESEND_API_KEY`.
- Zależności instaluje pnpm z politykami supply chain (`pnpm-workspace.yaml`): tylko wydania starsze niż 7 dni (wyjątki w `minimumReleaseAgeExclude`), bez skryptów instalacyjnych, kontrola atestacji.
