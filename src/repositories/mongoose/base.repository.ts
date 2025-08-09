// src/repository/mongoose-base.repository.ts
import { Document, FilterQuery, Model, UpdateQuery } from 'mongoose';

export class MongooseBaseRepository {
	private static getRepository<T extends Document>(entity: Model<T>): Model<T> {
		return entity;
	}

	public static async getResources<T extends Document>(
		entity: Model<T>,
		filter: FilterQuery<T> = {},
		options: { skip: number; limit: number } = { skip: 0, limit: 10 },
	): Promise<T[]> {
		return await this.getRepository(entity).find(filter).skip(options.skip).limit(options.limit).exec();
	}

	public static async getResource<T extends Document>(entity: Model<T>, filter: FilterQuery<T>): Promise<T | null> {
		return await this.getRepository(entity).findOne(filter).exec();
	}

	public static async getResourceById<T extends Document>(entity: Model<T>, id: string): Promise<T | null> {
		return await this.getRepository(entity).findById(id).exec();
	}

	public static async createResource<T extends Document>(entity: Model<T>, data: Partial<T>): Promise<T> {
		const doc = new entity(data);
		return await doc.save();
	}

	public static async updateResource<T extends Document>(entity: Model<T>, filter: FilterQuery<T>, updateData: UpdateQuery<T>): Promise<T | null> {
		return await this.getRepository(entity).findOneAndUpdate(filter, updateData, { new: true }).exec();
	}

	public static async deleteResource<T extends Document>(entity: Model<T>, filter: FilterQuery<T>): Promise<{ deletedCount?: number }> {
		return await this.getRepository(entity).deleteOne(filter).exec();
	}
}
