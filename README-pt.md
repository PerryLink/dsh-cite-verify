<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-tool-card-2026-12-13.png" width="100%" alt="Cartão real do resultado de dsh-cite-verify: a chamada cite_verify expandida na interface web do DeepSeek Harness, com os argumentos de entrada e o resultado da verificação de metadados no Crossref (warn: o DOI existe, título e revista coincidem; o ano citado 2021 difere em um ano do 2020 do registo e é marcado near/warn; a resposta do Crossref fica guardada como snapshot imutável e registada como evidência ev-cd217fa16b87)">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): renderização da interface web do resultado de <code>cite_verify</code> — a entrada é o fixture offline da resposta do Crossref `test/fixtures/crossref-work.json` do repositório e a saída é resultado da verificação de metadados no Crossref (warn: o DOI existe, título e revista coincidem; o ano citado 2021 difere em um ano do 2020 do registo e é marcado near/warn; a resposta do Crossref fica guardada como snapshot imutável e registada como evidência ev-cd217fa16b87). A sessão é um fixture construído a partir da saída real da ferramenta e carregado pelo host, não um mockup.</sub>

# dsh-cite-verify

Versão atual `0.2.13`。

**Verifique se uma citação existe — e se seus metadados estão corretos.**

*DOI / PMID / arXiv / BibTeX → a resposta do próprio provedor, verificações campo a campo, um snapshot endereçado por conteúdo e um registro de evidência REP. `not_found` é reportado como skipped, nunca como fabricação.*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

## O que faz

- Resolve `doi` via **Crossref**, `pmid` via **PubMed E-utilities** e `arxiv` via **API Atom do arXiv**.
- Compara a citação como escrita com o registro resolvido: **título** (similaridade de tokens), **autores** (sobrenomes), **ano** (±1 = aviso), **periódico/evento** e **páginas**.
- Armazena a resposta exata do provedor como um snapshot imutável e registra um **item de evidência REP v1** com essas verificações.
- `cite_fix` retorna uma entrada BibTeX corrigida **como texto** — nunca edita arquivos.
- `cite_export` formata o registro resolvido como **GB/T 7714 (numérico), APA 7, IEEE, Vancouver, BibTeX, RIS ou CSL-JSON** — campos ausentes são reportados, nunca adivinhados.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-flow-v5-light.svg" width="100%" alt="dsh-cite-verify estrutura: DOI/PMID/arXiv/BibTeX é resolvido por quatro provedores da lista de permissões, compara título, autores, ano, periódico/evento, páginas e versão campo a campo, armazena um snapshot imutável e um item de evidência REP, e deriva o status das verificações; not_found é registrado como skipped e o veredicto fica com o revisor">
</picture>

*Estrutura: resolver → comparar → registrar; `checks[]` e `status` são as duas saídas, e uma falha de rede é `unchecked` em vez de uma falha da citação. Os rótulos de token dentro do diagrama são os nomes reais das ferramentas e das verificações, então a mesma imagem serve aos cinco idiomas.*

