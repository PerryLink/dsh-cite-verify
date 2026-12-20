<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-tool-card-2026-12-13.png" width="100%" alt="dsh-cite-verify का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में cite_verify कॉल खुला हुआ, उसके इनपुट आर्ग्युमेंट और Crossref मेटाडेटा जाँच परिणाम (warn: DOI मौजूद है, शीर्षक और पत्रिका मेल खाते हैं; उद्धृत वर्ष 2021 रिकॉर्ड के 2020 से एक वर्ष भिन्न है और near/warn दर्ज हुआ; Crossref का उत्तर अपरिवर्तनीय स्नैपशॉट के रूप में संग्रहीत और ev-cd217fa16b87 के रूप में दर्ज)">

<sub>वास्तविक स्क्रीनशॉट (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): <code>cite_verify</code> टूल-परिणाम का Web UI रेंडर — इनपुट रिपॉज़िटरी का ऑफ़लाइन Crossref उत्तर fixture `test/fixtures/crossref-work.json` है और आउटपुट Crossref मेटाडेटा जाँच परिणाम (warn: DOI मौजूद है, शीर्षक और पत्रिका मेल खाते हैं; उद्धृत वर्ष 2021 रिकॉर्ड के 2020 से एक वर्ष भिन्न है और near/warn दर्ज हुआ; Crossref का उत्तर अपरिवर्तनीय स्नैपशॉट के रूप में संग्रहीत और ev-cd217fa16b87 के रूप में दर्ज)। सत्र वास्तविक टूल-आउटपुट से बनाए fixture से लोड हुआ, कोई mockup नहीं।</sub>

# dsh-cite-verify

वर्तमान संस्करण `0.2.15`।

**सत्यापित करें कि कोई साइटेशन मौजूद है — और उसका मेटाडेटा सही भी है।**

*DOI / PMID / arXiv / BibTeX → प्रदाता का अपना उत्तर, फ़ील्ड-दर-फ़ील्ड जाँच, एक कंटेंट-एड्रेस्ड स्नैपशॉट और एक REP एविडेंस रिकॉर्ड। `not_found` को skipped के रूप में रिपोर्ट किया जाता है, कभी फ़ैब्रिकेशन के रूप में नहीं।*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

## यह क्या करता है

- `doi` को **Crossref** से, `pmid` को **PubMed E-utilities** से और `arxiv` को **arXiv Atom API** से हल करता है।
- लिखी गई साइटेशन की तुलना हल किए गए रिकॉर्ड से करता है: **शीर्षक** (टोकन समानता), **लेखक** (कुलनाम), **वर्ष** (±1 = चेतावनी), **पत्रिका/सम्मेलन** और **पृष्ठ**।
- प्रदाता के सटीक रिस्पॉन्स को अपरिवर्तनीय स्नैपशॉट के रूप में संग्रहीत करता है और उन जाँचों के साथ एक **REP v1 एविडेंस आइटम** पंजीकृत करता है।
- `cite_fix` सुधरी हुई BibTeX एंट्री **टेक्स्ट के रूप में** लौटाता है — वह कभी फ़ाइलें संपादित नहीं करता।
- `cite_export` हल किए गए रिकॉर्ड को **GB/T 7714 (संख्यात्मक), APA 7, IEEE, Vancouver, BibTeX, RIS या CSL-JSON** के रूप में फ़ॉर्मैट करता है — अनुपस्थित फ़ील्ड रिपोर्ट किए जाते हैं, कभी अनुमान नहीं लगाया जाता।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-flow-v5-light.svg" width="100%" alt="dsh-cite-verify संरचना: DOI/PMID/arXiv/BibTeX चार अनुमति-सूचीबद्ध प्रदाताओं से हल होता है, शीर्षक, लेखक, वर्ष, पत्रिका/सम्मेलन, पृष्ठ और संस्करण की फ़ील्ड-दर-फ़ील्ड तुलना करता है, एक अपरिवर्तनीय स्नैपशॉट और एक REP एविडेंस आइटम संग्रहीत करता है, और जाँचों से status व्युत्पन्न करता है; not_found को skipped के रूप में दर्ज किया जाता है और अंतिम निर्णय समीक्षक के पास रहता है">
</picture>

