export const MARKET_QUERIES = {
  getLatestPrice: 'SELECT * FROM market_data WHERE symbol = $1 ORDER BY timestamp DESC LIMIT 1',
  getCandlesticks: 'SELECT * FROM candlesticks WHERE symbol = $1 AND timestamp >= $2 ORDER BY timestamp',
};
