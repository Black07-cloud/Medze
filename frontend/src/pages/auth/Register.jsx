import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/auth.api";
import { HeartPulse, User, Mail, Lock } from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const formData = new FormData(e.target);

    try {
      await registerUser({
        fullName: formData.get("fullName"),
        email: formData.get("email"),
        password: formData.get("password"),
      });

      navigate("/login");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-green-50 px-4 py-8">
      <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-xl sm:p-10">

        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-600">
            <HeartPulse size={30} />
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Join Medze and manage your healthcare
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Full Name
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-green-500">
              <User size={19} className="text-gray-400" />

              <input
                name="fullName"
                type="text"
                placeholder="Enter your name"
                className="w-full px-3 py-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-green-500">
              <Mail size={19} className="text-gray-400" />

              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-green-500">
              <Lock size={19} className="text-gray-400" />

              <input
                name="password"
                type="password"
                placeholder="Create a password"
                className="w-full px-3 py-3 outline-none"
                required
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-green-600 py-3.5 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        {/* Login */}
        <p className="mt-7 text-center text-sm text-gray-500">
          Already have an account?{" "}

          <Link
            to="/login"
            className="font-semibold text-green-600 hover:text-green-700"
          >
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;