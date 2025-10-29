import Complaint from "../models/ComplaintModel.js";
import { errorHandler } from "../utils/error.js";

export const createComplaint = async (req, res, next)=>{
    const {indexNumber, name, programme, intake, number, request, description, status} = req.body;
    try {
        const complaint = new Complaint({
            userId: req.user.id,
            indexNumber,
            name,
            programme,
            intake,
            number,
            request,
            description,
            status,
        })
        const savedComplaint = await complaint.save()
        res.status(201).json(savedComplaint)
    } catch (error) {
        next(error)
    }
}

export const getUserComplaints = async (req, res, next) => {
    try {
        const complaints = await Complaint.find({ userId: req.user.id})
        res.status(200).json(complaints)
    } catch (error) {
        next(error)
    }
}

export const getAllComplaints = async (req, res, next) => {
    
    try {
        const complaints = await Complaint.find().populate('userId', 'indexNumber email')
        res.status(200).json(complaints)
    } catch (error) {
        next(error)
    }
}

export const updateComplaintStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const updatedComplaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.status(200).json(updatedComplaint);
    } catch (error) {
        next(error);
    }
};
