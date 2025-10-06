import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Create a new category
export const createCategory = async (req, res) => {
  const { name } = req.body;
  try {
    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }

    if (await prisma.category.findUnique({ where: { name } })) {
      return res
        .status(409)
        .json({ error: `Category with name "${name}" already exists` });
    }
    const newCategory = await prisma.category.create({
      data: { name },
    });

    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ error: "Failed to create category" });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch categories" });
  }
};

export const updateCategory = async (req, res) => {
  const { id } = req.params;
  if (!(await prisma.category.findUnique({ where: { id: parseInt(id) } }))) {
    return res
      .status(404)
      .json({ error: `Category with id "${id}" not found` });
  }
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }
  try {
    const updatedCategory = await prisma.category.update({
      where: { id: parseInt(id) },
      data: { name },
    });
    res.status(200).json(updatedCategory);
  } catch (error) {
    res.status(500).json({ error: "Failed to update category" });
  }
};

// get one
export const getOneCategory = async (req, res) => {
  const { id } = req.params;
  try {
    const category = await prisma.category.findUnique({
      where: { id: parseInt(id) },
    });
    if (!category) {
      return res
        .status(404)
        .json({ error: `Category with id "${id}" not found` });
    }
    res.status(200).json(category);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch category" });
  }
};

// delete category

export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  try {
    const category = await prisma.category.findUnique({
      where: { id: parseInt(id) },
    });
    if (!category) {
      return res
        .status(404)
        .json({ error: `Category with id "${id}" not found` });
    }
    await prisma.category.delete({
      where: { id: parseInt(id) },
    });
    res.status(200).json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete category" });
  }
};
