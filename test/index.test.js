// Runs against the Firestore emulator:
// FIRESTORE_EMULATOR_HOST=127.0.0.1:8085 FIRESTORE_PROJECT_ID=demo-test npm test
const { test } = require('node:test');
const assert = require('node:assert');

if (!process.env.FIRESTORE_EMULATOR_HOST) {
  throw new Error('FIRESTORE_EMULATOR_HOST must be set; tests write data');
}

const firestore = require('..');

test('deleteCollection removes every doc across batches', async () => {
  const path = `test/${Date.now()}/items`;
  const total = firestore.batchSize + 20;
  const writer = firestore.bulkWriter();
  for (let i = 0; i < total; i++) {
    writer.set(firestore.collection(path).doc(String(i)), { i });
  }
  await writer.close();

  const before = await firestore.collection(path).count().get();
  assert.strictEqual(before.data().count, total);

  await firestore.deleteCollection(path);

  const after = await firestore.collection(path).count().get();
  assert.strictEqual(after.data().count, 0);
});
