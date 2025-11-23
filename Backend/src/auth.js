const express = require('express');
const router = express.Router();
const db = require('../database.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const createLog = require('./logger');

const secretKey = "MeghanaSuperSecretKey";

// REGISTER organisation and user
router.post('/register', async (req, res) => {
  const { org_name, name, email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const orgId = Math.floor(Math.random() * 1000000);  
    const insertOrg = `
      INSERT INTO organisations (id, name)
      VALUES (${orgId}, '${org_name}')
    `;
    await db.promise().query(insertOrg);

    const userId = Math.floor(Math.random() * 1000000);
    const insertUser = `
      INSERT INTO users (id, organisation_id, name, email, password_hash)
      VALUES (${userId}, ${orgId}, '${name}', '${email}', '${hashedPassword}')
    `;
    await db.promise().query(insertUser);

    // create token
    const token = jwt.sign(
      { user_id: userId, organisation_id: orgId },
      secretKey,
      { expiresIn: "2h" }
    );

    //LOG REGISTER EVENT
    createLog(userId, orgId, "REGISTER", `User registered: ${email}`);

    res.json({ message: "Registered successfully!", token });

  } catch (error) {
    res.status(500).json({ error: error });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const [users] = await db.promise().query(`
      SELECT * FROM users WHERE email='${email}'
    `);

    if (users.length === 0) {
      return res.status(400).json({ error: "User not found" });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(400).json({ error: "Incorrect password" });
    }

    const token = jwt.sign(
      { user_id: user.id, organisation_id: user.organisation_id },
      secretKey,
      { expiresIn: "2h" }
    );

    //LOG LOGIN EVENT
    createLog(user.id, user.organisation_id, "LOGIN", `User logged in: ${email}`);

    res.json({ message: "Login successful", token });

  } catch (error) {
    res.status(500).json({ error: error });
  }
});

module.exports = router;
