export const PORTFOLIO_QUERIES = {
  getPortfolio: 'SELECT * FROM portfolios WHERE user_id = $1',
  getHoldings: 'SELECT * FROM holdings WHERE portfolio_id = $1',
};
