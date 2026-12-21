<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-cite-verify: la llamada cite_verify expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y el resultado de verificación de metadatos en Crossref (warn: el DOI existe, título y revista coinciden; el año citado 2021 difiere en un año del 2020 del registro y se marca near/warn; la respuesta de Crossref se guarda como snapshot inmutable y se registra como evidencia ev-cd217fa16b87)">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): representación de la interfaz web del resultado de <code>cite_verify</code> — la entrada es el fixture offline de respuesta de Crossref `test/fixtures/crossref-work.json` del repositorio y la salida es resultado de verificación de metadatos en Crossref (warn: el DOI existe, título y revista coinciden; el año citado 2021 difiere en un año del 2020 del registro y se marca near/warn; la respuesta de Crossref se guarda como snapshot inmutable y se registra como evidencia ev-cd217fa16b87). La sesión es un fixture construido a partir de la salida real de la herramienta y cargado por el host, no un mockup.</sub>

# dsh-cite-verify

Versión actual `0.2.16`。

**Verifica que una cita existe — y que sus metadatos son correctos.**

*DOI / PMID / arXiv / BibTeX → la respuesta del propio proveedor, comprobaciones campo por campo, una instantánea direccionada por contenido y un registro de evidencia REP. `not_found` se informa como skipped, nunca como fabricación.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

## Qué hace

- Resuelve `doi` mediante **Crossref**, `pmid` mediante **PubMed E-utilities** y `arxiv` mediante la **API Atom de arXiv**.
- Compara la cita tal como está escrita con el registro resuelto: **título** (similitud de tokens), **autores** (apellidos), **año** (±1 = advertencia), **revista/evento** y **páginas**.
- Guarda la respuesta exacta del proveedor como una instantánea inmutable y registra un **elemento de evidencia REP v1** con esas comprobaciones.
- `cite_fix` devuelve una entrada BibTeX corregida **como texto** — nunca edita archivos.
- `cite_export` formatea el registro resuelto como **GB/T 7714 (numérico), APA 7, IEEE, Vancouver, BibTeX, RIS o CSL-JSON** — los campos que faltan se informan, nunca se adivinan.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-flow-v5-light.svg" width="100%" alt="dsh-cite-verify estructura: DOI/PMID/arXiv/BibTeX se resuelve mediante cuatro proveedores de la lista de permitidos, compara título, autores, año, revista/evento, páginas y versión campo por campo, guarda una instantánea inmutable y un elemento de evidencia REP, y deriva el status de las comprobaciones; not_found se registra como skipped y el veredicto queda en el revisor">
</picture>

*Estructura: resolver → comparar → registrar; `checks[]` y `status` son las dos salidas, y un fallo de red es `unchecked` en lugar de un fallo de la cita. Las etiquetas de token dentro del diagrama son los nombres reales de las herramientas y de las comprobaciones, así que la misma imagen sirve para los cinco idiomas.*

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-cite-verify-tool-card-2026-12-13.png`: `cite_verify` se ejecutó de verdad sobre el fixture offline de respuesta de Crossref `test/fixtures/crossref-work.json` del repositorio (ejecución local de `tool.execute()` + `tool.output.render()`; las entradas y respuestas de los proveedores vienen de fixtures del repositorio o recursos incluidos, y la construcción de la entrada está registrada en el `capture.json` contiguo); su salida se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH dsh-v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos y siguen siendo mockups ilustrativos.

## Qué no hace

- **Sin búsqueda por título.** Debes proporcionar un identificador (DOI/PMID/arXiv/BibTeX). “Encuéntrame un artículo que diga X” es otro plugin.
- **Sin monitorización de retractaciones.** v0.1 solo informa de los avisos de actualización adjuntos al propio registro resuelto (`update-to`); decidir si un trabajo está retractado requiere `dsh-retraction-watch` (W2).
- **Sin lectura de PDF.** Eso es `dsh-doc-anchor`.
- **Sin scraping.** Solo las cuatro API HTTPS de la lista de permitidos; sin CNKI, sin Sci-Hub, sin eludir paywalls.
- **Sin reparación silenciosa.** `cite_fix` informa de los diffs; aplicarlos es decisión del usuario.
- **Sin motor de estilos ni reescritura de mayúsculas/minúsculas.** Siete formatos integrados; CSL-JSON es la vía de escape para `citeproc` externo. El título se conserva tal como se proporciona.

## Compatibilidad

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4` (verificado 2026-12-18); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; los rangos de peers DSH están en `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (probado en `24.22.1`), solo ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| Dependencias en tiempo de ejecución | **cero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-cite-verify
dsh --profile <name> --dump-config | grep dsh-cite-verify
dsh plugin --profile <name> remove dsh-cite-verify
```

