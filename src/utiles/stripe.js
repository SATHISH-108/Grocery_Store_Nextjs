// npm install stripe
// npm install @stripe/stripe-js

import Stripe from "stripe";
export const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY);
