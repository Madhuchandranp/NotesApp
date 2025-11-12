const NotesModel = require("../model/notesModel");

const AddNotes = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const newNote = new NotesModel({ title, content });
    await newNote.save();

    return res.status(201).json({
      success: true,
      message: "Note added successfully",
      data: newNote,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const GetAllNotes = async (req, res) => {
  try {
    const notes = await NotesModel.find();

    return res.status(200).json({
      success: true,
      message: "Notes fetched successfully",
      data: notes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { AddNotes, GetAllNotes };
