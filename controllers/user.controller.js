const User = require('../schemas/user.schema');
const jwt = require('jsonwebtoken');

// Register - Tạo tài khoản mới
exports.register = async (req, res, next) => {
  try {
    const { username, email, password, confirmPassword } = req.body;

    // Validate input
    if (!username || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: 'Vui lòng điền đầy đủ thông tin' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Mật khẩu không trùng khớp' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Mật khẩu phải ít nhất 6 ký tự' });
    }

    // Check email tồn tại
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(409).json({ message: 'Email đã được đăng ký' });
    }

    // Check username tồn tại
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(409).json({ message: 'Username đã tồn tại' });
    }

    // Tạo user mới
    const newUser = await User.create({
      username,
      email,
      password,
    });

    return res.status(201).json({
      message: 'Đăng ký thành công',
      data: {
        _id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    return next(error);
  }
};

// Login - Đăng nhập và lấy token
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Vui lòng nhập email và mật khẩu' });
    }

    // Tìm user theo email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });
    }

    // So sánh password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });
    }

    // Tạo JWT token
    const token = jwt.sign(
      {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
      'your_secret_key',
      { expiresIn: '7d' }
    );

    return res.status(200).json({
      message: 'Đăng nhập thành công',
      token,
      data: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    return next(error);
  }
};

// Get current user
exports.getCurrentUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User không tồn tại' });
    }

    return res.status(200).json({
      message: 'Lấy thông tin user thành công',
      data: user,
    });
  } catch (error) {
    return next(error);
  }
};
