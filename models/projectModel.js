const mongoose=require("mongoose");

const projectSchema=new mongoose.Schema({
    title:{
        type: String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    founder:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    }
},{timestamps:true});

const projectModel=mongoose.model("projects",projectSchema);
module.exports=projectModel;