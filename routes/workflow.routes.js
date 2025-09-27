import { Router } from 'express';
import { sendReminders } from '../controllers/workflow.controller.js';

const workflowRouter = Router();

/**
 * @swagger
 * /api/workflows:
 *   post:
 *     summary: Send reminder notifications
 *     tags: [Workflows]
 *     responses:
 *       200:
 *         description: Reminders sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       500:
 *         description: Internal server error
 */
workflowRouter.post('/', sendReminders);

export default workflowRouter;
