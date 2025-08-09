import { ValueTransformer } from 'typeorm';
import { encrypt, decrypt } from './crypto';

export class EncryptTransformer implements ValueTransformer {
	to(value: string | null): string | null {
		return value ? encrypt(value) : null;
	}

	from(value: string | null): string | null {
		return value ? decrypt(value) : null;
	}
}
