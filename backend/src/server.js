const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const jobRoutes = require("./routes/job.routes");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
console.log(jobRoutes);
console.log(typeof jobRoutes);
app.use("/api/jobs", jobRoutes); 

// Database connection 
connectDB();  

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "BulkFlow API is running!" 
    });
}); 


app.use((err, req, res, next) => {
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({
            success: false,
            message: "File size cannot exceed 50 MB"
        });
    }

    if (
        err.message === "Only CSV files are allowed" ||
        err.code === "LIMIT_UNEXPECTED_FILE"
    ) {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    console.error(err);

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});


// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`BulkFlow server running on port ${PORT}`);
});