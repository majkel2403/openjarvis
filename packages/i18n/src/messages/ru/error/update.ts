import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Обновления доступны в установленных сборках для компьютера.",
  "error.update.notReady": "Обновление не готово к установке.",
  "error.update.restartFailed": "OpenJarvis не смог перезапуститься для установки обновления.",
  "error.update.downloadStalled": "Загрузка обновления перестала отвечать. Повторите попытку.",
  "error.update.downloadStopped":
    "Загрузка обновления остановилась. Проверьте подключение к интернету и повторите попытку.",
  "error.update.installFailed":
    "Не удалось установить обновление. Закройте и снова откройте OpenJarvis, затем повторите попытку.",
  "error.update.notInstalled": "Последний перезапуск не установил обновление. Перезапустите, чтобы повторить попытку.",
  "error.update.notInstalledAgain":
    "Обновление снова не установилось. Перезапустите, чтобы открыть страницу загрузки, и установите OpenJarvis оттуда.",
  "error.update.needsAdministrator":
    "OpenJarvis не смог сам установить обновление, потому что macOS запрашивает пароль администратора для замены OpenJarvis. Нажмите «Перезапустить» на этом компьютере, затем введите пароль.",
  "error.update.downloadFailed": "Не удалось загрузить обновление. Повторите попытку.",
  "error.update.signatureNotConfirmed":
    "OpenJarvis не удалось проверить обновление. Повторите попытку. Если ошибка повторяется, скачайте OpenJarvis на openbot.run/download.",
  "error.update.checkFailed": "Не удалось проверить обновления. Повторите попытку.",
  "error.update.checkStalled": "Проверка обновлений перестала отвечать. Повторите попытку.",
  "error.update.checkOffline":
    "Не удалось связаться со службой обновлений. Проверьте подключение к интернету и повторите попытку.",
  "error.update.checkUnavailable": "Служба обновлений не ответила. OpenJarvis сам повторит попытку через несколько минут.",
  "error.update.checkNoRelease":
    "Для этой платформы не найдено опубликованных обновлений. OpenJarvis сам повторит попытку через несколько минут.",
  "error.update.managedByNix": "Обновления этой копии OpenJarvis устанавливает Nix. Обновите её через Nix.",
  "error.update.managedByHost":
    "Обновления на этом Mac устанавливает хост. Обновление остаётся готовым до начала обслуживания хоста.",
  "error.update.siblingSession":
    "Из этого приложения всё ещё запущена другая сессия OpenJarvis. Сначала закройте OpenJarvis во всех других учётных записях macOS, затем установите обновление снова.",
  "error.update.siblingSessionSameAccount":
    "В этой учётной записи всё ещё работает другой процесс OpenJarvis. Завершите его, затем установите обновление снова.",
  "error.update.siblingCheckFailed": "Не удалось проверить другие сессии OpenJarvis. Повторите попытку перед установкой.",
  "error.update.readOnlyLocation":
    "OpenJarvis не может устанавливать обновления из этого места. Закройте OpenJarvis. В Finder перетащите OpenJarvis в папку «Программы» (если он уже там, перетащите его наружу и обратно). Затем откройте OpenJarvis и установите обновление снова.",
  "error.update.appImageMissing":
    "OpenJarvis не может установить обновление, потому что его файл AppImage был перемещён, переименован или заменён. Закройте OpenJarvis, затем снова откройте файл AppImage.",
  "error.update.appImageReadOnly":
    "OpenJarvis не может устанавливать обновления в папку своего файла AppImage. Закройте OpenJarvis, переместите файл AppImage в папку внутри домашней папки, затем откройте его и снова установите обновление.",
  "error.update.remoteDisabled": "Обновления от администраторов сервера отключены на этом компьютере.",
  "error.update.restartStarted": "OpenJarvis уже перезапускается для установки обновления.",
  "error.update.alreadyRestarting": "OpenJarvis уже перезапускается.",
} as const satisfies PartialTranslation<typeof source>;
