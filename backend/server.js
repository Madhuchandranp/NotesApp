require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const { dbConnect } = require("./db/dbConnect");
const NotesRouter = require("./Router/notesRouter");

dbConnect();

app.use(cors());
app.use(express.json());

app.use("/api/", NotesRouter);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server started on PORT : ${PORT}.`);
});
