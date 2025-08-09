import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { TenantBaseModel } from './base';
import { User } from './user';
import { HospitalBranch } from './hospital-branch';

@Entity({ name: 'staff_attendance' })
export class StaffAttendance extends TenantBaseModel {
	@ManyToOne(() => User)
	@JoinColumn({ name: 'userId' })
	user!: User;

	@Column()
	userId!: string;

	@ManyToOne(() => HospitalBranch)
	@JoinColumn({ name: 'branchId' })
	branch!: HospitalBranch;

	@Column()
	branchId!: string;

	@Column({ type: 'date' })
	attendanceDate!: string;

	@Column({ type: 'timestamp', nullable: true })
	checkInTime?: Date;

	@Column({ type: 'timestamp', nullable: true })
	checkOutTime?: Date;

	@Column({ type: 'varchar', length: 20, default: 'present' })
	status!: 'present' | 'absent' | 'late' | 'on_leave' | 'holiday';

	@Column({ nullable: true })
	notes?: string;
}
