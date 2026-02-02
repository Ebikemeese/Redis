export async function testpubSub(client) {
  
    const subscriber = client.duplicate();
    await subscriber.connect();

    await subscriber.subscribe('news', (message, channel) => {
        console.log(`Received message: ${message} on channel: ${channel}`);
    })

    await client.publish('news', 'Hello World!');
    await client.publish('news', 'Redis Pub/Sub is awesome!');
    await client.publish('news', 'Goodbye!');

    // Allow some time for messages to be received before closing
    await new Promise((resolve) => setTimeout(resolve, 1000));

    await subscriber.unsubscribe('news');
    await subscriber.quit();

    // Transactions
    const multi = client.multi();
    multi.set('key1', 'value1');
    multi.set('key2', 'value2');
    multi.get('key1');
    multi.get('key2');

    const results = await multi.exec();
    console.log('Transaction Results:', results);

    // Pipelining
    const pipeline = client.multi();
    pipeline.set('key3', 'value3');
    pipeline.set('key4', 'value4');
    pipeline.get('key3');
    pipeline.get('key4');

    const pipeResults = await pipeline.exec();
    console.log('Pipelining Results:', pipeResults);

    // Batch data operation
    const pipelineOne = client.multi();
    for (let i = 0; i < 1000; i++) {
        pipelineOne.set(`batchKey${i}`, `batchValue${i}`);
    }

    await pipelineOne.exec();
    console.log('Batch data operation completed.', pipelineOne);

    const dummyExample = client.multi();
    multi.decrBy('page_views', 1);
    multi.incrBy('page_views', 1);

    const dummyResults = await dummyExample.exec();
    console.log('Dummy Example Results:', dummyResults);

}