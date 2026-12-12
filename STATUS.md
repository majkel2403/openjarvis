# STATUS — OpenJarvis (fork OpenBot)

Zaktualizowano: 2026-12-12

## CEL
Własna aplikacja OpenJarvis: fork OpenBot 1:1, po polsku, rozwijana po swojemu.

## DZIAŁA (sprawdzone)
- Źródła: D:\openbot-src (git, commit „OpenJarvis 1.0.0: marka…”; tag upstream v0.88.0).
- Rebrand: produkt/instalator/okno/EXE = OpenJarvis; appId app.openjarvis.desktop; autor i copyright = Michał; polski domyślnie.
- Interfejs: wszystkie widoczne teksty mówią OpenJarvis (sprawdzone: brak „OpenBot” w wartościach pl/en).
- i18n: `bun scripts/i18n-check.ts` = OK (0 błędów); dodany kolor „mint” we wszystkich 16 językach.
- Ikony: desktop .png/.ico/.icns, mobile app-icon + adaptive (J z orbitą), rozszerzenie Chrome 16/32/48/128.
- Mobile: nazwa OpenJarvis, slug openjarvis, schemat `openjarvis`+`openbot`; bundle id bez zmian.
- Rozszerzenie Chrome: nazwa OpenJarvis, grupa kart „OpenJarvis”, nowa ikona, ekran logowania.
- Instalator NSIS podpisany: `dist\OpenJarvis-1.0.0-x64.exe`; signtool verify OK; cicha instalacja i start OK (zrzut 12.12).
- Instalator: chroni foldery danych OpenJarvis i stare OpenBot; opis protokołu „OpenJarvis invitations”.
- Certyfikat: `build\signing\openjarvis-selfsigned.pfx` (hasło `openjarvis`), w Root + TrustedPublisher.
- Dane: 2 agenci, 4 wątki, ~316 wiadomości; agent odpowiada („Działa”).
- Brak sekretów w repo (skan wzorców kluczy: tylko publiczne/testowe).
- README + archiwum źródeł: `dist\OpenJarvis-1.0.0-source.zip`.

## ZEPSUTE / OGRANICZENIA
- Logowanie i konto nadal przez `api.openbot.run` (własny backend = apps/auth-api na własnej domenie).
- Auto-aktualizacje wskazują repo `nightly-labs/openbot` (trzeba własne repo + wydania).
- Polski: 1455 kluczy bez tłumaczenia (fallback na angielski, głównie nowe funkcje: billing, firmy, integracje).
- Certyfikat samopodpisany: na innym PC SmartScreen ostrzeże do dodania `openjarvis.cer`.
- D: exFAT: po zmianach w `packages/*` trzeba synchronizować do `node_modules\@openbot\*` (inaczej build bierze stare).
- Mobile: build wymaga Android SDK/EAS (nie ma na tym PC).
- Boty Telegram/Discord/Slack i linki pomocy (docs/status/regulamin) nadal upstream `openbot.run`.

## DALEJ
- Własne repo GitHub + `publish` w electron-builder.yml (aktualizacje po Twojemu).
- Wdrożenie apps/auth-api na własnej domenie (konto bez OpenBot).
- Tłumaczenie brakujących 1455 kluczy PL.

## Ważne
- Build: D:\openbot-src\dist\win-unpacked\OpenJarvis.exe
- Instalacja: %LOCALAPPDATA%\Programs\OpenJarvis\OpenJarvis.exe
- Profil: %APPDATA%\OpenJarvis (kopia: %APPDATA%\OpenJarvis-backup-20261211)
- Źródła: D:\openbot-src (git). Cache Bun: D:\bun-cache
