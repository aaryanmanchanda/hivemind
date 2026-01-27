const express = require("express");
const router = express.Router();
const controller = require("../controllers/notes.controller");
const auth = require("../middlewares/auth");

router.post("/", auth, controller.createNote);
router.get("/", auth, controller.getNotes);
router.get("/:id", auth, controller.getNoteById);
router.put("/:id", auth, controller.updateNote);
router.delete("/:id", auth, controller.deleteNote);

module.exports = router;
