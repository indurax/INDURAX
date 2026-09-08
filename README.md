# INDURAX 홈페이지

일반 HTML·CSS·JavaScript로 만든 회사 소개 사이트입니다. 빌드 및 npm 설치가 필요하지 않습니다.

## 폴더

- `public/`: 실제 홈페이지 파일. 이 폴더만 로컬 서버와 인터넷에 공개합니다.
- `public/index.html`: 메인 페이지
- `public/about.html`: 회사 소개
- `public/technology.html`: 핵심 기술
- `public/products.html`: 기술 제품
- `public/contact.html`: 문의
- `public/assets/css/style.css`: 공통 디자인
- `public/assets/js/config.js`: 이메일 설정
- `public/assets/js/main.js`: 메뉴·목차 동작
- `start-local.ps1`: 로컬 서버 실행
- `DEPLOYMENT.md`: Cloudflare Pages 업로드 및 가비아 도메인 연결 안내

사업계획서 PDF와 이 안내 문서는 public 폴더 밖에 있습니다. 프로젝트 전체를 업로드하지 말고 public 폴더만 업로드하세요.

## 로컬 실행

PowerShell에서:

```powershell
Set-Location -LiteralPath 'G:\INDURAX\00. 홈페이지'
.\start-local.ps1
```

http://localhost:8000 접속. 종료는 Ctrl+C입니다. 포트가 사용 중이면 `.\start-local.ps1 -Port 8001`로 실행하고 해당 포트로 접속하세요.

PowerShell이 스크립트 실행을 제한하면 정책을 바꾸지 않고 다음 명령을 사용하세요:

```powershell
& "$env:USERPROFILE\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe" -m http.server 8000 --bind 127.0.0.1 --directory 'G:\INDURAX\00. 홈페이지\public'
```

파일만 확인할 때는 public/index.html을 더블클릭해도 됩니다. 로컬 서버는 내 PC에서만 접속하도록 설정했습니다.

## 내용 수정

1. 각 페이지의 HTML을 텍스트 편집기에서 열고 문구를 수정합니다. UTF-8로 저장합니다.
2. 로컬 브라우저에서 새로고침하여 확인합니다.
3. 공개 사이트에도 반영하려면 public 폴더 전체를 다시 배포합니다.

메뉴와 하단은 각 HTML에 포함되어 있습니다. 공통 메뉴·전화번호 변경은 HTML 파일 전체에서 같은 값을 찾아 함께 수정하세요. 디자인은 style.css 하나에서 변경합니다.

### 이메일 추가

public/assets/js/config.js:

```js
window.INDURAX_CONFIG = { email: "실제 이메일 주소" };
```

주소 입력 후 유효한 형식이면 하단과 문의 페이지에 이메일 링크가 표시됩니다. 빈 문자열이면 '준비 중'이 표시됩니다. 서버나 이메일 발송 API는 없으며, mailto 링크는 방문자의 메일 앱을 엽니다.

### 전화번호

표시 번호는 010-7744-3925, 전화 링크는 tel:+821077443925입니다. 클릭 시 기기의 전화 연결 앱이 실행됩니다. 데스크톱은 전화 앱이 필요할 수 있습니다.

## 콘텐츠 기준

- 사용자 제공 사업계획서를 바탕으로 기본적인 회사·기술 소개만 사용했습니다.
- 예상 매출, 투자 금액, 상세 제어 구조, 특허 도면·번호, 목표 고객사 로고는 포함하지 않았습니다.
- 출시 일정과 성능 수치는 확정하지 않았으며 개발 상태를 표시했습니다.
- 장비 이미지는 제공 자료의 장비 부분을 추출한 개발 콘셉트 이미지입니다. 확정 실물 사진이 아닙니다.
- 로고는 텍스트 워드마크입니다. 공식 로고 파일이 준비되면 교체할 수 있습니다.
- 제품 세부 명칭과 출시 상태는 확정 내용에 맞춰 products.html에서 수정하세요.
- 주소·사업자 정보·설립 시점은 미확정이므로 기재하지 않았습니다.
- 외부 폰트·분석 추적·외부 스크립트 의존성이 없습니다.
