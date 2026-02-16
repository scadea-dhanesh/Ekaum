// Script to create admin user with proper password hash
// Run: node create_admin_user.js

require('dotenv').config();
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

async function createAdminUser() {
  try {
    console.log('🔧 Setting up admin user...\n');
    
    // Add role column if it doesn't exist
    await pool.query(`
      ALTER TABLE users 
      ADD COLUMN IF NOT EXISTS role VARCHAR(20) DEFAULT 'user' 
      CHECK (role IN ('user', 'admin'))
    `);
    console.log('✅ Role column added/verified\n');
    
    // Hash the password
    const password = 'Admin@123';
    const passwordHash = await bcrypt.hash(password, 10);
    console.log('✅ Password hashed\n');
    
    // Check if admin user exists
    const existingUser = await pool.query(
      'SELECT id, email, role FROM users WHERE email = $1',
      ['admin@admin.com']
    );
    
    if (existingUser.rows.length > 0) {
      // Update existing user to admin
      await pool.query(
        'UPDATE users SET password_hash = $1, role = $2, name = $3 WHERE email = $4',
        [passwordHash, 'admin', 'Admin User', 'admin@admin.com']
      );
      console.log('✅ Admin user updated');
      console.log('   Email: admin@admin.com');
      console.log('   Password: Admin@123');
      console.log('   Role: admin\n');
    } else {
      // Create new admin user
      const result = await pool.query(
        'INSERT INTO users (email, password_hash, name, role) VALUES ($1, $2, $3, $4) RETURNING id, email, name, role',
        ['admin@admin.com', passwordHash, 'Admin User', 'admin']
      );
      console.log('✅ Admin user created');
      console.log('   ID:', result.rows[0].id);
      console.log('   Email: admin@admin.com');
      console.log('   Password: Admin@123');
      console.log('   Role: admin\n');
    }
    
    // Verify
    const verify = await pool.query(
      'SELECT id, email, name, role FROM users WHERE email = $1',
      ['admin@admin.com']
    );
    console.log('📋 Verification:');
    console.log(JSON.stringify(verify.rows[0], null, 2));
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
  } finally {
    await pool.end();
  }
}

createAdminUser();

