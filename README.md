# AI 생기부 작성 보조 도구

중학교 교사가 학생 특징, 성취기준, 수업 활동, 학생별 수준을 입력하면 OpenAI API를 활용해 국어 과목 세부능력 및 특기사항 초안을 생성하는 정적 웹앱입니다.

프론트엔드는 GitHub Pages에 배포하고, OpenAI API 호출은 Google Apps Script Web App에서 처리합니다. 브라우저 코드와 GitHub 저장소에는 OpenAI API 키를 넣지 않습니다.

## 전체 파일 구조

```text
ai-saenggibu-app/
├─ index.html
├─ style.css
├─ script.js
├─ Code.gs
├─ appsscript.json
└─ README.md
```

GitHub Pages에는 다음 파일만 올립니다.

```text
index.html
style.css
script.js
README.md
```

Google Apps Script에는 다음 파일 내용을 붙여넣습니다.

```text
Code.gs
appsscript.json
```

## 주요 기능

- 한 명 작성: 학생 특징, 성취기준, 관련 활동, 진학·진로 옵션, 작성 옵션을 바탕으로 한 문단 과세특 초안 생성
- 여러 명 일괄 작성: 성취기준 풀과 수업 활동 풀에서 학생별로 일부만 선별해 번호별 결과 생성
- 문장 점검: 지양 표현을 찾아 이유와 대체 방향 표시
- 점검 기준 수정: 기존 결과와 점검 내용을 함께 보내 관찰 가능한 표현으로 수정
- 이 학생만 다시 생성, 짧게, 더 구체적으로, 문장 구조 바꾸기
- 구글시트/엑셀 탭 구분 데이터 붙여넣기
- 클라이언트 중복도 점검
- 샘플 데이터 불러오기

## GitHub Pages 배포 방법

1. GitHub에서 새 저장소를 만듭니다.
2. 저장소 루트에 `index.html`, `style.css`, `script.js`, `README.md`를 업로드합니다.
3. 저장소의 `Settings`로 이동합니다.
4. `Pages` 메뉴에서 `Build and deployment`의 Source를 `Deploy from a branch`로 선택합니다.
5. Branch를 `main`, 폴더를 `/root`로 선택하고 저장합니다.
6. 표시되는 GitHub Pages URL을 열어 정적 웹앱이 보이는지 확인합니다.

## Google Apps Script 웹앱 배포 방법

1. [Google Apps Script](https://script.google.com/)에 접속해 새 프로젝트를 만듭니다.
2. 기본 `Code.gs` 파일에 이 프로젝트의 `Code.gs` 전체 내용을 붙여넣습니다.
3. 프로젝트 설정에서 `appsscript.json` 매니페스트 파일 표시를 켭니다.
4. `appsscript.json`에 이 프로젝트의 `appsscript.json` 전체 내용을 붙여넣습니다.
5. 오른쪽 위 `배포` > `새 배포`를 누릅니다.
6. 유형을 `웹 앱`으로 선택합니다.
7. 실행 계정은 `나`, 액세스 권한은 학교 정책에 맞게 선택합니다. 개인 테스트라면 `모든 사용자` 또는 조직 내부 사용자를 선택합니다.
8. 배포 후 표시되는 웹앱 URL을 복사합니다.

## Script Properties에 OPENAI_API_KEY 넣는 방법

1. Apps Script 프로젝트의 `프로젝트 설정`으로 이동합니다.
2. `스크립트 속성` 섹션에서 `스크립트 속성 추가`를 누릅니다.
3. 속성 이름에 `OPENAI_API_KEY`를 입력합니다.
4. 값에 OpenAI API 키를 입력합니다.
5. 필요하면 속성 이름 `OPENAI_MODEL`을 추가하고 값에 사용할 모델명을 입력합니다.
6. `OPENAI_MODEL`이 없으면 `Code.gs`는 기본값으로 `gpt-4.1-mini`를 사용합니다.

## script.js에서 GAS_WEB_APP_URL 변경 방법

`script.js` 맨 위의 값을 본인의 Google Apps Script 웹앱 URL로 바꿉니다.

```js
const GAS_WEB_APP_URL = "여기에_배포한_Google_Apps_Script_웹앱_URL_입력";
```

예시:

```js
const GAS_WEB_APP_URL = "https://script.google.com/macros/s/배포_ID/exec";
```

이 값은 OpenAI API 키가 아닙니다. 프론트엔드에는 Apps Script 웹앱 URL만 들어갑니다.

## API 키 보안 주의사항

- OpenAI API 키를 `index.html`, `style.css`, `script.js`, `README.md`에 쓰지 마세요.
- OpenAI API 키를 GitHub 저장소에 커밋하지 마세요.
- API 키는 Apps Script Script Properties의 `OPENAI_API_KEY`에만 저장하세요.
- `Code.gs`에도 API 키 문자열을 직접 적지 마세요.
- 이 앱은 학생별 입력 정보와 생성 결과를 외부 DB에 저장하지 않습니다.
- 로그가 필요하다면 학생 입력 원문을 저장하지 말고 생성 시각, 모드, 학생 수 정도만 남기세요.

## 사용 방법

1. GitHub Pages에 접속합니다.
2. `한 명 작성` 탭에서 학생 특징, 성취기준, 관련 활동, 작성 옵션을 입력하고 `초안 생성`을 누릅니다.
3. 생성된 결과를 `지양 표현 점검`으로 확인하고 필요하면 `점검 기준으로 수정`을 누릅니다.
4. `여러 명 일괄 작성` 탭에서는 공통 교과 정보, 성취기준 풀, 수업 활동 풀, 학생별 정보를 입력합니다.
5. 구글시트나 엑셀에서 탭 구분 데이터를 복사해 붙여넣고 `붙여넣기 반영`을 누를 수 있습니다.
6. `일괄 생성` 후 학생별 카드에서 복사, 재생성, 짧게, 더 구체적으로, 문장 구조 바꾸기를 사용할 수 있습니다.
7. `중복도 점검`으로 반복 표현과 유사한 마무리 표현을 확인합니다.

## 알려진 한계

- 생성 결과는 초안이므로 교사가 반드시 사실 관계와 표현을 검토해야 합니다.
- 학생별 입력이 비슷하면 결과도 비슷해질 수 있습니다.
- Apps Script 웹앱 배포 권한이나 조직 보안 정책에 따라 브라우저 요청이 제한될 수 있습니다.
- 모델이 JSON 배열 형식을 지키지 않으면 일괄 생성 결과 파싱에 실패할 수 있으며, 이 경우 사용자에게 오류 메시지를 보여 줍니다.
- 클라이언트 중복도 점검은 간단한 문자열 비교 기반이므로 의미적 유사도까지 정확히 판단하지는 않습니다.
- 긴 일괄 생성은 API 응답 시간과 Apps Script 실행 시간 제한의 영향을 받을 수 있습니다.

## 앞으로 추가하면 좋은 기능

- 학교별 문체 템플릿 저장 기능
- 교사 검토 체크리스트
- 학기별 성취기준 프리셋
- 의미 기반 중복도 점검
- 결과를 로컬 파일로 내보내기
- Apps Script에서 요청 속도 제한과 관리자용 사용량 요약 로그 추가

## 참고

- OpenAI Responses API: https://platform.openai.com/docs/api-reference/responses/create
- OpenAI text generation guide: https://platform.openai.com/docs/guides/text-generation
