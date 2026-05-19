const TOKEN_KEY = 'userInfo';

export const tokenService = {
  getToken(): string | null {
    const userInfo = localStorage.getItem(TOKEN_KEY);
    if (!userInfo) return null;
    try {
      const parsed = JSON.parse(userInfo);
      return parsed.token || null;
    } catch {
      return null;
    }
  },

  getUserInfo() {
    const userInfo = localStorage.getItem(TOKEN_KEY);
    if (!userInfo) return null;
    try {
      return JSON.parse(userInfo);
    } catch {
      return null;
    }
  },

  setUserInfo(userInfo: any) {
    localStorage.setItem(TOKEN_KEY, JSON.stringify(userInfo));
  },

  clearUserInfo() {
    localStorage.removeItem(TOKEN_KEY);
  },
};
