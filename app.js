var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
let mongoose = require('mongoose')
const productRoute = require('./routes/product.route');
const inventoryRoute = require('./routes/inventory.route');
const messageRoute = require('./routes/message.route');
const userRoute = require('./routes/user.route');




var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


//connect
mongoose.connect('mongodb://localhost:27017/bai25_3');
mongoose.connection.on('connected', function () {
  console.log("connected");
})
mongoose.connection.on('disconnected', function () {
  console.log("disconnected");
})

app.use('/api/auth', userRoute);
app.use('/api/products', productRoute);
app.use('/api/inventories', inventoryRoute);
app.use('/api/messages', messageRoute);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  const status = err.status || 500;
  const isDev = req.app.get('env') === 'development';

  res.status(status);

  if (req.originalUrl.startsWith('/api') || req.accepts('json')) {
    return res.json({
      message: err.message || 'Internal Server Error',
      ...(isDev ? { error: err.stack } : {}),
    });
  }

  return res.type('text/plain').send(err.message || 'Internal Server Error');
});

module.exports = app;
