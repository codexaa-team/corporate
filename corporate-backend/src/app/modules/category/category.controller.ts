import catchAsync from '../../utils/catchAsync'
import sendResponse from '../../utils/sendResponse'
import { CategoryService } from './category.service'
import httpStatus from 'http-status'

const createCategory = catchAsync(async (req, res) => {
  const data = req.body
 
  const result = await CategoryService.createCategoryIntoDB(data )
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Category created successfully',
    data: result
  })
})

const getAllCategories = catchAsync(async (req, res) => {
  const result = await CategoryService.getAllCategoriesFromDB()
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Categories retrieved successfully',
    data: result
  })
})

const getSingleCategory = catchAsync(async (req, res) => {
  const { id } = req.params
  const result = await CategoryService.getSingleCategoryFromDB(id)
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Category retrieved successfully',
    data: result
  })
})

const updateCategory = catchAsync(async (req, res) => {
  const { id } = req.params
  const data = req.body
 
  const result = await CategoryService.updateCategory(data, id )
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Category updated successfully',
    data: result
  })
})

const deleteCategory = catchAsync(async (req, res) => {
  const { id } = req.params
  const result = await CategoryService.deleteCategoryFromDB(id)
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Category deleted successfully',
    data: result
  })
})

export const CategoryController = {
  createCategory,
  getAllCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory
} 