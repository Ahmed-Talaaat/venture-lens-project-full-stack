const Project = require("../models/projectModel");
const MarketAnalysis = require("../models/marketAnalysisModel");
const FinancialAnalysis = require("../models/financialAnalysisModel");
const RiskAssessment = require("../models/riskAssessmentModel");

const { calculateIRI } = require("../services/scoringServices");
const { generatePDF } = require("../services/pdfService");

exports.getProjectReport = async (req, res) => {
  try {
    const projectId = req.params.id;

    const project = await Project.findById(projectId);
    const market = await MarketAnalysis.findOne({ project: projectId });
    const financial = await FinancialAnalysis.findOne({ project: projectId });
    const risk = await RiskAssessment.findOne({ project: projectId });

    if (!project || !market || !financial || !risk) {
      return res.status(400).json({ message: "Missing analysis data" });
    }

    const iri = calculateIRI({
      marketScore: market.marketScore,
      financialScore: financial.financialScore,
      businessModelScore: 0,
      riskScore: risk.riskScore
    });

    const filePath = generatePDF(project, market, financial, risk, iri);

    res.download(filePath);
  } catch (error) {
    res.status(500).json({
      message: "Failed to generate report",
      error: error.message
    });
  }
};