/* eslint-disable no-undef */
import mongoose from 'mongoose';
import { MONGODB_URI, NODE_ENV } from '../config/env.js';

if (!MONGODB_URI) {
  throw new Error(`MONGODB_URI is not defined in ${NODE_ENV} env variables`);
}
const connectToDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    // if (NODE_ENV === 'development') {
    //   mongoose.set('debug', true);
    // }
    console.log(`Connected to MongoDB in ${NODE_ENV} mode`);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

export default connectToDatabase;
