const express = require("express");
const gitnoteModel = require("./models/note.model");

const app = express();
app.use(express.json());

app.post("/notes", async (req, res) => {
  const data = req.body;
  await gitnoteModel.create({
    title: data.title,
    description: data.description,
  });
  res.status(201).json({
    message: "notes created successfully",
  });
});

app.get("/notes", async (req, res) => {
  const notes = await gitnoteModel.find();
  res.status(200).json({
    message: "note fetched",
    notes: notes,
  });
});

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;
  await gitnoteModel.findByIdAndDelete({
    _id: id,
  });
  res.status(200).json({
    message: "notes deleted",
  });
});

app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const description = req.body.description
  await gitnoteModel.findByIdAndUpdate({_id:id},{description:description});
  res.status(200).json({
    message: "notes updated",
  });
});

module.exports = app;
