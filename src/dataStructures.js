
export async function redisDataStructures(client) {
    // Strings ->SET, GET, MSET, MGET
    await client.set('user:name', 'Ebikeme Ese');
    const stringValue = await client.get('user:name');
    console.log('String value:', stringValue);

    // Get Strings
    await client.set('user:city', 'Lagos');
    const city = await client.get('user:city');
    console.log('City value:', city);

    // Get Multiple Strings
    await client.mSet([
        'user:email', 'ebikemeese@gmail.com', 
        'user:age', '22', 
        'user:country', 'Nigeria' 
    ]);

    const [email, age, country] = await client.mGet([
        'user:email', 
        'user:age', 
        'user:country'
    ]);

    console.log('Multiple String values:', { email, age, country });

    // Lists -> LPUSH, RPUSH, LRANGE, LPOP, RPOP
    await client.lPush('tasks', ['Task 1', 'Task 2', 'Task 3']);
    const tasks = await client.lRange('tasks', 0, -1);
    console.log('List of tasks:', tasks);

    // LPOP
    const firstTask = await client.lPop('tasks');
    console.log('First task (LPOP):', firstTask);

    // Remaining tasks
    const remainingTasks = await client.lRange('tasks', 0, -1);
    console.log('Remaining tasks after LPOP:', remainingTasks);

    // Sets -> SADD, SMEMBERS, SISMEMBER, SREM
    await client.sAdd('tags', ['redis', 'database', 'cache']);
    const tags = await client.sMembers('tags');
    console.log('Set of tags:', tags);

    const isMember = await client.sIsMember('tags', 'database');
    console.log('Is "database" a member of tags set?', isMember);

    await client.sRem('tags', 'cache');
    const updatedTags = await client.sMembers('tags');
    console.log('Updated set of tags after SREM:', updatedTags);

    const isCacheMember = await client.sIsMember('tags', 'cache');
    console.log('Is "cache" a member of tags set?', isCacheMember);
    
    // Sorted Sets -> ZADD, ZRANGE, ZRANK, ZSCORE, ZREM
    await client.zAdd('leaderboard', [
        { score: 100, value: 'Player1' },
        { score: 200, value: 'Player2' },
        { score: 150, value: 'Player3' }
    ]);

    const leaderboard = await client.zRange('leaderboard', 0, -1, { WITHSCORES: true });
    console.log('Leaderboard (Sorted Set):', leaderboard);

    const player2Rank = await client.zRank('leaderboard', 'Player2');
    console.log('Player2 rank in leaderboard:', player2Rank);

    const player3Score = await client.zScore('leaderboard', 'Player3');
    console.log('Player3 score in leaderboard:', player3Score);

    await client.zRem('leaderboard', 'Player1');
    const updatedLeaderboard = await client.zRange('leaderboard', 0, -1, { WITHSCORES: true });
    console.log('Updated Leaderboard after ZREM:', updatedLeaderboard);

    // Hash Maps -> HSET, HGET, HGETALL, HDEL
    await client.hSet('user:1000', {
        name: 'Ebikeme Ese',
        email: 'ebikemeese@gmail.com',
        age: '22'
    });

    const userName = await client.hGet('user:1000', 'name');
    console.log('User name from Hash Map:', userName);

    const userDetails = await client.hGetAll('user:1000');
    console.log('User details from Hash Map:', userDetails);

    await client.hDel('user:1000', 'age');
    const updatedUserDetails = await client.hGetAll('user:1000');
    console.log('Updated user details after HDEL:', updatedUserDetails);

}
