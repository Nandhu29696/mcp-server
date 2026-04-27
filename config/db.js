const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME || "u304752530_healthcare_mcp",
  process.env.DB_USER || "u304752530_health",
  process.env.DB_PASSWORD || "pTcRRP;k2T",
  {
    host: process.env.DB_HOST || "82.25.121.202",
    dialect: "mysql",  // postgres, mysql, sqlite, mssql
    logging: false,
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("DB Connected");

    // 🔥 AUTO CREATE TABLES FROM MODELS
    await sequelize.sync({ alter: true });

    console.log("Tables synced");
  } catch (err) {
    console.error("DB Error:", err);
  }
};

module.exports = { sequelize, connectDB };