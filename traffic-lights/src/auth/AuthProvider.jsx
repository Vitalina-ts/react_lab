import { useState } from "react";
import PropTypes from "prop-types";
import { AuthContext } from "./AuthContext.jsx";

const STORAGE_KEY = "trafficLightsUser";

const MOCK_USERS = [
  {
    id: "student",
    username: "student",
    password: "traffic",
    name: "Student",
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem(STORAGE_KEY));

      if (
        typeof storedUser?.id === "string" &&
        storedUser.id.trim() !== "" &&
        typeof storedUser.name === "string" &&
        storedUser.name.trim() !== ""
      ) {
        return { id: storedUser.id, name: storedUser.name };
      }
    } catch {
      return null;
    }

    return null;
  });
  const isAuthenticated = user !== null;

  function login({ username, password }) {
    const matchedUser = MOCK_USERS.find(
      (candidate) =>
        candidate.username === username.trim() &&
        candidate.password === password,
    );

    if (!matchedUser) {
      return false;
    }

    const nextUser = {
      id: matchedUser.id,
      name: matchedUser.name,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    setUser(nextUser);

    return true;
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
