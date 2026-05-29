const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');
require('dotenv').config();

const { DB_HOST, DB_USER, DB_PASS, DB_NAME } = process.env;

const initDB = async () => {
    try {
        // 1. Create connection to MySQL (without DB name)
        const connection = await mysql.createConnection({
            host: DB_HOST,
            user: DB_USER,
            password: DB_PASS,
        });

        // 2. Create database if it doesn't exist
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
        console.log(`Database "${DB_NAME}" checked/created successfully.`);
        await connection.end();

        // 3. Initialize Sequelize with the database
        const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
            host: DB_HOST,
            dialect: 'mysql',
            logging: false, // Set to console.log to see SQL queries
        });

        return sequelize;
    } catch (error) {
        console.error('Unable to initialize database:', error);
        process.exit(1);
    }
};

module.exports = initDB;
