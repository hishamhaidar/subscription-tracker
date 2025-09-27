import { Client as WorkflowClient } from '@upstash/workflow';
import {
  QSTASH_CURRENT_SIGNING_KEY,
  QSTASH_NEXT_SIGNING_KEY,
  QSTASH_TOKEN,
  QSTASH_URL,
} from './env.js';

export const workflowClient = new WorkflowClient({
  url: QSTASH_URL,
  token: QSTASH_TOKEN,
  currentSigningKey: QSTASH_CURRENT_SIGNING_KEY,
  nextSigningKey: QSTASH_NEXT_SIGNING_KEY,
});
