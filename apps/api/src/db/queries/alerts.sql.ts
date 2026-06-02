export const ALERT_QUERIES = {
  getAlerts: 'SELECT * FROM alerts WHERE user_id = $1',
  createAlert: 'INSERT INTO alerts (user_id, symbol, condition, threshold, message) VALUES ($1, $2, $3, $4, $5) RETURNING *',
  deleteAlert: 'DELETE FROM alerts WHERE id = $1',
};
