/* Einstellungen der Zentrale. Die Anwendungs-ID (Client-ID) ist kein Geheimnis.
   Leer = Anmeldung noch nicht eingerichtet. Am PC unter localhost laeuft immer die Vorschau. */
(() => {
  const IS_TEST = location.pathname.toLowerCase().startsWith('/zentrale-test/');
  window.APP_CONFIG = { IS_TEST, clientId: IS_TEST ? '17603cff-a608-4ef6-b122-8ff261ab04ab' : '' };
})();
