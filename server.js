import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db.js'
import userRoutes from './src/routes/userRoutes.js';
import caseRoutes from './src/routes/caseRoutes.js';
import customerRoutes from './src/routes/customerRoutes.js';

dotenv.config();
connectDB();
const app = express();
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/cases', caseRoutes);
app.use('/api/customers', customerRoutes);


app.listen(process.env.PORT, () => {
console.log(`Server running on port ${process.env.PORT}`);
});
