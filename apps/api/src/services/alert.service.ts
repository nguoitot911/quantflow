export class AlertService {
  async getAlerts(userId: string) {
    return [];
  }

  async createAlert(userId: string, symbol: string, threshold: number) {
    return { id: '' };
  }

  async deleteAlert(id: string) {
    return;
  }
}
