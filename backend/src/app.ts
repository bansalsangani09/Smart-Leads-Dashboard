import express from 'express';
import cors from 'cors';
import routes from './routes';
import { errorHandler } from './middleware/error.middleware';

const app = express();

app.use(cors());
app.use(express.json());

// Main entry API routes
app.use('/api', routes);

app.get('/', (req, res) => {
  res.send('Smart Leads API is running...');
});

// Centralized error handler
app.use(errorHandler);

export default app;
