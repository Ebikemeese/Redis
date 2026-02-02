import redis from 'redis';
import { runRedisTests } from './redisTestOps.js';
import { redisDataStructures } from './dataStructures.js';
import { testpubSub } from './pubSub.js';

const client = redis.createClient({
  host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT
});

//event listeners for redis client
client.on('connect', () => {
  console.log('Connected to Redis server');
});

client.on('error', (err) => {
  console.error('Redis error:', err);
});

// connect to redis server
export async function connectRedis() {
  try {
      await client.connect();
      console.log('Connected to Redis successfully');

      await runRedisTests(client);
      await redisDataStructures(client);
      await testpubSub(client);
      
  } catch (error) {
      console.log('Could not connect to Redis:', error);
  } finally {
      await client.quit();
  }
}