*संरचना: हल करना → तुलना करना → दर्ज करना; `checks[]` और `status` दो आउटपुट हैं, और नेटवर्क विफलता `unchecked` होती है, साइटेशन की विफलता नहीं। डायग्राम के अंदर टोकन लेबल असली टूल और जाँचों के नाम हैं, इसलिए एक ही चित्र पाँचों भाषाओं के लिए काम आता है।*

README का hero अब **वास्तविक टूल-परिणाम स्क्रीनशॉट** है, `docs/assets/dsh-cite-verify-tool-card-2026-12-13.png`: `cite_verify` रिपॉज़िटरी का ऑफ़लाइन Crossref उत्तर fixture `test/fixtures/crossref-work.json` पर वास्तव में चलाया गया (स्थानीय रूप से `tool.execute()` + `tool.output.render()`; इनपुट और provider उत्तर रिपॉज़िटरी के टेस्ट fixtures या बंडल संसाधनों से हैं, और इनपुट निर्माण पास के `capture.json` में दर्ज है); इसका आउटपुट `make-session.mjs` से होस्ट द्वारा सत्यापित v4 सत्र fixture बनाया गया, अलग `DSH_HOME` में DSH dsh-v0.3.0-rc.1 Web UI ने उसे रेंडर किया और Playwright से स्क्रीनशॉट लिया गया (2026-12-13; कैप्चर पाइपलाइन: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md))। पुराने प्रोग्रामेटिक hero, फ़्लो डायग्राम और डेमो चित्र बाहरी लिंक के लिए `docs/assets/` में बने रहते हैं और इलस्ट्रेटिव mockups ही हैं।

## यह क्या नहीं करता

- **शीर्षक से खोज नहीं।** आपको एक पहचानकर्ता (DOI/PMID/arXiv/BibTeX) देना होगा। “मुझे ऐसा पेपर खोजकर दो जो X कहता है” दूसरे प्लगइन का काम है।
- **रिट्रैक्शन की निगरानी नहीं।** v0.1 केवल हल किए गए रिकॉर्ड से जुड़ी अपडेट सूचनाएँ (`update-to`) रिपोर्ट करता है; किसी काम के रिट्रैक्ट होने का फ़ैसला `dsh-retraction-watch` (W2) पर है।
- **PDF पढ़ना नहीं।** वह `dsh-doc-anchor` का काम है।
- **स्क्रैपिंग नहीं।** केवल चार अनुमति-सूचीबद्ध HTTPS API; न CNKI, न Sci-Hub, न पेवॉल बायपास।
- **चुपचाप मरम्मत नहीं।** `cite_fix` डिफ़ रिपोर्ट करता है; उन्हें लागू करना उपयोगकर्ता का फ़ैसला है।
- **कोई स्टाइल इंजन नहीं और केस रीराइटिंग नहीं।** सात अंतर्निहित फ़ॉर्मैट; बाहरी `citeproc` के लिए CSL-JSON एस्केप हैच है। शीर्षक जैसा दिया गया है वैसा ही रहता है।

## संगतता

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4` (2026-12-18 को सत्यापित); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; DSH peer श्रेणियाँ `package.json` में हैं। |
| Node | `^22.19.0 \|\| >=24.9.0` (`24.22.1` पर परीक्षित), केवल ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| रनटाइम निर्भरताएँ | **शून्य** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-cite-verify
dsh --profile <name> --dump-config | grep dsh-cite-verify
dsh plugin --profile <name> remove dsh-cite-verify
```

जब `ctx.researchEvidence` माउंट होता है तो एविडेंस वहीं जाता है; अन्यथा प्लगइन `root` के अंतर्गत अपना core स्टोर इस्तेमाल करता है।

## टूल

### `cite_verify`

| पैरामीटर | प्रकार | नोट्स |
|---|---|---|
| `doi` / `pmid` / `arxiv` | string | कम से कम एक पहचानकर्ता (या `bibtex`) |
| `bibtex` | string | एंट्री पहचानकर्ता **और** अपेक्षित फ़ील्ड दोनों देती है |
| `title`, `authors`, `year`, `venue`, `pages` | | उद्धृत किए गए फ़ील्ड, रिकॉर्ड से तुलना के लिए |
| `fresh` | boolean | रिस्पॉन्स कैश को बायपास करता है |

लौटाता है `{ ok, status, notFound, lookupError, resolved, checks[], evidenceId, recordPath?, warnings[] }`।

`notFound` केवल तब true होता है जब किसी भी प्रदाता ने रिकॉर्ड नहीं लौटाया, कम से कम एक ने निश्चित रूप से 404 लौटाया, और कोई लुकअप विफल नहीं हुआ। `lookupError` तब true होता है जब नेटवर्क विफलता, टाइमआउट, 5xx या अपार्सेबल रिस्पॉन्स ने किसी जाँच को रोक दिया — वह उत्तर `unchecked` होता है और उसे “कोई रिकॉर्ड नहीं मिला” के रूप में नहीं पढ़ा जाना चाहिए। यदि एक पहचानकर्ता विफल होता है जबकि दूसरा हल हो जाता है, तो रिकॉर्ड फिर भी `lookupError: true` के साथ लौटाया जाता है।

`status` जाँचों से व्युत्पन्न होता है: कोई भी `fail` → `fail`, कोई भी `warn` → `warn`, कोई भी `pass` → `ok`, कुछ भी जाँचा न गया → `unchecked`।

### `cite_batch`

`{ citations: string[], fresh? }` जहाँ प्रत्येक आइटम `doi:10...`, `pmid:123`, `arxiv:2401.00001`, एक `@article{...}` एंट्री, या आकार से पहचाना गया बिना उपसर्ग वाला पहचानकर्ता है। सीमित कॉन्करेंसी, प्रति-आइटम विफलताएँ, डुप्लिकेट पहचान।

प्रत्येक आइटम `status`, `lookupError?`, `duplicate?` और `evidenceId?` ले जाता है। बार-बार आने वाला पहचानकर्ता `duplicate: true` के रूप में चिह्नित होता है; यदि वह पहले ही विफल हो चुका है तो `fail` बना रहता है (डुप्लिकेट कभी भी सबसे खराब स्टेटस को नीचे नहीं गिराता) और अन्यथा `warn` तक बढ़ा दिया जाता है। बैच का `warnings[]` डुप्लिकेट की गिनती करता है।

### `cite_fix`

`cite_verify` जैसे ही इनपुट। लौटाता है `{ ok, bibtex, diffs[], status, evidenceId?, warnings[] }`। **केवल टेक्स्ट — कभी डिस्क पर नहीं लिखता।**

### `cite_export`

`cite_verify` जैसे ही पहचानकर्ता इनपुट, साथ में `style` और वैकल्पिक `volume`, `issue`, `publisher`, `url`, `language` (`zh` et al. के बजाय 等 चुनता है) और `index` (IEEE संदर्भ संख्या)। ऑफ़लाइन फ़ॉर्मैट करने के लिए `record` ऑब्जेक्ट पास करें।

| `style` | फ़ॉर्मैट |
|---|---|
| `gbt7714-numeric` (डिफ़ॉल्ट) | 作者. 题名[J]. 刊名, 年, 卷(期): 页. DOI. |
| `apa` | Author, A. A., & Author, B. B. (Year). Title. *Journal, Volume*(Issue), pages. https://doi.org/… |
| `ieee` | [n] A. A. Author, "Title," *Journal*, vol. V, no. I, pp. P, Year. |
| `vancouver` | Author AB. Title. Journal. Year;Volume(Issue):Pages. |
| `bibtex` | `@article{key, …}` डिटर्मिनिस्टिक key के साथ |
| `ris` | `TY  - JOUR` … `ER  -` |
| `csl-json` | बाहरी प्रोसेसर के लिए CSL-JSON आइटम |

