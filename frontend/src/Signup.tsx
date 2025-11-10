import React, { useState } from "react";
import { Link } from "react-router-dom";
import SignupValidation from "./SignupValidation";

const Signup = () => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors(SignupValidation(values));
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
        <h1 className="text-2xl font-semibold mb-2">Sign-up</h1>

        <form action="" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="Name">
              <strong>Name</strong>
            </label>
            <input
              type="text"
              placeholder="Enter Name"
              className="border block px-2 text-sm py-1 w-full"
              onChange={handleInput}
            />
            <span className="text-red-500">{errors.name}</span>
          </div>

          <div className="mb-3">
            <label htmlFor="email">
              <strong>Email</strong>
            </label>
            <input
              type="email"
              placeholder="Enter Email"
              className="border block px-2 text-sm py-1 w-full"
              onChange={handleInput}
            />
            <span className="text-red-500">{errors.email}</span>
          </div>

          <div className="mb-3">
            <label htmlFor="password">
              <strong>Password</strong>
            </label>
            <input
              type="password"
              placeholder="Enter password"
              className="border block px-2 text-sm py-1 w-full"
            />
            <span className="text-red-500">{errors.password}</span>
          </div>
          <button className="bg-green-600 text-white px-3 py-1 rounded-sm w-full">
            Sign up
          </button>
          <p>You agree to our terms and conditions</p>
          <div className="border px-2 py-1 rounded text-center mt-2">
            <Link to="/">Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
