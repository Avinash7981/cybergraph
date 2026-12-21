process.env.DATABASE_URL='file:./demo.db';
process.env.JWT_SECRET=require('node:crypto').randomBytes(48).toString('hex');
process.env.PUBLIC_DEMO='true';
require('./dist/index.js');
