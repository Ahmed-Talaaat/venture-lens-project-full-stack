const express=require("express");
const router=express.Router();
const financialAnalysisController=require("../controller/financialAnalysisController");
const { protect, restrictTo } = require("../middleware/authMiddleware");

router.post("/create" , protect,financialAnalysisController.createFinancialAnalysis);
router.get("/all" , protect,financialAnalysisController.getAllFinancialAnalysis);
router.get("/:id" , protect,financialAnalysisController.getFinancialAnalysisById);
router.delete("/delete" , protect,restrictTo("admin"),financialAnalysisController.deleteFinancialAnalysis);

module.exports=router;