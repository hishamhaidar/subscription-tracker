import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Subscription name is required'],
      trim: true,
      minlength: [3, 'Subscription name must be at least 3 characters long'],
      maxlength: [50, 'Subscription name must be at most 50 characters long'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be at least 0'],
    },
    curency: {
      type: String,
      required: [true, 'Currency is required'],
      default: 'USD',
      enum: ['USD', 'EUR', 'LBP'],
    },
    frequency: {
      type: String,
      required: [true, 'Billing frequency is required'],
      enum: ['monthly', 'yearly', 'weekly'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['entertainment', 'education', 'productivity', 'other'],
    },
    paymentMethod: {
      type: String,
      required: [true, 'Payment method is required'],
      enum: ['credit_card', 'paypal', 'bank_transfer'],
    },
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: ['active', 'cancelled', 'paused'],
      default: 'active',
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
      validate: {
        validator: (value) => value <= new Date(),
        message: 'Start date cannot be in the future',
      },
    },
    renewalDate: {
      type: Date,
      validate: {
        validator: (value) => value > this.startDate,
        message: 'Next billing date must be after start date',
      },
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required'],
      index: true,
    },
  },
  { timestamps: true }
);

subscriptionSchema.pre('save', function (next) {
  if (this.isModified('frquency') || this.isModified('startDate')) {
    let nextDate = new Date(this.startDate);
    if (this.frequency === 'monthly') {
      nextDate.setMonth(nextDate.getMonth() + 1);
    } else if (this.frequency === 'yearly') {
      nextDate.setFullYear(nextDate.getFullYear() + 1);
    } else if (this.frequency === 'weekly') {
      nextDate.setDate(nextDate.getDate() + 7);
    }
    this.renewalDate = nextDate;
    if (this.renewalDate <= new Date()) {
      this.status = 'cancelled';
    }
  }
  next();
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);
export default Subscription;
