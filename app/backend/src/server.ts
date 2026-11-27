import app from "./app";
import "dotenv/config";
import { prisma } from "./db/prisma";

const port = Number(process.env.PORT ?? 3000);

//checks the PostgresSQL connection
prisma.$connect()
  .then(() => {
    console.log("Connected to PostgreSQL database");

    app.listen(port, () => {
      console.log(`API running on port ${port}`);

    });
  })
  .catch((err) => {
    console.error("Error connecting to the database:", err);
  });