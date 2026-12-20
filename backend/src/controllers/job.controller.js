
const Job = require("../models/job.model");

const uploadCSV = async (req, res, next) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a CSV file"
            });
        }

        const job = await Job.create({
            originalName: req.file.originalname,
            fileName: req.file.filename,
            filePath: req.file.path,
            fileSize: req.file.size
        });

        return res.status(201).json({
            success: true,
            message: "Job created successfully",
            jobId: job._id,
            status: job.status,
            progress: job.progress
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { uploadCSV };