Cuando se monta `ctx.researchEvidence`, la evidencia va allí; en caso contrario, el plugin usa su propio almacén core bajo `root`.

## Herramientas

### `cite_verify`

| Parámetro | Tipo | Notas |
|---|---|---|
| `doi` / `pmid` / `arxiv` | string | al menos un identificador (o `bibtex`) |
| `bibtex` | string | la entrada proporciona el identificador **y** los campos esperados |
| `title`, `authors`, `year`, `venue`, `pages` | | campos tal como se citan, comparados con el registro |
| `fresh` | boolean | omite la caché de respuestas |

Devuelve `{ ok, status, notFound, lookupError, resolved, checks[], evidenceId, recordPath?, warnings[] }`.

`notFound` es true **solo** cuando ningún proveedor devolvió un registro, al menos uno devolvió definitivamente 404 y ninguna consulta falló. `lookupError` es true cuando un fallo de red, un timeout, un 5xx o una respuesta no analizable impidieron una comprobación — esa respuesta es `unchecked` y no debe leerse como “no se encontró ningún registro”. Si un identificador falla mientras otro se resuelve, el registro se devuelve igualmente con `lookupError: true`.

`status` se deriva de las comprobaciones: cualquier `fail` → `fail`, cualquier `warn` → `warn`, cualquier `pass` → `ok`, nada comprobado → `unchecked`.

### `cite_batch`

`{ citations: string[], fresh? }` donde cada elemento es `doi:10...`, `pmid:123`, `arxiv:2401.00001`, una entrada `@article{...}` o un identificador sin prefijo detectado por su forma. Concurrencia acotada, fallos aislados por elemento, detección de duplicados.

Cada elemento lleva `status`, `lookupError?`, `duplicate?` y `evidenceId?`. Un identificador repetido se marca como `duplicate: true`; conserva `fail` si ya había fallado (un duplicado nunca rebaja el peor estado) y, en caso contrario, se eleva a `warn`. El `warnings[]` del lote cuenta los duplicados.

### `cite_fix`

Las mismas entradas que `cite_verify`. Devuelve `{ ok, bibtex, diffs[], status, evidenceId?, warnings[] }`. **Solo texto — nunca escribe en disco.**

### `cite_export`

Las mismas entradas de identificador que `cite_verify`, más `style` y los opcionales `volume`, `issue`, `publisher`, `url`, `language` (`zh` selecciona 等 en lugar de et al.) e `index` (número de referencia IEEE). Pasa un objeto `record` para formatear sin conexión.

| `style` | Formato |
|---|---|
| `gbt7714-numeric` (predeterminado) | 作者. 题名[J]. 刊名, 年, 卷(期): 页. DOI. |
| `apa` | Author, A. A., & Author, B. B. (Year). Title. *Journal, Volume*(Issue), pages. https://doi.org/… |
| `ieee` | [n] A. A. Author, "Title," *Journal*, vol. V, no. I, pp. P, Year. |
| `vancouver` | Author AB. Title. Journal. Year;Volume(Issue):Pages. |
| `bibtex` | `@article{key, …}` con una clave determinista |
| `ris` | `TY  - JOUR` … `ER  -` |
| `csl-json` | elemento CSL-JSON para procesadores externos |

Devuelve `{ ok, style, entry, missing[], evidenceId?, warnings[] }`. `missing` enumera los campos ausentes del registro; un identificador sigue pasando por la misma consulta al proveedor y por la misma ruta de evidencia REP que `cite_verify`.

