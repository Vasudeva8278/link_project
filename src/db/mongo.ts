import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

let isConnected = false;

export async function connectMongo(): Promise<void> {
	if (isConnected) return;
	const uri = process.env.MONGODB_URI;
	if (!uri) return; // optional: skip if not set
	await mongoose.connect(uri);
	isConnected = true;
	mongoose.connection.on('disconnected', () => {
		isConnected = false;
	});
}

export function mongoEnabled(): boolean {
	return Boolean(process.env.MONGODB_URI);
}
