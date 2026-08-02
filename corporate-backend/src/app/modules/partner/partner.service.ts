import { sendImageToCloudinary } from '../../utils/sendImageToCloudinary'
import { IPartner } from './partner.interface'
import { Partner } from './partner.model'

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

const createPartnerIntoDB = async (data: IPartner, file: MulterFile | undefined) => {
  if (file) {
    const imageName = `${new Date()}`
    const path = file?.path
    const { secure_url } = await sendImageToCloudinary(imageName, path)
    data.logo = secure_url as string
  }
  const res = await Partner.create(data)
  return res
}

const getAllPartnersFromDB = async () => {
  const res = await Partner.find()
  return res
}

const getSinglePartnerFromDB = async (partnerId: string) => {
  const res = await Partner.findById(partnerId)
  return res
}

const deletePartnerFromDB = async (partnerId: string) => {
  const res = await Partner.deleteOne({ _id: partnerId })
  return res
}

const updatePartner = async (
  data: IPartner,
  partnerId: string,
  file: MulterFile | undefined
) => {
  if (file) {
    const imageName = `${new Date()}`
    const path = file?.path
    const { secure_url } = await sendImageToCloudinary(imageName, path)
    data.logo = secure_url as string
  }
  const res = await Partner.findOneAndUpdate(
    { _id: partnerId },
    { $set: data },
    { new: true }
  )
  return res
}

export const PartnerService = {
  createPartnerIntoDB,
  getAllPartnersFromDB,
  getSinglePartnerFromDB,
  deletePartnerFromDB,
  updatePartner
} 