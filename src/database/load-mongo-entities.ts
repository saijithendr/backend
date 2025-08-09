// src/database/load-mongo-entities.ts
import fs from 'fs';
import path from 'path';

export const loadMongooseModels = () => {
	const modelsDir = path.resolve(__dirname, '../entities/mongoose');

	fs.readdirSync(modelsDir)
		.filter((file) => /\.(model|schema|entity)\.(ts|js)$/.test(file) || file.endsWith('.ts') || file.endsWith('.js'))
		.forEach((file) => {
			require(path.join(modelsDir, file));
		});
};
