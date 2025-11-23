const db = require('../database.js');

function createLog(userId, orgId, action, details) {
  const query = `
    INSERT INTO logs (id, user_id, organisation_id, action, details, timestamp)
    VALUES (${Date.now()}, ${userId}, ${orgId}, '${action}', '${details}', NOW())
  `;

  db.query(query, (err) => {
    if (err) {
      console.log("Log failed:", err);
    } else {
      console.log("Log added:", action);
    }
  });
}

module.exports = createLog;
