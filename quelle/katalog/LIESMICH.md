# Item-Katalog

`items.txt` ist die Datenbank der normalen Items (ohne magische Gegenstände), eine Zeile pro Item:

```
Nr|Name|Art|Trageplatz|Bild|Gruppe|Wert in Muena|Gewicht in g|Händler|Beschreibung
```

- **Art**: waffe, ruestung, trank, munition, schmuck, kleidung, werkzeug, essen (Proviant), sonst
- **Trageplatz**: ring/amulett bei Schmuck, kopf/umhang/koerper/haende/guertel/beine/fuesse bei Kleidung
- **Bild**: Schlüssel eines Symbols aus der Bildauswahl der App
- **Wert**: in Muena (1 Kupferling = 10 Mu, 1 Triontaler = 100 Mu, 1 Goldfalke = 1000 Mu).
  Umgerechnet aus D&D: Kupfer = Muena, Silber = Kupferling, Gold = Triontaler, Platin = Goldfalke.
- **Gewicht**: in Gramm, umgerechnet aus Pfund (1 lb = 453,6 g); leer = nicht angegeben
- **Händler** (Kürzel): a Abenteurerbedarf, p Alchemist, b Schmied, u Buchhändler, o Bogner, g Krämer,
  t Taverne, j Juwelier, l Lederer, m Magierbedarf, s Musik und Spiele, h Hehler, n Schneider,
  e Tempel, v Marktstand, r Stall
- **Nr**: Nummer des Eintrags in der Quelle (thievesguild.cc/shops, Stand Dezember 2026)

Weggelassen wurden Dienstleistungen (Unterkunft, Tempelzauber, Juwelierarbeiten, Schneider-Umbauten),
die Preisstufen magischer Tränke und die allgemeinen Edelstein-Wertklassen (die einzelnen Steine sind drin).
Die Werte sind aus D&D übernommen und nicht an Aborea-Regeln angepasst.
