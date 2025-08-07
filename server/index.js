const express = require('express');
const cors = require('cors');
require('dotenv').config();

const generateEmailRoute = require('./routes/generateEmail');
const sendEmailRoute = require('./routes/sendEmail');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/generate-email', generateEmailRoute);
app.use('/send-email', sendEmailRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
