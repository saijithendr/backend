import HospitalController from '@Controllers/hospital.controller';
import Auth from '@Middlewares/auth.middleware';
import { SystemHelper } from '@Utility/system-helper';
import express from 'express';
const router = express.Router();

router.get('/', async (req, res) => {
	try {
		const info = await HospitalController.getHospitals();
		SystemHelper.sendResponse(req, res, 200, { info: info });
	} catch (err) {
		SystemHelper.throwError(req, res, 404, 'Error Mesage', 'INVALID_USER', { errorMeta: err });
	}
});

export default router;
