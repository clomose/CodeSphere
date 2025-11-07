import express from 'express'

import { runCode,submitCode } from '../controllers/CodeRun.controller'

const router = express.Router();

router.post('/run/:problemId',runCode);
router.post('/submit/:problemId',submitCode);

export default router;