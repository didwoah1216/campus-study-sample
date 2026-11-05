# Campus Study API 명세

## 인증
- `POST /api/auth/signup` - 학교 이메일 회원가입
- `POST /api/auth/login` - 로그인 및 JWT 발급

## 스터디
- `GET /api/studies?page=1&limit=12&category=ALL&q=` - 목록 조회/검색
- `POST /api/studies` - 스터디 생성
- `GET /api/studies/:id` - 상세 조회
- `PATCH /api/studies/:id` - 수정 (스터디장 전용)
- `DELETE /api/studies/:id` - 삭제 (스터디장 전용)
- `POST /api/studies/:id/apply` - 참여 신청
- `PATCH /api/studies/:id/members/:memberId` - 신청 승인/거절
