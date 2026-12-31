-- 1번
SELECT 
    member_id AS 회원번호, 
    name AS 이름, 
    birth_year AS 출생연도, 
    region AS 거주지역, 
    phone AS 전화번호
FROM members
WHERE birth_year BETWEEN 1970 AND 1989
      AND email IS NULL
ORDER BY birth_year, member_id;

-- 2번
SELECT 
region AS 거주지역 ,
CASE
    WHEN gender = 'f' THEN '여'
    WHEN gender = 'm' THEN '남'
END AS 성별 , 
count(name) AS 회원수 ,
ROUND(AVG(birth_year),0) AS 평균출생연도
FROM members
GROUP BY region, gender
HAVING count(name) >= 5
ORDER BY region COLLATE "ko-x-icu",
CASE 
    WHEN gender = 'f' THEN '2'
    ELSE '1'
END;

-- 3번
SELECT m.name AS 회원명, m.phone AS 전화번호, c.course_name AS 강좌명, e.enroll_month AS 수강월
FROM members m
INNER JOIN enrollments e ON e.member_id = m.member_id
INNER JOIN courses c ON c.course_id = e.course_id
WHERE e.enroll_month = '2026-10'
    AND e.status = '취소'
ORDER BY m.name;

-- 4번
SELECT s.sport_name AS 종목, e.enroll_month AS 수강월, COUNT(e.enroll_month) AS 수강인원, ROUND(SUM(e.pay_amount),0) AS 매출
FROM sports s
JOIN courses c ON c.sport_id = s.sport_id
JOIN enrollments e ON e.course_id = c.course_id
WHERE e.status <> '취소'
GROUP BY s.sport_name, e.enroll_month
HAVING sum(e.pay_amount) >= 1000000
ORDER BY s.sport_name, e.enroll_month;

-- 5번
SELECT i.name AS 강사명, 
        s.sport_name AS 종목, 
        COUNT(DISTINCT c.course_id) AS 담당강좌수, 
        COUNT(*) FILTER(WHERE e.enroll_month = '2026-11') AS 이번달신청
FROM instructors i
LEFT JOIN sports s ON s.sport_id = i.sport_id
LEFT JOIN courses c ON c.instructor_id = i.instructor_id
LEFT JOIN enrollments e ON e.course_id = c.course_id
GROUP BY i.name, s.sport_name
ORDER BY 이번달신청 DESC, 강사명;


---다시
-- SELECT
-- FROM instructors i
-- LEFT JOIN courses c ON c.instructor_id = i.instructor_id
-- LEFT JOIN enrollments e ON e.course_id = c.course_id
-- LEFT JOIN 