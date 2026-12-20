
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({

    originalName: {
        type: String,
        required: true
    },

    fileName: {
        type: String,
        required: true
    },

    filePath: {
        type: String,
        required: true
    },

    fileSize: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: [
            "pending",
            "queued",
            "processing",
            "completed",
            "failed"
        ],
        default: "pending"
    },

    progress: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
    },

    totalRows: {
        type: Number,
        default: 0
    },

    processedRows: {
        type: Number,
        default: 0
    },

    validRows: {
        type: Number,
        default: 0
    },

    invalidRows: {
        type: Number,
        default: 0
    },

    duplicateRows: {
        type: Number,
        default: 0
    },

    outputPath: {
        type: String,
        default: null
    },

    errorMessage: {
        type: String,
        default: null
    }

}, {
    timestamps: true
});

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;
