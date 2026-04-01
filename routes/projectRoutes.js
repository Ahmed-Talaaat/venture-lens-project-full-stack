 const express =  require ("express");
 const router = express.Router();
 const projectController = require("../controller/projectController");
 const { protect, restrictTo } = require("../middleware/authMiddleware");



    router.post("/create",protect,projectController.createProject);
    router.get("/all",protect,projectController.getAllProjects);
    router.get("/:id",protect,projectController.getProjectById);
    router.delete("/:id",protect,restrictTo("admin"),projectController.deleteProject);

  module.exports= router;


    