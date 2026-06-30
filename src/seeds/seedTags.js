import {tags} from "../models/tags.js";

export const seedTags = async () => {
  const defaultTags = [
    { name: "Paygrade", type: "revenue", isDefault: true},
    { name: "Freelance", type: "revenue", isDefault: true },
    { name: "Investments", type: "revenue", isDefault: true },
    { name: "Sales", type: "revenue", isDefault: true },
    { name: "Others", type: "revenue", isDefault: true },
    { name: "Food", type: "expense", isDefault: true },
    { name: "Transport", type: "expense", isDefault: true },
    { name: "Leisure", type: "expense", isDefault: true },
    { name: "Health", type: "expense", isDefault: true },
    { name: "Home", type: "expense", isDefault: true},
    { name: "Others", type: "expense", isDefault: true},
  ];

  await tags.bulkCreate(defaultTags, {
    ignoreDuplicates: true,
  });
};
