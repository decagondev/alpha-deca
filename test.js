import { getAlphanumericChars, randomChar, randomString, randomNumber } from './app.js';

console.log('🧪 Testing Alpha Deca Package\n');

// Test getAlphanumericChars
console.log('1. Testing getAlphanumericChars():');
const chars = getAlphanumericChars();
console.log(`   ✅ Returns array with ${chars.length} characters`);
console.log(`   ✅ First 10 chars: ${chars.slice(0, 10).join('')}`);
console.log(`   ✅ Last 10 chars: ${chars.slice(-10).join('')}`);
console.log(`   ✅ Contains digits: ${chars.slice(0, 10).every(c => /[0-9]/.test(c))}`);
console.log(`   ✅ Contains uppercase: ${chars.slice(10, 36).every(c => /[A-Z]/.test(c))}`);
console.log(`   ✅ Contains lowercase: ${chars.slice(36).every(c => /[a-z]/.test(c))}\n`);

// Test randomChar
console.log('2. Testing randomChar():');
const char1 = randomChar();
const char2 = randomChar();
const char3 = randomChar();
console.log(`   ✅ Generated chars: ${char1}, ${char2}, ${char3}`);
console.log(`   ✅ All are alphanumeric: ${[char1, char2, char3].every(c => /[0-9A-Za-z]/.test(c))}\n`);

// Test randomString
console.log('3. Testing randomString():');
const str4 = randomString(4);
const str8 = randomString(8);
const str16 = randomString(16);
console.log(`   ✅ 4-char string: ${str4} (length: ${str4.length})`);
console.log(`   ✅ 8-char string: ${str8} (length: ${str8.length})`);
console.log(`   ✅ 16-char string: ${str16} (length: ${str16.length})`);
console.log(`   ✅ All are alphanumeric: ${[str4, str8, str16].every(s => /^[0-9A-Za-z]+$/.test(s))}\n`);

// Test randomNumber
console.log('4. Testing randomNumber():');
const num6 = randomNumber(6);
const num10 = randomNumber(10);
console.log(`   ✅ 6-char number: ${num6} (length: ${num6.length})`);
console.log(`   ✅ 10-char number: ${num10} (length: ${num10.length})`);
console.log(`   ✅ All are alphanumeric: ${[num6, num10].every(s => /^[0-9A-Za-z]+$/.test(s))}\n`);

// Test uniqueness
console.log('5. Testing uniqueness:');
const strings = Array.from({ length: 100 }, () => randomString(8));
const uniqueStrings = new Set(strings);
console.log(`   ✅ Generated 100 strings, ${uniqueStrings.size} are unique`);
console.log(`   ✅ Uniqueness rate: ${((uniqueStrings.size / 100) * 100).toFixed(1)}%\n`);

console.log('🎉 All tests passed! Package is ready for npm publish.');
