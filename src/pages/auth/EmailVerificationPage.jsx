import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import {
  useVerifyEmailMutation,
  useResendCodeMutation,
} from "@/redux/apis/authApi";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const EmailVerificationPage = () => {
  const [code, setCode] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const [verifyEmail] = useVerifyEmailMutation();
  const [resendCode] = useResendCodeMutation();

  // Get email from navigation state
  const email = location.state?.email;
  const step = location.state?.step || "register";

  const handleVerifyCode = async (e) => {
    e.preventDefault();
    if (!code || code.length !== 6) {
      return; // RTK Query will handle validation errors globally
    }

    try {
      if (step === "register") {
        // For registration, verify email directly
        await verifyEmail(code).unwrap();
        navigate("/auth/login");
      } else if (step === "forgot-password") {
        // For forgot password, don't verify email yet - pass code to reset password page
        navigate("/auth/reset-password", {
          state: {
            code: code,
            email: email,
          },
        });
      }
    } catch (error) {
      console.error("Verification failed:", error);
    }
  };

  const handleResendCode = async () => {
    if (!email) {
      console.error("No email available for resend");
      return;
    }

    try {
      // Determine if this is for password reset or email verification
      const isResetPassword = step === "forgot-password";

      await resendCode({
        email: email,
        is_reset_password: isResetPassword,
      }).unwrap();

      // Success is handled globally via onCacheEntryAdded
    } catch (error) {
      // Error is handled globally via onQueryStarted
      console.error("Resend failed:", error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="text-center space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          <img
            src="/images/email-confirmation.png" // replace with your image path
            alt="Confirmation Icon"
            className="w-20 h-20 object-contain"
          />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-gray-900">
            Almost There!
          </h1>
          <p className="text-gray-600">
            Check your email inbox and confirm your account
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Verification Form */}
        <form onSubmit={handleVerifyCode} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="code" className="text-gray-700 font-medium sr-only">
              Verification Code
            </Label>
            <div className="flex justify-center">
              <InputOTP
                maxLength={6}
                value={code}
                onChange={(value) => setCode(value)}
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} className={""} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
          </div>

          <Button
            type="submit"
            size="xl"
            variant="auth"
            disabled={!code.trim()}
          >
            Verify Account
          </Button>
        </form>

        <div className="flex items-center justify-center gap-1">
          <div className="text-sm text-gray-600">
            <p>Didn't receive any mail?</p>
          </div>
          <button
            onClick={handleResendCode}
            className="hyperlink text-sm font-medium hover:underline"
          >
            Resend Code
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailVerificationPage;
