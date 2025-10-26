import mongoose from "mongoose";

const infoSchema = new mongoose.Schema(
    {
        Title: {
            type: String,
            required: [true, "Halaman  wajib di isi"],
            trim: true
        },
        Content: {
            type: String,
            required: false
        },
        Author: {
            type: String,
            required: false
        },
    },
    
    {
        timestamps: true
    }
)

const infoModel= mongoose.model("Mading", infoSchema)

export default infoModel