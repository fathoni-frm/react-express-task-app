const db = require("../config/db.config");

exports.createTask = async (req, res) => {
  const userId = req.userId;
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ msg: "Judul tugas wajib diisi." });
  }

  try {
    const [result] = await db.execute(
      "INSERT INTO tasks (user_id, title, description) VALUES (?, ?, ?)",
      [userId, title, description || null] 
    );

    res.status(201).json({
      msg: "Tugas berhasil dibuat.",
      taskId: result.insertId,
    });
  } catch (error) {
    console.error("Error saat membuat tugas:", error);
    res.status(500).json({ msg: "Gagal membuat tugas." });
  }
};

exports.getTasks = async (req, res) => {
  const userId = req.userId;

  try {
    const [tasks] = await db.execute(
      "SELECT id, title, description, is_completed, created_at FROM tasks WHERE user_id = ? ORDER BY created_at DESC",
      [userId]
    );

    res.status(200).json(tasks);
  } catch (error) {
    console.error("Error saat mengambil tugas:", error);
    res.status(500).json({ msg: "Gagal mengambil tugas." });
  }
};

exports.updateTask = async (req, res) => {
  const userId = req.userId;
  const taskId = req.params.id; 
  const { title, description, is_completed } = req.body;

  try {
    const [result] = await db.execute(
      `UPDATE tasks 
             SET title = ?, description = ?, is_completed = ? 
             WHERE id = ? AND user_id = ?`,
      [title, description, is_completed, taskId, userId]
    );

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ msg: "Tugas tidak ditemukan atau bukan milik Anda." });
    }

    res.status(200).json({ msg: "Tugas berhasil diperbarui." });
  } catch (error) {
    console.error("Error saat memperbarui tugas:", error);
    res.status(500).json({ msg: "Gagal memperbarui tugas." });
  }
};

exports.deleteTask = async (req, res) => {
  const userId = req.userId;
  const taskId = req.params.id;

  try {
    const [result] = await db.execute(
      "DELETE FROM tasks WHERE id = ? AND user_id = ?", 
      [taskId, userId]
    );

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ msg: "Tugas tidak ditemukan atau bukan milik Anda." });
    }

    res.status(200).json({ msg: "Tugas berhasil dihapus." });
  } catch (error) {
    console.error("Error saat menghapus tugas:", error);
    res.status(500).json({ msg: "Gagal menghapus tugas." });
  }
};