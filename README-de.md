# dsh-cite-verify

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Prüft Existenz und Metadaten akademischer Zitate gegen Crossref, PubMed und arXiv — abgesichert durch unveränderliche REP-v1-Snapshots.**

- **Kompatibilität**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den PTC-Standardmodus von `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-cite-verify Tool-Karte](docs/assets/dsh-cite-verify-tool-card-2026-12-13.png)

## Überblick

`dsh-cite-verify` prüft akademische Zitate (DOI, PMID, arXiv-ID oder BibTeX) gegen **Crossref**, **PubMed E-utilities** und die **arXiv Atom API**. Titel, Autoren, Jahr, Publikationsort und Seitenzahlen werden feldweise abgeglichen, die Rohantwort als inhaltsadressierter Snapshot gespeichert und ein **REP-v1**-Nachweis erstellt.

Zur Vermeidung falscher Vorwürfe werden nicht gefundene Kennungen (`not_found`) als `skipped` und Netzwerkfehler als `unchecked` gemeldet.

## Schnellstart

In dein DeepSeek-Harness-Profil installieren:

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

Rufe `cite_verify` für DOI, PMID, arXiv-ID oder BibTeX auf, erzeuge mit `cite_fix` korrigiertes BibTeX oder formatiere Referenzen mit `cite_export` (z. B. GB/T 7714, APA 7, IEEE).

## Kernfunktionen

- **Multi-Registry-Auflösung (`cite_verify`)**: Löst DOIs über Crossref, PMIDs über PubMed E-utilities und arXiv-IDs über arXiv Atom API auf und vergleicht Titel, Autorennamen, Jahr (`±1`-Warnung), Venue und Seiten.
- **Unveränderliche Snapshots**: Speichert die Rohantwort inhaltsadressiert und schreibt REP-v1-Nachweise bei aktivem `dsh-research-core`.
- **Nicht-destruktive BibTeX-Korrektur (`cite_fix`)**: Gibt korrigiertes BibTeX als Text zurück, ohne lokale `.bib`-Dateien zu ändern.
- **Multi-Style-Export (`cite_export`)**: Exportiert nach **GB/T 7714**, **APA 7**, **IEEE**, **Vancouver**, **BibTeX**, **RIS** oder **CSL-JSON** und markiert fehlende Felder explizit.
- **Claim-Zitier-Verknüpfung (`cite_claim_support`)**: Prüft den Abgleich zwischen Behauptung und verifizierten Zitat-Metadaten/Abstracts.

## Funktionsweise

![dsh-cite-verify Prüfpipeline](docs/assets/dsh-cite-verify-flow-v5-light.svg)

1. `cite_verify` parst Kennung oder BibTeX und fragt Crossref, PubMed oder arXiv ab.
2. Die Rohantwort wird gehasht und als unveränderlicher Snapshot gespeichert; jedes Feld wird deterministisch geprüft.
3. Strukturierte pass/warn/fail-Ergebnisse werden als REP-v1-Nachweise für `cite_fix`, `cite_export` oder `dsh-claim-verify` ausgegeben.

## Befehle, Tools & UI

| Tool | Zweck |
| :--- | :--- |
| `cite_verify` | Löst DOI/PMID/arXiv/BibTeX über Crossref, PubMed oder arXiv auf und prüft alle Felder |
| `cite_fix` | Erzeugt korrigiertes BibTeX als Klartext ohne lokale Dateiänderungen |
| `cite_export` | Exportiert geprüfte Einträge nach GB/T 7714, APA 7, IEEE, Vancouver, BibTeX, RIS oder CSL-JSON |
| `cite_claim_support` | Verknüpft und prüft Behauptungen gegen verifizierte Zitat-Metadaten |

## Konfiguration

Alle Endpunkte, Polite-Pool-Header, Timeouts und Parameter-Schemas sind in [docs/configuration.md](docs/configuration.md) dokumentiert.

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Nur-Lese-Verhalten lokal**: `cite_fix` verändert niemals Manuskripte oder `.bib`-Dateien.
- **Konservative Urteile**: `not_found` wird als `skipped` gemeldet, Netzwerkfehler als `unchecked`.
- **Minimale externe Anfragen**: Es werden nur Zitat-Kennungen oder Suchstrings übertragen; Manuskripte werden nie hochgeladen.

## Kompatibilität

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den PTC-Standardmodus von `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0.

## Erweiterungen & fortgeschrittene Nutzung

- **Mit `dsh-claim-verify` kombinieren**: REP-IDs aus `cite_verify` an `claim_bind` übergeben, um Zitate und Zahlen im Quelltext zu prüfen.
- **Mit `dsh-retraction-watch` koppeln**: Geprüfte DOIs vor der Einreichung auf Zurückziehungen prüfen.

## Häufige Fragen (FAQ)

- **Warum wird eine nicht gefundene DOI als `skipped` statt `fail` markiert?** Neue, gesperrte oder außerhalb von Crossref indexierte DOIs sollen nicht fälschlich als erfunden gelten.
- **Ergänzt `cite_export` fehlende Seitenzahlen oder Bände?** Nein. Fehlende Felder werden explizit gemeldet statt geraten.

## Ökosystem & Interoperabilität

Bestandteil von `dsh-research-pack` und schreibt Standard-REP-v1-Nachweise über `dsh-research-core`. Siehe [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm test
pnpm build
```

Lizenziert unter [Apache-2.0](LICENSE). Community-Plugin, nicht mit DeepSeek verbunden.
