// Quick fix for description field
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  connectionTimeoutMillis: 10000,
});

async function fixDescription() {
  try {
    console.log('Fixing description field...\n');
    
    // Update description to empty string to remove garbled text
    const result = await pool.query(
      `UPDATE avdhan 
       SET description = '' 
       WHERE title = 'Mahabrahm Mykhana Avdhaan' 
       RETURNING id, title, description`
    );
    
    if (result.rows.length > 0) {
      console.log('✅ Description fixed!');
      console.log('Updated record:');
      console.log('  ID:', result.rows[0].id);
      console.log('  Title:', result.rows[0].title);
      console.log('  Description:', result.rows[0].description || '(empty)');
    } else {
      console.log('⚠️  No record found to update');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await pool.end();
  }
}

fixDescription();

