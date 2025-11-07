import { runCodeInDocker } from "./dockerRunner.js";

export const runJudge = async(code,language,testCases) => {
    const results = [];

    for(let i=0;i<testCases.length;i++){
        const testCase = testCases[i];
        const input = testCase.input;
        const expectedOutput = testCase.output;

        const result = await runCodeInDocker(code,language,input);

        if(result.error){
            results.push({
                status: "Runtime Error",
                error: result.error
            });
            continue
        }

        const output = result.output.trim();
        if (output === expectedOutput) {
            results.push({ status: "Accepted", output, executionTime: result.executionTime });
        } else {
            results.push({ status: "Wrong Answer", output, expected, executionTime: result.executionTime });
        }
        return results
    }
}