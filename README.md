# @tridnguyen/firestore

> Simple wrapper around @google-cloud/firestore package

Requires Node 22+.

## Count queries (new in v3)

v3 upgrades the underlying `@google-cloud/firestore` from 5 to 9. Count
aggregation queries (`count()`) were added in `@google-cloud/firestore`
[6.4.0](https://github.com/googleapis/nodejs-firestore/blob/main/CHANGELOG.md#640-2022-10-07),
so they were not available with v2 of this package. The export is a regular
`Firestore` instance, so they work directly:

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

Or let firebase-tools start and stop the emulator (needs Java), as CI does:

```shell
FIRESTORE_PROJECT_ID=demo-test npx firebase-tools emulators:exec --only firestore --project demo-test "npm test"
```

## Releasing

Publishing runs in GitHub Actions (`.github/workflows/publish.yml`) with
npm trusted publishing, so no npm token is stored anywhere.

```shell
npm version minor   # or patch / major; commits and tags vX.Y.Z
git push --follow-tags
```

Pushing the `v*` tag runs the tests against the emulator and publishes.
The workflow can also be started by hand from the Actions tab ("Run
workflow" on master); it publishes the version in `package.json` if that
version is not on npm yet.
