export const login = (username: string, password: string) => {
    if (username === "admin" && password === "admin") {
        localStorage.setItem("loggedIn", "true");
        return true;
    }

    return false;
};

export const logout = () => {
    if (typeof window === "undefined") return;
    localStorage.removeItem("loggedIn");
};

export const isAuthenticated = () => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("loggedIn") === "true";
};
