const pool = require("../config/db");

exports.getGraph = async (userId) => {
  const nodes = await pool.query(
    `SELECT id, title FROM notes WHERE user_id = $1`,
    [userId]
  );

  const edges = await pool.query(
    `SELECT nl.from_note_id, nl.to_note_id
     FROM note_links nl
     JOIN notes n ON n.id = nl.from_note_id
     WHERE n.user_id = $1`,
    [userId]
  );

  return {
    nodes: nodes.rows,
    edges: edges.rows
  };
};

