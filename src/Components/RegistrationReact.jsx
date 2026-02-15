import React, { useState } from "react";

const RegistrationReact = () => {
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser((pre) => ({ ...pre, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log(user);
    setUser({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      phoneNumber: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 w-full max-w-md"
        onSubmit={handleFormSubmit}
      >
        <h1 className="text-2xl font-bold mb-4 text-center text-gray-800">
          Sign Up
        </h1>
        <p className="text-sm mb-6 text-gray-600 text-center">
          Please fill in this form to create an account.
        </p>

        {/* First Name */}
        <label
          className="block text-gray-700 text-sm font-bold mb-1"
          htmlFor="firstName"
        >
          First Name
        </label>
        <input
          type="text"
          name="firstName"
          placeholder="Enter first name"
          required
          value={user.firstName}
          onChange={handleInputChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 mb-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Last Name */}
        <label
          className="block text-gray-700 text-sm font-bold mb-1"
          htmlFor="lastName"
        >
          Last Name
        </label>
        <input
          type="text"
          name="lastName"
          placeholder="Enter last name"
          required
          value={user.lastName}
          onChange={handleInputChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 mb-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Email */}
        <label
          className="block text-gray-700 text-sm font-bold mb-1"
          htmlFor="email"
        >
          Email
        </label>
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          required
          value={user.email}
          onChange={handleInputChange}
          className="shadow appearance-none border rounded w-full py-2 px-3 mb-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Password */}
        <label
          className="block text-gray-700 text-sm font-bold mb-1"
          htmlFor="password"
        >
          Password
        </label>
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          required
          value={user.password}
          onChange={handleInputChange}
          minLength={6}
          maxLength={12}
          className="shadow appearance-none border rounded w-full py-2 px-3 mb-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Phone Number */}
        <label
          className="block text-gray-700 text-sm font-bold mb-1"
          htmlFor="phone"
        >
          Phone Number
        </label>
        <input
          type="tel"
          name="phoneNumber"
          placeholder="+923001234567"
          required
          value={user.phoneNumber}
          onChange={handleInputChange}
          maxLength={15} // Max 15 digits per E.164
          pattern="^\+?[0-9]{10,15}$" // Optional +, 10-15 digits
          className="shadow appearance-none border rounded w-full py-2 px-3 mb-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Terms */}
        <p className="text-sm text-gray-600 mb-4">
          By creating an account you agree to our{" "}
          <a href="#" className="text-blue-500">
            Terms & Privacy
          </a>
        </p>

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Sign Up
          </button>
        </div>
      </form>

      {/* Summary */}
      <section className="mt-6 text-center text-gray-700">
        <p>
          Hello, my name is{" "}
          <span className="font-semibold">
            {user.firstName} {user.lastName}
          </span>
          . My email address is{" "}
          <span className="font-semibold">{user.email}</span> and my phone
          number is <span className="font-semibold">{user.phoneNumber}</span>.
        </p>
      </section>
    </div>
  );
};

export default RegistrationReact;
