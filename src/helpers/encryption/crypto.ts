import crypto from 'crypto';

const algorithm = 'aes-256-cbc';
const SECRET = process.env.ENCRYPTION_KEY || 'your-very-secure-password';
const SALT = process.env.SALT_KEY || 'dev';

const key = crypto.scryptSync(SECRET, SALT, 32);
const iv = Buffer.alloc(16, 0); // Initialization vector (use random in production)

export function encrypt(value: string): string {
	if (!value) return value;
	const cipher = crypto.createCipheriv(algorithm, key, iv);
	let encrypted = cipher.update(value, 'utf8', 'hex');
	encrypted += cipher.final('hex');
	return encrypted;
}

export function decrypt(value: string): string {
	if (!value) return value;
	const decipher = crypto.createDecipheriv(algorithm, key, iv);
	let decrypted = decipher.update(value, 'hex', 'utf8');
	decrypted += decipher.final('utf8');
	return decrypted;
}
