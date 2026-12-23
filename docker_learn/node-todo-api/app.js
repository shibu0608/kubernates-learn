const express = require("express");
const mongoose = require("mongoose");

const app = express();
const port = Number(process.env.PORT || 3000);
const mongoUrl = process.env.MONGO_URL;

app.use(express.json());

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Task = mongoose.model("Task", taskSchema);

app.get("/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.get("/tasks", async (_request, response) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    response.json(tasks);
  } catch {
    response.status(500).json({ error: "Could not load tasks." });
  }
});

app.post("/tasks", async (request, response) => {
  const title = typeof request.body.title === "string" ? request.body.title.trim() : "";

  if (!title) {
    return response.status(400).json({ error: "A non-empty title is required." });
  }

  try {
    const task = await Task.create({ title });
    response.status(201).json(task);
  } catch {
    response.status(500).json({ error: "Could not create task." });
  }
});

if (!mongoUrl) {
  console.error("MONGO_URL environment variable is required.");
  process.exit(1);
}

mongoose
  .connect(mongoUrl)
  .then(() => {
    app.listen(port, "0.0.0.0", () => {
      console.log(`To-do API listening on port ${port}.`);
    });
  })
  .catch(() => {
    console.error("Could not connect to MongoDB. Check MONGO_URL and database availability.");
    process.exit(1);
  });
