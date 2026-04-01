const Message = require('../schemas/message.schema');
const mongoose = require('mongoose');

// GET /:userID - Get all messages between current user and userID
exports.getMessagesByUser = async (req, res, next) => {
  try {
    const currentUserId = req.userId; // Assuming current user is available in req.userId
    const { userID } = req.params;

    // Validate userID
    if (!mongoose.Types.ObjectId.isValid(userID)) {
      return res.status(400).json({ message: 'Invalid userID' });
    }

    // Get all messages where:
    // (from: currentUser AND to: userID) OR (from: userID AND to: currentUser)
    const messages = await Message.find({
      $or: [
        { from: currentUserId, to: userID },
        { from: userID, to: currentUserId },
      ],
    })
      .populate('from', '-password')
      .populate('to', '-password')
      .sort({ createdAt: 1 });

    return res.status(200).json({
      message: 'Get messages successful',
      data: messages,
    });
  } catch (error) {
    return next(error);
  }
};

// POST / - Create and send a message
exports.createMessage = async (req, res, next) => {
  try {
    const currentUserId = req.userId; // Assuming current user is available
    const { to, messageContent } = req.body;

    // Validate input
    if (!to || !mongoose.Types.ObjectId.isValid(to)) {
      return res.status(400).json({ message: 'Invalid userID (to)' });
    }

    if (!messageContent || !messageContent.type || !messageContent.text) {
      return res.status(400).json({
        message: 'messageContent is required with type and text',
      });
    }

    if (!['file', 'text'].includes(messageContent.type)) {
      return res.status(400).json({
        message: 'messageContent.type must be "file" or "text"',
      });
    }

    // Create message
    const newMessage = await Message.create({
      from: currentUserId,
      to,
      messageContent: {
        type: messageContent.type,
        text: messageContent.text,
      },
    });

    const populatedMessage = await newMessage.populate([
      { path: 'from', select: '-password' },
      { path: 'to', select: '-password' },
    ]);

    return res.status(201).json({
      message: 'Message created successful',
      data: populatedMessage,
    });
  } catch (error) {
    return next(error);
  }
};

// GET / - Get latest message from each user
exports.getLastMessages = async (req, res, next) => {
  try {
    const currentUserId = req.userId; // Assuming current user is available

    // Get all conversations with last message for each user
    const lastMessages = await Message.aggregate([
      {
        $match: {
          $or: [{ from: new mongoose.Types.ObjectId(currentUserId) }, { to: new mongoose.Types.ObjectId(currentUserId) }],
        },
      },
      {
        $addFields: {
          otherUser: {
            $cond: [
              { $eq: ['$from', new mongoose.Types.ObjectId(currentUserId)] },
              '$to',
              '$from',
            ],
          },
        },
      },
      {
        $sort: { createdAt: -1 },
      },
      {
        $group: {
          _id: '$otherUser',
          lastMessage: { $first: '$$ROOT' },
        },
      },
      {
        $replaceRoot: { newRoot: '$lastMessage' },
      },
      {
        $sort: { createdAt: -1 },
      },
    ]);

    // Populate user data
    const messages = await Message.populate(lastMessages, [
      { path: 'from', select: '-password' },
      { path: 'to', select: '-password' },
    ]);

    return res.status(200).json({
      message: 'Get last messages successful',
      data: messages,
    });
  } catch (error) {
    return next(error);
  }
};

// POST /upload-file - Upload file and send message in one step
exports.uploadFileAndSendMessage = async (req, res, next) => {
  try {
    const currentUserId = req.userId;
    const { to } = req.body;

    // Validate input
    if (!to || !mongoose.Types.ObjectId.isValid(to)) {
      return res.status(400).json({ message: 'Invalid userID (to)' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Vui lòng chọn file để upload' });
    }

    // Create file message
    const filePath = `/uploads/${req.file.filename}`;
    
    const newMessage = await Message.create({
      from: currentUserId,
      to,
      messageContent: {
        type: 'file',
        text: filePath,
      },
    });

    const populatedMessage = await newMessage.populate([
      { path: 'from', select: '-password' },
      { path: 'to', select: '-password' },
    ]);

    return res.status(201).json({
      message: 'Upload file and send message successful',
      data: {
        message: populatedMessage,
        file: {
          filename: req.file.filename,
          originalName: req.file.originalname,
          size: req.file.size,
          filePath: filePath,
        },
      },
    });
  } catch (error) {
    return next(error);
  }
};
