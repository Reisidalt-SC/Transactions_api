import { DataTypes, Sequelize } from "sequelize";
import {database} from "../database/db.js"
import { tags } from "./tags.js";


export const transactions = database.define(`transactions`, {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    type: {
        type: DataTypes.ENUM('revenue', 'expense'),
        allowNull: false
    },
    value: {
        type: DataTypes.DECIMAL,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    tagId: {
        type: DataTypes.INTEGER,
        allowNull:false,
        references: {
            model: tags,
            key: 'id'
        }
    }
});