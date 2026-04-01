const mongoose=require("mongoose");

const financialAnalysisSchema=new mongoose.Schema({
    project:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"projects",
        required:true
    },
    initialInvestment:{
        type:Number,
        required:true
    },
    expectedRevenue:{
        type:Number,
        required:true
    },
    breakEvenPoint:{
        type:Number,
        required:true
    },
    financialScore:{
        type:Number,
        required:true
    }
},{timestamps:true});

const financialAnalysisModel=mongoose.model("financialAnalysis",financialAnalysisSchema);
module.exports=financialAnalysisModel;