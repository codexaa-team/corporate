import { Router } from 'express'
import { upload } from '../../utils/sendImageToCloudinary'
import { parseFile } from '../../utils/parseFile'
import validateRequest from '../../middlewares/validateRequest'
import { CategoryController } from './category.controller'
import { categoryValidation } from './category.validation'
import { auth } from '../../middlewares/auth'
import { userRole } from '../../constant/userRole'

const router = Router()

router.post(
  '/',
  auth(userRole.SUPER_ADMIN, userRole.ADMIN, userRole.MODERATOR),
  upload.single('file'),
 
  validateRequest(categoryValidation.createCategorySchema),
  CategoryController.createCategory
)

router.get('/', CategoryController.getAllCategories)

router.get('/:id', CategoryController.getSingleCategory)

router.patch(
  '/:id',
  auth(userRole.SUPER_ADMIN, userRole.ADMIN, userRole.MODERATOR),
  upload.single('file'),
  parseFile,
  validateRequest(categoryValidation.updateCategorySchema),
  CategoryController.updateCategory
)

router.delete(
  '/:id',
  auth(userRole.SUPER_ADMIN, userRole.ADMIN),
  CategoryController.deleteCategory
)

export const CategoryRoutes = router 