import 'reflect-metadata';
import { DataSource } from 'typeorm';
import path from 'path';

export const AppDataSource = new DataSource({
	type: 'postgres',
	host: process.env.TYPE_ORM_HOST,
	port: +(process.env.TYPE_ORM_PORT || 5432),
	username: process.env.TYPE_ORM_DB_USER_NAME,
	password: process.env.TYPE_ORM_DB_PASSWORD,
	database: process.env.TYPE_ORM_DB_NAME,
	synchronize: true,
	logging: false,
	entities: [path.resolve(__dirname, '..', 'entities/typeorm/*{.ts,.js}')],
});
