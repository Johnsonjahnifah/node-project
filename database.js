const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/nodepractice')
  .then(() => {
    console.log('Database connected');
  })
  .catch((error) => {
    console.log(error);
  });