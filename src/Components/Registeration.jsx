//* Registration Form Using Multiple State Variables

//todo  Tasks:

//? Set up a functional component in React.
//? Create five separate state variables (firstName, lastName, email, password, phoneNumber).
//? Create input fields for each piece of information.
//? Implement onChange handlers to update state variables.
//? Discuss the benefits and drawbacks of this approach.

// import "./index.css";
import { useState } from "react";

const RegistrationForm = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target; // ✅ correct destructuring

    switch (name) {
      case "firstName":
        setFirstName(value);
        break;
      case "lastName":
        setLastName(value);
        break;
      case "email":
        setEmail(value);
        break;
      case "password":
        setPassword(value);
        break;
      case "phone":
        setPhoneNumber(value);
        break;
      default:
        break;
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = {
      firstName,
      lastName,
      password,
      email,
      phoneNumber,
    };
    console.log(formData);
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
          value={firstName}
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
          value={lastName}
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
          value={email}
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
          value={password}
          onChange={handleInputChange}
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
          name="phone"
          placeholder="9876543211"
          required
          value={phoneNumber}
          onChange={handleInputChange}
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
            {firstName} {lastName}
          </span>
          . My email address is <span className="font-semibold">{email}</span>{" "}
          and my phone number is{" "}
          <span className="font-semibold">{phoneNumber}</span>.
        </p>
      </section>
    </div>
  );
};

export default RegistrationForm;
