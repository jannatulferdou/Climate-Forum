import React, { createContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { app } from "../Firebase/firebase.config";

export const AuthContext = createContext();

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const auth = getAuth(app);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

 const createUser = async (email, password, name, photoURL) => {
  setLoading(true);
  try {
    // Create Firebase user
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update profile
    await updateProfile(user, { displayName: name, photoURL });
    
    // Send to MongoDB
    const response = await fetch('https://climate-3swo.onrender.com/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        name,
        photoURL,
        uid: user.uid  // Make sure this is being sent
      })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.message);
    
    return userCredential;
  } catch (error) {
    console.error("Registration error:", error);
    throw error;  // Make sure to re-throw the error
  } finally {
    setLoading(false);
  }
};

   const createSignIn = async (email, password) => {
    setLoading(true);
    try {
      // Sign in with Firebase
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const idToken = await userCredential.user.getIdToken();
      
      // Send to backend to update MongoDB
      const response = await fetch('https://climate-3swo.onrender.com/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken })
      });
      
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      
      return userCredential;
    } catch (error) {
      console.log(error);
      
    } finally {
      setLoading(false);
    }
  };

const googleSignIn = async () => {
  setLoading(true);
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Send user data to backend
    const response = await fetch('https://climate-3swo.onrender.com/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        idToken: await user.getIdToken(),
        email: user.email,
        name: user.displayName,
        photoURL: user.photoURL,
        uid: user.uid
      })
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.message);
    
    return result;
  } catch (error) {
    console.error("Google sign-in error:", error);
    throw error;
  } finally {
    setLoading(false);
  }
};

  const logout = () => {
    return signOut(auth);
  };

  const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  const updateUser = async (UpdatedData) => {
    try {
      if (!auth.currentUser) {
        throw new Error("No user is logged in");
      }
      await updateProfile(auth.currentUser, UpdatedData);
      await auth.currentUser.reload();
      setUser({ ...auth.currentUser });
      return { success: true, message: "Profile updated successfully" };
    } catch (error) {
      console.error("Update failed:", error);
      return { success: false, message: error.message };
    }
  };

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => {
      unSubscribe();
    };
  }, []);

  const authData = {
    user,
    setUser,
    createUser,
    logout,
    createSignIn,
    googleSignIn,
    loading,
    setLoading,
    updateUser,
    resetPassword,
  };

  return <AuthContext.Provider value={authData}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
