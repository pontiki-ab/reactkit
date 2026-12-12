export type Locale = 'en' | 'de' | 'sv';

export interface KitText {
  close: string;
  more: string;
  sidebar: string;
  sidebarDescription: string;
  sidebarToggle: string;
  justNow: string;
  cancel: string;
  loadFailed: string;
  showMore: string;
  apiUnreachable: string;
  apiSessionEnded: string;
  apiNoAccess: string;
  apiNotFound: string;
  apiConflict: string;
  apiTooLarge: string;
  apiRejected: string;
  apiTooManyRequests: string;
  apiUnavailable: string;
  apiServerError: string;
  apiFailed: string;
  apiUnreadable: string;
  loading: string;
  skipToContent: string;
  mainMenu: string;
  account: string;
  signIn: string;
  signInWithGoogle: string;
  signingIn: string;
  signInFailed: string;
  googleUnavailable: string;
  signOut: string;
  theme: string;
  themeLight: string;
  themeDark: string;
  themeSystem: string;
  notFoundTitle: string;
  notFoundBody: string;
  notFoundHome: string;
  errorTitle: string;
  errorBody: string;
  errorDetails: string;
  tryAgain: string;
  reloadPage: string;
  formNotSent: string;
  formTurnstile: string;
  formTurnstileUnavailable: string;
  formInvalid: string;
  formFailed: string;
  lastUpdated: string;
  menu: string;
  closeMenu: string;
  switchLanguage: string;
  home: string;
  breadcrumb: string;
  copyright: string;
  pageNotFoundBody: string;
  goBack: string;
  popularPages: string;
  pageFailed: string;
  delete: string;
  deleteNamed: string;
  deleteQuestion: string;
  deleted: string;
}

