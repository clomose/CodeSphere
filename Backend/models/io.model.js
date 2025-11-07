import mongoose from "mongoose";

const InputOutputSchema = new mongoose.Schema({
    problemId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Problem",
        required : true
    },
    input : {
        type : String,
        required : true
    },
    output : {
        type : String,
        required : true
    }
})

const InputOutput = mongoose.model("InputOutput",InputOutputSchema);

export default InputOutput;