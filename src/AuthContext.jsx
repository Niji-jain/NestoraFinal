import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  // ALL REGISTERED USERS
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("nestoraUsers")) || [];
  });

  // CURRENT LOGGED-IN USER ID
  const [currentUserId, setCurrentUserId] = useState(() => {
    return localStorage.getItem("nestoraCurrentUserId");
  });

  // CURRENT USER DETAILS
  const currentUser = users.find(
    (user) => String(user.id) === String(currentUserId)
  ) || null;

  // PREMIUM STATUS OF CURRENT USER
  const isPremium = currentUser?.isPremium === true;

  // SAVE USERS
  useEffect(() => {
    localStorage.setItem("nestoraUsers", JSON.stringify(users));
  }, [users]);

  // SIGNUP
  const signup = (name, email, password) => {

    const existingUser = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      return {
        success: false,
        message: "Email already registered!"
      };
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      isPremium: false
    };

    setUsers((prev) => [...prev, newUser]);

    setCurrentUserId(String(newUser.id));

    localStorage.setItem(
      "nestoraCurrentUserId",
      String(newUser.id)
    );

    return { success: true };
  };

  // LOGIN
  const login = (email, password) => {

    const user = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password
    );

    if (!user) {
      return {
        success: false,
        message: "Invalid email or password!"
      };
    }

    setCurrentUserId(String(user.id));

    localStorage.setItem(
      "nestoraCurrentUserId",
      String(user.id)
    );

    return {
      success: true,
      isPremium: user.isPremium === true
    };
  };

  // LOGOUT
  const logout = () => {

    setCurrentUserId(null);

    localStorage.removeItem("nestoraCurrentUserId");
  };

  // UPGRADE TO PREMIUM
  const upgradePremium = () => {

    if (!currentUserId) return;

    setUsers((prev) =>
      prev.map((user) =>
        String(user.id) === String(currentUserId)
          ? { ...user, isPremium: true }
          : user
      )
    );
  };

  // DOWNGRADE TO FREE (FOR TESTING / SUBSCRIPTION EXPIRY)
  const downgradePremium = () => {

    if (!currentUserId) return;

    setUsers((prev) =>
      prev.map((user) =>
        String(user.id) === String(currentUserId)
          ? { ...user, isPremium: false }
          : user
      )
    );
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        currentUserId,
        isPremium,
        signup,
        login,
        logout,
        upgradePremium,
        downgradePremium
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);