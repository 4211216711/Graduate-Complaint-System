import express from "express";
import { verifyToken } from "../utils/verifyUser.js";
import { createPayment, getAllPayments, getUserPayments } from "../Controllers/paymentController.js";

const router = express.Router()

router.post('/create', verifyToken, createPayment)
router.get('/get', verifyToken, getUserPayments)
router.get('/allpayments', verifyToken, getAllPayments)

export default router