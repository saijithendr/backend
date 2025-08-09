// src/entities/mongoose/event.ts
import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEvent extends Document {
	eventType: string;
	metaData: string;
}

const EventSchema = new Schema<IEvent>(
	{
		eventType: { type: String, required: true },
		metaData: { type: String, required: false },
	},
	{ timestamps: true },
);

export const Event: Model<IEvent> = mongoose.model<IEvent>('Event', EventSchema);
