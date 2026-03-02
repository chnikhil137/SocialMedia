import crypto from 'crypto';

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'default_32_byte_local_testing_key_123'; // Must be 32 bytes
const IV_LENGTH = 16;

export function encrypt(text: string) {
    // Pad or truncate key to 32 bytes
    const keyBuffer = Buffer.from(ENCRYPTION_KEY.padEnd(32, '0').slice(0, 32));
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv('aes-256-cbc', keyBuffer, iv);

    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    return `${iv.toString('hex')}:${encrypted}`;
}

export function decrypt(text: string) {
    const parts = text.split(':');
    const ivStr = parts[0];
    const encryptedText = parts[1];

    if (!ivStr || !encryptedText) return text; // fallback for unencrypted tokens (during dev)

    const iv = Buffer.from(ivStr, 'hex');
    const keyBuffer = Buffer.from(ENCRYPTION_KEY.padEnd(32, '0').slice(0, 32));
    const decipher = crypto.createDecipheriv('aes-256-cbc', keyBuffer, iv);

    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
}
