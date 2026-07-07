

import { useState, useEffect } from "react";

export default function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(false);

  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const newErrors = {};

    if (!fullName.trim())
      newErrors.fullName = "Full name is required";

    if (!email.trim())
      newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email))
      newErrors.email = "Invalid email";

    if (!role)
      newErrors.role = "Select a role";

    if (!message.trim())
      newErrors.message = "Message is required";

    if (!agree)
      newErrors.agree = "Accept the terms";

    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);
  }, [fullName, email, role, message, agree]);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6 py-10">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl p-10">

        <h1 className="text-4xl font-bold mb-10">
          Contact us
        </h1>

        <form className="space-y-7">

          <div>
            <label className="font-semibold text-gray-700">
              Full name
            </label>

            <input
              type="text"
              placeholder="Jordan Lee"
              value={fullName}
              onChange={(e)=>setFullName(e.target.value)}
              className="mt-2 w-full bg-gray-100 rounded-xl p-4 border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.fullName && (
              <p className="text-red-500 mt-1 text-sm">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Email address
            </label>

            <input
              type="email"
              placeholder="jordan@example.com"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="mt-2 w-full bg-gray-100 rounded-xl p-4 border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.email && (
              <p className="text-red-500 mt-1 text-sm">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="font-semibold text-gray-700">
              Your role
            </label>

            <select
              value={role}
              onChange={(e)=>setRole(e.target.value)}
              className="mt-2 w-full bg-gray-100 rounded-xl p-4 border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select your role</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>UI/UX Designer</option>
              <option>Student</option>
            </select>

            {errors.role && (
              <p className="text-red-500 mt-1 text-sm">
                {errors.role}
              </p>
            )}
          </div>

          <div>

            <div className="flex justify-between">

              <label className="font-semibold text-gray-700">
                Message
              </label>

              <span className="text-gray-500">
                {message.length}/200
              </span>

            </div>

            <textarea
              rows="5"
              maxLength="200"
              placeholder="Tell us what's on your mind..."
              value={message}
              onChange={(e)=>setMessage(e.target.value)}
              className="mt-2 w-full bg-gray-100 rounded-xl p-4 border border-gray-300 outline-none resize-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.message && (
              <p className="text-red-500 mt-1 text-sm">
                {errors.message}
              </p>
            )}

          </div>

          <div>

            <label className="flex items-center gap-3">

              <input
                type="checkbox"
                checked={agree}
                onChange={()=>setAgree(!agree)}
                className="w-5 h-5 accent-blue-600"
              />

              <span className="text-gray-700">
                I agree to the
                <span className="font-semibold underline ml-1">
                  terms and conditions
                </span>
              </span>

            </label>

            {errors.agree && (
              <p className="text-red-500 mt-2 text-sm">
                {errors.agree}
              </p>
            )}

          </div>

          <button
            disabled={!isValid}
            className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
              isValid
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }`}
          >
            {isValid
              ? "Submit"
              : "Fill in all fields to continue"}
          </button>

        </form>

      </div>
    </div>
  );
}