import { Sequelize } from "sequelize";
import { configDotenv } from "dotenv";

configDotenv();

const {
  MYSQL_DATABASE,
  MYSQL_USER,
  MYSQL_PASSWORD,
  MYSQL_HOST = "mysql", // Docker Compose service name
  MYSQL_PORT = 3306,
} = process.env;
console.log('MYSQL_PASSWORD: 🤢🤢🤢🤢', MYSQL_PASSWORD);

export const sequelize = new Sequelize(
  MYSQL_DATABASE,
  MYSQL_USER,
  MYSQL_PASSWORD,
  {
    host: MYSQL_HOST,
    port: Number(MYSQL_PORT),
    dialect: "mysql",
    logging: false,
  }
);

// 🔁 Retry connection logic
export const connectWithRetry = async (retries = 5, delay = 3000) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await sequelize.authenticate();
      console.log("✅ Connected to MySQL");
      return;
    } catch (error) {
      console.error(`❌ MySQL connection failed (attempt ${attempt}):`, error.message);
      if (attempt < retries) {
        await new Promise(res => setTimeout(res, delay));
      } else {
        throw new Error("❌ MySQL connection failed after maximum retries");
      }
    }
  }
};