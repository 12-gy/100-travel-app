/**
 * Jest configuration for TDD phase.
 *
 * Uses .cjs extension because package.json has "type": "module".
 * Node runs with --experimental-vm-modules for ESM support in tests.
 */
module.exports = {
  testEnvironment: 'node',
  transform: {},
  moduleNameMapper: {},
  testMatch: [
    '**/tests/**/*.test.js',
  ],
  verbose: true,
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/db/travel.db',
    '!src/server.js',
  ],
};
