import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class EncryptionService {
  // Encrypt method with the new key
  encrypt(key: string, toEncrypt: string): string {
    try {
      const keyBuffer = Buffer.from(key, 'utf8'); // 16-byte key
      const iv = keyBuffer; // Using the key as the IV

      const cipher = crypto.createCipheriv('aes-128-cbc', keyBuffer, iv);
      let encrypted = cipher.update(toEncrypt, 'utf8', 'base64');
      encrypted += cipher.final('base64');

      return encrypted;
    } catch (error) {
      console.error('Encryption Error:', error);
      return '';
    }
  }

  // Decrypt method with the new key
  decrypt(key: string, cipherString: string): string {
    try {
      const keyBuffer = Buffer.from(key, 'utf8'); // 16-byte key
      const iv = keyBuffer; // Using the key as the IV

      const decipher = crypto.createDecipheriv('aes-128-cbc', keyBuffer, iv);
      let decrypted = decipher.update(cipherString, 'base64', 'utf8');
      decrypted += decipher.final('utf8');

      return decrypted;
    } catch (error) {
      console.error('Decryption Error:', error);
      return '';
    }
  }
}
