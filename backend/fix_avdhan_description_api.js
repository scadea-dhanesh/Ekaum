// Fix Avdhan description via API
const http = require('http');

// First, get the current record to find the ID
const getOptions = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/avdhan',
  method: 'GET',
  headers: {
    'Authorization': 'Bearer test' // You'll need a real token
  }
};

console.log('Fetching current Avdhan records...\n');

const getReq = http.request(getOptions, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    try {
      const records = JSON.parse(data);
      const record = records.find(r => r.title === 'Mahabrahm Mykhana Avdhaan');
      
      if (!record) {
        console.log('❌ Record not found');
        return;
      }
      
      console.log('Found record:', record.id);
      console.log('Current description:', record.description);
      console.log('\nUpdating description...\n');
      
      // Update the description
      const updateData = JSON.stringify({
        description: '' // Clear garbled text
      });
      
      const updateOptions = {
        hostname: 'localhost',
        port: 3000,
        path: `/api/admin/avdhan/${record.id}`,
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': updateData.length,
          'Authorization': 'Bearer test' // You'll need a real token
        }
      };
      
      const updateReq = http.request(updateOptions, (updateRes) => {
        let updateResponse = '';
        
        updateRes.on('data', (chunk) => {
          updateResponse += chunk;
        });
        
        updateRes.on('end', () => {
          if (updateRes.statusCode === 200) {
            console.log('✅ Description updated successfully!');
            const result = JSON.parse(updateResponse);
            console.log('Updated record:');
            console.log('  Title:', result.data.title);
            console.log('  Description:', result.data.description || '(empty)');
          } else {
            console.log('❌ Update failed:', updateRes.statusCode);
            console.log(updateResponse);
          }
        });
      });
      
      updateReq.on('error', (error) => {
        console.error('Update error:', error);
      });
      
      updateReq.write(updateData);
      updateReq.end();
      
    } catch (error) {
      console.error('Error parsing response:', error);
      console.log('Response:', data);
    }
  });
});

getReq.on('error', (error) => {
  console.error('Error:', error);
  console.log('\n⚠️  Make sure the backend server is running on port 3000');
  console.log('   And you have a valid auth token');
});

getReq.end();

