export class AuthService {
  async login(email: string, password: string) {
    return { token: '' };
  }

  async register(email: string, password: string, name: string) {
    return { userId: '' };
  }
}
