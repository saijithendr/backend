import { AppDataSource } from 'src/database/type-orm-data-source';
import { EntityTarget, FindManyOptions, ObjectLiteral, Repository } from 'typeorm';

export class RepositoryBase {
	private static getRepository<T extends ObjectLiteral>(entity: EntityTarget<T>): Repository<T> {
		return AppDataSource.getRepository(entity);
	}

	public static async getResources<T extends ObjectLiteral>(
		entity: EntityTarget<T>,
		options: FindManyOptions<T> = { skip: 0, take: 10 },
	): Promise<T[]> {
		return await this.getRepository<T>(entity).find(options);
	}

	public static async getResource<T extends ObjectLiteral>(
		entity: EntityTarget<T>,
		options: FindManyOptions<T> = { skip: 0, take: 10 },
	): Promise<T | null> {
		return await this.getRepository<T>(entity).findOne(options);
	}

	public static async getResourceById<T extends ObjectLiteral>(entity: EntityTarget<T>, options): Promise<T | null> {
		return await this.getRepository<T>(entity).findOneBy(options);
	}

	public static async runSql<T extends ObjectLiteral>(query: string): Promise<T[] | null> {
		return await AppDataSource.query(query);
	}
}
