import mongoose  from "mongoose";

const { Schema } = mongoose

const postSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    body: {
        type: String,
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    coverImage: {
        type: String,
        default: ""
    }, 
    tags:[{
        type: String
    }],
    
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],

    bookmarks: [{
        type: String,
        ref: 'User'
    }],

    commentsCount: {
        type: Number,
        default: 0
    },
    readTime: {
        type: Number
    },

    isPublished: {
        type: Boolean,
        default: true
    }
         
}, {timestamps: true})

export default mongoose.model('Post', postSchema)