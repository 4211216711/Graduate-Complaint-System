import Payment from "../models/PaymentModel.js";
import { errorHandler } from "../utils/error.js";

export const createPayment = async (req, res, next) => {
    const {fullName, phoneNumber, purpose, amount} = req.body;
    try {
        const payment = new Payment({
            userId: req.user.id,
            fullName,
            phoneNumber,
            purpose,
            amount,
        })
        const savedPayment = await payment.save()
        res.status(201).json(savedPayment)
    } catch (error) {
        next(error)
    }
}

export const getUserPayments = async (req, res, next) => {
    try {
        const payments = await Payment.find({ userId: req.user.id})
        res.status(200).json(payments)
    } catch (error) {
        next(error)
    }
}

export const getAllPayments = async (req, res, next) => {
    
    try {
        const payments = await Payment.find().populate('userId', 'indexNumber email')
        res.status(200).json(payments)
    } catch (error) {
        next(error)
    }
}