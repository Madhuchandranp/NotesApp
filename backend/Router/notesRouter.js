const express = require("express");
const { AddNotes, GetAllNotes } = require("../controller/notesController");
const router = express.Router();

router.post("/", AddNotes);
router.get("/", GetAllNotes);

module.exports = router;
