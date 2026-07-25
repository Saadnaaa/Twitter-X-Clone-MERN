import mongoose from 'mongoose'

const notificationSchema = new mongoose.Schema({
    type: {
        type: String, 
        required: true,
        enum :['like' , 'follow' , 'reply']
    },
    from:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    to:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    read:{
        type: Boolean,
        default: false
    },
    message: { type: String, required: true },
    
    
} , {timestamps: true})

export const Notification = mongoose.model('Notification' , notificationSchema)