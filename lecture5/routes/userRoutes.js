import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { authorize } from '../middleware/authorize.js';

const router = express.Router();

router.use(requireAuth); //Alla rutter kräver inloggning

router.get('/', authorize('read'), (req, res) => {});

export default router;