export const texts: Record<Locale, KitText> = {
  en: {
    close: 'Close',
    more: 'More',
    sidebar: 'Sidebar',
    sidebarDescription: 'Shows the sidebar on a phone.',
    sidebarToggle: 'Show or hide the sidebar',
    justNow: 'just now',
    cancel: 'Cancel',
    loadFailed: 'Cannot load this page. Reload the page.',
    showMore: 'Show more',
    apiUnreachable: 'The API is not reachable. Check your connection.',
    apiSessionEnded: 'Your session has ended. Sign in again.',
    apiNoAccess: 'You have no access to this.',
    apiNotFound: 'This entry no longer exists. Reload the page.',
    apiConflict:
      'This conflicts with an existing entry. The name or ID may be taken, or something still uses this entry.',
    apiTooLarge: 'The file is too large.',
    apiRejected: 'The API does not accept this input.',
    apiTooManyRequests: 'Too many requests. Wait a minute and try again.',
    apiUnavailable: 'This does not work right now. Try again later.',
    apiServerError: 'Server error. Try again.',
    apiFailed: 'The request failed.',
    apiUnreadable: 'The API sent an answer that the app cannot read.',
    loading: 'Loading',
    skipToContent: 'Skip to content',
    mainMenu: 'Main menu',
    account: 'Account',
    signIn: 'Sign in',
    signInWithGoogle: 'Sign in with your Google account.',
    signingIn: 'Signing you in.',
    signInFailed: 'The sign-in failed. Try again.',
    googleUnavailable: 'The Google sign-in does not load. Reload the page.',
    signOut: 'Sign out',
    theme: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
    notFoundTitle: 'Page not found',
    notFoundBody: 'The link may be old, or the entry was deleted.',
    notFoundHome: 'Go to the start page',
    errorTitle: 'Something went wrong',
    errorBody: 'The page hit an error. Try again, or reload the page.',
    errorDetails: 'Error details',
    tryAgain: 'Try again',
    reloadPage: 'Reload the page',
    formNotSent: 'Nothing was sent. What you wrote is still here. Try again later.',
    formTurnstile: 'The check that you are a person failed. Try again.',
    formTurnstileUnavailable:
      'The security check is not available right now. Try again in a moment.',
    formInvalid: 'Something in the form is wrong. Check the fields and try again.',
    formFailed:
      'Something went wrong and nothing was sent. What you wrote is still here. Try again in a moment.',
    lastUpdated: 'Last updated',
    menu: 'Menu',
    closeMenu: 'Close the menu',
    switchLanguage: 'Switch language to {language}',
    home: 'Home',
    breadcrumb: 'Breadcrumb',
    copyright: 'Copyright {year} {brand}',
    pageNotFoundBody:
      'The address does not match any page. Go to the start page and try from there.',
    goBack: 'Go back',
    popularPages: 'Popular pages',
    pageFailed: 'Something went wrong while showing the page. Try again in a moment.',
    delete: 'Delete',
    deleteNamed: 'Delete {what}',
    deleteQuestion: 'Delete this {what}?',
    deleted: '{what} deleted.',
  },
  de: {
    close: 'Schließen',
    more: 'Mehr',
    sidebar: 'Seitenleiste',
    sidebarDescription: 'Zeigt die Seitenleiste auf dem Handy.',
    sidebarToggle: 'Seitenleiste ein- oder ausblenden',
    justNow: 'gerade eben',
    cancel: 'Abbrechen',
    loadFailed: 'Laden fehlgeschlagen. Lade die Seite neu.',
    showMore: 'Mehr anzeigen',
    apiUnreachable: 'Die API ist nicht erreichbar. Prüfe deine Verbindung.',
    apiSessionEnded: 'Deine Anmeldung ist abgelaufen. Melde dich neu an.',
    apiNoAccess: 'Darauf hast du keinen Zugriff.',
    apiNotFound: 'Diesen Eintrag gibt es nicht mehr. Lade die Seite neu.',
    apiConflict:
      'Das passt nicht zu einem vorhandenen Eintrag. Der Name oder die ID ist vielleicht vergeben, oder etwas nutzt diesen Eintrag noch.',
    apiTooLarge: 'Die Datei ist zu groß.',
    apiRejected: 'Die API nimmt diese Eingabe nicht an.',
    apiTooManyRequests:
      'Das waren zu viele Anfragen. Warte eine Minute und versuch es noch einmal.',
    apiUnavailable: 'Das geht gerade nicht. Versuch es später noch einmal.',
    apiServerError: 'Serverfehler. Versuch es noch einmal.',
    apiFailed: 'Die Anfrage ist fehlgeschlagen.',
    apiUnreadable: 'Die API hat eine Antwort geschickt, die die App nicht lesen kann.',
    loading: 'Wird geladen',
    skipToContent: 'Zum Inhalt springen',
    mainMenu: 'Hauptmenü',
    account: 'Konto',
    signIn: 'Anmelden',
    signInWithGoogle: 'Melde dich mit deinem Google-Konto an.',
    signingIn: 'Du wirst angemeldet.',
    signInFailed: 'Die Anmeldung ist fehlgeschlagen. Versuch es noch einmal.',
    googleUnavailable: 'Die Google-Anmeldung lässt sich nicht laden. Lade die Seite neu.',
    signOut: 'Ausloggen',
    theme: 'Farbschema',
    themeLight: 'Hell',
    themeDark: 'Dunkel',
    themeSystem: 'System',
    notFoundTitle: 'Seite nicht gefunden',
    notFoundBody: 'Der Link ist vielleicht veraltet, oder der Eintrag wurde gelöscht.',
    notFoundHome: 'Zur Startseite',
    errorTitle: 'Etwas ist schiefgelaufen',
    errorBody:
      'Auf der Seite ist ein Fehler aufgetreten. Versuch es noch einmal, oder lade die Seite neu.',
    errorDetails: 'Fehlerdetails',
    tryAgain: 'Noch einmal versuchen',
    reloadPage: 'Seite neu laden',
    formNotSent: 'Nichts wurde gesendet. Dein Text ist noch da. Versuch es später noch einmal.',
    formTurnstile:
      'Die Prüfung, dass du ein Mensch bist, ist fehlgeschlagen. Versuch es noch einmal.',
    formTurnstileUnavailable:
      'Die Sicherheitsprüfung ist gerade nicht erreichbar. Versuch es gleich noch einmal.',
    formInvalid: 'Im Formular stimmt etwas nicht. Prüfe die Felder und versuch es noch einmal.',
    formFailed:
      'Etwas ist schiefgelaufen, und nichts wurde gesendet. Dein Text ist noch da. Versuch es gleich noch einmal.',
    lastUpdated: 'Zuletzt aktualisiert am',
    menu: 'Menü',
    closeMenu: 'Menü schließen',
    switchLanguage: 'Sprache wechseln zu {language}',
    home: 'Startseite',
    breadcrumb: 'Brotkrümelnavigation',
    copyright: 'Copyright {year} {brand}',
    pageNotFoundBody:
      'Die Adresse passt zu keiner Seite. Geh zur Startseite und versuch es von dort.',
    goBack: 'Zurück',
    popularPages: 'Beliebte Seiten',
    pageFailed: 'Beim Anzeigen der Seite ist etwas schiefgelaufen. Versuch es gleich noch einmal.',
    delete: 'Löschen',
    deleteNamed: '{what} löschen',
    deleteQuestion: '{what} löschen?',
    deleted: '{what} gelöscht.',
  },
  sv: {
    close: 'Stäng',
    more: 'Mer',
    sidebar: 'Sidomeny',
    sidebarDescription: 'Visar sidomenyn på mobilen.',
    sidebarToggle: 'Visa eller dölj sidomenyn',
    justNow: 'nyss',
    cancel: 'Avbryt',
    loadFailed: 'Sidan gick inte att läsa in. Ladda om sidan.',
    showMore: 'Visa fler',
    apiUnreachable: 'API:et går inte att nå. Kontrollera din anslutning.',
    apiSessionEnded: 'Din session har gått ut. Logga in igen.',
    apiNoAccess: 'Du har inte behörighet till detta.',
    apiNotFound: 'Posten finns inte längre. Ladda om sidan.',
    apiConflict:
      'Detta krockar med en befintlig post. Namnet eller id:t kan vara upptaget, eller så används posten fortfarande.',
    apiTooLarge: 'Filen är för stor.',
    apiRejected: 'API:et godtar inte de här uppgifterna.',
    apiTooManyRequests: 'För många förfrågningar. Vänta en minut och försök igen.',
    apiUnavailable: 'Det fungerar inte just nu. Försök igen senare.',
    apiServerError: 'Serverfel. Försök igen.',
    apiFailed: 'Förfrågan misslyckades.',
    apiUnreadable: 'API:et skickade ett svar som appen inte kan läsa.',
    loading: 'Laddar',
    skipToContent: 'Hoppa till innehållet',
    mainMenu: 'Huvudmeny',
    account: 'Konto',
    signIn: 'Logga in',
    signInWithGoogle: 'Logga in med ditt Google-konto.',
    signingIn: 'Du loggas in.',
    signInFailed: 'Inloggningen misslyckades. Försök igen.',
    googleUnavailable: 'Googles inloggning går inte att ladda. Ladda om sidan.',
    signOut: 'Logga ut',
    theme: 'Tema',
    themeLight: 'Ljust',
    themeDark: 'Mörkt',
    themeSystem: 'System',
    notFoundTitle: 'Sidan finns inte',
    notFoundBody: 'Länken kan vara gammal, eller så har posten tagits bort.',
    notFoundHome: 'Till startsidan',
    errorTitle: 'Något gick fel',
    errorBody: 'Sidan stötte på ett fel. Försök igen, eller ladda om sidan.',
    errorDetails: 'Felinformation',
    tryAgain: 'Försök igen',
    reloadPage: 'Ladda om sidan',
    formNotSent: 'Inget skickades. Det du skrev finns kvar. Försök igen senare.',
    formTurnstile: 'Kontrollen att du är en människa misslyckades. Försök igen.',
    formTurnstileUnavailable:
      'Säkerhetskontrollen går inte att nå just nu. Försök igen om en stund.',
    formInvalid: 'Något i formuläret stämmer inte. Kontrollera fälten och försök igen.',
    formFailed:
      'Något gick fel och inget skickades. Det du skrev finns kvar. Försök igen om en stund.',
    lastUpdated: 'Senast uppdaterad',
    menu: 'Meny',
    closeMenu: 'Stäng menyn',
    switchLanguage: 'Byt språk till {language}',
    home: 'Start',
    breadcrumb: 'Brödsmulor',
    copyright: 'Copyright {year} {brand}',
    pageNotFoundBody:
      'Adressen stämmer inte med någon sida. Gå till startsidan och försök därifrån.',
    goBack: 'Gå tillbaka',
    popularPages: 'Populära sidor',
    pageFailed: 'Något gick fel när sidan skulle visas. Försök igen om en stund.',
    delete: 'Ta bort',
    deleteNamed: 'Ta bort {what}',
    deleteQuestion: 'Ta bort {what}?',
    deleted: '{what} har tagits bort.',
  },
};
