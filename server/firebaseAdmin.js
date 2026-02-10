
const admin = require("firebase-admin");
require("dotenv").config();

const serviceAccount = JSON.parse(process.env.FIREBASE_CREDENTIALS);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "prayana-31b4b.appspot.com", 
});

const bucket = admin.storage().bucket();
module.exports = bucket;