# Item-Katalog

`items.txt` ist die Datenbank der normalen Items (ohne magische Gegenstände), eine Zeile pro Item:

```
Nr|Name|Art|Trageplatz|Bild|Gruppe|Wert in Muena|Gewicht in g|Menge|Händler|Beschreibung
```

- **Art**: waffe, ruestung, trank, munition, schmuck, kleidung, werkzeug, essen (Proviant), sonst
- **Trageplatz**: ring/amulett bei Schmuck, kopf/umhang/koerper/haende/guertel/beine/fuesse bei Kleidung
- **Bild**: Schlüssel eines Symbols aus der Bildauswahl der App
- **Wert**: in Muena (1 Kupferling = 10 Mu, 1 Triontaler = 100 Mu, 1 Goldfalke = 1000 Mu).
  Kleinkram, der einzeln weniger als 1 Muena kostet, hat einen Paketpreis: `1/5` heißt 1 Muena für 5 Stück.
  Umgerechnet aus D&D: Kupfer = Muena, Silber = Kupferling, Gold = Triontaler, Platin = Goldfalke.
- **Gewicht**: in Gramm, für vorindustrielle Machart geschätzt: Waffen und Rüstungen nach historischen Stücken,
  Ausrüstung aus Wolle, Leder, Holz, Eisen und dickem Glas. Hanfseil ist daumendick (etwa 2 cm, 350 g/m),
  Seidenseil dünner (150 g/m).
  Tränke und Gifte: 100 ml Inhalt plus Glas = 150 g. Getränke: ein Krug von etwa einem halben Liter.
- **Menge**:
  - leer: ein Stück
  - Zahl, z. B. `20`: so viele Stück; Wert und Gewicht gelten je Stück (Pfeile, Bolzen, Eier …)
  - Meter, z. B. `15m`: Gewicht ist je Meter, Wert gilt für die ganze Länge (Seil, Kette, Garn, Schnur)
  - Gramm, z. B. `450g`: die Menge ist zugleich das Gewicht, Wert gilt für alles (Getreide, Fleisch, Käse, Gewürze)
  Items in Metern oder Gramm lassen sich in der App teilen (15 m Seil → 1 m + 14 m) und wieder zusammenlegen.
  Stapel aus Stück (20 Pfeile) ebenso. Tränke bleiben ganz.
- **Händler** (Kürzel): a Abenteurerbedarf, p Alchemist, b Schmied, u Buchhändler, o Bogner, g Krämer,
  t Taverne, j Juwelier, l Lederer, m Magierbedarf, s Musik und Spiele, h Hehler, n Schneider,
  e Tempel, v Marktstand, r Stall
- **Nr**: Nummer des Eintrags in der Quelle (thievesguild.cc/shops, Stand Dezember 2026)

Weggelassen wurden Dienstleistungen (Unterkunft, Tempelzauber, Juwelierarbeiten, Schneider-Umbauten),
die Preisstufen magischer Tränke und die allgemeinen Edelstein-Wertklassen (die einzelnen Steine sind drin).
Die Preise sind aus D&D übernommen und nicht an Aborea-Regeln angepasst.
