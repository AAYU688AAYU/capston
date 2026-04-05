import pool from '@/lib/db';

export async function GET() {
  try {
    const result = await pool.query('SELECT NOW()');
    return Response.json(result.rows);
  } catch (err) {
    return Response.json({ error: err.message });
  }
}