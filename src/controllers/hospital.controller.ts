import { Hospital } from '@TypeOrmModels/hospital';
import { RepositoryBase } from '@TypeOrmRepository/base.repository';

export default class HospitalController {
	constructor() {}

	public static async getHospitals(): Promise<Hospital[]> {
		const hospitals = await RepositoryBase.getResources(Hospital, { skip: 0, take: 1 });
		return hospitals;
	}
}
