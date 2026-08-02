import { Router } from 'express'
import { upload } from '../../utils/sendImageToCloudinary'
import { parseFile } from '../../utils/parseFile'
import validateRequest from '../../middlewares/validateRequest'
import { PartnerController } from './partner.controller'
import { partnerValidation } from './partner.validation'
import { auth } from '../../middlewares/auth'
import { userRole } from '../../constant/userRole'

const router = Router()

router.post(
  '/',
  auth(userRole.SUPER_ADMIN, userRole.ADMIN, userRole.MODERATOR),
  upload.single('file'),
  parseFile,
  validateRequest(partnerValidation.createPartnerSchema),
  PartnerController.createPartner
)

router.get('/', PartnerController.getAllPartners)

router.get('/:id', PartnerController.getSinglePartner)

router.patch(
  '/:id',
  auth(userRole.SUPER_ADMIN, userRole.ADMIN, userRole.MODERATOR),
  upload.single('file'),
  parseFile,
  validateRequest(partnerValidation.updatePartnerSchema),
  PartnerController.updatePartner
)

router.delete(
  '/:id',
  auth(userRole.SUPER_ADMIN, userRole.ADMIN),
  PartnerController.deletePartner
)

export const PartnerRoutes = router 