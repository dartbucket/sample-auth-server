import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
let mongo: MongoMemoryServer;

export const connectMemoryDB = async () => {
  mongo = await MongoMemoryServer.create({
    instance: {
      port: 27017,
      dbName: "demo-db",
    },
  });

  const uri = mongo.getUri();
  console.log("🧠 Mongo URI:", uri);

  await mongoose.connect(uri);
};

export const disconnectMemoryDB = async () => {
  await mongoose.disconnect();
  await mongo.stop();
};
