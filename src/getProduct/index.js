const { Pool } = require('pg');

// Connection pool is created OUTSIDE the handler
// This means it persists across warm Lambda invocations
// (reused for free — not recreated on every request)
const pool = new Pool({
  host:     process.env.DB_HOST,
  port:     process.env.DB_PORT || 5432,
  database: process.env.DB_NAME,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max:      10,   // max connections per Lambda instance
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

exports.handler = async (event) => {
  const productId = event.pathParameters?.id;

  // Basic input validation
  if (!productId || isNaN(Number(productId))) {
    return response(400, { error: 'Invalid product ID' });
  }

  try {
    const result = await pool.query(
      'SELECT id, name, description, price, stock_count FROM products WHERE id = $1',
      [productId]
    );

    if (result.rows.length === 0) {
      return response(404, { error: 'Product not found' });
    }

    return response(200, result.rows[0]);

  } catch (err) {
    console.error('DB error:', err);
    return response(500, { error: 'Internal server error' });
  }
};

// Helper — API Gateway expects this exact shape
function response(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',   // CORS for global web clients
    },
    body: JSON.stringify(body),
  };
}
