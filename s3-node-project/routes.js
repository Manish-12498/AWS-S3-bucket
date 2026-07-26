const express  = require("express");
const controller = require("./controller");
const upload = require("./multer");

const router = express.Router();

router.post("/upload",upload.single("image"),controller.upload);
module.exports = router;

