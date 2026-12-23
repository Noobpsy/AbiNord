# AbiNord

**Werbefreie Notenverwaltung für die Oberstufe · Beta 0.2.2**

[Beta öffnen](https://noobpsy.github.io/AbiNord/) · [Versionsverlauf](CHANGELOG.md) · [Feedback geben](https://github.com/Noobpsy/AbiNord/issues)

Ich wollte meine Noten ohne Werbung im Blick behalten und sie beim Handywechsel mitnehmen können. Daraus ist AbiNord entstanden. Die App lässt sich ohne Konto ausprobieren und nach der ersten Einrichtung offline nutzen.

## Was ist neu?

- **0.2.2** · Notenvorschau und Haptik
- **0.2.1** · Hell und dunkel
- **0.2.0** · Zeugnisse, Fächer und Abiturziel

In der App findest du alle Änderungen unter **Einstellungen → AbiNord → Was ist neu?** Falls noch die vorherige Version erscheint, schließe alle AbiNord-Fenster und öffne die App online erneut. Deine Browserdaten solltest du dabei behalten.

## Erste Schritte

1. Öffne die Beta in Safari oder Chrome. Unter **App installieren und teilen** findest du die Anleitung für dein Gerät.
2. Wähle dein Bundesland und lege deine Fächer an. Unter **Fächer nach Halbjahr** kannst du zum Beispiel Musik für Q2 abwählen. Die Noten aus Q1 bleiben erhalten.
3. Öffne **Übersicht → Abi-Prüfungen**. Dort ordnest du deine Fächer den Prüfungsplätzen zu. In Schleswig-Holstein steht das erhöhte Kernfach bei P1 und das Profilfach bei P3.

Die Prognose orientiert sich am Abitur 2027 an allgemeinbildenden gymnasialen Oberstufen. Für alle 16 Länder gibt es Modelle. Einzelne Sonderfälle fehlen. Kläre verbindliche Fragen zur Einbringung und Zulassung mit deiner Schule.

## Gerätewechsel

Noten liegen lokal im jeweiligen Browser oder in der installierten App. Es gibt keine automatische Synchronisierung. Nutze auf dem alten Gerät **Einstellungen → Backup sichern** und auf dem neuen **Einstellungen → JSON importieren**. Prüfe den neuen Stand, bevor du den alten löschst. Die Sicherung enthält unverschlüsselte Noten.

## Feedback

Melde Fehler und Ideen über [Issues](https://github.com/Noobpsy/AbiNord/issues). Was hast du angetippt, was hast du erwartet und was ist passiert? Nenne bei Rechenfehlern das Bundesland und ein erfundenes Beispiel. Bitte veröffentliche keine Zeugnisse, Backups oder persönlichen Daten.

## Hinweise zum Code

Die App steckt in `index.html`. Das Web-App-Manifest und die Icons bestimmen den Auftritt auf dem Startbildschirm. `sw.js` hält die App für den Offline-Start bereit.

Der eigene AbiNord-Code ist öffentlich einsehbar. Alle Rechte vorbehalten. Für eine eigene Veröffentlichung, Bearbeitung oder sonstige Weiterverwendung über gesetzliche Erlaubnisse und die GitHub-Nutzungsbedingungen hinaus ist vorab die Zustimmung von [Noobpsy](https://github.com/Noobpsy) erforderlich. Anfragen bitte über ein Issue stellen. Die verlinkte Beta darfst du weiterhin ausprobieren und den Link teilen.

Für den PDF-Import enthält `index.html` PDF.js 5.6.205 (Copyright 2024 Mozilla Foundation). Dafür gilt die [Apache License 2.0](PDFJS-APACHE-2.0.txt).
