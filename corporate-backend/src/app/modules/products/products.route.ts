import { Router } from 'express'
import { upload } from '../../utils/sendImageToCloudinary'
import { parseFile } from '../../utils/parseFile'
import validateRequest from '../../middlewares/validateRequest'
import { auth } from '../../middlewares/auth'
import { userRole } from '../../constant/userRole'
import { productsValidation } from './products.validation'
import { ProductController } from './products.controller'

const router = Router()

router.post(
  '/',
  auth(userRole.SUPER_ADMIN, userRole.ADMIN, userRole.MODERATOR),
  upload.single('file'),
  parseFile,
  validateRequest(productsValidation.createProduct),
  ProductController.createProduct
)

router.get('/', ProductController.getAllProducts)

router.get('/:id', ProductController.getSingleProduct)

router.patch(
  '/:id',
  auth(userRole.SUPER_ADMIN, userRole.ADMIN, userRole.MODERATOR),
  upload.single('file'),
  parseFile,
  validateRequest(productsValidation.updateProduct),
  ProductController.updateProduct
)

router.delete(
  '/:id',

  auth(userRole.SUPER_ADMIN, userRole.ADMIN),
  ProductController.deleteProduct
)

export const ProductRoutes = router
