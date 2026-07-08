 const Task = require("../models/Task");
const { validateObjectId } = require("../utils/validation");

// ===============================
// Get All Tasks
// ===============================
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      status: true,
      tasks,
      msg: "Tasks fetched successfully.",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      status: false,
      msg: "Internal Server Error",
    });
  }
};

// ===============================
// Get Single Task
// ===============================
exports.getTask = async (req, res) => {
  try {
    if (!validateObjectId(req.params.taskId)) {
      return res.status(400).json({
        status: false,
        msg: "Invalid Task ID",
      });
    }

    const task = await Task.findOne({
      _id: req.params.taskId,
      user: req.user.id,
    });

    if (!task) {
      return res.status(404).json({
        status: false,
        msg: "Task not found",
      });
    }

    res.status(200).json({
      status: true,
      task,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      status: false,
      msg: "Internal Server Error",
    });
  }
};

// ===============================
// Create Task
// ===============================
exports.postTask = async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      status,
      category,
      dueDate,
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        status: false,
        msg: "Title and Description are required.",
      });
    }

    const task = await Task.create({
      user: req.user.id,
      title,
      description,
      priority,
      status,
      category,
      dueDate,
    });

    res.status(201).json({
      status: true,
      msg: "Task created successfully.",
      task,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      status: false,
      msg: "Internal Server Error",
    });
  }
};

// ===============================
// Update Task
// ===============================
exports.putTask = async (req, res) => {
  try {
    if (!validateObjectId(req.params.taskId)) {
      return res.status(400).json({
        status: false,
        msg: "Invalid Task ID",
      });
    }

    let task = await Task.findById(req.params.taskId);

    if (!task) {
      return res.status(404).json({
        status: false,
        msg: "Task not found",
      });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({
        status: false,
        msg: "Unauthorized",
      });
    }

    const {
      title,
      description,
      priority,
      status,
      category,
      dueDate,
    } = req.body;

    task = await Task.findByIdAndUpdate(
      req.params.taskId,
      {
        title,
        description,
        priority,
        status,
        category,
        dueDate,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      status: true,
      msg: "Task updated successfully.",
      task,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      status: false,
      msg: "Internal Server Error",
    });
  }
};

// ===============================
// Delete Task
// ===============================
exports.deleteTask = async (req, res) => {
  try {
    if (!validateObjectId(req.params.taskId)) {
      return res.status(400).json({
        status: false,
        msg: "Invalid Task ID",
      });
    }

    const task = await Task.findById(req.params.taskId);

    if (!task) {
      return res.status(404).json({
        status: false,
        msg: "Task not found",
      });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({
        status: false,
        msg: "Unauthorized",
      });
    }

    await Task.findByIdAndDelete(req.params.taskId);

    res.status(200).json({
      status: true,
      msg: "Task deleted successfully.",
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      status: false,
      msg: "Internal Server Error",
    });
  }
};