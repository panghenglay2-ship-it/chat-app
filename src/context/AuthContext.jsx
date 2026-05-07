import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import {
  ref,
  set,
  onValue,
  onDisconnect,
  serverTimestamp,
} from "firebase/database";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allUsers, setAllUsers] = useState([]);

  // ✅ Listen auth changes + set online status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      if (currentUser) {
        const userStatusRef = ref(db, `users/${currentUser.uid}/online`);

        // Set online = true
        set(userStatusRef, true);

        // Set online = false when disconnect
        onDisconnect(userStatusRef).set(false);
      }
    });
    return unsubscribe;
  }, []);

  // ✅ Load all users
  useEffect(() => {
    const usersRef = ref(db, "users");
    onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const usersList = Object.values(data).filter(
          (u) => u.uid !== user?.uid
        );
        setAllUsers(usersList);
      }
    });
  }, [user]);

  // ✅ Signup
  const signup = async (email, password, displayName) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName });
    await set(ref(db, `users/${result.user.uid}`), {
      uid: result.user.uid,
      email,
      displayName,
      online: true,
      createdAt: Date.now(),
    });
    return result;
  };

  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{
      user, loading, allUsers, signup, login, logout,
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}