const connectDB =
require("../config/db");

/* =====================
STUDENT PROFILE
===================== */

exports.getStudentProfile =
async (req, res) => {

    try {

        const { username } =
        req.params;

        const connection =
        await connectDB();

        const result =
        await connection.execute(

`SELECT
u.full_name,
u.username,
u.email,
u.phone,
s.roll_number,
s.department,
s.semester,
s.program,
s.gender,
s.dob,
s.address
FROM users u
JOIN students s
ON u.user_id = s.user_id
WHERE u.username = :username`,

        [username],

        {
            outFormat: 4002
        }
        );

        await connection.close();

        if(result.rows.length === 0){

            return res.status(404)
            .json({
                success:false,
                message:
                "Student not found"
            });
        }

        res.json({
            success:true,
            data:
            result.rows[0]
        });

    } catch(error){

        res.status(500).json({
            success:false,
            error:error.message
        });
    }
};

/* =====================
FACULTY PROFILE
===================== */

exports.getFacultyProfile =
async (req, res) => {

    try {

        const { username } =
        req.params;

        const connection =
        await connectDB();

        const result =
        await connection.execute(

`SELECT
u.full_name,
u.username,
u.email,
u.phone,
f.faculty_code,
f.department,
f.designation,
f.gender,
f.dob,
f.address
FROM users u
JOIN faculty f
ON u.user_id = f.user_id
WHERE u.username = :username`,

        [username],

        {
            outFormat:4002
        });

        await connection.close();

        res.json({
            success:true,
            data:
            result.rows[0]
        });

    } catch(error){

        res.status(500).json({
            success:false,
            error:error.message
        });
    }
};

/* =====================
ACCOUNTS PROFILE
===================== */

exports.getAccountsProfile =
async (req, res) => {

    try {

        const { username } =
        req.params;

        const connection =
        await connectDB();

        const result =
        await connection.execute(

`SELECT
u.full_name,
u.username,
u.email,
u.phone,
a.employee_id,
a.access_level,
a.gender,
a.dob,
a.address
FROM users u
JOIN accounts_staff a
ON u.user_id = a.user_id
WHERE u.username = :username`,

        [username],

        {
            outFormat:4002
        });

        await connection.close();

        res.json({
            success:true,
            data:
            result.rows[0]
        });

    } catch(error){

        res.status(500).json({
            success:false,
            error:error.message
        });
    }
};

/* =====================
ADMIN PROFILE
===================== */

exports.getAdminProfile =
async (req, res) => {

    try {

        const { username } =
        req.params;

        const connection =
        await connectDB();

        const result =
        await connection.execute(

`SELECT
u.full_name,
u.username,
u.email,
u.phone,
a.admin_code,
a.security_access_code,
a.gender,
a.dob,
a.address
FROM users u
JOIN admins a
ON u.user_id = a.user_id
WHERE u.username = :username`,

        [username],

        {
            outFormat:4002
        });

        await connection.close();

        res.json({
            success:true,
            data:
            result.rows[0]
        });

    } catch(error){

        res.status(500).json({
            success:false,
            error:error.message
        });
    }
};