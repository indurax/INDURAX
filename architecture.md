# INDURAX 홈페이지 구조
확인일: 2026-09-10. 이 문서는 실제 로컬 파일을 기준으로 작성했다. 변경 시 실제 코드와 대조하고 경로·메뉴·배포 방식이 달라지면 함께 갱신한다.

## 작업 위치와 기술
- 저장소: `C:\Users\oye15\Desktop\KYD-D1\INDURAX\00. 홈페이지\INDURAX`
- Git 원격: https://github.com/indurax/INDURAX.git
- 운영 브랜치: `main`; 공개 주소: https://indurax.net/
- 공개 파일 루트: `public/`. HTML, CSS, 바닐라 JavaScript. npm 빌드나 프레임워크 없음.
- 자료 원본: `design/` (Git 제외). 사업계획서는 사용자가 상위 폴더로 이동했다.
- 개발 문서: 이 파일, `README.md`의 작업 로그. 공개 폴더 밖에 유지한다.

## 페이지와 수정 위치
| 파일 | 영역 / 찾을 식별자 |
|---|---|
| public/index.html | 홈: .hero, .hero-visual, .principles-strip, .technology-preview, .applications-section, .industry-grid, .company-preview, .contact-band |
| public/about.html | 회사 소개: #vision 비전·사업 영역, #capability 개발 역량 |
| public/technology.html | 핵심 기술: #principle 원리, #difference 차별점, #applications 적용 분야, #patents 핵심 특허 |
| public/products.html | 제품: #development 개발 중, #launch 출시 안내 |
| public/contact.html | 문의: #consultation 장비·기술 상담, #investment 투자·협력 |
| public/404.html | 존재하지 않는 페이지 안내 |
| public/assets/css/style.css | 공통 색상·레이아웃·반응형 스타일 |
| public/assets/js/config.js | window.INDURAX_CONFIG.email. jude.kim@indurax.net. 문의·하단에서 mailto 이메일 링크로 표시 |
| public/assets/js/main.js | 모바일 메뉴, 하위 메뉴, Escape·바깥 클릭, 연도, 이메일, 페이지 목차 활성 상태 |
| public/_headers | Cloudflare 정적 응답 헤더 |
| public/robots.txt | 검색 크롤러 허용 설정 |

각 HTML은 긴 행으로 작성되어 있다. 행 번호보다 클래스·ID와 주변 마크업을 검색해 수정한다. 정규식 치환 시 일치 개수와 변경 범위를 확인한다.

## 공통 요소와 동기화
- 상단: .site-header → .header-inner → a.brand. 모든 6개 페이지가 `assets/images/rogo.png` 사용.
- 상단 메뉴와 하위 메뉴는 각 HTML에 중복 포함. 공통 변경 요청이면 404까지 동기화한다.
- 하단 .site-footer의 로고는 상단과 동일한 assets/images/rogo.png 이미지다.
- 내부 페이지 .side-nav와 .doc-section의 앵커를 함께 관리한다.
- 홈 APPLICATIONS와 기술 #applications는 동일한 네 이미지·이름·설명을 사용한다. 홈은 링크 카드, 기술은 article 카드이며 좁은 본문에서 2열, 모바일에서 1열이다.
- 전화: 010-7744-3925 / tel:+821077443925. HTML별 중복 포함.

## 이미지 매핑
이미지는 public/assets/images/ 아래에서 제공한다. 새 원본은 사용자가 지정한 design 파일을 확인하고 필요한 파일만 공개 폴더에 복사한다.
| 용도 | 파일 |
|---|---|
| 전체 상단 로고 | rogo.png |
| 홈 장비 콘셉트 | semi-consept.png |
| 제품 페이지 장비 콘셉트 | bonding-system.webp |
| 반도체 | application-semiconductor.png |
| 카메라 모듈 | application-camera.png |
| 전자전장 | application-power.png |
| 의료·로봇 | application-medical-robot.png |
| 파비콘 | favicon.svg |

app-concept.png는 이전 합본 이미지로 남아 있다. 현재 카드에는 개별 이미지를 사용한다. 단순 교체는 원본 비율을 유지하고 object-fit:contain을 우선 고려한다. 이미지 파일 삭제는 참조 여부와 사용자 요청을 확인한다.

## 디자인과 콘텐츠
- 흰 배경, 검정 계열 글자, 오렌지 #f07826, 파랑 #1254b5.
- 고정 상단 메뉴, 문서형 내부 탐색, 모바일 대응. 주요 분기: 1350 / 1150 / 850 / 580px.
- 장비 판매 홍보, 간결한 기술 설명, 투자·상담 유도가 목적.
- 장비는 개발 콘셉트 / 개발 중으로 표시. 출시일·성능·인증·고객 실적을 추정해서 추가하지 않는다.
- 공개 허용된 출원: 10-2026-0131070 선택적 자기유도 하이브리드 본딩 시스템 및 방법; 10-2026-0146972 인공지능 기반 예측적 적응형 자기유도 본딩 제어 시스템 및 방법.
- 특허는 출원 상태이며 등록으로 바꾸지 않는다. 상세 도면·비공개 사업계획서는 별도 공개 요청 없이는 배포하지 않는다.

