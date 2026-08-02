import { sendImageToCloudinary } from '../../utils/sendImageToCloudinary'
import { Product } from './products.model'
import { IProduct } from './products.validation'

interface MulterFile {
  fieldname: string
  originalname: string
  encoding: string
  mimetype: string
  destination: string
  filename: string
  path: string
  size: number
}

const createProductIntoDB = async (
  data: IProduct,
  file: MulterFile | undefined
) => {
  if (file) {
    const imageName = `${new Date()}`
    const path = file?.path
    const { secure_url } = await sendImageToCloudinary(imageName, path)
    data.image = secure_url as string
  }

  const res = await Product.create(data)
  return res
}

const getAllProductsFromDB = async () => {
  const res = await Product.find()
  return res
}

const getSingleProductFromDB = async (ProductId: string) => {
  const res = await Product.findById(ProductId)
  return res
}

const deleteProductFromDB = async (ProductId: string) => {
  const res = await Product.deleteOne({ _id: ProductId })
  return res
}

const updateProduct = async (
  data: IProduct,
  ProductId: string,
  file: MulterFile | undefined
) => {
  console.log('isFeatured', data.isFeatured)

  if (file) {
    const imageName = `${new Date()}`
    const path = file?.path
    const { secure_url } = await sendImageToCloudinary(imageName, path)
    data.image = secure_url as string
  }
  const res = await Product.findOneAndUpdate(
    { _id: ProductId },
    { $set: data },
    { new: true }
  )
  return res
}

export const ProductService = {
  createProductIntoDB,
  getAllProductsFromDB,
  getSingleProductFromDB,
  deleteProductFromDB,
  updateProduct
}
