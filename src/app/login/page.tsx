"use client";
import React, { useEffect, useState } from "react";
import { createClient } from "../lib/supabase/client";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const supabase = createClient();

  const handleSignup = async (e: any) => {
    e.preventDefault();
    // Reset messages
    setErrorMessage("");
    setSuccessMessage("");
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    console.log(data);

    // const { error, data } = await supabase.auth.signUp({
    //   email,
    //   password,
    // });
    // if (!error) {
    //   console.log(data);

    //   await supabase.from("users").insert([
    //     {
    //       id: data.user?.id,
    //       email,
    //       password,
    //     },
    //   ]);
    // }
    // if (error) {
    //   setErrorMessage(error.message);
    // } else {
    //   setSuccessMessage(
    //     "Signup successful! Check your email for confirmation."
    //   );
    //   setEmail("");
    //   setPassword("");
    // }
  };

  useEffect(() => {
    const getUser = async () => {
      let { data: users, error } = await supabase.from("users").select("*");
      console.log(users);
    };
    getUser();
  }, []);

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", padding: "1rem" }}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSignup}>
        <div style={{ marginBottom: "1rem" }}>
          <label
            htmlFor="email"
            style={{ display: "block", marginBottom: ".5rem" }}
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: "100%",
              padding: ".5rem",
              fontSize: "1rem",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label
            htmlFor="password"
            style={{ display: "block", marginBottom: ".5rem" }}
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: "100%",
              padding: ".5rem",
              fontSize: "1rem",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            width: "100%",
            padding: ".75rem",
            fontSize: "1rem",
            backgroundColor: "#0070f3",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Sign Up
        </button>
      </form>
      {errorMessage && (
        <p style={{ color: "red", marginTop: "1rem" }}>{errorMessage}</p>
      )}
      {successMessage && (
        <p style={{ color: "green", marginTop: "1rem" }}>{successMessage}</p>
      )}
    </div>
  );
}
SignUp.displayName = "sing-up";
