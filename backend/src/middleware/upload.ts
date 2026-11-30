import multer from 'multer';
import path from 'path';
import fs from 'fs';

const uploadPath = path.join(
    process.cwd(),
    'uploads',
    'book'
);

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, {
        recursive: true
    });
}

console.log('UPLOAD PATH:', uploadPath);

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },

    filename: (req, file, cb) => {

        const fileName =
            Date.now() +
            '-' +
            file.originalname;

        cb(null, fileName);
    }

});

const upload = multer({
    storage
});

export default upload;