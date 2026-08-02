 
import { ICategory } from './category.interface'
import { Category } from './category.model'

 

const createCategoryIntoDB = async (data: ICategory) => {
 
  const res = await Category.create(data)
  return res
}

const getAllCategoriesFromDB = async () => {
  const res = await Category.find()
  return res
}

const getSingleCategoryFromDB = async (categoryId: string) => {
  const res = await Category.findById(categoryId)
  return res
}

const deleteCategoryFromDB = async (categoryId: string) => {
  const res = await Category.deleteOne({ _id: categoryId })
  return res
}

const updateCategory = async (
  data: ICategory,
  categoryId: string,
 
) => {
 
  const res = await Category.findOneAndUpdate(
    { _id: categoryId },
    { $set: data },
    { new: true }
  )
  return res
}

export const CategoryService = {
  createCategoryIntoDB,
  getAllCategoriesFromDB,
  getSingleCategoryFromDB,
  deleteCategoryFromDB,
  updateCategory
} 