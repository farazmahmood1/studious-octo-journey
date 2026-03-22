import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useUpdatePasswordMutation,
  useUpdateProfileMutation,
} from "@/redux/apis/authApi";
import {
  updatePasswordSchema,
  updateProfileSchema,
} from "@/validators/authSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { BadgeAlert, BadgeCheck, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import NotificationsManager from "@/components/notifications/NotificationsManager";

const ProfileSetting = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [_selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };
  // RTK Query hooks
  const { userData: userProfile } = useSelector((state) => state.auth);
  const [updateProfile] = useUpdateProfileMutation();
  const [updatePassword] = useUpdatePasswordMutation();
  console.log(userProfile);
  // Profile form
  const profileForm = useForm({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: userProfile?.name || "",
      phone: userProfile?.phone || "",
      address: userProfile?.address || "",
      city: userProfile?.city || "",
      state: userProfile?.state || "",
      // avatar: userProfile?.avatar|| ""
    },
  });

  // Password form
  const passwordForm = useForm({
    resolver: zodResolver(updatePasswordSchema),
    defaultValues: {
      current_password: "",
      new_password: "",
      confirmPassword: "",
    },
  });

  // Handle profile update
  const handleProfileUpdate = async (data) => {
    console.log("international data", data);
    try {
      await updateProfile(data).unwrap();
      // Success is handled globally via onCacheEntryAdded
    } catch (error) {
      // Error is handled globally via onQueryStarted
      console.error("Profile update failed:", error);
    }
  };

  // Handle password update
  const handlePasswordUpdate = async (data) => {
    try {
      const { confirmPassword, ...passwordData } = data;
      console.log(confirmPassword);
      await updatePassword(passwordData).unwrap();
      passwordForm.reset();
      // Success is handled globally via onCacheEntryAdded
    } catch (error) {
      // Error is handled globally via onQueryStarted
      console.error("Password update failed:", error);
    }
  };

  // Update form values when user profile loads
  useEffect(() => {
    if (userProfile) {
      profileForm.reset({
        name: userProfile.name || "",
        phone: userProfile.phone || "",
        address: userProfile.address || "",
        city: userProfile.city || "",
        state: userProfile.state || "",
        password: "",
      });
    }
  }, [userProfile, profileForm]);
  console.log(userProfile);
  return (
    <div className="">
      {/* main heading */}
      <div>
        <h1 className="text-brand-text-primary font-semibold text-2xl">
          Settings
        </h1>
      </div>

      {/* profileTabs */}
      <div>
        <div className="border-b mb-6 flex flex-wrap gap-6 sm:gap-10 border-gray-300 font-medium mt-6 w-full md:w-[70%]">
          {[
            { id: "profile", label: "My Profile" },
            { id: "login", label: "Login Details" },
            // { id: "notifications", label: "Notifications" },
            ...(userProfile?.role === "admin"
              ? [{ id: "notifications", label: "Notifications" }]
              : []),
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-2 text-sm font-medium ${
                activeTab === tab.id
                  ? "border-b-2 border-brand-hyperlink text-brand-hyperlink"
                  : "text-brand-text-muted"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* profile */}
        {activeTab === "profile" && (
          <div>
            <div className="bg-white p-6 md:p-9">
              <h1 className="text-brand-text-primary text-lg font-semibold mb-1">
                Login Information
              </h1>
              <p className="text-brand-text-secondary font-normal">
                This is login information that you can update anytime.
              </p>
              <hr className="border border-gray-300 mt-5 mb-1" />

              {/* update email */}
              <div className="pt-5">
                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                  <div className="flex-1">
                    <h1 className="text-brand-text-primary text-lg font-semibold mb-1">
                      Update Email
                    </h1>
                    <p className="text-brand-text-secondary font-normal">
                      Update your email address to make sure it is safe
                    </p>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h1 className="text-brand-text-primary font-medium break-all">
                        {userProfile?.email}
                      </h1>
                      <BadgeCheck className="text-green-500 w-5 h-5" />
                    </div>
                    <p className="text-brand-text-muted font-normal">
                      Your email address is verified.
                    </p>
                    {/* <div className="flex flex-col mt-5 gap-1">
                      <h3 className="text-brand-text-tertiary">
                        New Email <span className="text-red-500">*</span>
                      </h3>
                      <input
                        type="text"
                        className="w-full md:w-[65%] border p-2 border-gray-300 rounded-lg focus:outline-none focus:ring-0"
                        placeholder="Enter email address"
                      />
                      <div>
                        <button className="mt-4 w-full sm:w-auto bg-brand-hyperlink font-bold px-6 py-3 text-white rounded-lg">
                          Update Email
                        </button>
                      </div>
                    </div> */}
                  </div>
                </div>
                <hr className="border border-gray-300 mt-5 mb-1" />
              </div>
              <div className="pt-5">
                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                  <div className="flex-1">
                    <h1 className="text-brand-text-primary text-lg font-semibold mb-1">
                      New Password
                    </h1>
                    <p className="text-brand-text-secondary font-normal">
                      Manage your password to make sure it is safe
                    </p>
                  </div>

                  {userProfile.oauth ? (
                    <h1 className="text-brand-text-secondary flex-1">
                      You have logged in using a third party,
                      <br /> Password update is not available.
                    </h1>
                  ) : (
                    <div className="flex-1">
                      {/* old */}
                      <div>
                        <h3 className="text-brand-text-tertiary">
                          Old Password
                        </h3>
                        <input
                          {...passwordForm.register("current_password")}
                          type="password"
                          className="w-full md:w-[65%] border p-2 border-gray-300 rounded-lg my-1 focus:outline-none focus:ring-0"
                          placeholder="Enter current password"
                        />
                        {passwordForm.formState.errors.current_password && (
                          <p className="text-red-500 text-sm">
                            {
                              passwordForm.formState.errors.current_password
                                .message
                            }
                          </p>
                        )}
                        <p className="text-brand-text-muted">
                          Minimum 8 characters
                        </p>
                      </div>
                      {/* new */}
                      <div className="mt-6">
                        <h3 className="text-brand-text-tertiary">
                          New Password
                        </h3>
                        <input
                          {...passwordForm.register("new_password")}
                          type="password"
                          className="w-full md:w-[65%] border p-2 border-gray-300 rounded-lg my-1 focus:outline-none focus:ring-0"
                          placeholder="Enter new password"
                        />
                        {passwordForm.formState.errors.new_password && (
                          <p className="text-red-500 text-sm">
                            {passwordForm.formState.errors.new_password.message}
                          </p>
                        )}
                        <p className="text-brand-text-muted">
                          Minimum 8 characters
                        </p>

                        {/* confirm password */}
                        <div className="mt-4">
                          <h3 className="text-brand-text-tertiary">
                            Confirm New Password
                          </h3>
                          <input
                            {...passwordForm.register("confirmPassword")}
                            type="password"
                            className="w-full md:w-[65%] border p-2 border-gray-300 rounded-lg my-1 focus:outline-none focus:ring-0"
                            placeholder="Confirm new password"
                          />
                          {passwordForm.formState.errors.confirmPassword && (
                            <p className="text-red-500 text-sm">
                              {
                                passwordForm.formState.errors.confirmPassword
                                  .message
                              }
                            </p>
                          )}
                        </div>

                        <div>
                          <button
                            onClick={passwordForm.handleSubmit(
                              handlePasswordUpdate
                            )}
                            className="mt-4 w-full sm:w-auto bg-brand-hyperlink font-bold px-6 py-3 text-white rounded-lg"
                          >
                            Change Password
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                {/* <hr className="border border-gray-300 mt-5" /> */}
              </div>

              {/* close account */}
              {/* <div className="pt-3 flex justify-end items-center gap-2">
                <h1 className="text-red-500 font-semibold">Close Account</h1>
                <BadgeAlert className="text-red-500 w-5 h-5" />
              </div> */}
            </div>
          </div>
        )}

        {/* login details */}
        {activeTab === "login" && (
          <div>
            <div className="bg-white p-6 md:p-9">
              <h1 className="text-brand-text-primary text-lg font-semibold mb-1">
                Basic Information
              </h1>
              <p className="text-brand-text-secondary font-normal">
                This is login information that you can update anytime.
              </p>
              <hr className="border border-gray-300 mt-5 mb-1" />

              <div className="pt-5 w-full">
                <div className="flex flex-col md:flex-row gap-6 md:gap-10 w-full">
                  <div className="flex-[0.3]">
                    <h1 className="text-brand-text-primary text-lg font-semibold mb-1">
                      Personal Details
                    </h1>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col gap-7 md:w-2/3">
                      <div className="flex flex-col gap-2">
                        <h1 className="font-medium text-brand-text-muted">
                          Profile Image
                        </h1>
                        <div className="flex gap-4 items-center w-[400px]">
                          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-brand-hyperlink-bg overflow-hidden">
                            {imagePreview ? (
                              <img
                                src={imagePreview}
                                alt="Preview"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <UserRound className="w-10 h-10 text-brand-hyperlink" />
                            )}
                          </div>
                          <div className="flex flex-col gap-2">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="text-sm text-brand-text-muted sm:file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-brand-hyperlink file:text-white hover:file:bg-brand-hyperlink/90"
                            />
                            <p className="text-xs text-brand-text-muted max-md:w-52">
                              Supported: JPG, JPEG, PNG, GIF (Max: 5MB)
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h2 className="mb-1 text-sm font-medium text-brand-text-muted">
                          Full Name <span className="text-red-500">*</span>
                        </h2>
                        <input
                          {...profileForm.register("name")}
                          type="text"
                          placeholder="Enter Name"
                          className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-0 bg-white text-brand-text-secondary"
                        />
                        {profileForm.formState.errors.name && (
                          <p className="text-red-500 text-sm">
                            {profileForm.formState.errors.name.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <h2 className="mb-1 text-sm font-medium text-brand-text-muted">
                            Phone Number
                          </h2>
                          <input
                            {...profileForm.register("phone")}
                            type="text"
                            placeholder="Phone"
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-0 bg-white text-brand-text-secondary"
                          />
                          {profileForm.formState.errors.phone && (
                            <p className="text-red-500 text-sm">
                              {profileForm.formState.errors.phone.message}
                            </p>
                          )}
                        </div>
                        <div className="flex-1">
                          <h2 className="mb-1 text-sm font-medium text-brand-text-muted">
                            Email <span className="text-red-500">*</span>
                          </h2>
                          <input
                            value={userProfile?.email || ""}
                            type="email"
                            placeholder="Email..."
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-0 bg-gray-100 text-brand-text-secondary"
                            disabled
                          />
                          <p className="text-brand-text-muted text-xs mt-1">
                            Email cannot be changed from this form
                          </p>
                        </div>
                      </div>

                      {/* Address */}
                      <div className="">
                        <h2 className="mb-1 text-sm font-medium text-brand-text-muted">
                          Address
                        </h2>
                        <input
                          {...profileForm.register("address")}
                          type="text"
                          placeholder="Address"
                          className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-0 bg-white text-brand-text-secondary"
                        />
                        {profileForm.formState.errors.address && (
                          <p className="text-red-500 text-sm">
                            {profileForm.formState.errors.address.message}
                          </p>
                        )}
                      </div>

                      {/* Two side-by-side selectors */}
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <h2 className="mb-1 text-sm font-medium text-brand-text-muted">
                            State
                          </h2>
                          <input
                            {...profileForm.register("state")}
                            type="text"
                            placeholder="State"
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-0 bg-white text-brand-text-secondary"
                          />
                          {profileForm.formState.errors.state && (
                            <p className="text-red-500 text-sm">
                              {profileForm.formState.errors.state.message}
                            </p>
                          )}
                        </div>
                        <div className="flex-1">
                          <h2 className="mb-1 text-sm font-medium text-brand-text-muted">
                            City
                          </h2>
                          <input
                            {...profileForm.register("city")}
                            type="text"
                            placeholder="City"
                            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-0 bg-white text-brand-text-secondary"
                          />
                          {profileForm.formState.errors.city && (
                            <p className="text-red-500 text-sm">
                              {profileForm.formState.errors.city.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <hr className="border border-gray-300 mt-7 mb-3 md:ml-40" />
              </div>

              <div className="pt-3 flex justify-end items-center gap-2">
                <button
                  onClick={profileForm.handleSubmit(handleProfileUpdate)}
                  className="w-full sm:w-auto bg-brand-hyperlink font-bold px-6 py-3 text-white rounded-lg"
                >
                  Save Profile
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notifications Management Tab - Admin Only */}
        {activeTab === "notifications" && userProfile?.role === "admin" && (
          <div>
            <div className="bg-white p-6 md:p-9">
              <NotificationsManager />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileSetting;
