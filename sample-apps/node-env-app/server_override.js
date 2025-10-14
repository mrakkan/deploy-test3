const http = require('http');
const fs = require('fs');

const PORT = parseInt(process.env.PORT || '80', 10);
const GREETING = process.env.GREETING || 'Hello';
const HELLO = process.env.HELLO || 'World';

let buildInfo = '';
try {
  buildInfo = fs.readFileSync('build.txt', 'utf8').trim();
} catch (e) {
  buildInfo = '';
}

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end(`Run Command Override Active\n${GREETING} ${HELLO}\nBuild: ${buildInfo || 'none'}\n`);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Override server running on 0.0.0.0:${PORT}`);
});