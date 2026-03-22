import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { registerSchema } from "@/validators/authSchemas";
import {
  useGoogleLoginMutation,
  useSignupMutation,
} from "@/redux/apis/authApi";
import toast from "react-hot-toast";
import GoogleSignIn from "@/components/auth/GoogleSignIn";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const navigate = useNavigate();
  const [signup] = useSignupMutation();
  const [googleLogin] = useGoogleLoginMutation();
  const [searchParams] = useSearchParams();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      terms: false,
      name: searchParams.get("name") || "",
      email: searchParams.get("email") || "",
    },
  });

  const watchTerms = watch("terms");

  const onSubmit = async (data) => {
    try {
      await signup(data).unwrap();

      // Navigate to email verification page after successful signup
      navigate("/auth/verify-email?step=register", {
        state: { email: data.email },
      });
    } catch (error) {
      // Error handling is centralized in onQueryStarted
      console.error("Registration failed:", error);
    }
  };

  const handleGoogleSuccess = async (credential) => {
    try {
      await googleLogin({ credential }).unwrap();
    } catch (error) {
      console.log("Google login failed: ", error);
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
        <h1 className="text-2xl font-semibold text-gray-900">
          Welcome to LoopIQ
        </h1>
        <p className="text-gray-600">Register now and start your adventure.</p>
      </div>

      <div className="space-y-6">
        {/* Social Registration Button */}
        <GoogleSignIn
          text="Login with Google"
          onSuccess={handleGoogleSuccess}
          onError={handleGoogleError}
        />
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-gray-50 px-3 text-gray-500">or</span>
          </div>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Your fullname..."
                {...register("name")}
                className={`h-12 ${
                  errors.name ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="username" className="font-medium">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="Your username..."
                {...register("username")}
                className={`h-12 ${
                  errors.username ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.username && (
                <p className="text-sm text-red-500">
                  {errors.username.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="font-medium">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Email..."
              {...register("email")}
              className={`h-12 ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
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

          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              checked={watchTerms || false}
              onCheckedChange={(checked) => setValue("terms", checked)}
              {...register("terms")}
              className={`border-neutral-400 rounded-sm data-[state=checked]:bg-brand-hyperlink data-[state=checked]:text-white
 ${errors.terms ? "border-red-500" : ""}`}
            />
            <Label
              htmlFor="terms"
              className="text-sm leading-none text-gray-600 cursor-pointer"
            >
              I agree to all the{" "}
              <button
                type="button"
                className="hyperlink underline hover:no-underline"
                onClick={() => setIsTermsModalOpen(true)}
              >
                Terms
              </button>{" "}
              &{" "}
              <button
                type="button"
                className="hyperlink underline hover:no-underline"
                onClick={() => setIsPrivacyModalOpen(true)}
              >
                Privacy Policy
              </button>
            </Label>
          </div>
          {errors.terms && (
            <p className="text-sm text-red-500">{errors.terms.message}</p>
          )}

          <Button type="submit" size="xl" variant="auth">
            Create account
          </Button>
        </form>

        <div className="text-center text-sm mt-6">
          <span className="text-gray-600">Already have an account? </span>
          <Link to="/auth/login" className="hyperlink">
            Log in
          </Link>
        </div>
      </div>

      {/* Terms Modal */}
      <Dialog open={isTermsModalOpen} onOpenChange={setIsTermsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Terms of Service</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 text-sm text-gray-700">
            <p>
              <strong>1. Acceptance of Terms</strong>
            </p>
            <p>
              By accessing and using LoopIQ, you accept and agree to be bound by
              the terms and provision of this agreement.
            </p>

            <p>
              <strong>2. Use License</strong>
            </p>
            <p>
              Permission is granted to temporarily download one copy of the
              materials on LoopIQ's website for personal, non-commercial
              transitory viewing only.
            </p>

            <p>
              <strong>3. Disclaimer</strong>
            </p>
            <p>
              The materials on LoopIQ's website are provided on an 'as is'
              basis. LoopIQ makes no warranties, expressed or implied, and
              hereby disclaims and negates all other warranties including
              without limitation, implied warranties or conditions of
              merchantability, fitness for a particular purpose, or
              non-infringement of intellectual property or other violation of
              rights.
            </p>

            <p>
              <strong>4. Limitations</strong>
            </p>
            <p>
              In no event shall LoopIQ or its suppliers be liable for any
              damages (including, without limitation, damages for loss of data
              or profit, or due to business interruption) arising out of the use
              or inability to use the materials on LoopIQ's website, even if
              LoopIQ or a LoopIQ authorized representative has been notified
              orally or in writing of the possibility of such damage.
            </p>

            <p>
              <strong>5. Accuracy of Materials</strong>
            </p>
            <p>
              The materials appearing on LoopIQ's website could include
              technical, typographical, or photographic errors. LoopIQ does not
              warrant that any of the materials on its website are accurate,
              complete, or current.
            </p>

            <p>
              <strong>6. Links</strong>
            </p>
            <p>
              LoopIQ has not reviewed all of the sites linked to its website and
              is not responsible for the contents of any such linked site.
            </p>

            <p>
              <strong>7. Modifications</strong>
            </p>
            <p>
              LoopIQ may revise these terms of service for its website at any
              time without notice. By using this website you are agreeing to be
              bound by the then current version of these terms of service.
            </p>

            <p>
              <strong>8. Governing Law</strong>
            </p>
            <p>
              These terms and conditions are governed by and construed in
              accordance with the laws of your jurisdiction and you irrevocably
              submit to the exclusive jurisdiction of the courts in that state
              or location.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Privacy Policy Modal */}
      <Dialog open={isPrivacyModalOpen} onOpenChange={setIsPrivacyModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Privacy Policy</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 text-sm text-gray-700">
            <p>
              <strong>1. Information We Collect</strong>
            </p>
            <p>
              We collect information you provide directly to us, such as when
              you create an account, use our services, or contact us for
              support. This may include your name, email address, username, and
              any other information you choose to provide.
            </p>

            <p>
              <strong>2. How We Use Your Information</strong>
            </p>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Provide, maintain, and improve our services</li>
              <li>Process transactions and send related information</li>
              <li>
                Send you technical notices, updates, security alerts, and
                support messages
              </li>
              <li>Respond to your comments, questions, and requests</li>
              <li>
                Communicate with you about products, services, offers, and
                events
              </li>
            </ul>

            <p>
              <strong>3. Information Sharing and Disclosure</strong>
            </p>
            <p>
              We do not sell, trade, or otherwise transfer your personal
              information to third parties without your consent, except as
              described in this policy. We may share your information in the
              following circumstances:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>
                With service providers who assist us in operating our website
                and conducting our business
              </li>
              <li>When required by law or to protect our rights and safety</li>
              <li>
                In connection with a business transfer, such as a merger or sale
                of assets
              </li>
            </ul>

            <p>
              <strong>4. Data Security</strong>
            </p>
            <p>
              We implement appropriate security measures to protect your
              personal information against unauthorized access, alteration,
              disclosure, or destruction. However, no method of transmission
              over the internet is 100% secure.
            </p>

            <p>
              <strong>5. Data Retention</strong>
            </p>
            <p>
              We retain your personal information for as long as necessary to
              provide our services and fulfill the purposes outlined in this
              privacy policy, unless a longer retention period is required by
              law.
            </p>

            <p>
              <strong>6. Your Rights</strong>
            </p>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Access, update, or delete your personal information</li>
              <li>
                Object to or restrict certain processing of your information
              </li>
              <li>Data portability</li>
              <li>Withdraw consent where applicable</li>
            </ul>

            <p>
              <strong>7. Cookies and Tracking Technologies</strong>
            </p>
            <p>
              We use cookies and similar tracking technologies to enhance your
              experience on our website. You can control cookie settings through
              your browser preferences.
            </p>

            <p>
              <strong>8. Changes to This Policy</strong>
            </p>
            <p>
              We may update this privacy policy from time to time. We will
              notify you of any changes by posting the new policy on this page
              and updating the "last updated" date.
            </p>

            <p>
              <strong>9. Contact Us</strong>
            </p>
            <p>
              If you have any questions about this privacy policy, please
              contact us at privacy@loopiq.com.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RegisterPage;
