const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");

/* =====================================
   SIGNUP CONTROLLER
===================================== */

exports.signup = async (req, res) => {

    let connection;

    try {

        const {
            fullName,
            username,
            email,
            phone,
            password,
            role,
            gender,
            dob,
            address,

            rollNumber,
            department,
            semester,
            program,

            facultyCode,
            designation,

            employeeId,
            accessLevel,

            adminCode,
            securityAccessCode

        } = req.body;

        connection = await connectDB();

        /* Check existing user */

        const existingUser =
            await connection.execute(
                `
                SELECT *
                FROM USERS
                WHERE EMAIL = :email
                OR USERNAME = :username
                `,
                { email, username }
            );

        if (existingUser.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message:
                    "User already exists"
            });
        }

        /* Hash password */

        const hashedPassword =
            await bcrypt.hash(password, 10);

        /* Insert user */

        const result =
            await connection.execute(
                `
                INSERT INTO USERS
                (
                    FULL_NAME,
                    USERNAME,
                    EMAIL,
                    PHONE,
                    USER_PASSWORD,
                    ROLE
                )
                VALUES
                (
                    :fullName,
                    :username,
                    :email,
                    :phone,
                    :password,
                    :role
                )
                RETURNING USER_ID INTO :userId
                `,
                {
                    fullName,
                    username,
                    email,
                    phone,
                    password:
                        hashedPassword,
                    role,

                    userId: {
                        dir: 3003,
                        type: require("oracledb").NUMBER
                    }
                },
                {
                    autoCommit: true
                }
            );

        const userId =
            result.outBinds.userId[0];

        /* Role based insert */

        if (role === "student") {

            await connection.execute(
                `
                INSERT INTO STUDENTS
                (
                    USER_ID,
                    ROLL_NUMBER,
                    DEPARTMENT,
                    SEMESTER,
                    PROGRAM,
                    DOB,
                    GENDER,
                    ADDRESS
                )
                VALUES
                (
                    :userId,
                    :rollNumber,
                    :department,
                    :semester,
                    :program,
                    TO_DATE(:dob,'YYYY-MM-DD'),
                    :gender,
                    :address
                )
                `,
                {
                    userId,
                    rollNumber,
                    department,
                    semester,
                    program,
                    dob,
                    gender,
                    address
                },
                { autoCommit: true }
            );
        }

        else if (role === "faculty") {

            await connection.execute(
                `
                INSERT INTO FACULTY
                (
                    USER_ID,
                    FACULTY_CODE,
                    DEPARTMENT,
                    DESIGNATION,
                    DOB,
                    GENDER,
                    ADDRESS
                )
                VALUES
                (
                    :userId,
                    :facultyCode,
                    :department,
                    :designation,
                    TO_DATE(:dob,'YYYY-MM-DD'),
                    :gender,
                    :address
                )
                `,
                {
                    userId,
                    facultyCode,
                    department,
                    designation,
                    dob,
                    gender,
                    address
                },
                { autoCommit: true }
            );
        }

        else if (role === "accounts") {

            await connection.execute(
                `
                INSERT INTO ACCOUNTS_STAFF
                (
                    USER_ID,
                    EMPLOYEE_ID,
                    ACCESS_LEVEL,
                    DOB,
                    GENDER,
                    ADDRESS
                )
                VALUES
                (
                    :userId,
                    :employeeId,
                    :accessLevel,
                    TO_DATE(:dob,'YYYY-MM-DD'),
                    :gender,
                    :address
                )
                `,
                {
                    userId,
                    employeeId,
                    accessLevel,
                    dob,
                    gender,
                    address
                },
                { autoCommit: true }
            );
        }

        else if (role === "admin") {

            await connection.execute(
                `
                INSERT INTO ADMINS
                (
                    USER_ID,
                    ADMIN_CODE,
                    SECURITY_ACCESS_CODE,
                    DOB,
                    GENDER,
                    ADDRESS
                )
                VALUES
                (
                    :userId,
                    :adminCode,
                    :securityAccessCode,
                    TO_DATE(:dob,'YYYY-MM-DD'),
                    :gender,
                    :address
                )
                `,
                {
                    userId,
                    adminCode,
                    securityAccessCode,
                    dob,
                    gender,
                    address
                },
                { autoCommit: true }
            );
        }

        res.json({
            success: true,
            message:
                "Signup successful"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            error: error.message
        });

    } finally {

        if (connection)
            await connection.close();
    }
};

/* =====================================
   LOGIN CONTROLLER
===================================== */

exports.login = async (req, res) => {

    let connection;

    try {

        const {
            emailOrUsername,
            password,
            role
        } = req.body;

        connection =
            await connectDB();

        const result =
            await connection.execute(
                `
                SELECT
                    USER_ID,
                    USER_PASSWORD,
                    ROLE
                FROM USERS
                WHERE
                (
                    EMAIL = :login
                    OR USERNAME = :login
                )
                `,
                {
                    login:
                        emailOrUsername
                }
            );

        if (result.rows.length === 0) {
            return res.status(400).json({
                success: false,
                message:
                    "Invalid credentials"
            });
        }

        const user =
            result.rows[0];

        const match =
            await bcrypt.compare(
                password,
                user[1]
            );

        if (!match) {
            return res.status(400).json({
                success: false,
                message:
                    "Wrong password"
            });
        }

        if (role !== user[2]) {
            return res.status(400).json({
                success: false,
                message:
                    "Wrong role selected"
            });
        }

        res.json({
            success: true,
            role: user[2],
            message:
                "Login successful"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            error: error.message
        });

    } finally {

        if (connection)
            await connection.close();
    }
};