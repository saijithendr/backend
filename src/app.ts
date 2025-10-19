/* eslint-disable @typescript-eslint/no-explicit-any */
import path from 'path';
require('dotenv').config({ path: path.resolve(__dirname, '../.env.dev') });
import express, { Application, NextFunction, Request, Response } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import API from '@Middlewares/api.middleware';
import * as global from './lib/global';
import winston from 'winston';
import LoggerConfig from '@Middlewares/logger.middleware';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import routes from '@Routes/index';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { AppDataSource } from './database/type-orm-data-source';
import { connectMongo } from './database/mongoose-data-source';

// app configs
const app: Application = express();
const port: number = parseInt(process.env.PORT || '8001');
console.log("Running on port : ", port)

// server-route
app.get('/', (req, res) => {
	res.send(`<html><body>CONTENT CUE ADMIN API SERVICE IS RUNNING</body></html>`);
});

// rate-limit
const limiter = rateLimit({ windowMs: 1 * 60 * 1000, max: 1000000 }); // 1minute

// cors
app.use(cors({ allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept', 'Authorization'] }));

app.use(express.urlencoded({ extended: true }));

app.use(express.json({ limit: '100mb' }));
app.use(
	helmet({
		contentSecurityPolicy: {
			useDefaults: false,
			directives: {
				defaultSrc: ["'self'"],
				scriptSrc: ["'self'"],
				objectSrc: ["'none'"],
				frameSrc: ["'none'"],
				baseUri: ["'none'"],
				upgradeInsecureRequests: [],
			},
			reportOnly: true,
		},
		hsts: {
			maxAge: 31536000, //1 year in seconds
			includeSubDomains: true,
			preload: true,
		},
		frameguard: { action: 'sameorigin' },
	}),
);

app.use((req: Request, res: Response, next: NextFunction) => {
	res.setHeader('X-XSS-Protection', '1;mode=block');
	res.set('Cache-control', 'private, no-store');
	API.logIncominRequest(req);
	next();
});

app.use('/robots.txt', function (req, res, next) {
	res.type('text/plain');
	res.send('User-agent: *\nDisallow: /');
});

// body-parser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// set default logger
global.setLogger(winston.createLogger(LoggerConfig));

// set swagger
const swaggerFile: any = `${__dirname}/swagger.json`;
const swaggerData: any = fs.readFileSync(swaggerFile, 'utf8');
const swaggerDocument = JSON.parse(swaggerData);

// swagger
app.use('/api/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// load routes
app.use('/api/v1/', limiter);
app.use('/api/v1/', routes);

// database connection setup
AppDataSource.initialize()
	.then(async () => {
		log.info(`successfully connected to postgresql database @${process.env.TYPE_ORM_DB_NAME}`);

		// mongodb connection
		await connectMongo();

		// start server
		app.listen(port, () => {
			log.info(`server is running on PORT :: ${port}`);
		});
	})
	.catch((err) => {
		log.error('error occured while connecting to database', err);
	});

// events for exceptions
process.on('uncaughtException', (err) => {
	console.error('uncaught run time exceptions:', err);
});

process.on('unhandledRejection', (reason, promise) => {
	console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
