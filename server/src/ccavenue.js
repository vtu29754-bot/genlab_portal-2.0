// ============================================================
// FILE: server/src/ccavenue.js
// PURPOSE: CCAvenue AES-128-CBC encrypt / decrypt
//          Matches the standard CCAvenue PHP kit logic
// ============================================================
const crypto = require('crypto');

// ---------------------------------------------------------------
// Derive the 16-byte AES key from the Working Key
// (MD5 of workingKey, kept as raw binary bytes)
// ---------------------------------------------------------------
function deriveKey(workingKey) {
  return Buffer.from(
    crypto.createHash('md5').update(workingKey).digest('hex'),
    'hex'                        // hex string → 16 raw bytes
  );
}

// CCAvenue uses a fixed 16-byte IV: 0x00 – 0x0f
const IV = Buffer.from([
  0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07,
  0x08, 0x09, 0x0a, 0x0b, 0x0c, 0x0d, 0x0e, 0x0f,
]);

// ---------------------------------------------------------------
// Encrypt a plain-text parameter string using AES-128-CBC
// Returns a hex-encoded ciphertext to POST as "encRequest"
// ---------------------------------------------------------------
function encrypt(plainText, workingKey) {
  const key    = deriveKey(workingKey);
  const cipher = crypto.createCipheriv('aes-128-cbc', key, IV);
  let encrypted = cipher.update(plainText, 'utf8', 'hex');
  encrypted    += cipher.final('hex');
  return encrypted;
}

// ---------------------------------------------------------------
// Decrypt the "encResp" hex-string returned by CCAvenue
// Returns the plain-text key=value query string
// ---------------------------------------------------------------
function decrypt(encryptedHex, workingKey) {
  const key      = deriveKey(workingKey);
  const encBuf   = Buffer.from(encryptedHex, 'hex');
  const decipher = crypto.createDecipheriv('aes-128-cbc', key, IV);
  let decrypted  = decipher.update(encBuf, null, 'utf8');
  decrypted     += decipher.final('utf8');
  return decrypted;
}

module.exports = { encrypt, decrypt };