लौटाता है `{ ok, style, entry, missing[], evidenceId?, warnings[] }`। `missing` रिकॉर्ड में अनुपस्थित फ़ील्ड की सूची देता है; पहचानकर्ता अब भी `cite_verify` जैसे ही प्रदाता लुकअप और REP एविडेंस पथ से गुज़रता है।

### त्रुटि कोड

`INVALID_INPUT` · `INVALID_BIBTEX` · `UNSUPPORTED_IDENTIFIER` · `STORE_ERROR` · `BATCH_TOO_LARGE`

नेटवर्क विफलताएँ कभी साइटेशन विफलता नहीं बनतीं: वे `skipped` जाँचों के रूप में दिखती हैं (`network_error`, `rate_limited`, टाइमआउट के लिए `unavailable`), `lookupError: true` सेट करती हैं, और एविडेंस को `unchecked` व `notFound: false` पर छोड़ देती हैं।

## जाँचों का अर्थ

| जाँच | pass | fail / warn | skipped |
|---|---|---|---|
| `doi-exists` | Crossref ने DOI लौटाया | — | `not_found` जब Crossref के पास वह DOI नहीं है |
| `other` (PMID/arXiv अस्तित्व) | प्रदाता ने रिकॉर्ड लौटाया | — | `not_found` |
| `metadata-match` (शीर्षक) | समानता ≥ `titleThreshold` | थ्रेशोल्ड से नीचे `fail` | — |
| `metadata-match` (लेखक) | उद्धृत सभी कुलनाम मौजूद | ≥50 % पर `warn`, अन्यथा `fail` | — |
| `metadata-match` (वर्ष) | सटीक | ±1 पर `warn`, अन्यथा `fail` | — |
| `metadata-match` (पत्रिका/सम्मेलन) | समानता ≥ 0.6 | `warn` | — |
| `metadata-match` (पृष्ठ) | सामान्यीकृत समानता | `warn` | — |
| `version-match` | प्रत्येक अतिरिक्त पहचानकर्ता शीर्षक पर प्राथमिक से सहमत होता है | असमानता पर `warn` | — |
| `retraction` | — | जब रिकॉर्ड में अपडेट सूचना हो तो `warn` | — |

`not_found` को **अनिवार्य रूप से** `skipped` के रूप में दर्ज किया जाना चाहिए (REP core स्टोर और स्कीमा इसे लागू करते हैं)। यह न फ़ैब्रिकेशन का सबूत है और न साफ़-सुथरेपन का सबूत।

## नेटवर्क सीमाएँ

- **अनुमति सूची**: `api.crossref.org`, `api.openalex.org`, `eutils.ncbi.nlm.nih.gov`, `export.arxiv.org` (केवल HTTPS, कोई क्रेडेंशियल नहीं, कोई कस्टम पोर्ट नहीं)।
- **रीडायरेक्ट**: मैन्युअल रूप से फ़ॉलो किए जाते हैं, हर हॉप फिर से सत्यापित होती है; अनुमति सूची से बाहर के होस्ट पर रीडायरेक्ट एक कठोर `blocked_host` विफलता है।
- **समय और दर**: प्रति-अनुरोध टाइमआउट, प्रति-होस्ट न्यूनतम अंतराल, 429/503 पर एक सीमित रीट्राय (`Retry-After` का 5 सेकंड तक पालन)।
- **कैश**: प्रदाता के रिस्पॉन्स `<root>/cache` के अंतर्गत `cacheTtlMs` (डिफ़ॉल्ट 7 दिन) के लिए कैश होते हैं; `fresh` इसे बायपास करता है। कैश लिखने की विफलता एक कैश मिस है, कभी विफलता नहीं।

## कॉन्फ़िगरेशन

