# Campus Study Matching (캡스톤 4조)

캠퍼스 내 스터디 모집·신청·일정 관리를 한곳에서 해결하는 웹서비스입니다.

## 기간
- 2026.11.01 ~ 2026.12.01 (최종 발표 완료)

## 아키텍처
- **Frontend**: React + Vite + TypeScript (반응형, 캘린더 뷰, 스켈레톤 UI)
- **Backend**: Node.js + Express + TypeScript (JWT 인증, 403 소유권 가드, 24h 리마인더)
- **Database**: MySQL on AWS RDS (`(category, deadline)` 복합 인덱스, 중복 신청 유니크 제약)
- **Infra**: AWS EC2 + Caddy (HTTPS) + systemd + GitHub Actions CI

## 성능 및 검증 결과
- 목록 조회 쿼리 응답 속도: **180ms → 25ms** (복합 인덱스 적용)
- k6 부하 테스트: 동시 접속 **100 VU / 2분**, 평균 **42ms**, 에러율 **0.00%**
- 통합/단위 테스트: 전체 통과
