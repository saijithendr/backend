import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Hospital {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	name: string;

	@Column()
	description?: number;

	constructor() {
		this.id = 0;
		this.name = '';
	}
}
