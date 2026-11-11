import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth';
import { studiesRouter } from './routes/studies';

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'campus-study-backend' });
});

app.use('/api/auth', authRouter);
app.use('/api/studies', studiesRouter);

const port = Number(process.env.PORT || 8080);
app.listen(port, () => {
  console.log(`Server listening on :${port}`);
});
