import { Router } from 'express';
import {
  createSubscription,
  getAllSubscriptions,
  getSubscriptionByUserId,
} from '../controllers/subscriptions.controller.js';

const subscriptionRouter = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Subscription:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - frequency
 *         - category
 *         - paymentMethod
 *         - startDate
 *         - user
 *       properties:
 *         _id:
 *           type: string
 *           description: Subscription ID
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 50
 *           description: Subscription service name
 *         price:
 *           type: number
 *           minimum: 0
 *           description: Subscription price
 *         currency:
 *           type: string
 *           enum: [USD, EUR, LBP]
 *           default: USD
 *           description: Currency code
 *         frequency:
 *           type: string
 *           enum: [monthly, yearly, weekly]
 *           description: Billing frequency
 *         category:
 *           type: string
 *           enum: [entertainment, education, productivity, other]
 *           description: Subscription category
 *         paymentMethod:
 *           type: string
 *           enum: [credit_card, paypal, bank_transfer]
 *           description: Payment method
 *         status:
 *           type: string
 *           enum: [active, cancelled, paused]
 *           default: active
 *           description: Subscription status
 *         startDate:
 *           type: string
 *           format: date
 *           description: Subscription start date
 *         renewalDate:
 *           type: string
 *           format: date
 *           description: Next renewal date (auto-calculated)
 *         user:
 *           type: string
 *           description: ID of the user who owns this subscription
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     CreateSubscriptionRequest:
 *       type: object
 *       required:
 *         - name
 *         - price
 *         - frequency
 *         - category
 *         - paymentMethod
 *         - startDate
 *         - user
 *       properties:
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 50
 *         price:
 *           type: number
 *           minimum: 0
 *         currency:
 *           type: string
 *           enum: [USD, EUR, LBP]
 *           default: USD
 *         frequency:
 *           type: string
 *           enum: [monthly, yearly, weekly]
 *         category:
 *           type: string
 *           enum: [entertainment, education, productivity, other]
 *         paymentMethod:
 *           type: string
 *           enum: [credit_card, paypal, bank_transfer]
 *         startDate:
 *           type: string
 *           format: date
 *         user:
 *           type: string
 */

/**
 * @swagger
 * /api/subscriptions:
 *   get:
 *     summary: Get all subscriptions
 *     tags: [Subscriptions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all subscriptions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Subscription'
 *       401:
 *         description: Unauthorized
 */
subscriptionRouter.get('/', getAllSubscriptions);



/**
 * @swagger
 * /api/subscriptions:
 *   post:
 *     summary: Create a new subscription
 *     tags: [Subscriptions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateSubscriptionRequest'
 *     responses:
 *       201:
 *         description: Subscription successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Subscription'
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Unauthorized
 */
subscriptionRouter.post('/', createSubscription);





/**
 * @swagger
 * /api/subscriptions/user/{id}:
 *   get:
 *     summary: Get all subscriptions for a specific user
 *     tags: [Subscriptions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: List of user's subscriptions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Subscription'
 *       404:
 *         description: User not found
 *       401:
 *         description: Unauthorized
 */
subscriptionRouter.get('/user/:id', getSubscriptionByUserId);





export default subscriptionRouter;
