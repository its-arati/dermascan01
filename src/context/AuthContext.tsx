import React, { createContext, useState, ReactNode } from "react";
//Define what our "Shared Secret" looks like
interface AuthContextType {
    token: string | null;
    user: any;
    login: (token: string, user: any) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState<any>(null);

    const login = (newToken: string, newUser: any) => {
        setToken(newToken);
        setUser(newUser);
    };
    const logout = () => {
        setToken(null);
        setUser(null);
    };
    return(
        <AuthContext.Provider value = {{ token, user, login, logout }}>
            {children}
        </AuthContext.Provider> 
    );
};