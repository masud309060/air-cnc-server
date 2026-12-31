const mongoose = require('mongoose');

const dbUri = process.env.MONGODB_URI;

if (!dbUri) {
  console.error("MongoDB uri not set in env file");
} else {
  mongoose
    .connect(dbUri)
    .then(() => {
      console.log('connected to db server');
    })
    .catch((err) => {
      console.error(`failed to connect using mongoose ${err}`);
    });
}
