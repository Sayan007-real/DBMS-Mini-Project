const connectDB =
require("../config/db");

/* =========================
MARK ATTENDANCE
========================= */

exports.markAttendance =
async (req, res) => {

    try {

        const {
            studentId,
            subjectId,
            status
        } = req.body;

        const connection =
        await connectDB();

        await connection.execute(

`INSERT INTO attendance
(
student_id,
subject_id,
status
)
VALUES
(
:studentId,
:subjectId,
:status
)`,

{
    studentId,
    subjectId,
    status
},

{
    autoCommit:true
}
);

        await connection.close();

        res.json({

            success:true,
            message:
            "Attendance marked successfully"

        });

    } catch(error){

        res.status(500).json({

            success:false,
            error:error.message

        });
    }
};

/* =========================
STUDENT ATTENDANCE
========================= */

exports.getStudentAttendance =
async (req, res) => {

    try {

        const { username } =
        req.params;

        const connection =
        await connectDB();

        const result =
        await connection.execute(

`SELECT
sub.subject_name,
a.attendance_date,
a.status
FROM attendance a

JOIN students s
ON a.student_id =
s.student_id

JOIN users u
ON s.user_id =
u.user_id

JOIN subjects sub
ON a.subject_id =
sub.subject_id

WHERE u.username =
:username

ORDER BY
a.attendance_date DESC`,

[username],

{
    outFormat:4002
}
);

        await connection.close();

        res.json({

            success:true,
            data:
            result.rows

        });

    } catch(error){

        res.status(500).json({

            success:false,
            error:error.message

        });
    }
};

/* =========================
ADMIN REPORT
========================= */

exports.getAttendanceReport =
async (req, res) => {

    try {

        const connection =
        await connectDB();

        const result =
        await connection.execute(

`SELECT *
FROM student_attendance_view`,

[],

{
    outFormat:4002
}
);

        await connection.close();

        res.json({

            success:true,
            data:
            result.rows

        });

    } catch(error){

        res.status(500).json({

            success:false,
            error:error.message

        });
    }
};