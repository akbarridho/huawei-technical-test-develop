-- Tambahkan satu personal dalam table dengan nama employee Albert dengan posisi enginner,  join date 24 Januari 2024, dengan Year of experience 2.5 year. Withsalary $50.
INSERT INTO employees (name, position, join_date, release_date, year_of_experience, salary)
VALUES ('Albert', 'Engineer', '2024-01-24', NULL, 2.5, 50);

-- Update table dengan posisi enginner with salaray $85
UPDATE employees
SET salary = 85
WHERE Position = 'Engineer';

-- Hitung total pengeluaran salary saat tahun 2021.
SELECT SUM(salary) AS total_salary_2021
FROM employees
WHERE join_date <= '2021-12-31' AND (release_date IS NULL OR release_date >= '2021-01-01');

-- Sorting menampilkan 3 employee paling banyak yang memiliki Years of Experience
SELECT name, year_of_experience
FROM employees
ORDER BY year_of_experience DESC
LIMIT 3;

-- Tuliskan subquery untuk employee dengan posisi engginer yang memiliki exeperience kurang dari sama dengan 3 tahun
SELECT *
FROM (
    SELECT *
    FROM employees
    WHERE position = 'Engineer'
) AS subquery
WHERE year_of_experience <= 3;