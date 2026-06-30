import { tags } from "../models/tags.js";

export const allTags = async (req, res) => {
  try {
    const allSeeds = await tags.findAll();
    res.status(200).json(allSeeds);
  } catch (error) {
    res.status(500).json({ message: `error in get tags`, error });
  }
};

export const newTag = async (req, res) => {
  try {
    const { name, type } = req.body;
    const newTag = await tags.create({
      name,
      type,
    });
    res.status(201).json(newTag);
  } catch (error) {
    res.status(500).json({ message: `error in tag creation`, error });
  }
};

export const tagDelete = async (req, res) => {
    try {
        const { id } = req.params;
        const tag = await tags.findByPk(id);
        if (!tag) {
            return res.status(404).json({ message: `tag not found` });
        }
        if (tag.isDefault) {
            return res.status(403).json({ message: `default tags cannot be deleted` });
        }
        await tags.destroy({ where: { id } });

        res.status(200).json({ message: `tag ${id} deleted successfully` });
    } catch(error) {
        res.status(500).json({ message: `error in tag delete`, error });
    }
};
