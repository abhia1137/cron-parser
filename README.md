# Cron Parser

## Overview
Cron Parser is a Node.js utility that parses and interprets cron expressions. 

## Features
- Parses standard cron expressions
- Supports various cron field formats
- Outputs detailed execution schedules
- Built with TypeScript for type safety
- Includes Jest tests for reliability

## Installation
```sh
npm install
```

## Usage
```sh
npm start
## eg : npm start -- "*/15 0 1,15 * 1-5 /usr/bin/find"
```
OR
```sh
ts-node src/index.ts
```

## Running Tests
To run tests using Jest, execute:
```sh
npm test
```

## Configuration
- Modify `jest.config.js` for test setup
- Update `tsconfig.json` for TypeScript settings

