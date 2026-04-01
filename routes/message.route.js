const express = require('express');
const multer = require('multer');
const path = require('path');
const messageController = require('../controllers/message.controller');
const authMiddleware = require('../middlewares/auth');

const router = express.Router();

// Cấu hình multer cho message file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public/uploads'));
  },
  filename: function (req, file, cb) {
    const timestamp = Date.now();
    const random = Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `${timestamp}_${random}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedMimes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/plain',
    'application/zip',
  ];

  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Loại file không được phép'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

// Áp dụng middleware xác thực cho tất cả routes message
router.use(authMiddleware);

// GET / - Get latest message from each user
router.get('/', messageController.getLastMessages);

// POST / - Create and send a message
router.post('/', messageController.createMessage);

// POST /upload-file - Upload file and send message (2 in 1)
router.post('/upload-file', upload.single('file'), messageController.uploadFileAndSendMessage);

// GET /:userID - Get all messages with a specific user
router.get('/:userID', messageController.getMessagesByUser);

module.exports = router;
