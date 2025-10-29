import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    indexNumber: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    programme: {
        type: String,
        required: true,
    },
    intake:{
        type: String,
        required: true,
    },
    number:{
        type: String,
        required: true,
    },
    request:{
        type: String,
        enum: ["transcript", "internship letter", "account statement", "issue"],
    },
    description:{
        type: String,
        
    },
    status:{
        type: String,
        enum: ["pending", "solved", "insoluble"],
        default: "pending",
    }

}, {timestamps: true}
)

const Complaint = mongoose.model('Complaint', complaintSchema)

export default Complaint;