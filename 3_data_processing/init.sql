-- Buat Tabel
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50),
    position VARCHAR(50),
    join_date DATE,
    release_date DATE,
    year_of_experience NUMERIC,
    salary INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Masukkan Data Awal dari Gambar
INSERT INTO employees VALUES ('Jacky', 'Solution Architect', '2018-07-25', '2022-07-25', 8, 150);
INSERT INTO employees VALUES ('John', 'Assistant Manager', '2016-02-02', '2021-02-02', 12, 155);
INSERT INTO employees VALUES ('Alano', 'Manager', '2010-11-09', NULL, 14, 175);
INSERT INTO employees VALUES ('Aaron', 'Engineer', '2021-08-16', '2022-08-16', 1, 80);
INSERT INTO employees VALUES ('Allen', 'Engineer', '2024-06-06', NULL, 4, 75);
INSERT INTO employees VALUES ('Peter', 'Team Leader', '2020-01-09', NULL, 3, 85);