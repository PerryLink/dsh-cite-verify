# dsh-cite-verify

**Verifique se citações acadêmicas existem e correspondem aos metadados oficiais de Crossref, PubMed e arXiv — com respaldo de snapshots imutáveis REP v1.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

![dsh-cite-verify real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-cite-verify-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **5,031** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-cite-verify); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Visão geral

`dsh-cite-verify` verifica citações acadêmicas (DOI, PMID, ID do arXiv ou BibTeX) em registros oficiais — **Crossref**, **PubMed E-utilities** e **arXiv Atom API**. Confere título, autores, ano de publicação, periódico/evento e páginas campo a campo, armazena a resposta exata da fonte como snapshot imutável e registra um item de evidência **REP v1**.

Para evitar falsas acusações, identificadores não encontrados (`not_found`) são reportados como `skipped` em vez de fabricação, e falhas de rede são reportadas como `unchecked`.

## Início rápido

Instale no seu perfil do DeepSeek Harness:

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

Peça ao assistente para verificar um DOI, PMID, ID do arXiv ou entrada BibTeX com `cite_verify`, gerar um BibTeX corrigido com `cite_fix` ou formatar referências verificadas com `cite_export`.

## Recursos principais

- **Resolução multirregistro (`cite_verify`)**: Resolve DOIs via Crossref, PMIDs via PubMed E-utilities e IDs do arXiv via arXiv Atom API, comparando título (similaridade de tokens), sobrenomes dos autores, ano (`±1` marcado como aviso), veículo e páginas.
- **Snapshots imutáveis de evidência**: Salva a resposta bruta do provedor como snapshot endereçado por conteúdo e registra verificações estruturadas REP v1 quando `dsh-research-core` está montado.
- **Reparo BibTeX não destrutivo (`cite_fix`)**: Retorna a entrada BibTeX corrigida como texto sem modificar arquivos `.bib` locais.
- **Exportação multiestilo (`cite_export`)**: Formata registros resolvidos em **GB/T 7714 (numérico)**, **APA 7**, **IEEE**, **Vancouver**, **BibTeX**, **RIS** ou **CSL-JSON**, sinalizando campos ausentes em vez de adivinhar.
- **Vínculo afirmação-citação (`cite_claim_support`)**: Verifica se os metadados ou resumo disponíveis de um registro citado se alinham à referência de uma afirmação.

## Como funciona

![dsh-cite-verify verification pipeline](docs/assets/dsh-cite-verify-flow-v5-light.svg)

1. `cite_verify` analisa o identificador ou entrada BibTeX fornecida e consulta o registro correspondente (Crossref, PubMed ou arXiv).
2. A resposta bruta é hasheada e salva como snapshot imutável, e cada campo de metadados é comparado deterministicamente com a citação do usuário.
3. Verificações estruturadas pass/warn/fail são emitidas como evidência REP v1, prontas para `cite_fix`, `cite_export` ou fluxos seguintes de `dsh-claim-verify`.

## Comandos, ferramentas e interface

| Ferramenta | Finalidade |
| --- | --- |
| `cite_verify` | Resolve DOI/PMID/arXiv/BibTeX via Crossref, PubMed ou arXiv e verifica título, autores, ano, veículo e páginas |
| `cite_fix` | Gera uma entrada BibTeX corrigida em texto puro sem editar arquivos em disco |
| `cite_export` | Exporta registros verificados em GB/T 7714, APA 7, IEEE, Vancouver, BibTeX, RIS ou CSL-JSON |
| `cite_claim_support` | Vincula e verifica suporte de afirmações com metadados de citação verificados |

## Configuração

Todos os endpoints de registro, cabeçalhos de e-mail de contato (polite pool), timeouts e esquemas de parâmetros estão documentados em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente leitura em arquivos locais**: `cite_fix` retorna BibTeX corrigido em texto e nunca grava no seu manuscrito ou arquivos `.bib`.
- **Vereditos conservadores**: `not_found` é reportado como `skipped` (nunca rotulado automaticamente como alucinação ou fabricação), e erros offline/de rede são reportados como `unchecked`.
- **Chamadas de API externas**: Envia apenas identificadores de citação ou consultas para Crossref, PubMed E-utilities ou arXiv Atom API; manuscritos completos nunca são enviados.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1` · Node.js `^24.22.3 || >=26.13.1` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensões e uso avançado

- **Combine com `dsh-claim-verify`**: Passe IDs de evidência REP criados por `cite_verify` para `claim_bind` para verificar se trechos citados e números batem com a fonte.
- **Combine com `dsh-retraction-watch`**: Verifique DOIs confirmados quanto a retratações ou expressões de preocupação antes da submissão.

## Perguntas frequentes

**Por que um DOI não encontrado é marcado como `skipped` em vez de `fail`?**
Um DOI pode ser recém-emitido, estar embargado ou indexado fora do Crossref. Reportar `skipped` evita falsos positivos de acusação de fabricação.

**O `cite_export` preenche números de página ou volumes ausentes?**
Não. Qualquer campo ausente é explicitamente informado em vez de adivinhado.

## Ecossistema e interoperabilidade

`dsh-cite-verify` integra o pacote `dsh-research-pack` e grava evidências padrão REP v1 via `dsh-research-core`. Veja todos os 99 plugins em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm test
pnpm build
```

Licenciado sob a [Licença Apache-2.0](LICENSE). Plugin comunitário, não afiliado à DeepSeek.

<!-- automd:footer -->
