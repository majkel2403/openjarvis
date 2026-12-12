# OpenJarvis

OpenJarvis to lokalna aplikacja desktopowa do pracy z trwałymi zespołami agentów AI.
Powstała jako fork [OpenBot](https://github.com/nightly-labs/openbot) i jest rozwijana
niezależnie: własna nazwa, ikona, kolory i domyślny język polski.

- **Wersja:** 1.0.1
- **Platforma:** Windows 10/11 x64 (źródła pozwalają też budować na macOS i Linux)
- **Licencja:** PolyForm Noncommercial 1.0.0 (odziedziczona po OpenBot, szczegóły w `LICENSE`)
- **Język domyślny:** polski

## Co potrafi

- Trwali agenci z własnym folderem, instrukcjami, modelem i historią rozmów.
- Zespół agentów: wiadomości między agentami, kanały, delegowanie zadań i wspólna historia.
- Wbudowana przeglądarka, której agenci używają jak zwykłej przeglądarki.
- Sterowanie komputerem (Computer Use): mysz, klawiatura, zrzuty ekranu.
- Kolejki wiadomości, przenoszenie plików, rutyny i webhooki.
- Wspólna baza danych, tabele, wykresy i dashboard.
- Publikowanie prostych stron, zakupy i logowanie przez sejf (hasła, karty, 2FA).
- Praca lokalna: dane zostają na komputerze, chmura jest opcjonalna.

## Szybki start (Windows)

Wymagania: [Bun](https://bun.sh), Node.js 22+ i Git.

```powershell
git clone https://github.com/majkel2403/openjarvis.git openjarvis
cd openjarvis
bun install
```

Uruchomienie w trybie deweloperskim:

```powershell
bun run dev
```

Zbudowanie aplikacji przenośnej:

```powershell
bun run package:win
```

Wynik: `dist\win-unpacked\OpenJarvis.exe`.

Zbudowanie instalatora NSIS:

```powershell
bun run dist:win
```

Wynik: `dist\OpenJarvis-1.0.1-x64.exe`.

Podpisany build (certyfikat `build\signing\openjarvis-selfsigned.pfx`, hasło `openjarvis`):

```powershell
$env:CSC_LINK = "D:\openbot-src\build\signing\openjarvis-selfsigned.pfx"
$env:CSC_KEY_PASSWORD = "openjarvis"
bun run dist:win
```

Certyfikat jest samopodpisany i dodany do magazynów `Root` i `TrustedPublisher`
bieżącego użytkownika, więc na tym komputerze podpis jest zaufany. Na innym
komputerze trzeba dodać `build\signing\openjarvis.cer` do „Zaufanych głównych
urzędów certyfikacji" albo użyć certyfikatu z urzędu.

## Aplikacja mobilna

Kod mobilny (`apps/mobile`) ma nazwę **OpenJarvis**, własną ikonę i schemat linków
`openjarvis` (stary `openbot` nadal działa). Identyfikatory pakietu
(`run.openbot.mobile`) zostały bez zmian, żeby nie tracić powiadomień push
i zgodności z serwerem. Build wymaga Androida (EAS albo lokalne Android SDK),
którego ten komputer nie ma.

## Rozszerzenie Chrome

`apps/browser-extension` nazywa się **OpenJarvis**, ma nową ikonę i grupę kart
„OpenJarvis". Rozszerzenie buduje się osobno: `bun run --cwd apps/browser-extension build`.

## Co jest jeszcze zależne od OpenBot

- **Konto i logowanie:** `https://api.openbot.run` (`src/main/account-service-access.ts`).
  Pełna niezależność wymaga wdrożenia `apps/auth-api` na własnej domenie (Cloudflare
  Workers + D1 + R2 + SMTP) i wskazania tego adresu.
- **Aktualizacje:** repo GitHub `majkel2403/openjarvis` (`publish` w
  `electron-builder.yml`); nowe wersje publikuj jako GitHub Releases.
- **Linki pomocy:** dokumentacja, status, changelog i regulamin prowadzą do
  `openbot.run` (strona upstream).
- **Boty Telegram/Discord/Slack:** to aplikacje hostowane przez OpenBot; własne
  wymagają założenia botów i tokenów.
- **Analytics:** `analytics.openbot.run`, domyślnie wyłączone w Europie.

## Ważne przy budowaniu

Jeśli repozytorium leży na dysku bez dowiązań symbolicznych (np. exFAT), pakiety
współdzielone `packages/*` trzeba skopiować do `node_modules\@openbot\*` przed
budowaniem. Inaczej build użyje starej kopii z `node_modules`.

```powershell
$names = @('brand','charts','contracts','i18n','logging','team-client','telemetry','ui','user-errors','whatsapp')
foreach ($n in $names) {
  robocopy "packages\$n" "node_modules\@openbot\$n" /MIR /NFL /NDL /NJH /NJS /NP /XD node_modules dist
}
```

## Struktura projektu

| Folder | Co zawiera |
|---|---|
| `src/main` | proces główny Electrona: okna, IPC, aktualizacje, bezpieczeństwo |
| `src/renderer` | interfejs użytkownika (SolidJS) |
| `src/preload` | mostek między UI a procesem głównym |
| `packages/*` | wspólne biblioteki: marka, UI, kontrakty, i18n, logowanie |
| `apps/*` | dodatkowe aplikacje: mobilna, rozszerzenie przeglądarki, API kont |
| `build` | ikony, zasoby instalatora |
| `scripts` | narzędzia budowania i testów |

## Testy i kontrole

```powershell
bun run typecheck
bun run lint
bun run test
```

## Pochodzenie i licencja

OpenJarvis jest forkiem OpenBot. Kod źródłowy OpenBot i OpenJarvis jest udostępniany
na licencji PolyForm Noncommercial 1.0.0. Zobacz `LICENSE` oraz `NOTICE`.
Oryginalny opis projektu znajduje się w `README.upstream.md`.

Nazwa „OpenJarvis", ikona i paleta kolorów w tym forku są niezależne od OpenBot.
