import React from "react";
import { useContext } from "react";
import UserContext from "../context/UserContext";

function Profile() {
  const { user } = useContext(UserContext); //useContext hook to consume the context
  //user because we want the data stored in user
  if (!user) return <h2>Please login first</h2>;
  return <div>Welcome {user.username}</div>;
}

export default Profile;
