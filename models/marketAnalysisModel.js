const mongoose=require("mongoose");

const marketAnalysisSchema=new mongoose.Schema({
    project:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"projects",
        required:true
    },
    marketSize:{
        type:Number,
        required:true
    },
    competitors:{
        type:Number,
        required:true
    },
    growthRate:{
        type:Number,
        required:true
    },
    marketScore:{
        type:Number,
        required:true
}, 
}, {timestamps:true});

const marketAnalysisModel=mongoose.model("marketAnalysis",marketAnalysisSchema);
module.exports=marketAnalysisModel;