CREATE TABLE products (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(200) NOT NULL,
  description TEXT,
  price       NUMERIC(10,2),
  stock_count INTEGER DEFAULT 0
);

INSERT INTO products (name, description, price, stock_count) VALUES
  ('AirPods Pro 3',   'Next-gen noise cancellation', 249.99, 5000),
  ('MacBook Air M4',  '15-inch, 16GB unified memory', 1299.00, 2000),
  ('iPhone 17',       '48MP camera, titanium frame',  999.99, 10000);
