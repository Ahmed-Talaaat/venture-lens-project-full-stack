const projectModel=require("../models/projectModel");
const { createProjectSchema } = require("../validations/projectValidation");



// Create Project
const createProject = async (req, res) => {
  try {
     const { error } = createProjectSchema.validate(req.body);
    if (error)
         return res.status(400).json({
         message: error.details[0].message
         });

    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required"
      });
    }

    const project = await projectModel.create({
      title,
      description,
      founder: req.user?.id
    });

    res.status(201).json({
      message: "Project created successfully",
      data: project
    });

  } catch (error) {
    res.status(500).json({
      message: "Project creation failed",
      error: error.message
    });
  }
};

// Get All Projects
const getAllProjects = async (req, res) => {
  try {
    const projects = await projectModel.find().populate("founder", "name email");

    res.status(200).json({
      message: "Projects retrieved successfully",
      data: projects
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve projects",
      error: error.message
    });
  }
};

// Get Project By ID
const getProjectById = async (req, res) => {
  try {
    const project = await projectModel.findById(req.params.id).populate("founder", "name email");

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    res.status(200).json({
      message: "Project retrieved successfully",
      data: project
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve project",
      error: error.message
    });
  }
};

// Delete Project
const deleteProject = async (req, res) => {
  try {
    const project = await projectModel.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    res.status(200).json({
      message: "Project deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete project",
      error: error.message
    });
  }
};

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  deleteProject
};