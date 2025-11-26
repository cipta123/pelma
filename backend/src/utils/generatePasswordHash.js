// Utility script untuk generate password hash
// Usage: node src/utils/generatePasswordHash.js <password>

import bcrypt from 'bcryptjs';

const password = process.argv[2];

if (!password) {
  console.error('Usage: node generatePasswordHash.js <password>');
  process.exit(1);
}

bcrypt.hash(password, 10)
  .then(hash => {
    console.log('Password:', password);
    console.log('Hash:', hash);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });



