import axios from 'axios';

const BASE_URL = 'http://localhost:3000';
const KEY = '7201ae973dda43719c1b8701304a2fb2';

async function testEndpoint(name, headers) {
  try {
    console.log(`Testing ${name}...`);
    const response = await axios.get(`${BASE_URL}/api/sessions`, { headers, timeout: 2000 });
    console.log(`✅ ${name} SUCCESS: Status ${response.status}`);
    console.log('Headers used:', headers);
    return true;
  } catch (error) {
    console.log(`❌ ${name} FAILED: ${error.message}`);
    if (error.response) {
      console.log(`   Status: ${error.response.status}`);
      console.log(`   Data:`, error.response.data);
    }
    return false;
  }
}

async function run() {
  console.log('🔍 Diagnosing WAHA Connection on ' + BASE_URL);
  
  // 1. Try specific X-Header-1
  await testEndpoint('X-Header-1', {
    'X-Header-1': KEY
  });

  // 2. Try Standard X-Api-Key
  await testEndpoint('X-Api-Key', {
    'X-Api-Key': KEY
  });

  // 2b. Try POST /api/sendText with session: default (User's working case)
  console.log('Testing POST /api/sendText with session: default AND X-Header-1...');
  try {
    const res = await axios.post(`${BASE_URL}/api/sendText`, {
        chatId: '6287769583645@c.us',
        text: 'Test Debug',
        session: 'default'
    }, {
        headers: { 'X-Header-1': KEY },
        timeout: 2000
    });
    console.log('✅ POST /api/sendText SUCCESS: Status', res.status);
  } catch (error) {
    console.log('❌ POST /api/sendText FAILED:', error.message);
    if (error.response) console.log('   Status:', error.response.status);
  }

  // 2c. Try GOLDEN COMBINATION: session: default AND X-Api-Key
  console.log('Testing GOLDEN COMBINATION (session: default + X-Api-Key)...');
  try {
    const res = await axios.post(`${BASE_URL}/api/sendText`, {
        chatId: '6287769583645@c.us',
        text: 'Test Debug Golden',
        session: 'default'
    }, {
        headers: { 'X-Api-Key': KEY },
        timeout: 2000
    });
    console.log('✅ GOLDEN COMBINATION SUCCESS: Status', res.status);
  } catch (error) {
    console.log('❌ GOLDEN COMBINATION FAILED:', error.message);
    if (error.response) console.log('   Status:', error.response.status);
  }

  // 3. Try api_key query param (simulated by appending to url in a real request, but here just checking if headers matter)
  // WAHA often accepts ?api_key=... but let's stick to headers first.

  // 4. Try No Headers (in case no auth is needed)
  await testEndpoint('No Headers', {});

  // 5. Try Bearer Token
  await testEndpoint('Bearer Token', {
    'Authorization': `Bearer ${KEY}`
  });
}

run();
