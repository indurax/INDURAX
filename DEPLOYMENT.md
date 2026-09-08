# INDURAX — 로컬 수정부터 indurax.net 공개까지

확인일: 2026-09-08. 이 문서는 작업 방법을 설명합니다. 실제 업로드, 도메인 연결, DNS 변경은 아직 수행하지 않았습니다.

## 운영 방식

로컬 PC에서 HTML 수정 → 로컬 서버에서 확인 → Cloudflare Pages에 public 폴더 업로드 → indurax.net에서 확인.

로컬 서버를 인터넷 서버로 쓰는 구조가 아닙니다. 공개 파일은 Cloudflare가 제공하므로 로컬 PC나 PowerShell을 꺼도 공개 사이트는 유지됩니다. 도메인을 구입한 가비아는 그대로 이용합니다.

## 1. 첫 배포

1. Cloudflare 계정에 로그인합니다.
2. Workers & Pages에서 애플리케이션 생성으로 들어가 Pages의 파일 직접 업로드(Direct Upload / Drag and drop)를 선택합니다.
3. 프로젝트 이름을 지정합니다. 예: indurax. 실제 pages.dev 주소는 생성 결과를 확인하세요.
4. **G:\INDURAX\00. 홈페이지\public 폴더만** 업로드합니다. 업로드 루트에 index.html과 assets가 위치해야 합니다.
5. Deploy site / Save and Deploy로 배포합니다.
6. 생성된 pages.dev 주소에서 메인, 회사 소개, 핵심 기술, 기술 제품, 문의 페이지를 확인합니다.

별도 빌드 명령이나 프레임워크가 필요하지 않습니다. public 밖의 사업계획서·문서·스크립트는 업로드하지 않습니다.

공식 안내: https://developers.cloudflare.com/pages/get-started/direct-upload/

## 2. indurax.net 연결 — 권장 절차

루트 도메인 indurax.net을 Pages에 연결하려면 해당 도메인의 DNS를 같은 Cloudflare 계정에서 관리해야 합니다. 도메인의 등록·갱신은 가비아에 유지하며, 네임서버만 Cloudflare로 변경합니다.

1. Cloudflare에서 도메인 추가를 선택하고 indurax.net을 입력합니다.
2. DNS 레코드 가져오기 결과를 검토합니다. 현재 메일이나 다른 서비스가 있다면 MX, TXT(SPF/DKIM/DMARC), A, CNAME 등 기존 레코드를 확인하고 필요한 값을 먼저 보존합니다.
3. Cloudflare가 해당 도메인에 지정한 네임서버 두 개를 복사합니다. 계정마다 다르므로 예시 주소를 쓰지 않습니다.
4. 가비아 로그인 → My가비아 → 서비스 관리 → 도메인 통합 관리툴에서 indurax.net을 선택합니다.
5. 네임서버 변경 메뉴에서 기존 네임서버를 Cloudflare가 지정한 두 호스트명으로 변경합니다. 소유자 이메일/휴대전화 인증이 필요할 수 있습니다.
6. Cloudflare에서 도메인 상태가 Active가 되는지 확인합니다. 반영에는 시간이 걸리며 가비아 안내상 안정화에 1~2일이 소요될 수 있습니다.
7. Workers & Pages → 해당 Pages 프로젝트 → Custom domains → Set up a domain에서 indurax.net을 추가합니다.
8. 화면의 DNS 설정 확인을 완료하고, 도메인 및 인증서가 활성화될 때까지 기다립니다.
9. https://indurax.net 접속을 확인합니다.
10. www.indurax.net도 사용할 경우 같은 Custom domains 메뉴에 추가합니다. 필요한 경우 Cloudflare 리디렉션 규칙으로 www 주소를 indurax.net으로 통일할 수 있습니다.

네임서버 변경 전에 기존 서비스용 DNS를 보존하면 이메일 등의 연결이 끊기는 위험을 줄일 수 있습니다. 기존 DNSSEC가 켜져 있으면 Cloudflare 네임서버 전환 지침에 따라 기존 DS 설정도 확인하세요.

Cloudflare 도메인 연결: https://developers.cloudflare.com/pages/configuration/custom-domains/
가비아 네임서버 변경: https://old-customer.gabia.com/faq/view.php?seqno=3279

## 3. 가비아 네임서버를 유지하고 싶은 경우

www.indurax.net 같은 **서브도메인**은 가비아 DNS의 CNAME으로 Pages에 연결할 수 있습니다.

1. Pages 프로젝트의 Custom domains에 먼저 www.indurax.net을 등록합니다.
2. 가비아 DNS에서 호스트 www, 유형 CNAME, 값은 실제 프로젝트의 pages.dev 주소로 설정합니다.
3. Pages에서 활성화 및 HTTPS 연결을 확인합니다.

이 방법만으로 루트 indurax.net까지 동일하게 연결되는 것은 아닙니다. 루트 주소를 기본 주소로 쓰려면 위의 Cloudflare 네임서버 전환 방식이 가장 명확합니다. 단순 도메인 포워딩은 HTTPS 제공 조건을 별도로 확인해야 합니다.

## 4. 수정은 어렵지 않습니다

1. 로컬 HTML 또는 CSS를 수정합니다.
2. start-local.ps1을 실행하고 브라우저에서 확인합니다.
3. Cloudflare Pages의 기존 프로젝트에서 Create a new deployment를 선택합니다.
4. 공개 사이트에 적용하려면 Production을 선택합니다.
5. 수정된 public 폴더 **전체**를 업로드하고 배포합니다.
6. indurax.net에서 확인합니다. 이전 화면이 남아 있으면 Ctrl+F5로 새로고침합니다.

수정마다 도메인이나 네임서버를 다시 설정하지 않습니다. 실수했을 경우 Pages의 이전 정상 Production 배포로 롤백할 수 있습니다.

수정이 잦아지면 Git 연동으로 자동 배포할 수도 있습니다. 다만 Direct Upload로 만든 프로젝트는 Git integration으로 직접 전환할 수 없으므로 Git 방식의 새 Pages 프로젝트 생성 및 도메인 재연결이 필요합니다. 첫 버전은 직접 업로드가 간단합니다.

## 5. 직접 로컬 PC를 공개 서버로 쓰는 경우와의 차이

PC 직접 공개에는 공인 IP, 라우터 포트포워딩, 방화벽, HTTPS 인증서, 상시 가동 및 유지관리가 필요합니다. 현재 제공한 서버는 127.0.0.1에만 바인딩한 개발용 서버이며 인터넷 공개용이 아닙니다. 도메인 DNS에 127.0.0.1을 입력해서는 안 됩니다.

현재 산출물은 로컬 검수와 Cloudflare Pages 공개에 맞춰 구성했습니다.

## 배포 전 확인

- public 폴더만 업로드하는지
- 전화번호, 장비 상태와 문구가 맞는지
- 장비 콘셉트 이미지 표기가 유지되는지
- 이메일은 확정 후 config.js에 입력했는지
- 메뉴 링크와 모바일 화면이 정상인지
- 실제 공개 후 HTTPS와 두 도메인의 연결 상태가 정상인지
