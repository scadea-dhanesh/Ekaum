// Update Avdhan description via backend API
const http = require('http');

const data = JSON.stringify({
  title: 'Mahabrahm Mykhana Avdhaan',
  description: '', // Clear the garbled description
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/admin/avdhan/update',
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length,
    'Authorization': 'Bearer test' // This might need a real token
  }
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  res.on('data', (d) => {
    process.stdout.write(d);
  });
});

req.on('error', (error) => {
  console.error('Error:', error);
});

req.write(data);
req.end();

