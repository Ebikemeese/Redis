// REDIS = Remote in-memory server
import "dotenv/config";
import { connectRedis } from "./src/connectRedis.js";

connectRedis();