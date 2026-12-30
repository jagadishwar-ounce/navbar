module.exports = {
  rootDir: "src",
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.(j|t)sx?$": "babel-jest",
  },
  moduleNameMapper: {
    "\\.(css)$": "identity-obj-proxy",
    "single-spa-react/parcel": "single-spa-react/lib/cjs/parcel.cjs",
    "^@frontenddevs/auth-utility$": "<rootDir>/__mocks__/auth-utility.js",
    "^single-spa$": "<rootDir>/__mocks__/single-spa.js",
  },
  setupFilesAfterEnv: ["@testing-library/jest-dom"],
};