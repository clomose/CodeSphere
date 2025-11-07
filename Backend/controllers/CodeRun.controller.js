import TestCase from "../models/testCaseSchema.model";
import { produceMessage } from "../workers/kafkaProducer";
import {v4 as uuidv4} from 'uuid'
export const runCode = async(req,res) => {
    try {
        const {code,language} = req.body;
        const {problemId} = req.params;
        if(!code || !language){
            return res.status(400).json({ 
                msg: 'code and language are required',
                error : true
            });
        }
        const testCases = await TestCase.find({
            problemId,
            isHidden : false
        })
        if(!testCases) {
            return res.status(400).json({ 
                msg: 'no problem found',
                error : true
            });
        }
        const submissionId = uuidv4();
        const jobData = {
            submissionId,
            code,
            language,
            testCases
        }

        await produceMessage(jobData);
        return res.status(200).json({
            message: '✅ Code run successfully',
            status: 'queued',
            submissionId,
        });


    } catch (error) {
        console.error('Error submitting code job:', err);
        res.status(500).json({
            msg : error.message,
            error : true
        })
    }
}

export const submitCode = async(req,res) => {
    try {
        const {code,language} = req.body;
        const {problemId} = req.params;
        if(!code || !language){
            return res.status(400).json({ 
                msg: 'code and language are required',
                error : true
            });
        }
        const testCases = await TestCase.find({
            problemId
        })
        if(!testCases) {
            return res.status(400).json({ 
                msg: 'no problem found',
                error : true
            });
        }
        const submissionId = uuidv4();
        const jobData = {
            submissionId,
            code,
            language,
            testCases
        }

        await produceMessage(jobData);
        return res.status(200).json({
            message: '✅ Code submitted successfully',
            status: 'queued',
            submissionId,
        });


    } catch (error) {
        console.error('Error submitting code job:', err);
        res.status(500).json({
            msg : error.message,
            error : true
        })
    }
}