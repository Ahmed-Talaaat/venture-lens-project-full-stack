const MarketAnalysis = require("../models/marketAnalysisModel");
const FinancialAnalysis = require("../models/financialAnalysisModel");
const RiskAssessment = require("../models/riskAssessmentModel");

const calculateIRI = async (projectId) => {
  // جلب البيانات من كل module
  const market = await MarketAnalysis.findOne({ project: projectId });
  const financial = await FinancialAnalysis.findOne({ project: projectId });
  const risk = await RiskAssessment.findOne({ project: projectId });

  if (!market || !financial || !risk) {
    throw new Error("All analysis modules must exist for this project");
  }

  // حساب الـ IRI بعد تعديل الأوزان ليكون المجموع 100%
  const iri = (market.marketScore * 0.3) + 
              (financial.financialScore * 0.3) + 
              (risk.riskScore * 0.4); 

  // التصنيف
  let classification = "";
  if (iri >= 80) classification = "Investment Ready";
  else if (iri >= 60) classification = "Moderate Potential";
  else classification = "High Risk";

  return { iri, classification };
};

module.exports = { calculateIRI };