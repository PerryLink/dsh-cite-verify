# dsh-cite-verify

**Verifica que las citas académicas existan y coincidan con metadatos autorizados de Crossref, PubMed y arXiv, respaldado por instantáneas inmutables REP v1.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-cite-verify real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-cite-verify-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **5,031** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-cite-verify); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Descripción general

`dsh-cite-verify` verifica citas académicas (DOI, PMID, ID de arXiv o BibTeX) frente a registros oficiales: **Crossref**, **PubMed E-utilities** y **arXiv Atom API**. Comprueba título, autores, año de publicación, revista/conferencia y números de página campo por campo, guarda la respuesta exacta de origen como una instantánea inmutable y registra un elemento de evidencia **REP v1**.

Para evitar acusaciones falsas, los identificadores no encontrados (`not_found`) se informan como `skipped` en lugar de fabricación, y los fallos de red se informan como `unchecked`.

## Inicio rápido

Instálalo en tu perfil de DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

Pide al asistente que verifique un DOI, PMID, ID de arXiv o entrada BibTeX con `cite_verify`, genere una entrada BibTeX corregida con `cite_fix` o formatee referencias verificadas con `cite_export`.

## Capacidades principales

- **Resolución de metadatos multirregistro (`cite_verify`)**: Resuelve DOI en Crossref, PMID en PubMed E-utilities e IDs de arXiv en la API Atom de arXiv, comparando título (similitud de tokens), apellidos de autores, año (`±1` marcado como advertencia), publicación y páginas.
- **Instantáneas de evidencia inmutables**: Guarda la respuesta bruta del proveedor como instantánea direccionada por contenido y registra comprobaciones estructuradas REP v1 cuando `dsh-research-core` está montado.
- **Reparación BibTeX no destructiva (`cite_fix`)**: Devuelve una entrada BibTeX corregida como texto sin modificar archivos `.bib` locales.
- **Exportación de citas multiestilo (`cite_export`)**: Formatea registros resueltos en **GB/T 7714 (numérico)**, **APA 7**, **IEEE**, **Vancouver**, **BibTeX**, **RIS** o **CSL-JSON**, señalando explícitamente los campos faltantes en lugar de adivinar.
- **Vinculación afirmación-cita (`cite_claim_support`)**: Comprueba si los metadatos o el resumen disponibles de un registro citado se alinean con una referencia de afirmación.

## Cómo funciona

![dsh-cite-verify verification pipeline](docs/assets/dsh-cite-verify-flow-v5-light.svg)

1. `cite_verify` analiza el identificador o entrada BibTeX de entrada y consulta el registro correspondiente (Crossref, PubMed o arXiv).
2. La respuesta bruta se hashea y almacena como instantánea inmutable, y cada campo de metadatos se compara de forma determinista contra la cita del usuario.
3. Se emiten comprobaciones estructuradas pass/warn/fail como evidencia REP v1, listas para `cite_fix`, `cite_export` o flujos posteriores de `dsh-claim-verify`.

## Comandos, herramientas e interfaz

| Herramienta | Propósito |
| --- | --- |
| `cite_verify` | Resuelve DOI/PMID/arXiv/BibTeX contra Crossref, PubMed o arXiv y comprueba título, autores, año, publicación y páginas |
| `cite_fix` | Genera una entrada BibTeX corregida en texto plano sin editar archivos en disco |
| `cite_export` | Exporta registros verificados en GB/T 7714, APA 7, IEEE, Vancouver, BibTeX, RIS o CSL-JSON |
| `cite_claim_support` | Vincula y comprueba el respaldo de afirmaciones frente a metadatos de citas verificados |

## Configuración

Todos los endpoints de registro, encabezados de correo de contacto (polite pool), tiempos de espera y esquemas de parámetros están documentados en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo lectura en archivos locales**: `cite_fix` devuelve BibTeX corregido como texto y nunca escribe en tu manuscrito ni en tus archivos `.bib`.
- **Veredictos conservadores**: `not_found` se informa como `skipped` (nunca se etiqueta automáticamente como alucinación o fabricación), y los errores sin conexión o de red se informan como `unchecked`.
- **Llamadas a API externas**: Solo envía identificadores de citas o cadenas de consulta a Crossref, PubMed E-utilities o arXiv Atom API; nunca se suben manuscritos completos.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensiones y uso avanzado

- **Combinar con `dsh-claim-verify`**: Pasa los IDs de evidencia REP creados por `cite_verify` a `claim_bind` para comprobar que el texto citado y las cifras coinciden con la fuente citada.
- **Combinar con `dsh-retraction-watch`**: Revisa los DOI verificados para detectar retractaciones o expresiones de preocupación antes de enviar el manuscrito.

## Preguntas frecuentes

**¿Por qué un DOI no encontrado se marca como `skipped` en lugar de `fail`?**
Un DOI puede ser recién asignado, estar embargado o indexado fuera de Crossref. Informar `skipped` evita falsos positivos de acusación de fabricación de citas.

**¿`cite_export` rellena números de página o volúmenes faltantes?**
No. Cualquier campo de metadatos faltante se informa explícitamente en lugar de adivinarse.

## Ecosistema e interoperabilidad

`dsh-cite-verify` forma parte del paquete `dsh-research-pack` y escribe evidencia estándar REP v1 mediante `dsh-research-core`. Consulta los 99 complementos en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm test
pnpm build
```

Con licencia [Apache-2.0](LICENSE). Complemento comunitario, no afiliado a DeepSeek.

<!-- automd:footer -->
