const FinancialAnalysis = require("../models/financialAnalysisModel");
const { createFinancialSchema } = require("../validations/financialValidation");


// create
const createFinancialAnalysis = async (req, res) => {
  try {
      const { error } = createFinancialSchema.validate(req.body);
    if (error)
         return res.status(400).json({
         message: error.details[0].message
         });
    const { projectId, initialInvestment: inv, expectedRevenue: rev, breakEvenPoint: bep } = req.body;

    if (!projectId || inv === undefined || rev === undefined || bep === undefined) {
      return res.status(400).json({
        message: "all fields are required"
      });
    }

    const initialInvestment = Number(inv);
    const expectedRevenue = Number(rev);
    const breakEvenPoint = Number(bep);

    if (isNaN(initialInvestment) || isNaN(expectedRevenue) || isNaN(breakEvenPoint)) {
      return res.status(400).json({
        message: "initialInvestment, expectedRevenue, and breakEvenPoint must be numbers"
      });
    }

    const financialScore =
      expectedRevenue * 0.5 -
      initialInvestment * 0.3 +
      (breakEvenPoint ? 1000 / breakEvenPoint : 0);

    const newAnalysis = new FinancialAnalysis({
      project: projectId,
      initialInvestment,
      expectedRevenue,
      breakEvenPoint,
      financialScore
    });

    await newAnalysis.save();

    res.status(201).json({
      message: "Financial Analysis created successfully",
      data: newAnalysis
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create Financial Analysis",
      error: error.message
    });
  }
};
    //get all financial analysis

    const getAllFinancialAnalysis=async (req , res)=>{
        try{
            const analysis=await FinancialAnalysis.find().populate("project" , "title");
            res.status(200).json({
                message:"Financial Analysis Fetched Successfully",
                data:analysis
            });
        }catch(error){
            res.status(500).json({
                message:"Failed to fetch financial analysis",
                error:error.message
            });
        }
    };

    //get financial analysis by id

    const getFinancialAnalysisById=async (req , res)=>{
        try{
            const analysis=await FinancialAnalysis.findById(req.params.id).populate("project","title");
            if(!analysis)
                return res.status(404).json({
            message:"financial analysis not found"
        });
        res.status(200).json({
            message:"Financial Analysis fetched Successfully",
            data: analysis
        });
        }catch(error){
            res.status(500).json({ 
            message:"error fetching financial analysis",
            error: error.message
            });
            
        }
    };

    //delete financial analysis
const deleteFinancialAnalysis = async (req, res) => {
  try {
    const deleted = await FinancialAnalysis.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "financial analysis not found"
      });
    }

    res.status(200).json({
      message: "financial analysis deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "failed to delete financial analysis",
      error: error.message
    });
  }
};

    module.exports={
        createFinancialAnalysis,
        getAllFinancialAnalysis,
        getFinancialAnalysisById,
        deleteFinancialAnalysis
    };
   

