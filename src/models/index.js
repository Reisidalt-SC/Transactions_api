
import {tags} from "./tags.js"
import { transactions } from "./transactions.js"

tags.hasMany(transactions, { foreignKey: 'tagId' });
transactions.belongsTo(tags, { foreignKey: 'tagId' });

export const models = { tags, transactions}