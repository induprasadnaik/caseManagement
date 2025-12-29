import express from 'express';
import {createCase, getCases, updateCase} from '../controllers/caseController.js';
import { authMiddleware } from "../middleware/authmiddleware.js";

const router = express.Router();
router.use(authMiddleware);
router.post('/', createCase);
router.get('/', getCases);
router.put('/:id', updateCase);

export default router;