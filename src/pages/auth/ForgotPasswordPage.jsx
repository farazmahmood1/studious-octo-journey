import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgotPasswordSchema } from "@/validators/authSchemas";
import { useForgotPasswordMutation } from "@/redux/apis/authApi";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [forgotPassword] = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data) => {
    try {
      await forgotPassword(data).unwrap();
      setIsSuccess(true);
      // Navigate to email verification page after successful request
      navigate("/auth/verify-email", {
        state: {
          email: data.email,
          step: "forgot-password",
        },
      });
    } catch (error) {
      // Error handling is centralized in onQueryStarted
      console.error("Forgot password failed:", error);
    }
  };

  if (isSuccess) {
    return (
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <Mail className="w-8 h-8 text-green-600" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-gray-900">
              Check your email
            </h1>
            <p className="text-gray-600">
              We sent a password reset link to{" "}
              <span className="font-medium text-gray-900">
                {getValues("email")}
              </span>
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="text-center text-sm text-gray-600">
            <p>Didn't receive the email? Check your spam folder or</p>
            <button
              onClick={() => {
                setIsSuccess(false);
              }}
              className="hyperlink font-medium"
            >
              try another email address
            </button>
          </div>

          <Button asChild size="xl" variant="auth">
            <Link to="/auth/login">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Login
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-semibold text-gray-900">
          Forgot password?
        </h1>
        <p className="text-gray-600">
          Enter the email address you used when joined and we’ll send reset
          instructions to reset your password.
        </p>
      </div>

      <div className="space-y-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="email" className="font-medium">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              className={`h-12 ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <Button type="submit" size="xl" variant="auth">
            Send Reset Instructions
          </Button>
        </form>

        <div className="text-center text-sm font-light text-gray-600">
          Back to log in page?{" "}
          <Link
            to="/auth/login"
            className="inline-flex items-center font-bold hyperlink"
          >
            Back Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
