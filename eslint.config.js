const globals = require("globals");
const js = require("@eslint/js");

// We are now using module.exports instead of 'export default'
module.exports = [
  // This is the main configuration recommended by ESLint
  js.configs.recommended,

  {
    // This block applies to all your JavaScript files
    files: ["**/*.js"],

    // We need to tell ESLint about the environment your code runs in
    languageOptions: {
      ecmaVersion: "latest", // Use the latest JavaScript features
      sourceType: "commonjs", // Your project uses `require`
      globals: {
        ...globals.node, // Add all standard Node.js global variables
      }
    },
    
    // You can add custom rules here if you want
    rules: {
      "no-unused-vars": "warn", // Warns about variables you create but don't use
      "semi": "error" // Requires semicolons at the end of lines
    }
  }
];