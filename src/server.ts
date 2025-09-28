import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { quizRouter } from './routes/quiz.routes';
import { connectMongo } from './db/mongo';
import { seedIfEmpty } from './seed';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// static
const publicDir = path.join(__dirname, '..', 'public');
app.use(express.static(publicDir));
app.get('/', (_req, res) => {
	res.sendFile(path.join(publicDir, 'index.html'));
});

app.use('/api/quizzes', quizRouter);

const PORT = process.env.PORT || 3000;
if (require.main === module) {
	(async () => {
		try {
			await connectMongo();
			await seedIfEmpty();
		} catch (e) {
			console.error('Startup init warning:', e);
		}
		app.listen(PORT, () => {
			console.log(`Server running on port ${PORT}`);
		});
	})();
}

export default app;
