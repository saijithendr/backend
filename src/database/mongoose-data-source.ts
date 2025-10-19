// src/config/mongoose.ts
import mongoose from 'mongoose';
import { loadMongooseModels } from './load-mongo-entities';

export const connectMongo = async () => {
	try {
		// Connect to MongoDB
		const mongoURI = 'mongodb://root:rootpassword@localhost:47017/contentcue?authSource=admin';
		log.info("Connecting mongo db....");
		await mongoose.connect(mongoURI);

		// load entities
		loadMongooseModels();

		// MongoDB connection established
		log.info(`Successfully connected to mongodb database @contentcue`);
	} catch (err) {
		log.error('MongoDB connection error', err);
		process.exit(1); // Exit if connection fails
	}
};

// Listen for connection events
mongoose.connection.on('connected', () => {
	log.info('MongoDB connection established');
});

mongoose.connection.on('error', (err) => {
	log.error('MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
	log.error('MongoDB connection disconnected');
});

// Reconnect if connection drops
mongoose.connection.on('reconnected', () => {
	log.info('MongoDB connection reestablished');
});
