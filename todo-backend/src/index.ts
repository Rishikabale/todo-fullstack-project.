import express from 'express';
import 'dotenv/config'; // Loads .env variables
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.routes';
import todoRoutes from './routes/todo.routes';
import { globalErrorHandler } from './middleware/error.middleware';

const app = express();
const port = process.env.PORT || 3001;

// --- Middleware ---
app.use(cors()); // Allows your React app to talk to this server
app.use(express.json()); // Parses incoming JSON bodies
app.use(express.urlencoded({ extended: true }));

// --- Database Connection ---
const mongoUri = process.env.MONGO_URI;

if (!mongoUri) {
  throw new Error('MONGO_URI is not defined in .env file');
}

mongoose.connect(mongoUri)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('MongoDB connection error:', err));


app.get('/', (req, res) => {
  res.send('Hello, world!');
});
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);
app.use(globalErrorHandler);
// --- Server Start ---
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});