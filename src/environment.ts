// MongoDB
export const MONGODB_HOST = process.env.MONGODB_HOST as string;
export const MONGODB_PASS = process.env.MONGODB_PASS as string;
export const MONGODB_USER = process.env.MONGODB_USER as string;

// Resend
export const RESEND_API_KEY = process.env.RESEND_API_KEY as string;
export const RESEND_SENDER_EMAIL = process.env.RESEND_SENDER_EMAIL as string;
export const RESEND_SENDER_NAME = process.env.RESEND_SENDER_NAME as string;

// ImgBB
export const IMGBB_API_KEY = process.env.IMGBB_API_KEY as string;
export const IMGBB_UPLOAD_URL = 'https://api.imgbb.com/1/upload' as string;

// Payment
export const PAYMENT_REGISTRATION_ENDPOINT =
  'https://secure.przelewy24.pl/api/v1/transaction/register';
export const PAYMENT_VERIFICATION_ENDPOINT =
  'https://secure.przelewy24.pl/api/v1/transaction/verify';
export const PAYMENT_MERCHAND_ID = process.env.PAYMENT_MERCHAND_ID as string;
export const PAYMENT_API_KEY = process.env.PAYMENT_API_KEY as string;
