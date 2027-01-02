# dsh-cite-verify

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Crossref, PubMed, arXiv 공식 메타데이터로 학술 인용의 실존 여부와 필드 정확도를 검증하고 불변 REP v1 스냅샷을 기록합니다.**

- **호환성**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0

![dsh-cite-verify 도구 카드](docs/assets/dsh-cite-verify-tool-card-2026-12-13.png)

## 개요

`dsh-cite-verify`는 DOI, PMID, arXiv ID 또는 BibTeX 인용을 **Crossref**, **PubMed E-utilities**, **arXiv Atom API**에 조회하여 제목·저자·출판연도·학술지·쪽수를 필드별로 대조합니다. 원본 응답은 콘텐츠 주소 지정 불변 스냅샷으로 저장되며 **REP v1** 증거 레코드가 생성됩니다.

오탐 방지를 위해 미조회(`not_found`)는 조작으로 단정하지 않고 `skipped`로, 네트워크 오류는 `unchecked`로 보고합니다.

## 빠른 시작

DeepSeek Harness 프로필에 설치합니다:

```bash
dsh plugin --profile <name> add dsh-cite-verify
```

`cite_verify`로 DOI/PMID/arXiv/BibTeX를 검증하고, `cite_fix`로 교정된 BibTeX를 얻거나 `cite_export`로 GB/T 7714·APA 7·IEEE 등의 서식으로 내보낼 수 있습니다.

## 핵심 기능

- **다중 레지스트리 검증(`cite_verify`)**: Crossref(DOI), PubMed E-utilities(PMID), arXiv Atom API(arXiv ID)를 조회해 제목 유사도, 저자 성, 연도(`±1` 경고), 학술지, 페이지를 비교합니다.
- **불변 스냅샷 및 REP v1**: 원본 응답을 해시 저장하고 `dsh-research-core` 연동 시 REP v1 증거를 기록합니다.
- **비파괴 BibTeX 교정(`cite_fix`)**: 로컬 `.bib` 파일을 수정하지 않고 교정된 BibTeX 텍스트만 반환합니다.
- **다중 서식 내보내기(`cite_export`)**: **GB/T 7714**, **APA 7**, **IEEE**, **Vancouver**, **BibTeX**, **RIS**, **CSL-JSON**을 지원하며 누락 필드는 추측하지 않고 명시합니다.
- **주장-인용 연계(`cite_claim_support`)**: 검증된 인용의 메타데이터/초록과 주장 참조의 정합성을 확인합니다.

## 작동 방식

![dsh-cite-verify 검증 파이프라인](docs/assets/dsh-cite-verify-flow-v5-light.svg)

1. `cite_verify`가 식별자 또는 BibTeX를 파싱해 Crossref, PubMed 또는 arXiv에 질의합니다.
2. 원본 응답을 불변 스냅샷으로 저장하고 각 메타데이터 필드를 결정론적으로 비교합니다.
3. 구조화된 pass/warn/fail 결과를 REP v1 증거로 출력해 `cite_fix`, `cite_export` 및 `dsh-claim-verify`와 연계합니다.

## 명령, 도구 및 UI

| 도구 | 용도 |
| :--- | :--- |
| `cite_verify` | DOI/PMID/arXiv/BibTeX를 Crossref·PubMed·arXiv로 조회하고 제목·저자·연도·학술지·페이지 검증 |
| `cite_fix` | 로컬 파일을 수정하지 않고 교정된 BibTeX를 일반 텍스트로 생성 |
| `cite_export` | 검증된 레코드를 GB/T 7714, APA 7, IEEE, Vancouver, BibTeX, RIS, CSL-JSON으로 내보내기 |
| `cite_claim_support` | 검증된 인용 메타데이터 대비 주장 지지 여부 확인 |

## 설정

엔드포인트, polite-pool 이메일 헤더, 타임아웃, 매개변수 스키마는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **로컬 원고 읽기 전용**: `cite_fix`는 텍스트만 반환하며 원고나 `.bib` 파일을 수정하지 않습니다.
- **보수적 판정**: `not_found`는 `skipped`, 네트워크 오류는 `unchecked`로 보고합니다.
- **최소 외부 질의**: 인용 식별자나 질의 문자열만 외부 레지스트리로 전송하며 원고 본문은 전송되지 않습니다.

## 호환성

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · Windows / macOS / Linux · Apache-2.0.

## 확장 및 고급 사용법

- **`dsh-claim-verify` 연동**: `cite_verify`의 REP 증거 ID를 `claim_bind`에 전달해 인용문과 수치 일치를 검증합니다.
- **`dsh-retraction-watch` 병행**: 투고 전 검증된 DOI의 철회 및 우려 표명 여부를 점검합니다.

## 자주 묻는 질문

- **조회되지 않은 DOI가 `fail`이 아니라 `skipped`로 표시되는 이유는?** 신규 발급, 엠바고 또는 Crossref 미색인 가능성이 있어 허위 인용 오판을 방지하기 위함입니다.
- **`cite_export`가 누락된 페이지나 권호를 임의로 채우나요?** 아니요. 누락 필드는 추측하지 않고 명시적으로 알립니다.

## 생태계 및 상호 운용성

`dsh-research-pack` 구성 플러그인이며 `dsh-research-core`를 통해 표준 REP v1 증거를 기록합니다. 전체 플러그인 목록은 [docs/family.md](docs/family.md)를 참고하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm test
pnpm build
```

[Apache-2.0 라이선스](LICENSE)로 배포됩니다. 커뮤니티 플러그인이며 DeepSeek 공식 프로젝트가 아닙니다.
