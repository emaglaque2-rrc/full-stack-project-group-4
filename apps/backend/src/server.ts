import "dotenv/config";
import app from "./app.js";
import { prisma } from "./db/prisma.js";

const port = Number(process.env.PORT ?? 3000);

// Checks the PostgreSQL connection
prisma.$connect()
  .then(() => {
    console.log("Connected to PostgreSQL database");

    app.listen(port, () => {
      console.log(`API running on port ${port}`);
    });
  })
  .catch((err: unknown) => {
    console.error("Error connecting to the database:", err);
  });
