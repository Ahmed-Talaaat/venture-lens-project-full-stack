 const express =  require ("express");
 const router = express.Router();
 const marketAnalysisController=require("../controller/marketAnalysisController");
 const { protect, restrictTo } = require("../middleware/authMiddleware");


 router.post("/create" ,protect,marketAnalysisController.createMarketAnalysis );
 router.get("/all" , protect,marketAnalysisController.getAllMarketAnalysis);
 router.get("/:id", protect,marketAnalysisController.getMarketAnalysisById );
 router.delete("/:id",protect,restrictTo("admin"),marketAnalysisController.deleteMarketAnalysis);

 module.exports=router;

