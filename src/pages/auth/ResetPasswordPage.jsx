import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { resetPasswordSchema } from "@/validators/authSchemas";
import { useResetPasswordMutation } from "@/redux/apis/authApi";
import { EyeIcon, EyeOffIcon } from "lucide-react";

const ResetPasswordPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [resetPassword] = useResetPasswordMutation();

  // Get verification code from navigation state (from email verification page)
  const verificationCode = location.state?.code;
  const email = location.state?.email;
  console.log(email);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data) => {
    try {
      // Send code and new_password to backend according to API spec
      const resetData = {
        code: verificationCode,
        new_password: data.password, // Use 'new_password' as per backend API
      };

      await resetPassword(resetData).unwrap();

      // Navigate to login with success message
      navigate("/auth/login", {
        state: {
          message:
            "Password reset successful! Please log in with your new password.",
        },
      });
    } catch (error) {
      // Error handling is centralized in onQueryStarted
      console.error("Reset password failed:", error);
    }
  };

  // Redirect if no verification code is present
  if (!verificationCode) {
    return (
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold text-gray-900">
            Invalid Access
          </h1>
          <p className="text-gray-600">
            Please start the password reset process from the beginning.
          </p>
        </div>
        <Button asChild size="xl" variant="auth">
          <Link to="/auth/forgot-password">Start Password Reset</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-semibold text-gray-900">Reset Password</h1>
        <p className="text-gray-600">
          Your new password must be different from your previous password.
        </p>
      </div>

      <div className="space-y-6">
        {/* Reset Password Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-500 font-medium">
              New Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Your password..."
                {...register("password")}
                className={`h-12 pr-10 ${
                  errors.password ? "border-red-300" : "border-gray-300"
                } placeholder:text-gray-400`}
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

          <div className="space-y-2">
            <Label
              htmlFor="confirmPassword"
              className="text-gray-500 font-medium"
            >
              Confirm Password
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Your password..."
                {...register("confirmPassword")}
                className={`h-12 pr-10 ${
                  errors.confirmPassword ? "border-red-300" : "border-gray-300"
                }`}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOffIcon className="h-4 w-4 text-gray-500" />
                ) : (
                  <EyeIcon className="h-4 w-4 text-gray-500" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <Button type="submit" size="xl" variant="auth">
            Reset Password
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

export default ResetPasswordPage;
