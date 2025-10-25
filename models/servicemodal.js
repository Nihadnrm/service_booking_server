const mongoose = require("mongoose")


const serviceSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true

    },
    email: {
        type: String,
        required: true,
        unique: true,


    },
    service: {
        type: String,
        required: true
    },
    bookingDate: {
        type: Date,
        required: true

    },
    status: {
        type: String,
        default: "Pending"
    },
    amount: {
        type: Number,
        required: true

    }
})

const services = mongoose.model("services", serviceSchema)

module.exports = services