### Códigos de error

`INVALID_INPUT` · `INVALID_BIBTEX` · `UNSUPPORTED_IDENTIFIER` · `STORE_ERROR` · `BATCH_TOO_LARGE`

Los fallos de red nunca se convierten en fallos de cita: aparecen como comprobaciones `skipped` (`network_error`, `rate_limited`, `unavailable` para los timeouts), establecen `lookupError: true` y dejan la evidencia `unchecked` con `notFound: false`.

## Semántica de las comprobaciones

| Comprobación | pass | fail / warn | skipped |
|---|---|---|---|
| `doi-exists` | Crossref devolvió el DOI | — | `not_found` cuando Crossref no tiene ese DOI |
| `other` (existencia de PMID/arXiv) | el proveedor devolvió el registro | — | `not_found` |
| `metadata-match` (título) | similitud ≥ `titleThreshold` | `fail` por debajo del umbral | — |
| `metadata-match` (autores) | todos los apellidos citados presentes | `warn` ≥50 %, si no `fail` | — |
| `metadata-match` (año) | exacto | `warn` ±1, `fail` en otro caso | — |
| `metadata-match` (revista/evento) | similitud ≥ 0.6 | `warn` | — |
| `metadata-match` (páginas) | igualdad normalizada | `warn` | — |
| `version-match` | cada identificador adicional coincide en el título con el principal | `warn` si discrepan | — |
| `retraction` | — | `warn` cuando el registro lleva un aviso de actualización | — |

`not_found` **debe** registrarse como `skipped` (lo imponen el almacén core de REP y el esquema). No es evidencia de fabricación ni evidencia de limpieza.

## Límites de red

- **Lista de permitidos**: `api.crossref.org`, `api.openalex.org`, `eutils.ncbi.nlm.nih.gov`, `export.arxiv.org` (solo HTTPS, sin credenciales, sin puerto personalizado).
- **Redirecciones**: se siguen manualmente y cada salto se revalida; una redirección a un host no permitido es un fallo duro `blocked_host`.
- **Tiempo y tasa**: timeout por solicitud, intervalo mínimo por host, un reintento acotado ante 429/503 (`Retry-After` respetado hasta 5 s).
- **Caché**: las respuestas de los proveedores se cachean bajo `<root>/cache` durante `cacheTtlMs` (7 días por defecto); `fresh` la omite. Un fallo de escritura en la caché es un cache miss, nunca un fallo.

## Configuración

| Clave | Predeterminado | Significado |
|---|---|---|
| `enabled` | `true` | `false` no monta nada |
| `root` | `.cite-verify` | raíz del almacén y de la caché |
| `userAgent` | `dsh-cite-verify/0.1.0 (…)` | se envía a cada proveedor |
| `mailto` | — | parámetros `tool`/`email` de PubMed |
| `timeoutMs` | `15000` | plazo por solicitud |
| `minIntervalMs` | `150` | intervalo mínimo por host |
| `retries` | `1` | reintentos ante 429/503 |
| `maxRedirects` | `3` | presupuesto de redirecciones (cada salto revalidado) |
| `cacheTtlMs` | `604800000` | vida de la caché (`0` la desactiva) |
| `titleThreshold` | `0.85` | similitud de título para un pass |
| `batchConcurrency` | `3` | consultas en paralelo |
| `maxBatch` | `50` | elementos por `cite_batch` |

Los valores inválidos fallan de forma explícita al montar.

## Límites de seguridad

- No se leen documentos; solo metadatos JSON/XML de cuatro hosts permitidos.
- Los cuerpos de respuesta se convierten en instantáneas inmutables; la evidencia registra la **URL** y el proveedor, nunca credenciales.
- Las comprobaciones de redirección y de lista de permitidos evitan SSRF a través de un host permitido.
- Sin telemetría, sin tokens, sin subir datos de usuario (la consulta va a la API pública de metadatos, como debe ser).

## Limitaciones conocidas (v0.1)

