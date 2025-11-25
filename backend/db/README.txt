SQL Database Usage

Overview
- This folder contains SQL migration files and database artifacts for the Smart Rail QR Park project.
- Default location for migration scripts: db/sql/
- Database used: Supabase (PostgreSQL)

How it’s used
- Tables include parking_slots and parking_records.
- Used by the frontend via Supabase client (browser) to read/write parking data.
- Backend (Spring Boot) can also connect to the same database if needed.

Where to configure
- Frontend: set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in the project .env file.
- Backend: configure JDBC connection in backend/src/main/resources/application.properties (if backend is used for DB access).

Applying migrations
- Place SQL files under db/sql/ (e.g., 001_init.sql, 002_add_indexes.sql).
- Apply them using your preferred tool (psql, Supabase SQL editor, or migration tool of choice).

Notes
- Ensure your Supabase project is created and credentials are valid.
- Keep sensitive keys secure. Do not commit service-role keys to the frontend.
- For local development, you can manage schema via the Supabase dashboard.
