// import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import {
  // diskStorage,
  memoryStorage,
} from 'multer';
import { extname } from 'path';
import * as fs from 'fs';
import * as path from 'path';
import { HttpException, HttpStatus } from '@nestjs/common';
// import { logger } from 'src/logger';

// export const multerOptions: MulterOptions = {
//   storage: diskStorage({
//     destination: './public', // Adjust the destination as needed
//     filename: (req, file, cb) => {
//       const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
//       cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
//     },
//   }),
// };

export const multerOptions = {
  storage: memoryStorage(), // Change to memoryStorage
  limits: {
    fileSize: 10 * 1024 * 1024, // Example: 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // const allowedMimes = ['image/jpeg', 'image/png'];
    // if (allowedMimes.includes(file.mimetype)) {
    //   cb(null, true);
    // } else {
    //   cb(new Error('Invalid file type'), false);
    // }
    const allowedAvatarTypes = [
      'image/jpeg',
      'image/png', // Add PNG for avatar
      'image/svg+xml', // Keep SVG if needed
    ];
    const allowedCVTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    if (
      file.fieldname === 'avatar' &&
      allowedAvatarTypes.includes(file.mimetype)
    ) {
      cb(null, true); // Accept avatar file (JPEG, PNG, SVG)
    } else if (
      file.fieldname === 'CV' &&
      allowedCVTypes.includes(file.mimetype)
    ) {
      cb(null, true); // Accept CV file (PDF, DOC, DOCX)
    } else {
      console.log(`Rejected file: ${file.fieldname}, MIME: ${file.mimetype}`);
      cb(new Error('Invalid file type'), false);
    }
  },
};

export async function saveBufferToFile(
  buffer: Buffer,
  originalname: string,
): Promise<string> {
  const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
  const filename = `${uniqueSuffix}${extname(originalname)}`;
  const directory = path.join(process.cwd(), 'public');
  const filePath = path.join(directory, filename);
  try {
    await fs.promises.mkdir(directory, { recursive: true });
    await fs.promises.writeFile(filePath, buffer, 'ascii');
    console.log(`Avatar saved successfully: ${filePath}`);
    return filePath;
  } catch (error) {
    console.error(`Failed to save avatar file: ${error.message}`);
    // throw new Error(`Failed to save avatar file: ${error.message}`);
    throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}

// export async function saveCvFile(cvFile: Express.Multer.File): Promise<string> {
//   const uploadDir = path.join(__dirname, '..', 'public', 'cvs');
//   if (!fs.existsSync(uploadDir)) {
//     fs.mkdirSync(uploadDir, { recursive: true });
//   }
//   const fileName = `${Date.now()}-${cvFile.originalname}`;
//   const filePath = path.join(uploadDir, fileName);
//   fs.writeFileSync(filePath, cvFile.buffer);
//   return `/public/cvs/${fileName}`;
// }

export async function saveCvFile(cvFile: Express.Multer.File): Promise<string> {
  if (!cvFile || !cvFile.buffer) {
    throw new Error('cvFile file is missing or has no buffer.');
  }
  // Define the target directory where you want to save the avatar file
  const uploadDir = path.join(__dirname, '..', 'public', 'cvs');
  // Ensure the directory exists, create if it doesn't
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  // Create a unique filename to avoid overwriting
  const fileName = `${Date.now()}-${cvFile.originalname}`;
  // Define the full path where the file will be saved
  const filePath = path.join(uploadDir, fileName);
  try {
    // Write the file buffer to disk at the desired location
    fs.writeFileSync(filePath, cvFile.buffer); // Use the buffer here
    console.log(`cvFile file saved to ${filePath}`);
    return `/public/cvs/${fileName}`;
  } catch (err) {
    console.error('Error saving cvFile file:', err);
    throw new Error('Failed to save cvFile file.');
  }
}

export async function saveHSUVAvatarFile(
  avatar: Express.Multer.File,
): Promise<any> {
  console.log(avatar, 'avatar');
  if (!avatar || !avatar.buffer) {
    throw new Error('Avatar file is missing or has no buffer.');
  }
  // Define the target directory where you want to save the avatar file
  const uploadDir = path.join(__dirname, '..', 'public', 'avatars');
  console.log(uploadDir, 'uploadDir');
  // Ensure the directory exists, create if it doesn't
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  // Create a unique filename to avoid overwriting
  const fileName = `${Date.now()}-${avatar.originalname}`;
  // Define the full path where the file will be saved
  const filePath = path.join(uploadDir, fileName);
  console.log(filePath, 'filePath');
  try {
    // Write the file buffer to disk at the desired location
    fs.writeFileSync(filePath, avatar.buffer); // Use the buffer here
    console.log(`Avatar file saved to ${filePath}`);
    return `/public/avatars/${fileName}`;
  } catch (err) {
    console.error('Error saving avatar file:', err);
    throw new Error('Failed to save avatar file.');
  }
}

export function isBufferObject(
  obj: any,
): obj is { type: 'Buffer'; data: number[] } {
  return obj && obj.type === 'Buffer' && Array.isArray(obj.data);
}
