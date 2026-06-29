import { onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { auth } from "./admin/services/firebase";

export const AuthContext = createContext();

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const authListener = onAuthStateChanged(auth, (admin) => {
            setUser(admin);
            setLoading(false);
        });
    }, []);
    return (
        <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>
    );
}

export default AuthProvider;
