const express =
require("express");

const router =
express.Router();

const {

    getStudentProfile,
    getFacultyProfile,
    getAccountsProfile,
    getAdminProfile

} = require(
"../controllers/profileController"
);

/* Student Profile */
router.get(
"/student/:username",
getStudentProfile
);

/* Faculty Profile */
router.get(
"/faculty/:username",
getFacultyProfile
);

/* Accounts Profile */
router.get(
"/accounts/:username",
getAccountsProfile
);

/* Admin Profile */
router.get(
"/admin/:username",
getAdminProfile
);

module.exports =
router;