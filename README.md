# bb-dashboard

## Project setup
```
npm install
```

### Libraries Documentation
- [i18n](src/translations/README.md)

### Compiles and hot-reloads for development
```
npm run serve
```

## Development Workflow
Our team has 3 development environments to work from that align with the `master`, `stage`, and `test` branches in this repsitory

You can access these via the following URLs:
* [Production](https://app.buyerbridge.io)
* [Staging](https://app-staging.buyerbridge.io)
* [Testing](https://app-testing.buyerbridge.io)

### Starting a new task

Perform the following actions to create a new branch locally that, when pushed, should match to your fork of this repo
```
git checkout master
git pull
git checkout -b my-code
```
This branch should live on your own fork of this repository and not in the root repo

### Testing
Your code should be tested on our testing environment before being pushed to production using the following actions:
```
git checkout test
git pull
git merge my-code
git push
```

### Staging
Your code should also be merged and deployed to staging before a PR to master is created using the following actions:
```
git checkout stage
git pull
git merge my-code
git push
```

### Production
Code will not be deployed to production without completion of the previous steps and must be reviewed by a Senior Frontend Dev before deployment.

### Final Notes
You can monitor the status of any deployments using our continuous integration tool [CircleCI](https://app.circleci.com/pipelines/github/DealersUnited/bb-dashboard)

