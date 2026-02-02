// redisTestOps.js
export async function runRedisTests(client) {
  // Test setting and getting a value
  await client.set('test_key', 'Hello, Redis!');
  const value = await client.get('test_key');
  console.log('Retrieved from Redis:', value);

  // delete the test key
  const delCount = await client.del('test_key');
  console.log(`Deleted ${delCount} key(s) from Redis`);

  // verify deletion
  const deletedValue = await client.get('test_key');
  console.log('Value after deletion (should be null):', deletedValue);

  // increment and decrement examples
  await client.set('counter', 100);
  const incrementedValue = await client.incr('counter');
  console.log('Incremented counter value:', incrementedValue);

  const decrementedValue = await client.decr('counter');
  console.log('Decremented counter value:', decrementedValue);
}
