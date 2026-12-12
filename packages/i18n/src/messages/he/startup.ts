import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "OpenJarvis לא הצליח להיפתח",
  "startup.failedBody":
    "{message}\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו. בצעדי השחזור שבמדריך לפתרון בעיות אפשר לקרוא איך להמשיך.",
  "startup.archiveChangedTitle": "קובצי OpenJarvis שונו",
  "startup.archiveChangedBody":
    "תוכנה אחרת שינתה את קובץ OpenJarvis app.asar. OpenJarvis פועל כעת, אך לא ייפתח לאחר היציאה ממנו.\n\nכדי לתקן את OpenJarvis, יש להתקין אותו מחדש. הנתונים המקומיים נשמרים.",
  "startup.archiveChangedDownload": "הורדת OpenJarvis",
  "startup.filesDamagedBody":
    "חלק מקובצי OpenJarvis פגומים או חסרים.\n\nכדי לתקן את OpenJarvis, יש להתקין אותו מחדש. הנתונים המקומיים נשמרים.",
  "startup.newerDataUpdatingTitle": "OpenJarvis מתעדכן",
  "startup.newerDataUpdatingBody":
    "גרסה חדשה יותר של OpenJarvis שמרה את הנתונים שלך. OpenJarvis מתקין את הגרסה האחרונה ואז נפתח מחדש.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.newerDataTitle": "התקנת OpenJarvis העדכני ביותר",
  "startup.newerDataBody":
    "גרסה חדשה יותר של OpenJarvis שמרה את הנתונים שלך, והגרסה הזו ({version}) אינה יכולה לפתוח אותם. יש להתקין את הגרסה האחרונה כדי לפתוח את הנתונים.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.newerDataDownload": "הורדת OpenJarvis",
  "startup.newerDataGuide": "פתיחת המדריך",
  "startup.newerDataQuit": "יציאה",
  "startup.newerDataLoopTitle": "הגרסה האחרונה של OpenJarvis לא נפתחה",
  "startup.newerDataLoopBody":
    "גרסה חדשה יותר של OpenJarvis שמרה את הנתונים שלך, והגרסה הזו ({version}) אינה יכולה לפתוח אותם. OpenJarvis {loopVersion} נעצר לפני שנפתח כמה פעמים ברצף, ולכן הוא לא יותקן שוב.\n\nיש להתקין גרסה חדשה יותר מ-{loopVersion} כשתהיה זמינה. לקבלת עזרה, יש לפתוח את המדריך.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.newerDataReleases": "הצגת הגרסאות",
  "startup.recoveryWindowTitle": "שחזור OpenJarvis",
  "startup.recoveryTitle": "OpenJarvis לא נפתח",
  "startup.recoveryBody": {
    one: "OpenJarvis {version} נעצר לפני שנפתח, פעם אחת ({count}). הנתונים המקומיים שלך לא אופסו ולא נדרסו.",
    two: "OpenJarvis {version} נעצר לפני שנפתח, פעמיים ברצף ({count}). הנתונים המקומיים שלך לא אופסו ולא נדרסו.",
    other: "OpenJarvis {version} נעצר לפני שנפתח, {count} פעמים ברצף. הנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  },
  "startup.recoveryHint":
    "נסה שוב, או התקן את הגרסה האחרונה שנפתחה. לקבלת עזרה, ייצא את נתוני האבחון ושלח את הקובץ עם הדיווח שלך.",
  "startup.recoveryHintLatest":
    "OpenJarvis לא מצא גרסה קודמת שיכולה לפתוח את הנתונים שלך. נסה שוב, או התקן את הגרסה האחרונה. לקבלת עזרה, ייצא את נתוני האבחון ושלח את הקובץ עם הדיווח שלך.",
  "startup.recoveryRetry": "נסה שוב",
  "startup.recoveryPreviousVersion": "הורדת הגרסה הקודמת",
  "startup.recoveryLatestVersion": "הורדת הגרסה האחרונה",
  "startup.recoveryExportDiagnostics": "ייצוא אבחון",
  "startup.recoveryOpenDataFolder": "פתיחת תיקיית הנתונים",
  "startup.recoveryQuit": "יציאה",
  "startup.recoveryDiagnosticsSaved": "קובץ האבחון נשמר.",
  "startup.recoveryActionFailed": "OpenJarvis לא הצליח לבצע את הפעולה הזו.",
  "startup.databaseCheckTitle": "בודק את מסד הנתונים",
  "startup.databaseCheckBody": "OpenJarvis בודק את הנתונים שלך לפני שהוא נפתח. במסד נתונים גדול זה עלול להימשך כמה דקות.",
} as const satisfies PartialTranslation<typeof source>;
