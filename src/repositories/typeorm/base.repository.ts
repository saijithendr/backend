import { AppDataSource } from 'src/database/type-orm-data-source';
import { DeepPartial, EntityTarget, FindManyOptions, FindOptionsWhere, ObjectLiteral, Repository } from 'typeorm';

export class RepositoryBase {
	public static getRepository<T extends ObjectLiteral>(entity: EntityTarget<T>): Repository<T> {
		return AppDataSource.getRepository(entity);
	}

	public static async getResources<T extends ObjectLiteral>(
		entity: EntityTarget<T>,
		options: FindManyOptions<T> = { skip: 0, take: 10 },
	): Promise<T[]> {
		let whereWithDefault: FindOptionsWhere<T> | FindOptionsWhere<T>[];

		if (Array.isArray(options.where)) {
			// For array of where conditions, add deleted: false to each object
			whereWithDefault = options.where.map((cond) => ({
				...cond,
				deleted: false,
			}));
		} else if (typeof options.where === 'object' && options.where !== null) {
			// For single where object
			whereWithDefault = {
				...options.where,
				deleted: false,
			};
		} else {
			// If no where is provided, just filter by deleted: false
			whereWithDefault = { deleted: false } as any as FindOptionsWhere<T>;
		}

		const updatedOptions = {
			...options,
			where: whereWithDefault,
		};

		return await this.getRepository<T>(entity).find(updatedOptions);
	}

	public static async getResource<T extends ObjectLiteral>(
		entity: EntityTarget<T>,
		options: FindManyOptions<T> = { skip: 0, take: 10 },
	): Promise<T | null> {
		let opts = { deleted: false, ...options };
		return await this.getRepository<T>(entity).findOne(opts);
	}

	public static async getResourceById<T extends ObjectLiteral>(entity: EntityTarget<T>, id: string): Promise<T | null> {
		const opts = { deleted: false, id } as unknown as FindOptionsWhere<T>;
		return await this.getRepository<T>(entity).findOneBy({ ...opts });
	}

	public static async runSql<T extends ObjectLiteral>(query: string, parameters: any[] = []): Promise<T[] | null> {
		return await AppDataSource.query(query, parameters);
	}

	public static async runSqlFineOne<T extends ObjectLiteral>(query: string, parameters: any[] = []): Promise<T[] | null> {
		const data: any[] | null = await this.runSql(query, parameters);

		return data && data.length && data.length == 1 ? data[0] : null;
	}

	public static async save<T extends ObjectLiteral>(entity: EntityTarget<T>, data: Partial<T>): Promise<T> {
		const repo = this.getRepository<T>(entity);
		const entityInstance = repo.create(data as DeepPartial<T>);
		return await repo.save(entityInstance);
	}

	public static async update<T extends ObjectLiteral>(entity: EntityTarget<T>, id: string, data: Partial<T>): Promise<T | null> {
		const repo = this.getRepository<T>(entity);
		const existing = await repo.findOneBy({ id } as any);
		if (!existing) return null;

		const updated = repo.merge(existing, data as DeepPartial<T>);
		return await repo.save(updated);
	}
}
