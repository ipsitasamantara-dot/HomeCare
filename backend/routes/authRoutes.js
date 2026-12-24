const router = require("express").Router();
const c = require("../controllers/authController");

router.post("/demo", c.demo);
router.post("/signup", c.signup);
router.post("/login", c.login);

module.exports = router;
