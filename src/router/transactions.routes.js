import {allTransactions, newTransaction, transactionDelete, transactionUpdate} from "../controllers/transactions.controllers.js"
import { Router } from "express";

const router = Router();

router.get("/", allTransactions);

router.post("/", newTransaction);

router.delete("/:id", transactionDelete);

router.put("/:id", transactionUpdate);

export default router;