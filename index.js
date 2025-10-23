import app from './app.js';
import { connnectDB } from './src/config/dbConfig.js';

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  await connnectDB();
});
