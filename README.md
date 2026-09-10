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

이메일은 public/assets/js/config.js의 email 값을 수정합니다. 현재 빈 값은 준비 중으로 표시됩니다.
PDF와 design 원본·자격 증명은 업로드하지 않습니다. 페이지에는 사용자가 공개를 요청한 특허출원 두 건만 요약합니다.

## 변경 로그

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
