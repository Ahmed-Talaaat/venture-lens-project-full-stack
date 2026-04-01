const RiskAssessment = require("../models/riskAssessmentModel");
const { createRiskSchema } = require("../validations/riskValidation");


// create Risk Assessment
const createRiskAssessment = async (req, res) => {
  try {
     const { error } = createRiskSchema.validate(req.body);
    if (error)
       return res.status(400).json({
       message: error.details[0].message
       });
    const { projectId, marketRisk: mr, financialRisk: fr, operationalRisk: or } = req.body;

    if (!projectId || mr === undefined || fr === undefined || or === undefined) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const marketRisk = Number(mr);
    const financialRisk = Number(fr);
    const operationalRisk = Number(or);

    if (isNaN(marketRisk) || isNaN(financialRisk) || isNaN(operationalRisk)) {
      return res.status(400).json({
        message: "marketRisk, financialRisk, and operationalRisk must be numbers"
      });
    }

    const riskScore = marketRisk * 0.4 + financialRisk * 0.3 + operationalRisk * 0.3;

    const newAssessment = new RiskAssessment({
      project: projectId,
      marketRisk,
      financialRisk,
      operationalRisk,
      riskScore
    });

    await newAssessment.save();

    res.status(201).json({
      message: "Risk Assessment created successfully",
      data: newAssessment
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create Risk Assessment",
      error: error.message
    });
  }
};
// get all risk assessment

const getAllRiskAssessment = async (req, res) => {
  try {
    const assessments = await RiskAssessment.find().populate("project", "title");
    res.status(200).json({
      message: "Risk Assessments fetched successfully",
      data: assessments
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch Risk Assessments",
      error: error.message
    });
  }
};

// get risk assessment by id

const getRiskAssessmentById = async (req, res) => {
  try {
    const assessment = await RiskAssessment.findById(req.params.id).populate("project", "title");
    if (!assessment) 
         return res.status(404).json({
         message: "Risk Assessment not found"
         });

    res.status(200).json({
      message: "Risk Assessment fetched successfully",
      data: assessment
    });
  }catch (error) {
    res.status(500).json({
      message: "Error fetching Risk Assessment",
      error: error.message
    });
  }
};

// delete Risk Assessment
const deleteRiskAssessment = async (req, res) => {
  try {
    const deleted = await RiskAssessment.findByIdAndDelete(req.params.id);
    if (!deleted)
         return res.status(404).json({
         message: "Risk Assessment not found"
         });

    res.status(200).json({
      message: "Risk Assessment deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting Risk Assessment",
      error: error.message
    });
  }
};

module.exports={
    createRiskAssessment,
    getAllRiskAssessment,
    getRiskAssessmentById,
    deleteRiskAssessment
};