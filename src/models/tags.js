import { DataTypes, Sequelize } from "sequelize";
import {database} from "../database/db.js"


export const tags = database.define(`tags`, {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    type: {
        type: DataTypes.ENUM('revenue', 'expense'),
        allowNull: false
    },   
     isDefault: {                        
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
});