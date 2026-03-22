import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import GoogleSignIn from "@/components/auth/GoogleSignIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useGoogleLoginMutation, useLoginMutation } from "@/redux/apis/authApi";
import { loginSchema } from "@/validators/authSchemas";
import toast from "react-hot-toast";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loginAttempted, setLoginAttempted] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [login] = useLoginMutation();
  const [googleLogin] = useGoogleLoginMutation();

  // Navigate to dashboard when authentication is confirmed after login attempt

  useEffect(() => {
    if (isAuthenticated && loginAttempted) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, loginAttempted, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setLoginAttempted(true);
    try {
      await login(data).unwrap();
      // Navigation will happen in useEffect when isAuthenticated becomes true
    } catch (error) {
      console.error("Login failed:", error);
      setLoginAttempted(false); // Reset on failure
    }
  };

  const handleGoogleSuccess = async (credential) => {
    setLoginAttempted(true);
    try {
      await googleLogin({ credential }).unwrap();
      // Navigation will happen in useEffect when isAuthenticated becomes true
    } catch (error) {
      console.log("Google login failed: ", error);
      setLoginAttempted(false); // Reset on failure
    }
  };

  const handleGoogleError = (error) => {
    console.log("Google login failed: ", error);
    toast.error("Google login failed");
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-semibold text-gray-900">Welcome Back!</h1>
        <p className="text-gray-600">
          Welcome back, please enter your details.
        </p>
      </div>

      <div className="space-y-6">
        {/* Social Login Buttons */}
        <div className="space-y-4">
          <GoogleSignIn
            text="Login with Google"
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />

          <Button onClick={() => {}} size="lg" type="button" variant={"oauth"}>
            <img
              src="/images/npi-logo.svg"
              alt="NPI Logo"
              className="mr-0.5 h-5 w-5"
            />
            Login with NPI
          </Button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-gray-50 px-3 text-gray-500">or</span>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="login" className="font-medium">
              Username/email
            </Label>
            <Input
              id="login"
              type="email"
              placeholder="Your username/email..."
              {...register("login")}
              className={`h-12 ${
                errors.login ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.login && (
              <p className="text-sm text-red-500">{errors.login.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="font-medium">
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Your password..."
                {...register("password")}
                className={`h-12 pr-10 ${
                  errors.password ? "border-red-500" : "border-gray-300"
                }`}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOffIcon className="h-4 w-4 text-gray-500" />
                ) : (
                  <EyeIcon className="h-4 w-4 text-gray-500" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          <div className="flex items-center justify-end">
            <Link to="/auth/forgot-password" className="text-sm hyperlink">
              Forgot Password
            </Link>
          </div>

          <Button type="submit" size="xl" variant="auth">
            Log in
          </Button>
        </form>

        <div className="text-center text-sm mt-6">
          <span className="text-gray-600">Don't have an account? </span>
          <Link to="/auth/register" className="hyperlink">
            Register now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
