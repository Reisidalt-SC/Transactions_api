import { Sequelize } from "sequelize";
import "dotenv/config"; 


const databaseName = process.env.DB_NAME;

const tempDatabase = new Sequelize(``, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.HOST,
    dialect: `mysql`
});

export const database = new Sequelize(`${databaseName}`, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.HOST,
    dialect: `mysql`
});


export async function databaseConnect() {
    try {
        await tempDatabase.query(`CREATE DATABASE IF NOT EXISTS ${databaseName}`)
        await database.authenticate();
        await database.sync({ alter: true })
        console.log(`success to connect database ${databaseName}`)
    }catch(error) {
        console.log(`error to connect database ${databaseName}`)
    }
}