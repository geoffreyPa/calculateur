const path = require('path');
const nodeExternals = require('webpack-node-externals');

// In an npm workspace, packages live in the root node_modules, not api/node_modules.
// We need nodeExternals to check both directories.
const allowlist = [
  /^@velocalc\//,  // Bundle workspace packages (not in node_modules)
];

module.exports = function (options) {
  return {
    ...options,
    externals: [
      nodeExternals({ modulesDir: path.resolve(__dirname, 'node_modules'), allowlist }),
      nodeExternals({ modulesDir: path.resolve(__dirname, '../node_modules'), allowlist }),
    ],
  };
};
