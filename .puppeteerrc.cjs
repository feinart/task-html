const { join } = require('path');

module.exports = {
  cacheDirectory: join(__dirname, '.cache', 'puppeteer'),
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
};