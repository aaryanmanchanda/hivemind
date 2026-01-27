const express = require("express");
const router = express.Router();
const controller = require("../controllers/graph.controller");
const auth = require("../middlewares/auth");

router.get("/", auth, controller.getGraph);

module.exports = router;

