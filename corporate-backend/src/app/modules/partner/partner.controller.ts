import catchAsync from '../../utils/catchAsync'
import sendResponse from '../../utils/sendResponse'
import { PartnerService } from './partner.service'
import httpStatus from 'http-status'

const createPartner = catchAsync(async (req, res) => {
  const data = req.body
  const file = req.file
  const result = await PartnerService.createPartnerIntoDB(data, file)
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Partner created successfully',
    data: result
  })
})

const getAllPartners = catchAsync(async (req, res) => {
  const result = await PartnerService.getAllPartnersFromDB()
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Partners retrieved successfully',
    data: result
  })
})

const getSinglePartner = catchAsync(async (req, res) => {
  const { id } = req.params
  const result = await PartnerService.getSinglePartnerFromDB(id)
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Partner retrieved successfully',
    data: result
  })
})

const updatePartner = catchAsync(async (req, res) => {
  const { id } = req.params
  const data = req.body
  const file = req.file
  const result = await PartnerService.updatePartner(data, id, file)
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Partner updated successfully',
    data: result
  })
})

const deletePartner = catchAsync(async (req, res) => {
  const { id } = req.params
  const result = await PartnerService.deletePartnerFromDB(id)
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Partner deleted successfully',
    data: result
  })
})

export const PartnerController = {
  createPartner,
  getAllPartners,
  getSinglePartner,
  updatePartner,
  deletePartner
} 