O hero do README é agora uma **captura real do cartão de resultado da ferramenta**, `docs/assets/dsh-cite-verify-tool-card-2026-12-13.png`: `cite_verify` foi executada de verdade sobre o fixture offline da resposta do Crossref `test/fixtures/crossref-work.json` do repositório (execução local de `tool.execute()` + `tool.output.render()`; as entradas e respostas dos fornecedores vêm de fixtures do repositório ou recursos incluídos, e a construção da entrada está registada no `capture.json` ao lado); a sua saída foi transformada por `make-session.mjs` numa sessão fixture v4 validada pelo host, renderizada pela interface web do DSH dsh-v0.3.0-rc.1 num `DSH_HOME` isolado e capturada com Playwright (2026-12-13; pipeline de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Os banners hero antigos gerados, o diagrama de fluxo e as imagens de demonstração permanecem em `docs/assets/` para ligações externas e continuam a ser mockups ilustrativos.

## O que não faz

- **Sem busca por título.** É preciso fornecer um identificador (DOI/PMID/arXiv/BibTeX). “Encontre para mim um artigo que diga X” é outro plugin.
- **Sem monitoramento de retratações.** A v0.1 apenas reporta avisos de atualização anexados ao próprio registro resolvido (`update-to`); decidir se um trabalho foi retratado exige `dsh-retraction-watch` (W2).
- **Sem leitura de PDF.** Isso é `dsh-doc-anchor`.
- **Sem scraping.** Apenas as quatro APIs HTTPS da lista de permissões; sem CNKI, sem Sci-Hub, sem contornar paywalls.
- **Sem reparo silencioso.** `cite_fix` reporta diffs; aplicá-los é decisão do usuário.
- **Sem mecanismo de estilos nem reescrita de maiúsculas/minúsculas.** Sete formatos embutidos; CSL-JSON é a válvula de escape para `citeproc` externo. O título é preservado como fornecido.

## Compatibilidade

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.1` (verificado em 2026-12-12); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; as faixas de peers DSH estão em `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (testado em `24.22.1`), somente ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| Dependências de runtime | **zero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-cite-verify
dsh --profile <name> --dump-config | grep dsh-cite-verify
dsh plugin --profile <name> remove dsh-cite-verify
```

Quando `ctx.researchEvidence` está montado, a evidência vai para lá; caso contrário, o plugin usa seu próprio armazenamento core sob `root`.

## Ferramentas

### `cite_verify`

| Parâmetro | Tipo | Observações |
|---|---|---|
| `doi` / `pmid` / `arxiv` | string | pelo menos um identificador (ou `bibtex`) |
| `bibtex` | string | a entrada fornece o identificador **e** os campos esperados |
| `title`, `authors`, `year`, `venue`, `pages` | | campos como citados, comparados com o registro |
| `fresh` | boolean | ignora o cache de respostas |

Retorna `{ ok, status, notFound, lookupError, resolved, checks[], evidenceId, recordPath?, warnings[] }`.

`notFound` é true **apenas** quando nenhum provedor retornou um registro, pelo menos um retornou 404 de forma definitiva e nenhuma consulta falhou. `lookupError` é true quando uma falha de rede, timeout, 5xx ou resposta não analisável impediram uma verificação — essa resposta é `unchecked` e não deve ser lida como “nenhum registro encontrado”. Se um identificador falha enquanto outro é resolvido, o registro ainda é retornado com `lookupError: true`.

`status` é derivado das verificações: qualquer `fail` → `fail`, qualquer `warn` → `warn`, qualquer `pass` → `ok`, nada verificado → `unchecked`.

### `cite_batch`

`{ citations: string[], fresh? }` em que cada item é `doi:10...`, `pmid:123`, `arxiv:2401.00001`, uma entrada `@article{...}` ou um identificador puro detectado pela forma. Concorrência limitada, falhas por item, detecção de duplicatas.

Cada item carrega `status`, `lookupError?`, `duplicate?` e `evidenceId?`. Um identificador repetido é marcado como `duplicate: true`; mantém `fail` se já falhou (uma duplicata nunca rebaixa o pior status) e, caso contrário, é elevado a `warn`. O `warnings[]` do lote conta as duplicatas.

### `cite_fix`

Mesmas entradas de `cite_verify`. Retorna `{ ok, bibtex, diffs[], status, evidenceId?, warnings[] }`. **Somente texto — nunca grava em disco.**

### `cite_export`

Mesmas entradas de identificador de `cite_verify`, mais `style` e os opcionais `volume`, `issue`, `publisher`, `url`, `language` (`zh` seleciona 等 em vez de et al.) e `index` (número de referência IEEE). Passe um objeto `record` para formatar offline.

| `style` | Formato |
|---|---|
| `gbt7714-numeric` (padrão) | 作者. 题名[J]. 刊名, 年, 卷(期): 页. DOI. |
| `apa` | Author, A. A., & Author, B. B. (Year). Title. *Journal, Volume*(Issue), pages. https://doi.org/… |
| `ieee` | [n] A. A. Author, "Title," *Journal*, vol. V, no. I, pp. P, Year. |
| `vancouver` | Author AB. Title. Journal. Year;Volume(Issue):Pages. |
| `bibtex` | `@article{key, …}` com uma chave determinística |
| `ris` | `TY  - JOUR` … `ER  -` |
| `csl-json` | item CSL-JSON para processadores externos |

Retorna `{ ok, style, entry, missing[], evidenceId?, warnings[] }`. `missing` lista os campos ausentes do registro; um identificador ainda passa pela mesma consulta ao provedor e pelo mesmo caminho de evidência REP de `cite_verify`.

### Códigos de erro

`INVALID_INPUT` · `INVALID_BIBTEX` · `UNSUPPORTED_IDENTIFIER` · `STORE_ERROR` · `BATCH_TOO_LARGE`

Falhas de rede nunca se tornam falhas de citação: aparecem como verificações `skipped` (`network_error`, `rate_limited`, `unavailable` para timeouts), definem `lookupError: true` e deixam a evidência `unchecked` com `notFound: false`.

## Semântica das verificações

| Verificação | pass | fail / warn | skipped |
|---|---|---|---|
| `doi-exists` | o Crossref retornou o DOI | — | `not_found` quando o Crossref não tem esse DOI |
| `other` (existência de PMID/arXiv) | o provedor retornou o registro | — | `not_found` |
| `metadata-match` (título) | similaridade ≥ `titleThreshold` | `fail` abaixo do limiar | — |
| `metadata-match` (autores) | todos os sobrenomes citados presentes | `warn` ≥50 %, senão `fail` | — |
| `metadata-match` (ano) | exato | `warn` ±1, `fail` caso contrário | — |
| `metadata-match` (periódico/evento) | similaridade ≥ 0.6 | `warn` | — |
| `metadata-match` (páginas) | igualdade normalizada | `warn` | — |
| `version-match` | cada identificador adicional concorda no título com o principal | `warn` em caso de divergência | — |
| `retraction` | — | `warn` quando o registro carrega um aviso de atualização | — |

`not_found` **deve** ser registrado como `skipped` (imposto pelo armazenamento core do REP e pelo schema). Não é evidência de fabricação nem evidência de limpeza.

## Limites de rede

- **Lista de permissões**: `api.crossref.org`, `api.openalex.org`, `eutils.ncbi.nlm.nih.gov`, `export.arxiv.org` (somente HTTPS, sem credenciais, sem porta personalizada).
- **Redirecionamentos**: seguidos manualmente, cada salto revalidado; um redirecionamento para um host fora da lista de permissões é uma falha rígida `blocked_host`.
- **Tempo e taxa**: timeout por requisição, intervalo mínimo por host, uma retentativa limitada em 429/503 (`Retry-After` respeitado até 5 s).
- **Cache**: respostas dos provedores ficam em cache sob `<root>/cache` por `cacheTtlMs` (7 dias por padrão); `fresh` ignora. Uma falha de escrita no cache é um cache miss, nunca uma falha.

## Configuração

| Chave | Padrão | Significado |
|---|---|---|
| `enabled` | `true` | `false` não monta nada |
| `root` | `.cite-verify` | raiz do armazenamento e do cache |
| `userAgent` | `dsh-cite-verify/0.1.0 (…)` | enviado a cada provedor |
| `mailto` | — | parâmetros `tool`/`email` do PubMed |
| `timeoutMs` | `15000` | prazo por requisição |
| `minIntervalMs` | `150` | intervalo mínimo por host |
| `retries` | `1` | retentativas em 429/503 |
| `maxRedirects` | `3` | orçamento de redirecionamentos (cada salto revalidado) |
| `cacheTtlMs` | `604800000` | tempo de vida do cache (`0` o desativa) |
| `titleThreshold` | `0.85` | similaridade de título para um pass |
| `batchConcurrency` | `3` | consultas em paralelo |
| `maxBatch` | `50` | itens por `cite_batch` |

Valores inválidos falham de forma explícita na montagem.

## Limites de segurança

- Documentos não são lidos; apenas metadados JSON/XML de quatro hosts permitidos.
- Os corpos das respostas se tornam snapshots imutáveis; a evidência registra a **URL** e o provedor, nunca credenciais.
- As verificações de redirecionamento e de lista de permissões impedem SSRF por meio de um host permitido.
- Sem telemetria, sem tokens, sem upload de dados do usuário (a consulta vai para a API pública de metadados, como deve ser).

## Limitações conhecidas (v0.1)

- **O status de retratação não é consultado.** Apenas os avisos `update-to` do próprio registro resolvido são exibidos, com um aviso. O monitoramento real é `dsh-retraction-watch`.
- **Metadados somente do Crossref para DOIs.** O OpenAlex está na lista de permissões, mas ainda não é usado como segunda opinião.
- **A comparação de autores é baseada em sobrenomes.** Partículas de nomes e transliterações podem diferir; uma divergência é um aviso, não prova de citação errada.
- **A análise de BibTeX é um subconjunto** (sem expansão de macros; chaves aninhadas preservadas literalmente).
- **O cache pode estar desatualizado** por até `cacheTtlMs`; use `fresh` quando importar.

## Avaliação

![dsh-cite-verify benchmark: uma mockup ilustrativo (saída real renderizada) sobre 100 casos de citação congelados — precision e recall de existência 1.00, F1 de campos 0.9774 e três falsos positivos de abreviações de periódico reportados](https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-demo.gif)

*Animado: a saída real de stdout do adaptador de benchmark sobre os fixtures congelados (sem rede; reexecutado em 2026-11-21). Os três falsos positivos são abreviações de periódicos e são reportados, não escondidos.*

### Benchmark — `dsh-research-bench` citations v0.1.0 (100 casos)

Comando (requer o checkout do bench ao lado deste repositório, ou `BENCH_DIR`):

```sh
pnpm run bench:citations
```

Resultado (reproduzível, conjunto de dados congelado, cada chamada ao provedor respondida pelos fixtures do caso — sem rede):

| métrica | valor |
|---|---:|
| precision de existência | **1.00** |
| recall de existência | **1.00** |
| precision de campos | **0.9559** |
| recall de campos | **1.00** |
| F1 de campos | **0.9774** |
| precision de avisos de atualização | **1.00** |
| recall de avisos de atualização | **1.00** |
| taxa de falsos positivos em amostras limpas | **0.10** |
| taxa de correspondência exata | **0.97** |

Os três falsos positivos são todos *abreviações de periódico* (`J. Synth. Tests` vs `Journal of Synthetic Tests`) em citações que de resto estão corretas: a comparação de periódico/evento é sobreposição de tokens com limiar de 0.6 e não expande abreviações de periódicos. Essa é uma limitação conhecida, reportada em vez de escondida. Diferenças de diacríticos/transliteração (`Müller`/`Muller`, `Østergård`/`Ostergard`) e subtítulos omitidos não geram mais falsos positivos.

Previsões brutas por caso: [`bench/results-citations.json`](bench/results-citations.json).

**Aviso de escopo**: o conjunto de dados é sintético e limpo. Uma pontuação de existência 1.0 diz que a lógica de verificação mapeia fixtures congelados para veredictos corretos; **não** prevê a precisão no mundo real, onde dominam a deriva dos provedores, a transliteração e metadados ambíguos. O `dsh-research-bench` é um split de teste e não é usado para ajuste.

### Testes unitários e de integração

- **70 testes em 8 arquivos**: limites HTTP (lista de permissões, revalidação de redirecionamentos, retentativas, mapeamento de timeouts), BibTeX (entradas com chaves e com parênteses), comparação (incl. diacríticos/subtítulo e sobrenome+iniciais do PubMed), verificação (encontrado / não encontrado / timeout / PMID / arXiv / BibTeX / aviso de atualização / verificação cruzada de duas fontes / cache / fresh, e `notFound` vs `lookupError`, incl. um caso misto de 404 + timeout), runtime (validade do registro REP, persistência, reverificação sem conflito de evidência, localidade de lotes, duplicatas incl. status que preserva fail, diffs de correção), superfície de ferramentas (incl. a renderização de não encontrado vs consulta com falha) e contrato do pacote.
- Toda interação com provedores na suíte de testes é roteirizada — a CI nunca depende da rede.

## Desenvolvimento

```sh
pnpm install
pnpm run typecheck
pnpm test
pnpm run build
pnpm run verify:package
```

## Licença

Apache-2.0. Nenhum código de terceiros em runtime.

## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
