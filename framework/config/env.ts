import dotenv from 'dotenv';

dotenv.config();

export const ENV = process.env.ENV || 'dev';

export const BASE_URL = process.env.BASE_URL || 'https://fakestoreapi.com';