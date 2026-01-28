const pool = require("../config/db");
const { parseLinks } = require("../utils/linkParser");

exports.createNote = async (userId, title, content) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // 1. Create note
    const noteResult = await client.query(
      `INSERT INTO notes (user_id, title, content)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [userId, title, content]
    );

    const note = noteResult.rows[0];

    // 2. Parse links
    const links = parseLinks(content);

    // 3. Resolve & insert edges
    for (const linkTitle of links) {
      let target = await client.query(
        `SELECT id FROM notes WHERE user_id = $1 AND title = $2`,
        [userId, linkTitle]
      );

      let targetId;

      if (target.rows.length === 0) {
        // auto-create stub note
        const created = await client.query(
          `INSERT INTO notes (user_id, title, content)
           VALUES ($1, $2, '')
           RETURNING id`,
          [userId, linkTitle]
        );
        targetId = created.rows[0].id;
      } else {
        targetId = target.rows[0].id;
      }

      await client.query(
        `INSERT INTO note_links (from_note_id, to_note_id)
         VALUES ($1, $2)`,
        [note.id, targetId]
      );
    }

    await client.query("COMMIT");
    return note;

  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};


exports.getNotes = async (userId) => {
  const result = await pool.query(
    `SELECT * FROM notes WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId]
  );
  return result.rows;
};

exports.getNoteById = async (userId, noteId) => {
  const result = await pool.query(
    `SELECT * FROM notes WHERE id = $1 AND user_id = $2`,
    [noteId, userId]
  );
  return result.rows[0];
};

exports.updateNote = async (userId, noteId, title, content) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `UPDATE notes
       SET title = $1, content = $2, updated_at = now()
       WHERE id = $3 AND user_id = $4
       RETURNING *`,
      [title, content, noteId, userId]
    );

    const note = result.rows[0];
    if (!note) throw new Error("Note not found");

    // Delete old edges
    await client.query(
      `DELETE FROM note_links WHERE from_note_id = $1`,
      [noteId]
    );

    // Parse new links
    const links = parseLinks(content);

    for (const linkTitle of links) {
      let target = await client.query(
        `SELECT id FROM notes WHERE user_id = $1 AND title = $2`,
        [userId, linkTitle]
      );

      let targetId;

      if (target.rows.length === 0) {
        const created = await client.query(
          `INSERT INTO notes (user_id, title, content)
           VALUES ($1, $2, '')
           RETURNING id`,
          [userId, linkTitle]
        );
        targetId = created.rows[0].id;
      } else {
        targetId = target.rows[0].id;
      }

      await client.query(
        `INSERT INTO note_links (from_note_id, to_note_id)
         VALUES ($1, $2)`,
        [noteId, targetId]
      );
    }

    await client.query("COMMIT");
    return note;

  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};


exports.deleteNote = async (userId, noteId) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // 1. Delete edges involving this note
    await client.query(
      `DELETE FROM note_links
       WHERE from_note_id = $1 OR to_note_id = $1`,
      [noteId]
    );

    // 2. Delete the note itself
    const result = await client.query(
      `DELETE FROM notes
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
      [noteId, userId]
    );

    if (result.rowCount === 0) {
      throw new Error("Note not found");
    }

    await client.query("COMMIT");
    return result.rows[0];

  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};


