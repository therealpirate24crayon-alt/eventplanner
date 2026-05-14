export const getToken = () => localStorage.getItem("synceve_token");
export const setToken = (token: string) => localStorage.setItem("synceve_token", token);
export const removeToken = () => localStorage.removeItem("synceve_token");

export const isAuthenticated = () => !!getToken();
