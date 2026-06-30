import { transactions } from "../models/transactions.js";

export const allTransactions = async (req, res) => {
  try {
    const allTransactions = await transactions.findAll();
    res.status(200).json(allTransactions);
  } catch (error) {
    res.status(500).json({ message: `error in get transactions`, error });
  }
};

export const newTransaction = async (req, res) => {
  try {
    const { name, type, value, description, date, tagId } = req.body;
    const newTransaction = await transactions.create({
      name,
      type,
      value,
      description,
      date,
      tagId,
    });
    res.status(201).json(newTransaction);
  } catch (error) {
    res.status(500).json({ message: `error in transaction creation`, error });
  }
};

export const transactionDelete = async (req, res) => {
    try {
        const { id } = req.params;
        const transaction = await transactions.findByPk(id);
        if (!transaction) {
            return res.status(404).json({ message: `transaction not found` });
        }
        await transactions.destroy({ where: { id } });

        res.status(200).json({ message: `transaction ${id} deleted successfully` });
    } catch(error) {
        res.status(500).json({ message: `error in transaction delete`, error });
    }
};

export const transactionUpdate = async (req, res) => {
  try {
    const { name, type, value, description, date, tagId } = req.body;
    const { id } = req.params;
    const updatedTransaction = await transactions.update(
      {
        name,
        type,
        value,
        description,
        date,
        tagId,
      },
      { where: { id } },
    );
    if (!updatedTransaction[0]) {
      return res.status(404).json({ message: `transaction not found` });
    }
    res.status(200).json({ message: `transaction ${id} updated successfully` });
  } catch (error) {
    res.status(500).json({ message: `error in transaction update`, error });
  }
}