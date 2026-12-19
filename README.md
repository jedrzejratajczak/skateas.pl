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
| `pnpm lint` | Biome (lint i format) oraz `tsc` |
| `pnpm format` | poprawki Biome |
| `pnpm test` | testy `node:test` z katalogu `tests/` |
| `pnpm build` | statyczny eksport do `out/` |
| `pnpm check` | wszystko powyżej po kolei |

## Struktura

```
src/
  app/          strony, metadane, sitemap.ts, robots.ts
  components/
    layout/     menu i stopka
    ui/         klocki wielokrotnego użytku (przycisk, sekcja, tytuł, dialog, karuzela...)
    forms/      pola, hCaptcha, formularz kontaktowy, zapisy na zajęcia i obóz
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

- Netlify buduje `pnpm build` i publikuje `out/` (`netlify.toml`), obrazki skaluje Netlify Image CDN.
- Funkcja `/api/emails` potrzebuje zmiennych `HCAPTCHA_SECRET` i `RESEND_API_KEY`.
- Zależności instaluje pnpm z politykami supply chain (`pnpm-workspace.yaml`): wydania starsze niż 7 dni, bez skryptów instalacyjnych, kontrola atestacji.
