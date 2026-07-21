const USER_FIELDS = [
  'id',
  'name',
  'email',
  'created_at',
  'updated_at'
].join(', ');

const getUserById = (id) => ({
  text: `SELECT ${USER_FIELDS} FROM users WHERE id = $1`,
  values: [id],
});

const getUserByEmail = (email) => ({
  text: `SELECT ${USER_FIELDS} FROM users WHERE email = $1`,
  values: [email],
});

const createUser = ({ name, email, passwordHash }) => ({
  text: `INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING ${USER_FIELDS}`,
  values: [name, email, passwordHash],
});

const updateUser = ({ id, name, email }) => ({
  text: `UPDATE users SET name = $1, email = $2, updated_at = NOW() WHERE id = $3 RETURNING ${USER_FIELDS}`,
  values: [name, email, id],
});

module.exports = {
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
};
