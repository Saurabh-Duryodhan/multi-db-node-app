import express from "express";
import { configDotenv } from "dotenv";
import { connection } from "./database/mongodb/config.js";
import { connectWithRetry } from "./database/mysql/config.js";

await connectWithRetry(); // before starting your app

configDotenv();

const app = express();
const { PORT = 3000, MONGO_URI } = process.env;

connection(MONGO_URI);

app.get("/", (req, res) => res.send({ hello: "World" }));

app.listen(PORT, "0.0.0.0", () =>
  console.log(`Server started at http://localhost:${PORT}`)
);