## 로컬 검토
저장소에서 `./start-local.ps1` 실행 → http://localhost:8000/
스크립트는 위치 기준으로 public만 제공하고 127.0.0.1에 바인딩한다. Python은 Codex 번들 → py → python 순으로 찾는다.
포트 충돌 시 기존 서버가 이 저장소의 public을 제공하는지 확인한다. 불명확한 프로세스를 종료하지 말고 `./start-local.ps1 -Port 8001`을 사용한다.
사용자에게 실제 실행 중인 주소와 수정한 페이지 앵커를 제공하고 피드백을 반영한다.

## 실제 배포 상태와 주의점
- 2026-09-10 사용자 화면: Cloudflare **Workers** 프로젝트 indurax, Git 저장소 indurax/INDURAX, Production main.
- 화면상 Build command 없음, Deploy command `npx wrangler deploy`, Version command `npx wrangler versions upload`, Root /, Include *.
- 로컬에는 wrangler.toml / wrangler.json / wrangler.jsonc / package.json이 현재 없다. 그러므로 설정 화면만으로 자동 배포 성공을 단정하지 않는다. 필요하면 원격 이력과 실제 Cloudflare 빌드 로그를 확인한다.
- 과거 DEPLOYMENT.md는 Pages 직접 업로드 및 예전 경로 안내다. 현재 Workers 자동 배포의 근거로 사용하지 않는다.
- GitHub push와 공개 배포 성공은 별개. push 후 원격 SHA를 확인하고, 도구 접근 가능 시 Cloudflare 배포 결과와 공개 응답을 확인한다. 접근할 수 없으면 배포 미확인이라고 명시한다.
- 네임서버: marlowe.ns.cloudflare.com / syeef.ns.cloudflare.com (사용자 설정 당시). 도메인·DNS·유료 플랜을 일반 페이지 수정의 일부로 바꾸지 않는다.
- .gitignore는 루트 PDF, design/, .env 계열 등을 제외한다. git add . 대신 승인된 변경 파일을 명시한다.

## 상단 하위 메뉴 동작 (2026-09-10)
- 별도 v 버튼 제거. 데스크톱은 nav-item pointerenter로 열고 pointerleave로 닫는다. 하위 메뉴로 이동해도 같은 부모 영역이라 선택 가능.
- 상위 링크 클릭은 해당 페이지로 이동. 키보드 포커스/ArrowDown으로 하위 메뉴 접근, Escape로 닫기.
- 850px 이하 모바일은 메뉴 버튼을 열면 하위 항목을 함께 표시. 큰 터치 화면에서는 첫 탭으로 하위 메뉴를 펼친다.
- 제어 대상은 상위 a의 aria-controls / aria-expanded이며 main.js에서 상태 동기화.

## 하단 로고 (2026-09-10)
- 모든 HTML 페이지와 404의 하단 brand는 상단과 동일한 assets/images/rogo.png 및 크기 설정을 사용한다. 기존 텍스트 wordmark를 대체한다.

- 하단 전화번호는 footer-bottom의 이메일 오른쪽에 `전화번호 010-7744-3925 ☎`로 표시하며 tel 링크를 유지한다. 저작권 반응형 스타일은 footer-copyright 클래스로 지정한다.

- 회사 소개·핵심 기술·기술 제품·문의 페이지의 page-heading에는 경로 링크(breadcrumb)를 표시하지 않는다. 영문 소제목과 h1 제목은 유지한다.

## 공통 모션
- style.css의 Shared motion 및 main.js의 IntersectionObserver: 스크롤 시 16px 상승·페이드인, 480ms. 이미 보이는 본문은 숨기지 않는다.
- 데스크톱 하위 메뉴는 220ms 페이드·이동. 네이티브 cross-document View Transition 지원 브라우저는 페이지 이동 시 페이드 전환, 미지원 브라우저는 기본 링크 이동과 도착 제목 등장 모션.
- prefers-reduced-motion, 키보드 포커스, 인쇄 및 뒤로가기 복원을 지원한다. 레이아웃 치수는 변경하지 않는다.

- 페이지 전환에서 site-header/site-footer는 별도 view-transition-name으로 분리하고 애니메이션 없이 표시한다. 본문 퇴장 300ms, 등장 620ms(100ms 지연)로 여유 있게 전환한다.

- 기술 제품 #development 장비 사진은 홈과 동일한 assets/images/semi-consept.png (1197×1314)를 사용한다.
