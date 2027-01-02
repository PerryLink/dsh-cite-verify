# dsh-cite-verify

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Vérifiez l'existence et l'exactitude des citations académiques via Crossref, PubMed et arXiv, avec instantanés immuables REP v1.**

- **Compatibilité** : DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode par défaut PTC de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![Carte outil dsh-cite-verify](docs/assets/dsh-cite-verify-tool-card-2026-12-13.png)

## Vue d'ensemble

`dsh-cite-verify` contrôle les citations académiques (DOI, PMID, arXiv ID ou BibTeX) auprès des registres officiels **Crossref**, **PubMed E-utilities** et **arXiv Atom API**. Il compare titre, auteurs, année, revue et pagination champ par champ, archive la réponse brute en instantané immuable et produit une preuve **REP v1**.

Afin d'éviter les fausses accusations, les identifiants introuvables (`not_found`) sont signalés comme `skipped` et les pannes réseau comme `unchecked`.

## Démarrage rapide

Installez le plugin dans votre profil DeepSeek Harness :

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

Appelez `cite_verify` sur un DOI, PMID, arXiv ID ou entrée BibTeX, utilisez `cite_fix` pour obtenir un BibTeX corrigé, ou `cite_export` pour exporter en GB/T 7714, APA 7 ou IEEE.

## Capacités principales

- **Résolution multi-registres (`cite_verify`)** : Interroge Crossref (DOI), PubMed E-utilities (PMID) et arXiv Atom API (arXiv ID), puis compare titre, noms d'auteurs, année (avertissement `±1`), revue et pages.
- **Instantanés immuables** : Enregistre la réponse brute adressée par contenu et écrit des preuves REP v1 lorsque `dsh-research-core` est actif.
- **Réparation BibTeX non destructive (`cite_fix`)** : Retourne une entrée BibTeX corrigée en texte brut sans modifier vos fichiers `.bib`.
- **Export multi-styles (`cite_export`)** : Formate en **GB/T 7714**, **APA 7**, **IEEE**, **Vancouver**, **BibTeX**, **RIS** ou **CSL-JSON**, en signalant tout champ manquant sans deviner.
- **Lien assertion-citation (`cite_claim_support`)** : Vérifie la cohérence entre une assertion et les métadonnées/résumés de la source citée.

## Fonctionnement

![Pipeline de vérification dsh-cite-verify](docs/assets/dsh-cite-verify-flow-v5-light.svg)

1. `cite_verify` analyse l'identifiant ou l'entrée BibTeX et interroge Crossref, PubMed ou arXiv.
2. La réponse brute est hachée en instantané immuable et chaque champ est comparé de façon déterministe.
3. Les contrôles pass/warn/fail sont émis en preuves REP v1 pour `cite_fix`, `cite_export` ou `dsh-claim-verify`.

## Commandes, outils et interface

| Outil | Rôle |
| :--- | :--- |
| `cite_verify` | Résout DOI/PMID/arXiv/BibTeX via Crossref, PubMed ou arXiv et contrôle chaque champ |
| `cite_fix` | Génère une entrée BibTeX corrigée en texte brut sans modifier les fichiers locaux |
| `cite_export` | Exporte les références vérifiées en GB/T 7714, APA 7, IEEE, Vancouver, BibTeX, RIS ou CSL-JSON |
| `cite_claim_support` | Relie et contrôle l'appui d'une assertion par les métadonnées citées |

## Configuration

Les points de terminaison, l'en-tête e-mail polite pool, les délais d'expiration et les schémas de paramètres figurent dans [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et limitations connues

- **Lecture seule sur vos fichiers** : `cite_fix` ne modifie jamais vos manuscrits ni vos fichiers `.bib`.
- **Verdicts prudents** : `not_found` est classé `skipped` et les erreurs réseau `unchecked`.
- **Requêtes externes minimales** : Seuls les identifiants ou requêtes de citation sont envoyés ; aucun manuscrit complet n'est téléversé.

## Compatibilité

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode par défaut PTC de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0.

## Extensions et utilisation avancée

- **Avec `dsh-claim-verify`** : Transmettez les ID REP de `cite_verify` à `claim_bind` pour vérifier citations exactes et chiffres.
- **Avec `dsh-retraction-watch`** : Contrôlez les rétractations ou expressions de préoccupation sur les DOI vérifiés avant soumission.

## FAQ

- **Pourquoi un DOI introuvable est-il marqué `skipped` et non `fail` ?** Un DOI peut être récent, sous embargo ou hors Crossref ; `skipped` évite les faux positifs de fabrication.
- **`cite_export` complète-t-il les pages ou volumes manquants ?** Non. Les champs absents sont explicitement signalés.

## Écosystème et interopérabilité

Fait partie du pack `dsh-research-pack` et écrit des preuves REP v1 standard via `dsh-research-core`. Voir [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm test
pnpm build
```

Licence [Apache-2.0](LICENSE). Plugin communautaire, non affilié à DeepSeek.
