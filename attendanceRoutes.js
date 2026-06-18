const express =
require("express");

const router =
express.Router();

const {

    markAttendance,
    getStudentAttendance,
    getAttendanceReport

} = require(
"../controllers/attendanceController"
);

/* Faculty */

router.post(
"/mark",
markAttendance
);

/* Student */

router.get(
"/student/:username",
getStudentAttendance
);

/* Admin */

router.get(
"/report",
getAttendanceReport
);

module.exports =
router;