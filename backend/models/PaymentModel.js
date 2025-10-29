import mongoose, { mongo } from "mongoose";

const paymentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    fullName : {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: String,
        required: true,
    },
    purpose : {
        type: String,
        required: true,
    },
    amount: {
        type: String,
        required: true,
    },
}, {timestamps: true})

const Payment = mongoose.model('Payment', paymentSchema)

export default Payment;