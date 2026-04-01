const mongoose = require("mongoose");

const riskAssessmentSchema = new mongoose.Schema({

  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "projects",
    required:true
  },

  marketRisk:{
    type:Number,
    required:true
  },
  financialRisk:{
    type:Number,
    required:true
  },
  operationalRisk:{
    type:Number,
    required:true
  },

  riskScore:{
    type:Number,
     required:true
  } 

}, { timestamps: true });

const RiskAssessment = mongoose.model("RiskAssessment", riskAssessmentSchema);
module.exports = RiskAssessment;