import app from "./app";
import { connectMemoryDB } from "./config/connectDB";
import os from "os";

const PORT = process.env.PORT || 3000;

const getLocalIPv4 = (): string => {
  const interfaces = os.networkInterfaces();

  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }

  return "localhost";
};

app.listen(PORT, async () => {
  await connectMemoryDB();

  const ip = getLocalIPv4();
  console.log(`🚀 Server running at:`);
  console.log(`   http://${ip}:${PORT}`);
});
