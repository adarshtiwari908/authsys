import express from 'express';
const app = express();
import dotenv from 'dotenv';
import connectDB from './db/connectdb.js';
import authRoutes from './routes/authroutes.js';

dotenv.config();
const PORT = process.env.PORT || 5000;


app.use(express.json()); // Middleware to parse JSON bodies
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
    connectDB();
  console.log('Server is running on port :', PORT);
});
