import express from 'express';
if (process.env.NODE_ENV !== 'production') {
  await import('dotenv/config');
}
import adminRouter from './routes/admin/index.js';
import userRouter from './routes/users/index.js';
import errorHandler from './middleware/errorHandler.js';
import { urlencoded } from 'express';
import cors from 'cors';

const PORT = process.env.PORT || 3000;

const allowedOrigins = process.env.CLIENT_URLS?.split(',').map((origin) =>
  origin.trim()
) ?? ['http://localhost:5173', 'http://localhost:5174', ''];

const app = express();

app.use(
  cors({
    origin: allowedOrigins,
  })
);
app.use(express.json());
app.use(urlencoded({ extended: true }));

app.use('/api/admin', adminRouter);
app.use('/api/', userRouter);

app.use((req, res) => {
  res.status(404).json({ type: 'api', message: 'Resource Not found' });
});

app.use(errorHandler);

app.listen(PORT, (e) => {
  if (e) {
    console.error(e);
    return;
  }
  console.log(`Server is running on port ${PORT}`);
});
