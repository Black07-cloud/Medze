import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HeartPulse, Mail, Lock } from "lucide-react";
import { loginUser } from "../../services/auth.api";
import useAuthStore from "../../store/authStore";

function Login() {
  const navigate = useNavigate();

  // Zustand
  const setAuth = useAuthStore((state) => state.setAuth);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const formData = new FormData(e.target);

    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const result = await loginUser({
        email,
        password,
      });

      console.log("LOGIN RESPONSE:", result);

      // Backend response:
      // {
      //   success: true,
      //   message: "Login successful",
      //   token: "...",
      //   user: {...}
      // }

      const token = result?.token;

      if (!token) {
        throw new Error("Token not received from server");
      }

      if (!result?.user) {
        throw new Error("User information not received from server");
      }

      // Zustand + localStorage
      setAuth(token, result.user);

      console.log("Login successful");

      navigate("/dashboard");
    } catch (err) {
      console.error("LOGIN ERROR:", err);

      setError(err?.response?.data?.message || err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-green-50 px-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        {/* Left Section */}
        <div className="hidden bg-green-600 p-10 text-white md:flex md:flex-col md:justify-center">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 text-green-600">
              <HeartPulse size={30} />
            </div>

            <span className="text-3xl font-bold">Medze</span>
          </div>

          <h1 className="text-4xl font-bold leading-tight">
            AI Healthcare
            <br />
            for Every Family
          </h1>

          <p className="mt-5 max-w-md text-green-50">
            Manage your health, medicines, appointments and healthcare
            information in one place.
          </p>
        </div>

        {/* Login Form */}
        <div className="p-7 sm:p-10">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>

            <p className="mt-2 text-sm text-gray-500">
              Sign in to your Medze account
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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
                  placeholder="Enter your password"
                  className="w-full px-3 py-3 outline-none"
                  required
                />
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm font-medium text-green-600 hover:text-green-700"
              >
                Forgot password?
              </button>
            </div>

            {/* Login */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-green-600 py-3.5 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {/* Register */}
          <p className="mt-7 text-center text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-green-600 hover:text-green-700"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
