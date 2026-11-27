import 'dotenv/config';

export const PORT = Number(process.env.PORT) || 3001;
export const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
