import { Router } from 'express'
import { ServiceRoutes } from '../modules/services/services.route'
import { AuthRoutes } from '../modules/auth/auth.route'
import { BlogRoutes } from '../modules/blog/blog.route'
import settingsRoutes from '../modules/settings/settings.route'
import { ProductRoutes } from '../modules/products/products.route'
import { PartnerRoutes } from '../modules/partner/partner.route'
import { CategoryRoutes } from '../modules/category/category.route'

const router = Router()

const moduleRoutes = [
  {
    path: '/services',
    route: ServiceRoutes
  },
  {
    path: '/auth',
    route: AuthRoutes
  },
  {
    path: '/blogs',
    route: BlogRoutes
  },
  {
    path: '/products',
    route: ProductRoutes
  },
  {
    path: '/settings',
    route: settingsRoutes
  },
  {
    path: '/partners',
    route: PartnerRoutes
  },
  {
    path: '/categories',
    route: CategoryRoutes
  }
]

moduleRoutes.forEach((route) => router.use(route.path, route.route))

export default router
