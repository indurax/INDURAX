# INDURAX 홈페이지

HTML·CSS·JavaScript로 구성된 회사·장비·기술 소개 사이트입니다.

- 공개 홈페이지: https://indurax.net/
- 저장소: https://github.com/indurax/INDURAX
- 구조 및 수정 위치: [architecture.md](architecture.md)
- 공개 파일: public/
- 작업 스킬: INDURAX_WebDev (등록 이름: indurax-webdev)

## 로컬 확인

저장소 폴더에서 PowerShell로 실행합니다.

```powershell
.\start-local.ps1
```

http://localhost:8000 접속. 포트가 사용 중이면 `.\start-local.ps1 -Port 8001` 사용.
public 폴더만 제공하며 로컬 서버는 인터넷 공개 서버가 아닙니다.

## 작업 절차

architecture.md 확인 → 대상 파일 수정 → localhost 검토 → 사용자 피드백 반영 → 최종 확정 → 아래 로그 작성 → 관련 파일 커밋·push → 배포 결과 확인.

현재 사용자 설정 화면의 연결 대상은 Cloudflare Workers indurax / GitHub main입니다. 로컬 저장만으로는 배포되지 않습니다. push 후 빌드·배포 성공이 필요합니다. 구체적인 확인 사항은 architecture.md를 참조하세요.

이메일은 public/assets/js/config.js의 email 값을 수정합니다. 현재 주소는 jude.kim@indurax.net입니다.
PDF와 design 원본·자격 증명은 업로드하지 않습니다. 페이지에는 사용자가 공개를 요청한 특허출원 네 건을 요약합니다.

## 변경 로그

<details>
<summary>2026-12-10 | 신규 특허출원 두 건 추가 | 최종 확정</summary>

- 변경: 핵심 기술의 핵심 특허에 저열이력 Cu-to-Cu 접합 시스템 및 방법(10-2026-0212753), 선택적 접합층을 갖는 파워반도체 모듈의 유도가열 접합 방법 및 시스템(10-2026-0203741)을 특허출원으로 추가.
- 검증: 로컬 HTTP 200 및 특허 카드 네 건 확인, 사용자 검토 및 공개 반영 확정.

</details>


<details>
<summary>2026-12-07 | Refine shortcut chevrons | Final</summary>

- Applied narrow, rounded right chevrons to 26 links and cards across six pages.
- Verified all six pages and the stylesheet over local HTTP and checked the home page at desktop and mobile widths.
- Approved for publication by the user.

</details>


<details>
<summary>2026-09-12 21:24 KST | 개발 중 제품 사진 통일 | 최종 확정</summary>

- 확정: 기술 제품 01 개발 중 장비 사진을 홈과 동일한 semi-consept.png로 교체하고 원본 크기 속성을 갱신.
- 변경 파일: public/products.html, architecture.md.
- 검증: localhost:8001/products.html#development 및 이미지 HTTP 200, 이미지 참조 확인, 사용자 로컬 검토 및 공개 반영 확정.
- 공개 반영: 이 로그를 포함한 커밋을 main에 push하며 공개 사이트 응답을 별도로 확인.

</details>


<details>
<summary>2026-09-10 17:19 KST | 경로 링크 정리 및 공통 애니메이션 | 최종 확정</summary>

- 확정: 네 내부 페이지의 경로 링크 제거. 스크롤 페이드·상승, 메뉴 펼침, 페이지 전환 모션 적용. 상단·하단은 페이지 전환에서 제외하고 본문 전환은 약 0.7초로 조정.
- 변경: about/contact/products/technology.html, style.css, main.js, architecture.md.
- 검증: 네 페이지 로컬 HTTP 200 및 경로 링크 제거 확인, JavaScript 문법·Git 공백 검사. 사용자가 localhost:8001에서 검토 후 공개 반영 확정.
- 제한: 페이지 전환은 네이티브 View Transition 지원 브라우저에 적용. 모션 줄이기 설정 지원.
- 공개 반영: 이 로그를 포함한 커밋을 main에 push하며 실제 공개 응답을 별도로 확인.

</details>


<details>
<summary>2026-09-10 17:05 KST | 메뉴 및 하단 연락처 개선 | 최종 확정</summary>

- 확정 내용: 상단 v 버튼 제거 및 호버 하위 메뉴, 모든 페이지 하단 이미지 로고 통일, 이메일 jude.kim@indurax.net 적용, 이메일 오른쪽 전화번호와 전화 아이콘 배치 및 주변 글꼴 통일.
- 변경 파일: public의 6개 HTML, assets/css/style.css, assets/js/main.js, assets/js/config.js, architecture.md.
- 검증: JavaScript 문법 및 git diff 공백 검사 통과. 로컬 페이지·이미지 HTTP 200, 키보드 하위 메뉴 열기 및 페이지 이동 확인. 사용자 localhost:8001 검토 후 최종 확정.
- 공개 반영: 이 기록을 포함한 커밋을 main에 push. 실제 배포 결과는 Cloudflare 및 공개 사이트에서 확인.

</details>


<details>
<summary>2026-09-10 | INDURAX_WebDev 작업 체계 작성 | 로컬 작성</summary>

- 요청: 홈페이지 구조 문서를 기반으로 수정하고, 로컬 피드백 및 최종 확정 후 로그·푸시하는 스킬 생성.
- 변경: architecture.md 신규 작성, 오래된 경로·텍스트 로고·특허 미공개 설명이 있던 README를 현재 구조와 접기/펼치기 로그 형식으로 갱신.
- 스킬: 개인 스킬 디렉터리에 indurax-webdev 설치. 화면 표시 이름 INDURAX_WebDev.
- 확인: 실제 HTML의 페이지·앵커·이미지, CSS, JavaScript, 실행 스크립트, Git 원격과 브랜치를 읽어 구조에 반영.
- 홈페이지 HTML·스타일·이미지는 이번 작업에서 변경하지 않음.
- 공개 반영: 이 문서 작업은 아직 커밋·push하지 않음.
- 제한: 로컬에 Wrangler 설정 파일이 없어 실제 자동 배포 설정은 Cloudflare 배포 기록 확인이 필요함.

</details>
