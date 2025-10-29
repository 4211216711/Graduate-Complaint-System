import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    indexNumber: {
        type: String,
        required: true,
        unique: true,
    },
    name: {
        type: String,
        required: true,
        default: "Admin"
    },
    level: {
        type: String,
        required: true,
        default: "Admin"
    },
    programme: {
        type: String,
        required: true,
        default: "Admin"
    },
    intake: {
        type: String,
        required: true,
        default: "Admin"
    },
    number: {
        type: String,
        
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    profilePicture: {
        type: String,
        default: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
    },
    isAdmin: {
        type: Boolean,
        default: false,
    }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;
