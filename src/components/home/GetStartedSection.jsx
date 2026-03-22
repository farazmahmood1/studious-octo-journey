import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const GetStartedSection = () => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver({}),
  });

  const watchRole = watch("role");
  const watchPatientsPerMonth = watch("patientsPerMonth");

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Contact form data:", data);

      // Handle successful submission
      alert("Thank you! We'll be in touch soon.");
    } catch (error) {
      console.error("Contact form error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const roles = [
    "Healthcare Administrator",
    "Practice Manager",
    "Chief Medical Officer",
    "IT Director",
    "Physician",
    "Nurse Manager",
    "Other",
  ];

  const patientVolumes = [
    "Less than 100",
    "100 - 500",
    "500 - 1,000",
    "1,000 - 5,000",
    "5,000 - 10,000",
    "More than 10,000",
  ];

  return (
    <div className="bg-white py-20 relative z-10">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="bg-[#EEF2FF] text-[#3B5FF9] px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider">
                Get Started Today
              </div>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-neutral-800">
              Ready to Close More Loops?
            </h2>
            <p className="text-brand-secondary text-lg max-w-2xl mx-auto">
              Join 2,000+ healthcare professionals who are already capturing
              more revenue and improving patient outcomes with LoopIQ.
            </p>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl border border-gray-100 p-8 md:p-12 shadow-lg">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="firstName"
                    className="text-gray-700 font-medium"
                  >
                    First Name *
                  </Label>
                  <Input
                    id="firstName"
                    placeholder="Your first name"
                    {...register("firstName")}
                    className={`h-12 ${
                      errors.firstName ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.firstName && (
                    <p className="text-sm text-red-500">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="lastName"
                    className="text-gray-700 font-medium"
                  >
                    Last Name *
                  </Label>
                  <Input
                    id="lastName"
                    placeholder="Your last name"
                    {...register("lastName")}
                    className={`h-12 ${
                      errors.lastName ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.lastName && (
                    <p className="text-sm text-red-500">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700 font-medium">
                    Work Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@company.com"
                    {...register("email")}
                    className={`h-12 ${
                      errors.email ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-gray-700 font-medium">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    {...register("phone")}
                    className={`h-12 ${
                      errors.phone ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-sm text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Company and Role */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="company"
                    className="text-gray-700 font-medium"
                  >
                    Company/Organization *
                  </Label>
                  <Input
                    id="company"
                    placeholder="Your healthcare organization"
                    {...register("company")}
                    className={`h-12 ${
                      errors.company ? "border-red-500" : "border-gray-300"
                    }`}
                  />
                  {errors.company && (
                    <p className="text-sm text-red-500">
                      {errors.company.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-700 font-medium">
                    Your Role *
                  </Label>
                  <Select
                    value={watchRole}
                    onValueChange={(value) => setValue("role", value)}
                  >
                    <SelectTrigger
                      className={`h-12 ${
                        errors.role ? "border-red-500" : "border-gray-300"
                      }`}
                    >
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.role && (
                    <p className="text-sm text-red-500">
                      {errors.role.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Patient Volume */}
              <div className="space-y-2">
                <Label className="text-gray-700 font-medium">
                  How many patients do you see per month? *
                </Label>
                <Select
                  value={watchPatientsPerMonth}
                  onValueChange={(value) => setValue("patientsPerMonth", value)}
                >
                  <SelectTrigger
                    className={`h-12 ${
                      errors.patientsPerMonth
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  >
                    <SelectValue placeholder="Select patient volume" />
                  </SelectTrigger>
                  <SelectContent>
                    {patientVolumes.map((volume) => (
                      <SelectItem key={volume} value={volume}>
                        {volume}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.patientsPerMonth && (
                  <p className="text-sm text-red-500">
                    {errors.patientsPerMonth.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="message" className="text-gray-700 font-medium">
                  Tell us about your biggest healthcare workflow challenge
                  (optional)
                </Label>
                <Textarea
                  id="message"
                  placeholder="Help us understand how LoopIQ can best serve your organization..."
                  rows={4}
                  {...register("message")}
                  className="border-gray-300"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  size="xl"
                  variant="auth"
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading ? "Submitting..." : "Get Your Demo"}
                </Button>
              </div>

              {/* Footer Text */}
              <div className="text-center pt-2">
                <p className="text-sm text-gray-500">
                  By submitting this form, you agree to our{" "}
                  <a href="#" className="hyperlink">
                    Privacy Policy
                  </a>{" "}
                  and{" "}
                  <a href="#" className="hyperlink">
                    Terms of Service
                  </a>
                  .
                  <br />
                  We'll contact you within 24 hours to schedule your
                  personalized demo.
                </p>
              </div>
            </form>
          </div>

          {/* Bottom Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center">
            <div>
              <div className="text-3xl font-bold text-brand-hyperlink mb-2">
                2k+
              </div>
              <div className="text-gray-600">Healthcare Professionals</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-hyperlink mb-2">
                140k+
              </div>
              <div className="text-gray-600">Connected Facilities</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-hyperlink mb-2">
                98%
              </div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetStartedSection;
