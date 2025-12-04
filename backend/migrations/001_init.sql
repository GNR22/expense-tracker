-- Create users table
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
email VARCHAR(255) UNIQUE NOT NULL,
password_hash TEXT NOT NULL,
created_at TIMESTAMP DEFAULT now()
);


-- Create expenses table
CREATE TABLE IF NOT EXISTS expenses (
id SERIAL PRIMARY KEY,
user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
product_name TEXT NOT NULL,
price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
expense_date DATE NOT NULL,
created_at TIMESTAMP DEFAULT now()
);


-- Create a DB role/user (example; run as a superuser)
-- CREATE ROLE expense_app_user WITH LOGIN PASSWORD 'your_password';
-- GRANT CONNECT ON DATABASE expense_tracker_db TO expense_app_user;
-- Grant table privileges after creating tables: GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO expense_app_user;