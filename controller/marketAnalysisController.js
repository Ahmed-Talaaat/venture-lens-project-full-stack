const MarketAnalysis = require("../models/marketAnalysisModel");
const { createMarketSchema } = require("../validations/marketValidation");



//create
const createMarketAnalysis = async (req, res) => {
  try {
    const { error } = createMarketSchema.validate(req.body);
    if (error)
       return res.status(400).json({
       message: error.details[0].message
       });

    const { projectId, marketSize: ms, competitors: comp, growthRate: gr } = req.body;

    if (!projectId || ms === undefined || comp === undefined || gr === undefined) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const marketSize = Number(ms);
    const competitors = Number(comp);
    const growthRate = Number(gr);

    if (isNaN(marketSize) || isNaN(competitors) || isNaN(growthRate)) {
      return res.status(400).json({
        message: "marketSize, competitors, and growthRate must be numbers"
      });
    }

    const marketScore = marketSize * 0.4 + competitors * 0.3 + growthRate * 0.3;

    const newAnalysis = new MarketAnalysis({
      project: projectId,
      marketSize,
      competitors,
      growthRate,
      marketScore
    });

    await newAnalysis.save();

    res.status(201).json({
      message: "Market Analysis created successfully",
      data: newAnalysis
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create Market Analysis",
      error: error.message
    });
  }
};

// get all Market Analyses 
const getAllMarketAnalysis = async (req, res) => {
  try {
    const analyses = await MarketAnalysis.find().populate("project", "title");
    res.status(200).json({
      message: "Market Analyses fetched successfully",
      data: analyses
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch Market Analyses",
      error: error.message
    });
  }
};

// get Market Analysis by ID
const getMarketAnalysisById = async (req, res) => {
  try {
    const analysis = await MarketAnalysis.findById(req.params.id).populate("project", "title");
    if (!analysis) return res.status(404).json({ message: "Market Analysis not found" });

    res.status(200).json({
      message: "Market Analysis fetched successfully",
      data: analysis
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching Market Analysis",
      error: error.message
    });
  }
};

// delete Market Analysis
const deleteMarketAnalysis = async (req, res) => {
  try {
    const deleted = await MarketAnalysis.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Market Analysis not found" });

    res.status(200).json({
      message: "Market Analysis deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting Market Analysis",
      error: error.message
    });
  }
};

module.exports={
    createMarketAnalysis,
    getAllMarketAnalysis,
    getMarketAnalysisById,
    deleteMarketAnalysis
};

