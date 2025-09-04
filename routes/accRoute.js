const express = require("express");
const accController = require("../controllers/accController");

const router = express.Router();

router.post("/accounts", accController.createAccount);
router.get("/accounts", accController.getAccounts);
router.get("/accounts/:id", accController.getAccountById);
router.patch("/accounts/:id", accController.updateAccount);
router.delete("/accounts/:id", accController.deleteAccount);

// EXTRA
router.post("/accounts/:id/deposit", accController.deposit);
router.post("/accounts/:id/withdraw", accController.withdraw);
module.exports = router;
