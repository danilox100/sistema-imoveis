import multer from 'multer';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tempFolder = path.resolve(__dirname, '../../uploads');
const tempUpload = path.resolve(tempFolder, 'uploads');

export default {
  directory: tempUpload,
  uploadFolder: tempFolder,
  storage: multer.diskStorage({
    destination: tempUpload,
    filename: (req, file, cb) => {
      const hashFile = crypto.randomBytes(10).toString('hex');
      const nameFile = `${hashFile}-${file.originalname}`;

      return cb(null, nameFile);
    },
  }),
};
