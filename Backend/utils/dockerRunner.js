import {exec} from 'child_process'
import {promisify} from 'util'
import fs from 'fs'
import path from 'path'

const execAsync = promisify(exec);

export const runCodeInDocker = async(code,language,input="") => {
    const tempDir = path.join(__dirname,'../temp');
    if(!fs.existsSync(tempDir)){
        fs.mkdirSync(tempDir,{recursive : true});
    }

    const settings = {
        python : {
            container: 'python-runner',
            file : 'Main.py',
            cmd : 'python /app/Main.py'
        },
        cpp : {
            container: 'cpp-runner',
            file : 'Main.cpp',
            cmd : 'bash -c "g++ /app/Main.cpp -o /app/main && /app/main"'
        },
        java : {
            container: 'java-runner',
            file : 'Main.java',
            cmd : 'bash -c "javac /app/Main.java && java -cp /app Main"'
        }
    }

    const config = settings[language.toLowerCase()];
    if(!config) return {error : 'Unsupported language'}

    const filePath = path.join(tempDir,config.file);
    fs.writeFileSync(filePath,code);

    try {
        await execAsync(`docker cp ${filePath} ${config.container}:/app/${config.file}`);
        const start = Date.now();
        const {stdout,stderr} = await execAsync(
            `docker exec ${config.container} sh -c "echo '${input.replace(/\n/g,"\\n")} | ${config.cmd}'"`,
            {timeout : 5000}
        )
        const end = Date.now();
        return {
            output: stderr || stdout.trim(),
            executionTime: `${end - start} ms`,
        };
    } catch (err) {
        if (err.killed) return { error: 'Execution timed out (limit 5s)' };
        return { error: err.stderr || 'Execution failed' };
    }finally{
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    }
}