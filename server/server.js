import app from './app.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || process.env.BACKEND_PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`server successfully started at http://localhost:${PORT}`);
});

setInterval(() => {
  if (!server.listening) {
    console.log("Server stopped listening unexpectedly. Restarting check...");
  }
}, 10000);
