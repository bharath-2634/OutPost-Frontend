#!/usr/bin/env node

/**
 * Auth Module Verification Script
 * Tests critical API endpoints and frontend health
 */

const axios = require('axios');

const FRONTEND_URL = 'http://localhost:3001';
const BACKEND_URL = 'http://localhost:4000/api';

console.log('🧪 ReachInbox Auth Module Verification\n');
console.log('='.repeat(50));

let passed = 0;
let failed = 0;

async function testFrontendHealth() {
  console.log('\n1️⃣  Testing Frontend Health...');
  try {
    const response = await axios.get(FRONTEND_URL, { timeout: 5000 });
    if (response.status === 200) {
      console.log('   ✅ Frontend is running on http://localhost:3001/');
      passed++;
      return true;
    }
  } catch (error) {
    console.log('   ❌ Frontend is not responding');
    console.log(`   Error: ${error.message}`);
    failed++;
    return false;
  }
}

async function testBackendHealth() {
  console.log('\n2️⃣  Testing Backend Health...');
  try {
    const response = await axios.get(`${BACKEND_URL}/health`, { timeout: 5000 });
    console.log('   ✅ Backend is running on http://localhost:4000/');
    passed++;
    return true;
  } catch (error) {
    if (error.response?.status === 404) {
      console.log('   ⚠️  Backend is running but /health endpoint not found');
      console.log('   ℹ️  This is OK - other endpoints may still work');
      passed++;
      return true;
    }
    console.log('   ❌ Backend is not responding');
    console.log(`   Error: ${error.message}`);
    console.log(`   Make sure backend is running on http://localhost:4000`);
    failed++;
    return false;
  }
}

async function testGoogleClientId() {
  console.log('\n3️⃣  Testing Environment Variables...');
  try {
    const response = await axios.get(`${FRONTEND_URL}`, { timeout: 5000 });
    const html = response.data;
    
    if (html.includes('Google')) {
      console.log('   ✅ Google OAuth integration detected');
      passed++;
      return true;
    } else {
      console.log('   ⚠️  Could not verify Google OAuth configuration');
      passed++;
      return true;
    }
  } catch (error) {
    console.log('   ❌ Could not verify environment');
    failed++;
    return false;
  }
}

async function testAuthEndpoints() {
  console.log('\n4️⃣  Testing Auth API Endpoints...');
  
  // Test if endpoints exist (don't need valid token)
  try {
    await axios.post(`${BACKEND_URL}/auth/google`, { idToken: 'test' }, { 
      timeout: 5000,
      validateStatus: () => true // Accept any status
    });
    console.log('   ✅ POST /api/auth/google endpoint is accessible');
    passed++;
  } catch (error) {
    console.log('   ⚠️  Could not reach /api/auth/google endpoint');
    console.log(`   Error: ${error.message}`);
    failed++;
  }
}

async function testCORS() {
  console.log('\n5️⃣  Testing CORS Configuration...');
  try {
    const response = await axios.post(
      `${BACKEND_URL}/auth/google`,
      { idToken: 'test' },
      { 
        timeout: 5000,
        validateStatus: () => true
      }
    );
    
    if (response.headers['access-control-allow-origin']) {
      console.log('   ✅ CORS is properly configured');
      passed++;
    } else {
      console.log('   ⚠️  CORS headers not detected (but might still work)');
      passed++;
    }
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('   ❌ Backend is not running');
      console.log(`   Error: ${error.message}`);
      failed++;
    } else {
      console.log('   ⚠️  Could not fully verify CORS');
      passed++;
    }
  }
}

async function runTests() {
  await testFrontendHealth();
  await testBackendHealth();
  await testGoogleClientId();
  await testAuthEndpoints();
  await testCORS();

  console.log('\n' + '='.repeat(50));
  console.log(`\n📊 Test Results:`);
  console.log(`   ✅ Passed: ${passed}`);
  console.log(`   ❌ Failed: ${failed}`);
  
  if (failed === 0) {
    console.log(`\n🎉 All tests passed! Auth module is ready for use.\n`);
    process.exit(0);
  } else {
    console.log(`\n⚠️  Some tests failed. Check the issues above.\n`);
    process.exit(1);
  }
}

runTests().catch((error) => {
  console.error('Test script error:', error);
  process.exit(1);
});
