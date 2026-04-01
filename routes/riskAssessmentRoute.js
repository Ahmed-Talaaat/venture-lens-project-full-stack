 const express =  require ("express");
 const router = express.Router();
 const riskAssessmentController=require("../controller/riskAssessmentController");
 const { protect, restrictTo } = require("../middleware/authMiddleware");


 router.post("/create", protect, riskAssessmentController.createRiskAssessment);
 router.get("/all",protect,riskAssessmentController.getAllRiskAssessment );
 router.get("/:id" , protect,riskAssessmentController.getRiskAssessmentById );
 router.delete("/delete" , protect,restrictTo("admin"),riskAssessmentController.deleteRiskAssessment );

 module.exports=router;
 