import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Aktualizacje są dostępne w zainstalowanych wersjach desktopowych.",
  "error.update.notReady": "Aktualizacja nie jest gotowa do instalacji.",
  "error.update.restartFailed": "OpenJarvis nie mógł uruchomić się ponownie, aby zainstalować aktualizację.",
  "error.update.downloadStalled": "Pobieranie aktualizacji przestało odpowiadać. Spróbuj ponownie.",
  "error.update.downloadStopped":
    "Pobieranie aktualizacji zostało przerwane. Sprawdź połączenie z internetem, a potem spróbuj ponownie.",
  "error.update.installFailed":
    "Nie udało się zainstalować aktualizacji. Zamknij i otwórz ponownie OpenJarvis, a potem spróbuj ponownie.",
  "error.update.notInstalled":
    "Ostatnie ponowne uruchomienie nie zainstalowało aktualizacji. Uruchom ponownie, aby spróbować jeszcze raz.",
  "error.update.notInstalledAgain":
    "Aktualizacja znowu się nie zainstalowała. Uruchom ponownie, aby otworzyć stronę pobierania, i zainstaluj OpenJarvis z tej strony.",
  "error.update.needsAdministrator":
    "OpenJarvis nie mógł sam zainstalować aktualizacji, ponieważ macOS prosi o hasło administratora, aby zastąpić OpenJarvis. Kliknij Restart na tym komputerze, a potem wpisz hasło.",
  "error.update.downloadFailed": "Nie udało się pobrać aktualizacji. Spróbuj ponownie.",
  "error.update.signatureNotConfirmed":
    "OpenJarvis nie mógł zweryfikować aktualizacji. Spróbuj ponownie. Jeśli błąd się powtarza, pobierz OpenJarvis ze strony openbot.run/download.",
  "error.update.checkFailed": "Nie udało się sprawdzić aktualizacji. Spróbuj ponownie.",
  "error.update.checkStalled": "Sprawdzanie aktualizacji przestało odpowiadać. Spróbuj ponownie.",
  "error.update.checkOffline":
    "Nie udało się połączyć z usługą aktualizacji. Sprawdź połączenie z internetem i spróbuj ponownie.",
  "error.update.checkUnavailable":
    "Usługa aktualizacji nie odpowiedziała. OpenJarvis sam spróbuje ponownie za kilka minut.",
  "error.update.checkNoRelease":
    "Nie znaleziono opublikowanej aktualizacji dla tej platformy. OpenJarvis sam spróbuje ponownie za kilka minut.",
  "error.update.managedByNix": "Aktualizacje tej kopii OpenJarvis instaluje Nix. Zaktualizuj ją przez Nix.",
  "error.update.managedByHost":
    "Aktualizacje na tym Macu instaluje host. Aktualizacja pozostaje gotowa do czasu konserwacji hosta.",
  "error.update.siblingSession":
    "Inna sesja OpenJarvis nadal działa z tej aplikacji. Najpierw zatrzymaj OpenJarvis na każdym innym koncie użytkownika macOS, a potem ponownie zainstaluj aktualizację.",
  "error.update.siblingSessionSameAccount":
    "Inny proces OpenJarvis nadal działa na tym koncie użytkownika. Zamknij go, a potem ponownie zainstaluj aktualizację.",
  "error.update.siblingCheckFailed": "Nie udało się sprawdzić innych sesji OpenJarvis. Spróbuj ponownie przed instalacją.",
  "error.update.readOnlyLocation":
    "OpenJarvis nie może instalować aktualizacji z tej lokalizacji. Zamknij OpenJarvis. W Finderze przeciągnij OpenJarvis do folderu Aplikacje (jeśli już tam jest, przeciągnij go na zewnątrz i z powrotem). Następnie otwórz OpenJarvis i zainstaluj aktualizację ponownie.",
  "error.update.appImageMissing":
    "OpenJarvis nie może zainstalować aktualizacji, ponieważ jego plik AppImage został przeniesiony, zmieniono jego nazwę lub go zastąpiono. Zamknij OpenJarvis, a następnie ponownie otwórz plik AppImage.",
  "error.update.appImageReadOnly":
    "OpenJarvis nie może instalować aktualizacji w folderze swojego pliku AppImage. Zamknij OpenJarvis, przenieś plik AppImage do folderu w swoim folderze domowym, a następnie otwórz go i ponownie zainstaluj aktualizację.",
  "error.update.remoteDisabled": "Aktualizacje od administratorów serwera są wyłączone na tym komputerze.",
  "error.update.restartStarted": "OpenJarvis już uruchamia się ponownie, aby zainstalować aktualizację.",
  "error.update.alreadyRestarting": "OpenJarvis już uruchamia się ponownie.",
} as const satisfies PartialTranslation<typeof source>;