| कुंजी | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | `false` होने पर कुछ भी माउंट नहीं होता |
| `root` | `.cite-verify` | स्टोर + कैश रूट |
| `userAgent` | `dsh-cite-verify/0.1.0 (…)` | हर प्रदाता को भेजा जाता है |
| `mailto` | — | PubMed के `tool`/`email` पैरामीटर |
| `timeoutMs` | `15000` | प्रति-अनुरोध समय-सीमा |
| `minIntervalMs` | `150` | प्रति-होस्ट न्यूनतम अंतराल |
| `retries` | `1` | 429/503 पर रीट्राय |
| `maxRedirects` | `3` | रीडायरेक्ट बजट (हर हॉप फिर से सत्यापित) |
| `cacheTtlMs` | `604800000` | कैश जीवनकाल (`0` इसे बंद करता है) |
| `titleThreshold` | `0.85` | pass के लिए शीर्षक समानता |
| `batchConcurrency` | `3` | समानांतर लुकअप |
| `maxBatch` | `50` | प्रति `cite_batch` आइटम |

अमान्य मान माउंट के समय स्पष्ट रूप से विफल होते हैं।

## सुरक्षा सीमाएँ

- दस्तावेज़ पढ़े नहीं जाते; केवल चार अनुमति-सूचीबद्ध होस्ट से JSON/XML मेटाडेटा।
- रिस्पॉन्स बॉडी अपरिवर्तनीय स्नैपशॉट बनती हैं; एविडेंस **URL** और प्रदाता दर्ज करता है, क्रेडेंशियल कभी नहीं।
- रीडायरेक्ट और अनुमति-सूची जाँचें किसी अनुमत होस्ट के ज़रिए SSRF रोकती हैं।
- कोई टेलीमेट्री नहीं, कोई टोकन नहीं, उपयोगकर्ता डेटा का कोई अपलोड नहीं (क्वेरी सार्वजनिक मेटाडेटा API पर जाती है, जैसा होना चाहिए)।

## ज्ञात सीमाएँ (v0.1)

- **रिट्रैक्शन स्टेटस क्वेरी नहीं होता।** केवल हल किए गए रिकॉर्ड की अपनी `update-to` सूचनाएँ चेतावनी के साथ सामने आती हैं। असली निगरानी `dsh-retraction-watch` करता है।
- **DOI के लिए केवल Crossref मेटाडेटा।** OpenAlex अनुमति सूची में है, पर अभी दूसरी राय के रूप में इस्तेमाल नहीं होता।
- **लेखक तुलना कुलनाम पर आधारित है।** नाम के कण और ट्रांसलिटरेशन भिन्न हो सकते हैं; बेमेल एक चेतावनी है, गलत साइटेशन का सबूत नहीं।
- **BibTeX पार्सिंग एक सबसेट है** (कोई मैक्रो एक्सपैंशन नहीं; नेस्टेड ब्रेसिज़ ज्यों के त्यों सुरक्षित रहते हैं)।
- **कैश `cacheTtlMs` तक पुराना हो सकता है**; जब मायने रखे तो `fresh` इस्तेमाल करें।

## मूल्यांकन

