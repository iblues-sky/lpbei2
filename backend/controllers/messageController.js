import Message from '../models/Message.js';

export const sendMessage = async (req, res) => {
  try {
    const { recipientId, message, bookingId, attachments } = req.body;

    if (!message || !recipientId) {
      return res.status(400).json({ message: 'Message and recipient required' });
    }

    const newMessage = new Message({
      sender: req.user.id,
      recipient: recipientId,
      booking: bookingId,
      message,
      attachments: attachments || []
    });

    await newMessage.save();
    await newMessage.populate([
      { path: 'sender', select: 'firstName lastName profileImage' },
      { path: 'recipient', select: 'firstName lastName profileImage' }
    ]);

    res.status(201).json({
      message: 'Message sent successfully',
      data: newMessage
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMessages = async (req, res) => {
  try {
    const { recipientId } = req.query;

    if (!recipientId) {
      return res.status(400).json({ message: 'Recipient ID required' });
    }

    const messages = await Message.find({
      $or: [
        { sender: req.user.id, recipient: recipientId },
        { sender: recipientId, recipient: req.user.id }
      ]
    })
      .populate('sender', 'firstName lastName profileImage')
      .populate('recipient', 'firstName lastName profileImage')
      .sort({ createdAt: 1 });

    // Mark messages as read
    await Message.updateMany(
      { sender: recipientId, recipient: req.user.id, isRead: false },
      { isRead: true, readAt: new Date() }
    );

    res.status(200).json({ messages });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getConversations = async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.user.id },
        { recipient: req.user.id }
      ]
    });

    // Get unique conversations
    const conversationMap = {};
    
    messages.forEach(msg => {
      const otherUserId = msg.sender.toString() === req.user.id ? msg.recipient : msg.sender;
      if (!conversationMap[otherUserId]) {
        conversationMap[otherUserId] = msg;
      } else if (msg.createdAt > conversationMap[otherUserId].createdAt) {
        conversationMap[otherUserId] = msg;
      }
    });

    const conversations = await Promise.all(
      Object.entries(conversationMap).map(async ([userId, msg]) => {
        const user = await Message.findById(msg._id).populate('sender recipient');
        return {
          userId,
          lastMessage: msg.message,
          lastMessageTime: msg.createdAt,
          unreadCount: await Message.countDocuments({
            sender: userId,
            recipient: req.user.id,
            isRead: false
          })
        };
      })
    );

    res.status(200).json({ conversations });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const { messageId } = req.params;

    const message = await Message.findByIdAndUpdate(
      messageId,
      { isRead: true, readAt: new Date() },
      { new: true }
    );

    res.status(200).json({ message });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
