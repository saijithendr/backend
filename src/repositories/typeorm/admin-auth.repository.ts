import { RepositoryBase } from './base.repository';

export class AdminAuthRepository extends RepositoryBase {
	public static async getUserInfo(email: string) {
		const sql: string = ` select
                            au.id,
                            au.name,
                            au.status,
                            au.email,
                            ar.id as "roleId",
                            ar.name as "roleName",
                            ar.permissions,
                            aa.password
                          from admin_users au
                          join admin_user_access aa on au.id = aa."adminUserId"
                          join admin_roles ar on ar."adminUserId" = au.id
                          where
                            au.email = '${email}' and
                            au.deleted = false and
                            aa.deleted = false
                            `;
		const data = await this.runSqlFineOne(sql);
		return data;
	}
}
