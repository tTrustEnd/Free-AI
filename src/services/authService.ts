export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    const mockToken = 'mock-jwt-token';
    const mockUser = {
      id: '1',
      name: 'Demo User',
      email: credentials.email,
    };
    return { token: mockToken, user: mockUser };
  },
  async logout(): Promise<void> {
    // No backend call; state will be cleared by the store
    return;
  },
};

export default authService;