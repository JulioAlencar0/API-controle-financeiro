const express = require("express");
const { getBalance } = require("../controllers/controleBalance");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, getBalance);

module.exports = router;
