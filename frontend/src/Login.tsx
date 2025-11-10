import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import Validation from "./LoginValidation";

function Login() {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors(Validation(values));
  };

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({
      ...prev,
      [event.target.name]: [event.target.value],
    }));
  };

  return (
    <div className="flex flex-col items-center justify-center h-dvh w-full bg-blue-300">
      <div className="bg-white p-3 rounded-sm">
        <h1 className="text-2xl font-semibold mb-2">Login</h1>
        <form action="" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email">
              <strong>Email</strong>
            </label>
            <input
              type="email"
              placeholder="Enter email"
              className="border block px-2 text-sm py-1 w-full"
              name="email"
              onChange={handleInput}
            />
            {errors.email && (
              <span className="text-red-500">{errors.email}</span>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="password">
              <strong>Password</strong>
            </label>
            <input
              type="password"
              placeholder="Enter password"
              className="border block px-2 text-sm py-1 w-full"
              name="password"
              onChange={handleInput}
            />
            {errors.password && (
              <span className="text-red-600">{errors.password}</span>
            )}
          </div>
          <button
            type="submit"
            className="bg-green-600 text-white px-3 py-1 rounded-sm w-full"
          >
            Login
          </button>
          <p>You agree to our terms and conditions</p>
          <div className="border px-2 py-1 rounded text-center">
            <Link to="/signup">Create Account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
