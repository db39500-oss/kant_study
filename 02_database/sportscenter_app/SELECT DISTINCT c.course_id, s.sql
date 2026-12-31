SELECT DISTINCT c.course_id, s.sport_name, c.course_name, c.class_days, c.fee
FROM courses c
JOIN sports s ON c.sport_id = s.sport_id
LEFT JOIN enrollments e ON e.course_id = c.course_id
                        AND e.enroll_month = '2026-11'
ORDER BY c.course_id;





SELECT DISTINCT c.fee
FROM courses c
JOIN enrollments e ON e.course_id = c.course_id
                    AND e.pay_amount = c.fee;



SELECT fee
FROM courses
WHERE course_id = 1;



(
"SELECT m.name, c.course_name"
"FROM members m"
"JOIN courses c"
"WHERE m.member_id = %s"
"AND c.course_id = %s"
, (members_id, course_id)
)