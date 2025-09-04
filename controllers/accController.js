const Account = require("../models/accModel");


exports.createAccount = async (req, res) => {
  try {
    console.log(req.body);
    
    const acc = await Account.create(req.body);
    res.status(201).json(acc);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAccounts = async (req, res) => {
  try {
    const list = await Account.find().populate('owner', 'name phone address');
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getAccountById = async (req, res) => {
  try {
    const acc = await Account.findById(req.params.id).populate('owner');
    if (!acc) return res.sendStatus(404);
    res.json(acc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.updateAccount = async (req, res) => {
  try {
    const acc = await Account.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!acc) return res.sendStatus(404);
    res.json(acc);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteAccount = async (req, res) => {
  try {
    const acc = await Account.findByIdAndDelete(req.params.id);
    if (!acc) return res.sendStatus(404);
    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deposit = async (req, res) => {
  try {
    const { amount } = req.body;
    if (amount <= 0) return res.status(400).json({ error: " must be positive" });

    const acc = await Account.findById(req.params.id);
    if (!acc) return res.sendStatus(404);

    acc.balance += amount;
    await acc.save();

    res.json({ message: "Deposit successful", account: acc });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.withdraw = async (req, res) => {
  try {
    const { amount } = req.body;
    if (amount <= 0) return res.status(400).json({ error: " must be positive" });

    const acc = await Account.findById(req.params.id);
    if (!acc) return res.sendStatus(404);

    if (acc.balance < amount) {
      return res.status(400).json({ error: "Error Occured" });
    }

    acc.balance -= amount;
    await acc.save();

    res.json({ message: "Withdraw successful", account: acc });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
