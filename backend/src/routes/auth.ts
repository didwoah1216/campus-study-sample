import { Router } from 'express';

export const authRouter = Router();

authRouter.post('/signup', (req, res) => {
  const { email, password, name } = req.body ?? {};
  if (!email || !String(email).endsWith('.ac.kr')) {
    return res.status(400).json({ error: '학교 이메일(.ac.kr)로 가입해 주세요.' });
  }
  if (!password || String(password).length < 8 || !name) {
    return res.status(400).json({ error: '이름과 8자 이상 비밀번호를 입력해 주세요.' });
  }
  return res.status(201).json({ id: 1, email, name });
});

authRouter.post('/login', (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) {
    return res.status(400).json({ error: '이메일과 비밀번호를 입력해 주세요.' });
  }
  return res.json({ token: 'jwt-sample-token', user: { email } });
});
