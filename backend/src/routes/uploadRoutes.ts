import express, { Request, Response } from 'express';
import { upload } from '../config/cloudinary';

const router = express.Router();

router.post('/', upload.single('image'), (req: Request, res: Response) => {
  if (req.file && req.file.path) {
    res.json({ url: req.file.path });
  } else {
    res.status(400).json({ message: 'Image upload failed' });
  }
});

export default router;
