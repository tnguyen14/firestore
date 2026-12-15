# @tridnguyen/firestore

> Simple wrapper around @google-cloud/firestore package

Requires Node 22+ (v3 uses `@google-cloud/firestore` 9). The export is a
regular `Firestore` instance, so newer APIs such as aggregation counts work
directly:

```js
const firestore = require('@tridnguyen/firestore');
const snapshot = await firestore.collection('docs').count().get();
snapshot.data().count;
```

## Environment variables

This package assumes the following environment variables to always be set:

```shell
FIRESTORE_PROJECT_ID=<your-google-cloud-project-id>
GOOGLE_APPLICATION_CREDENTIALS=<path-to-service-account-json-file>
# instructions for service account
# https://cloud.google.com/docs/authentication/getting-started
```

## Delete collection

The main reason for this package to exist is the implementation of
the `deleteCollection` method, which retrieve all documents within the
collection or subcollection and delete them, in batches.
Inspired by <https://firebase.google.com/docs/firestore/manage-data/delete-data#collections>.

```js
const { firestore } = require('@tridnguyen/firestore');

const myDocRef = firestore.doc('docs/my-doc');

firestore.deleteCollection('docs/my-doc/sub-collection')
  .then(() => {
    return myDocRef.delete();
  });
```

## Tests

Tests write to Firestore, so they only run against the emulator:

```shell
FIRESTORE_EMULATOR_HOST=127.0.0.1:8085 FIRESTORE_PROJECT_ID=demo-test npm test
```