![dsh-cite-verify बेंचमार्क: 100 फ़्रोज़न साइटेशन केसों पर एक इलस्ट्रेटिव मॉकअप — अस्तित्व precision और recall 1.00, फ़ील्ड F1 0.9774, और तीन पत्रिका-संक्षेपण फ़ॉल्स पॉज़िटिव रिपोर्ट किए गए](https://raw.githubusercontent.com/PerryLink/dsh-cite-verify/main/docs/assets/dsh-cite-verify-demo.gif)

*एनिमेटेड: फ़्रोज़न फ़िक्स्चर पर बेंचमार्क एडाप्टर का असली stdout (कोई नेटवर्क नहीं; 2026-11-21 को फिर से चलाया गया)। तीनों फ़ॉल्स पॉज़िटिव पत्रिका-नाम के संक्षेपण हैं और उन्हें रिपोर्ट किया जाता है, छिपाया नहीं जाता।*

### बेंचमार्क — `dsh-research-bench` citations v0.1.0 (100 केस)

कमांड (इस रेपो के बगल में bench चेकआउट, या `BENCH_DIR` आवश्यक):

```sh
pnpm run bench:citations
```

परिणाम (पुनरुत्पादनीय, फ़्रोज़न डेटासेट, हर प्रदाता कॉल केस फ़िक्स्चर से उत्तरित — कोई नेटवर्क नहीं):

| मीट्रिक | मान |
|---|---:|
| अस्तित्व precision | **1.00** |
| अस्तित्व recall | **1.00** |
| फ़ील्ड precision | **0.9559** |
| फ़ील्ड recall | **1.00** |
| फ़ील्ड F1 | **0.9774** |
| अपडेट-सूचना precision | **1.00** |
| अपडेट-सूचना recall | **1.00** |
| स्वच्छ नमूनों में फ़ॉल्स-पॉज़िटिव दर | **0.10** |
| सटीक मिलान दर | **0.97** |

तीनों फ़ॉल्स पॉज़िटिव सभी *पत्रिका-नाम के संक्षेपण* (`J. Synth. Tests` बनाम `Journal of Synthetic Tests`) हैं और बाकी सभी पहलुओं में साइटेशन सही हैं: पत्रिका/सम्मेलन तुलना 0.6 थ्रेशोल्ड के साथ टोकन ओवरलैप है और पत्रिका-नाम संक्षेपण नहीं खोलती। यह एक ज्ञात सीमा है, जिसे छिपाने के बजाय रिपोर्ट किया जाता है। डायक्रिटिक/ट्रांसलिटरेशन अंतर (`Müller`/`Muller`, `Østergård`/`Ostergard`) और छोड़े गए उपशीर्षक अब फ़ॉल्स पॉज़िटिव पैदा नहीं करते।

प्रति-केस कच्ची भविष्यवाणियाँ: [`bench/results-citations.json`](bench/results-citations.json)।

**दायरा चेतावनी**: डेटासेट सिंथेटिक और साफ़ है। 1.0 अस्तित्व स्कोर का मतलब है कि जाँच लॉजिक फ़्रोज़न फ़िक्स्चर को सही निर्णयों पर मैप करता है; यह वास्तविक दुनिया की सटीकता की **भविष्यवाणी नहीं** करता, जहाँ प्रदाता ड्रिफ़्ट, ट्रांसलिटरेशन और अस्पष्ट मेटाडेटा हावी रहते हैं। `dsh-research-bench` एक टेस्ट स्प्लिट है और ट्यूनिंग के लिए इस्तेमाल नहीं होता।

### यूनिट और इंटीग्रेशन टेस्ट

- **8 फ़ाइलों में 70 टेस्ट**: HTTP सीमाएँ (अनुमति सूची, रीडायरेक्ट पुनःसत्यापन, रीट्राय, टाइमआउट मैपिंग), BibTeX (ब्रेसिज़ और पैरेंथेसिस वाली एंट्रियाँ), तुलना (डायक्रिटिक/उपशीर्षक और PubMed कुलनाम+आद्याक्षर सहित), सत्यापन (मिला / नहीं मिला / टाइमआउट / PMID / arXiv / BibTeX / अपडेट सूचना / दो-स्रोत क्रॉस-चेक / कैश / fresh, और `notFound` बनाम `lookupError`, जिसमें मिश्रित 404 + टाइमआउट भी शामिल), रनटाइम (REP रिकॉर्ड की वैधता, पर्सिस्टेंस, एविडेंस विरोध के बिना पुनःसत्यापन, बैच लोकैलिटी, डुप्लिकेट सहित fail-संरक्षी स्टेटस, फ़िक्स डिफ़), टूल सतह (नहीं-मिला बनाम विफल-लुकअप रेंडर सहित) और पैकेज कॉन्ट्रैक्ट।
- टेस्ट सूट में हर प्रदाता इंटरैक्शन स्क्रिप्टेड है — CI कभी नेटवर्क पर निर्भर नहीं करती।

## डेवलपमेंट

```sh
pnpm install
pnpm run typecheck
pnpm test
pnpm run build
pnpm run verify:package
```

## लाइसेंस

Apache-2.0। कोई तृतीय-पक्ष रनटाइम कोड नहीं।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
