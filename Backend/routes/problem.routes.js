import express from 'express';

import { createQuestion,getAllQuestions,getQuestionById,updateProblem,deleteQuestion } from '../controllers/Problems.controller';

const router = express.Router();

router.get('/',getAllQuestions);
router.post('/',createQuestion);
router.get('/:id',getQuestionById);
router.put('/:id',updateProblem);
router.delete('/:id',deleteQuestion);

export default router;