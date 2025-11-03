// Quick test script to verify API is working
const fetch = require('node-fetch');

async function testAPI() {
  try {
    console.log('Testing API endpoint...');
    const response = await fetch('http://localhost:3000/api/recipes?page=1&limit=10');
    const data = await response.json();
    console.log('Response:', JSON.stringify(data, null, 2));
    console.log(`\nFound ${data.data?.length || 0} recipes`);
    console.log(`Total: ${data.total || 0}`);
  } catch (error) {
    console.error('Error:', error.message);
    console.log('\nMake sure the server is running: npm start');
  }
}

testAPI();


