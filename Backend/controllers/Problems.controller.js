import Problem from "../models/problem.model.js";
import TestCase from "../models/testCaseSchema.model.js";
import InputOutput from "../models/io.model.js";

export const getAllQuestions = async(req,res) => {
    try {
        const questions = await Problem.find();
        res.status(201).json({
            data : questions,
            error : false
        })
    } catch (error) {
        res.status(500).json({
            msg : error.message,
            error : true
        })
    }
    
}

export const getQuestionById = async(req,res) => {
    try {
        const {id} = req.params;
        const question = await Problem.findById(id);
        const io = await InputOutput.find({problemId : id});
        const testCases = await TestCase.find({problemId : id})
        res.status(201).json({
            data : {
                question,io,testCases
            },
            error :false
        })
    } catch (error) {
        res.status(500).json({
            msg : error.message,
            error : true
        })
    } 
}

export const createQuestion = async(req,res) => {
    try {
        const {title,description,difficulty,inputOutput,testCases} = req.body;
        const problem = await Problem.create({
            title,description,difficulty
        })
        if(inputOutput && inputOutput.length>0){
            const io = inputOutput.map(x => ({
                problemId : problem._id,
                input : x.input,
                output : x.output
            }))

            await InputOutput.insertMany(io);
        }

        if(testCases && testCases.length>0){
            const test = testCases.map(x => ({
                problemId : problem._id,
                input : x.input,
                output : x.output,
                isHidden : x.isHidden && true
            }))

            await TestCase.insertMany(test);    
        }

    } catch (error) {
        res.status(500).json({
            msg : error.message,
            error : true
        })
    }
}

export const updateProblem = async(req,res) => {
    try {
        const {title,description,difficulty,inputOutput,testCases} = req.body;
        const {id} = req.params;
        const updatedProblem = await Problem.findByIdAndUpdate(
            id,
            {
                $set:{
                    title,
                    description,
                    difficulty,
                }
            },{
                new : true,
            }
        )

        if(!updateProblem){
            return res.status(404).json({
                msg: "Problem not found",
                error: true,
            });
        }

        await InputOutput.deleteMany({problemId : id});
        await TestCase.deleteMany({problemId : id});

        if(inputOutput && inputOutput.length>0){
            const io = inputOutput.map(x => ({
                problemId : updateProblem._id,
                input : x.input,
                output : x.output
            }))
            await InputOutput.insertMany(io);
        }

        if(testCases && testCases.length>0){
            const test = testCases.map(x => ({
                problemId : updateProblem._id,
                input : x.input,
                output : x.output,
                isHidden : x.isHidden && true
            }))
            await TestCase.insertMany(test);
        }

        res.status(200).json({
            msg: "Problem updated successfully",
            error: false,
            data: updatedProblem,
        });
    } catch (error) {
        res.status(500).json({
            msg : error.message,
            error : true
        })
    }
}

export const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    const problem = await Problem.findById(id);
    if (!problem) {
      return res.status(404).json({
        msg: "Problem not found",
        error: true,
      });
    }

    await InputOutput.deleteMany({ problemId: id });
    await TestCase.deleteMany({ problemId: id });

    await Problem.findByIdAndDelete(id);

    res.status(200).json({
      msg: "Problem and its related data deleted successfully",
      error: false,
    });

    } catch (error) {
        res.status(500).json({
        msg: error.message,
        error: true,
        });
    }
};