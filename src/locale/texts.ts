export type Locale = 'en' | 'de' | 'sv';

export interface KitText {
  close: string;
  more: string;
  sidebar: string;
  sidebarDescription: string;
  sidebarToggle: string;
  justNow: string;
  cancel: string;
  loading: string;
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
    loading: 'Loading',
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
  },
  de: {
    close: 'Schließen',
    more: 'Mehr',
    sidebar: 'Seitenleiste',
    sidebarDescription: 'Zeigt die Seitenleiste auf dem Handy.',
    sidebarToggle: 'Seitenleiste ein- oder ausblenden',
    justNow: 'gerade eben',
    cancel: 'Abbrechen',
    loading: 'Wird geladen',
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
  },
  sv: {
    close: 'Stäng',
    more: 'Mer',
    sidebar: 'Sidomeny',
    sidebarDescription: 'Visar sidomenyn på mobilen.',
    sidebarToggle: 'Visa eller dölj sidomenyn',
    justNow: 'nyss',
    cancel: 'Avbryt',
    loading: 'Laddar',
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
  },
};