- **No se consulta el estado de retractación.** Solo se muestran los avisos `update-to` del propio registro resuelto, con una advertencia. La monitorización real es `dsh-retraction-watch`.
- **Metadatos solo de Crossref para los DOI.** OpenAlex está en la lista de permitidos pero aún no se usa como segunda opinión.
- **La comparación de autores se basa en apellidos.** Las partículas de los nombres y las transliteraciones pueden diferir; una discrepancia es una advertencia, no una prueba de que la cita sea errónea.
- **El análisis de BibTeX es un subconjunto** (sin expansión de macros; las llaves anidadas se conservan literalmente).
- **La caché puede estar obsoleta** hasta `cacheTtlMs`; usa `fresh` cuando importe.

## Evaluación

![dsh-cite-verify benchmark: una mockup ilustrativo (salida real renderizada) sobre 100 casos de cita congelados — precision y recall de existencia 1.00, F1 de campos 0.9774 y tres falsos positivos de abreviaturas de revista reportados](https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-demo.gif)

*Animado: la salida real por stdout del adaptador de benchmark sobre los fixtures congelados (sin red; reejecutado el 2026-11-21). Los tres falsos positivos son abreviaturas de revistas y se reportan, no se ocultan.*

### Benchmark — `dsh-research-bench` citations v0.1.0 (100 casos)

Comando (requiere el checkout de bench junto a este repositorio, o `BENCH_DIR`):

```sh
pnpm run bench:citations
```

Resultado (reproducible, conjunto de datos congelado, cada llamada al proveedor respondida desde los fixtures del caso — sin red):

| métrica | valor |
|---|---:|
| precision de existencia | **1.00** |
| recall de existencia | **1.00** |
| precision de campos | **0.9559** |
| recall de campos | **1.00** |
| F1 de campos | **0.9774** |
| precision de avisos de actualización | **1.00** |
| recall de avisos de actualización | **1.00** |
| tasa de falsos positivos en muestras limpias | **0.10** |
| tasa de coincidencia exacta | **0.97** |

Los tres falsos positivos son todos *abreviaturas de revista* (`J. Synth. Tests` vs `Journal of Synthetic Tests`) en citas por lo demás correctas: la comparación de la revista/evento es solapamiento de tokens con un umbral de 0.6 y no expande abreviaturas de revistas. Es una limitación conocida, que se reporta en lugar de ocultarse. Las diferencias de diacríticos/transliteración (`Müller`/`Muller`, `Østergård`/`Ostergard`) y los subtítulos omitidos ya no producen falsos positivos.

Predicciones sin procesar por caso: [`bench/results-citations.json`](bench/results-citations.json).

**Advertencia de alcance**: el conjunto de datos es sintético y limpio. Una puntuación de existencia de 1.0 indica que la lógica de comprobación asignó veredictos correctos a fixtures congelados; **no** predice la precisión en el mundo real, donde dominan la deriva de los proveedores, la transliteración y los metadatos ambiguos. `dsh-research-bench` es una partición de test y no se usa para ajuste.

### Pruebas unitarias y de integración

- **70 pruebas en 8 archivos**: límites HTTP (lista de permitidos, revalidación de redirecciones, reintentos, mapeo de timeouts), BibTeX (entradas con llaves y con paréntesis), comparación (incl. diacríticos/subtítulos y apellido+iniciales de PubMed), verificación (encontrado / no encontrado / timeout / PMID / arXiv / BibTeX / aviso de actualización / verificación cruzada de dos fuentes / caché / fresh, y `notFound` frente a `lookupError`, incl. un caso mixto de 404 + timeout), runtime (validez del registro REP, persistencia, reverificación sin conflicto de evidencia, aislamiento por lote, duplicados incl. estado que preserva fail, diffs de corrección), superficie de herramientas (incl. el renderizado de no encontrado frente a búsqueda fallida) y contrato del paquete.
- Cada interacción con un proveedor en la suite de pruebas está guionizada — la CI nunca depende de la red.

## Desarrollo

```sh
pnpm install
pnpm run typecheck
pnpm test
pnpm run build
pnpm run verify:package
```

## Licencia

Apache-2.0. Ningún código de terceros en tiempo de ejecución.

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
