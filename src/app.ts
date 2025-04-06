/* eslint-disable @typescript-eslint/no-explicit-any */
import express, { Application, NextFunction, Request, Response } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import path from 'path';
import API from '@Middlewares/api.middleware';
import * as global from './lib/global';
import winston from 'winston';
import LoggerConfig from '@Middlewares/logger.middleware';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
import routes from '@Routes/index';

// app configs
const app: Application = express();
const port: number = parseInt(process.env.PORT || '8001');

// headers
app.use((req: Request, res: Response, next: NextFunction) => {
	res.header('Access-Control-Allow-Origin', '*');
	res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept');
	res.header('Access-Control-Allow-Credentials', 'true');
	next();
});

// cors
app.use(cors());

// body-parser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// set default logger
global.setLogger(winston.createLogger(LoggerConfig));

// set swagger
const swaggerFile: any = `${__dirname}/swagger.json`;
const swaggerData: any = fs.readFileSync(swaggerFile, 'utf8');
const swaggerDocument = JSON.parse(swaggerData);

app.use((req: Request, res: Response, next: NextFunction) => {
	API.logIncominRequest(req);
	next();
});

app.use(express.json());

// server-route
app.get('/', (req, res) => {
	res.send(`<html><body>SWASTHIQ ADMIN API SERVICE IS RUNNING</body></html>`);
});

// swagger
app.use('/api/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// load routes
app.use('/api/v1/', routes);

// laod env
require('dotenv').config({ path: path.resolve(__dirname, '../.env.dev') });

app.listen(port, () => {
	console.log(`server is running on PORT :: ${port}`);
});
