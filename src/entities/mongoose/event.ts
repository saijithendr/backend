import { decrypt, encrypt } from '@Helpers/encryption/crypto';
import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEvent extends Document {
	tenantId: string;
	hospitalId: string;
	branchId?: string;
	userId?: string;
	eventType: string;
	metaData?: any;
}

const EventSchema = new Schema<IEvent>(
	{
		tenantId: { type: String, required: false },
		hospitalId: { type: String, required: false },
		branchId: { type: String, required: false },
		userId: { type: String, required: false },
		eventType: { type: String, required: true },
		metaData: {
			type: Schema.Types.Mixed,
			set: (val: any) => {
				if (!val) return val;
				// Convert JSON to string and encrypt
				return encrypt(JSON.stringify(val));
			},
			get: (val: string) => {
				if (!val) return val;
				// Decrypt and parse JSON
				try {
					const decrypted = decrypt(val);
					return JSON.parse(decrypted);
				} catch {
					return null;
				}
			},
		},
	},
	{ timestamps: true, toJSON: { getters: true }, toObject: { getters: true } },
);

export const Event: Model<IEvent> = mongoose.model<IEvent>('Event', EventSchema);
