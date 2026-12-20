
const express = require("express");

const upload = require("../middlewares/upload.middleware"); // importing multer middleware for uploading csv file
const { uploadCSV } = require("../controllers/job.controller"); // it is a controller funcn which  executes after Multer successfully handles the upload.

const router = express.Router();

router.post("/upload", upload.single("file"), uploadCSV);

module.exports = router;
