-- DROP VIEW student_attendance_view;

-- DROP TRIGGER trg_subject_id;
-- DROP TRIGGER trg_attendance_id;

-- DROP SEQUENCE subject_seq;
-- DROP SEQUENCE attendance_seq;

-- DROP TABLE attendance CASCADE CONSTRAINTS;
-- DROP TABLE subjects CASCADE CONSTRAINTS;

-- CREATE TABLE subjects (
--     subject_id NUMBER PRIMARY KEY,
--     subject_code VARCHAR2(20) UNIQUE NOT NULL,
--     subject_name VARCHAR2(100) NOT NULL,
--     department VARCHAR2(100) NOT NULL,
--     semester NUMBER NOT NULL,
--     faculty_id NUMBER,
--     CONSTRAINT fk_subject_faculty
--     FOREIGN KEY (faculty_id)
--     REFERENCES faculty(faculty_id)
-- );

-- CREATE TABLE attendance (
--     attendance_id NUMBER PRIMARY KEY,
--     student_id NUMBER NOT NULL,
--     subject_id NUMBER NOT NULL,
--     attendance_date DATE DEFAULT SYSDATE,
--     status VARCHAR2(10)
--         CHECK (status IN ('Present','Absent')),
--     CONSTRAINT fk_attendance_student
--         FOREIGN KEY (student_id)
--         REFERENCES students(student_id),
--     CONSTRAINT fk_attendance_subject
--         FOREIGN KEY (subject_id)
--         REFERENCES subjects(subject_id)
-- );

-- CREATE SEQUENCE subject_seq
-- START WITH 1
-- INCREMENT BY 1;

-- CREATE SEQUENCE attendance_seq
-- START WITH 1
-- INCREMENT BY 1;

-- CREATE OR REPLACE TRIGGER trg_subject_id
-- BEFORE INSERT ON subjects
-- FOR EACH ROW
-- BEGIN
--     IF :NEW.subject_id IS NULL THEN
--         :NEW.subject_id := subject_seq.NEXTVAL;
--     END IF;
-- END;
-- /

-- CREATE OR REPLACE TRIGGER trg_attendance_id
-- BEFORE INSERT ON attendance
-- FOR EACH ROW
-- BEGIN
--     IF :NEW.attendance_id IS NULL THEN
--         :NEW.attendance_id := attendance_seq.NEXTVAL;
--     END IF;
-- END;
-- /

-- CREATE OR REPLACE VIEW student_attendance_view AS
-- SELECT
--     u.full_name,
--     s.roll_number,
--     sub.subject_name,
--     a.attendance_date,
--     a.status
-- FROM attendance a
-- JOIN students s
-- ON a.student_id = s.student_id
-- JOIN users u
-- ON s.user_id = u.user_id
-- JOIN subjects sub
-- ON a.subject_id = sub.subject_id;
