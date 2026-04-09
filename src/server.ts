import dotenv from "dotenv";
import app from "./app.ts";
import prisma from "./lib/prisma.ts"

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await prisma.$connect();
        console.log("Database connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        })
    } catch (error) {
        console.error("Database connection failed:", error);
    }
}

startServer();
