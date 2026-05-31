import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import noteRoutes from './routes/noteRoutes';
import { errorHandler } from './middleware/errorHandler';

import { logger } from './middleware/logger';

dotenv.config();

const app = express();
app.use(logger);

app.use(express.json());

app.use("/api/notes", noteRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI as string;

mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })

    .catch((error) => {
        console.error("Database connection error:", error);
    });