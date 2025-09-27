import Subscriptions from '../models/subscriptions.models.js';
import { workflowClient } from '../config/upstash.config.js';
import { SERVER_URL } from '../config/env.js';

export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscriptions.create({
      ...req.body,
      user: req.user.id,
    });

    const { workflowRunId } = await workflowClient.trigger({
      url: `${SERVER_URL}/api/workflows/`,
      body: {
        subscriptionId: subscription.id,
      },
      headers: {
        'content-type': 'application/json',
      },
      retries: 0,
    });
    console.log('Workflow triggered with ID:', workflowRunId);
    res
      .status(201)
      .json({ success: true, data: { subscription, workflowRunId } });
  } catch (e) {
    next(e);
  }
};

export const getAllSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscriptions.find({ user: req.user.id });
    res.status(200).json({
      success: true,
      data: subscriptions,
    });
  } catch (error) {
    next(error);
  }
};

export const getSubscriptionByUserId = async (req, res, next) => {
  try {
    if (req.user.id !== req.params.id) {
      return next({
        statusCode: 401,
        message: 'You are not authorized to view this subscription',
      });
    }
    const subscription = await Subscriptions.find({ user: req.user.id });
    if (!subscription) {
      return next({ statusCode: 404, message: 'Subscription not found' });
    }
    res.status(200).json({ success: true, data: subscription });
  } catch (error) {
    next(error);
  }
};

export const getSubscriptionById = async (req, res, next) => {
  try {
    const subscription = await Subscriptions.findById(req.params.id);
    if (!subscription) {
      return next({ statusCode: 404, message: 'Subscription not found' });
    }
    res.status(200).json({ success: true, data: subscription });
  } catch (error) {
    next(error);
  }
};
