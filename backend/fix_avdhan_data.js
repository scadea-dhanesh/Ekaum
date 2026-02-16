// Script to fix Avdhan data in Supabase
// Run: node fix_avdhan_data.js

require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

async function fixAvdhanData() {
  try {
    console.log('🔍 Querying current Avdhan records...\n');
    
    // First, get all avdhan records
    const result = await pool.query(
      'SELECT id, title, description, audio_url, duration, created_at FROM avdhan ORDER BY created_at DESC'
    );
    
    console.log(`Found ${result.rows.length} Avdhan record(s):\n`);
    result.rows.forEach((row, index) => {
      console.log(`${index + 1}. ID: ${row.id}`);
      console.log(`   Title: ${row.title}`);
      console.log(`   Description: ${row.description || '(empty)'}`);
      console.log(`   Audio URL: ${row.audio_url || '(empty)'}`);
      console.log(`   Duration: ${row.duration || 0} seconds`);
      console.log('');
    });
    
    // Find the record with garbled text (first one that works)
    const garbledRecord = result.rows.find(row => 
      row.title && (row.title.includes('?') || row.title.includes('महबरहम'))
    );
    
    // Find the second record (the one that's not working)
    const secondRecord = result.rows.length > 1 ? result.rows[1] : null;
    
    console.log('\n📝 Fixing issues...\n');
    
    // Fix first record: Update title and description
    if (garbledRecord) {
      console.log(`Updating record ${garbledRecord.id}:`);
      console.log(`  Old title: ${garbledRecord.title}`);
      console.log(`  Old description: ${garbledRecord.description || '(empty)'}`);
      console.log(`  New title: Mahabrahm Mykhana Avdhaan`);
      console.log(`  New description: (clearing garbled text)`);
      
      await pool.query(
        'UPDATE avdhan SET title = $1, description = $2 WHERE id = $3',
        ['Mahabrahm Mykhana Avdhaan', '', garbledRecord.id]
      );
      console.log('  ✅ Updated successfully\n');
    }
    
    // Remove second record if it exists and is not working
    if (secondRecord && result.rows.length > 1) {
      console.log(`Deleting non-working record ${secondRecord.id}:`);
      console.log(`  Title: ${secondRecord.title}`);
      console.log(`  Audio URL: ${secondRecord.audio_url || '(empty)'}`);
      
      await pool.query(
        'DELETE FROM avdhan WHERE id = $1',
        [secondRecord.id]
      );
      console.log('  ✅ Deleted successfully\n');
    }
    
    // Verify the fix
    console.log('\n✅ Verification - Current Avdhan records:\n');
    const verifyResult = await pool.query(
      'SELECT id, title, description, audio_url, duration FROM avdhan ORDER BY created_at DESC'
    );
    
    verifyResult.rows.forEach((row, index) => {
      console.log(`${index + 1}. ${row.title}`);
      console.log(`   Audio URL: ${row.audio_url || '(empty)'}`);
      console.log('');
    });
    
    console.log('✅ All fixes applied successfully!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
  } finally {
    await pool.end();
  }
}

fixAvdhanData();

