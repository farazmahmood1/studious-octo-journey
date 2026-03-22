import { useIsAgentUser } from "@/lib/utils";
import { ChevronRight, Plus, UserRound, X } from "lucide-react";
import { useState, useMemo } from "react";
import Pagination from "@/components/common/Pagination";
import {
  useGetTeamsQuery,
  useCreateTeamMutation,
  useUploadTeamImageMutation,
} from "@/redux/apis/teamsApi";
import Spinner from "@/components/common/Spinner";

const Team = () => {
  const isAgent = useIsAgentUser();

  // Form state for creating team member
  const [formData, setFormData] = useState({
    name: "",
    role: "agent",
    email: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Build query params for teams API
  const queryParams = useMemo(
    () => ({
      page: currentPage,
      size: itemsPerPage,
    }),
    [currentPage, itemsPerPage]
  );

  // Fetch teams from API
  const { data: teamsRes } = useGetTeamsQuery(queryParams);

  // Create team mutation
  const [createTeam, { isLoading: createLoading }] = useCreateTeamMutation();

  // Upload image mutation
  const [uploadImage, { isLoading: uploadLoading }] =
    useUploadTeamImageMutation();

  // Transform API data to match component format
  const AllTeamMember = useMemo(() => {
    if (!teamsRes?.data) return [];
    return teamsRes.data.map((member) => ({
      id: member.id,
      image: member.img_url,
      userName: member.name,
      role: member.role,
      loopManaged: member.loop_managed?.toString() || "0",
      closureRate: `${member.closure_rate || 0}%`,
      revenueYTD: `$${member.revenue?.toLocaleString() || "0"}`,
      isActive: member.is_active,
    }));
  }, [teamsRes?.data]);

  // Pagination logic - prefer server pagination when available
  const totalPages =
    teamsRes?.pagination?.pages ||
    Math.ceil(AllTeamMember.length / itemsPerPage);
  const paginatedTeamMembers = useMemo(() => {
    if (teamsRes?.data) return AllTeamMember; // server already returned the current page
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return AllTeamMember.slice(startIndex, endIndex);
  }, [AllTeamMember, currentPage, itemsPerPage, teamsRes?.data]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle form submission
  const handleCreateTeam = async (e) => {
    e.preventDefault();
    try {
      let imageUrl = "";

      // Upload image if selected
      if (selectedFile) {
        const uploadResult = await uploadImage(selectedFile).unwrap();
        imageUrl = uploadResult.image_url; // Extract the URL string from response
      }

      // Create team member with the uploaded image URL
      await createTeam({
        ...formData,
        img_url: imageUrl,
      }).unwrap();

      // Reset form
      setFormData({ name: "", role: "agent", email: "" });
      setSelectedFile(null);
      setImagePreview(null);
      setIsOpenInviteForm(false);
    } catch (error) {
      console.error("Failed to create team member:", error);
    }
  };

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  const [isOpenInviteForm, setIsOpenInviteForm] = useState(false);

  // Current team stats (keeping as static for now, could be made dynamic later)
  const currentTeam = [
    {
      title: "Team Closure",
      amount: "80.6%",
      desc: "vs baseline 60%",
    },
    {
      title: "Annualized Revenue",
      amount: "$150,333",
      desc: "Auto-updates as staff are added/removed",
    },
    {
      title: "Members",
      amount: teamsRes?.pagination?.total?.toString() || "0",
      desc: "Live roster",
    },
  ];

  return (
    <div>
      {/* Team header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between py-2 ">
        <div>
          <h1 className="font-semibold text-brand-text-primary text-2xl">
            Team
          </h1>
          <div className="flex items-center gap-1 mt-2">
            <p className="font-medium text-brand-hyperlink text-sm">
              Company Settings
            </p>
            <ChevronRight className="w-4 h-4 text-brand-text-muted" />
            <p className="font-medium text-brand-text-muted text-sm">
              Team Member
            </p>
          </div>
        </div>
        <div>
          <button
            onClick={() => setIsOpenInviteForm(true)}
            className="px-5 py-3 mt-2 md:mt-0 text-white bg-brand-hyperlink rounded-[10px] flex items-center gap-2 "
          >
            <Plus className="w-6 h-6" />
            <span className="font-medium">Invite New Team Member</span>
          </button>
        </div>
      </div>

      {/* Invite Form */}
      {isOpenInviteForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-xl relative">
            <button
              onClick={() => setIsOpenInviteForm(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-2xl font-semibold mb-6 text-brand-text-primary">
              Add Team Members
            </h2>

            <form onSubmit={handleCreateTeam} className="flex flex-col gap-5">
              <div className="flex flex-col  gap-2">
                <h1 className="font-medium text-brand-text-muted">
                  Profile Image
                </h1>
                <div className="flex gap-4 items-center">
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
                      className="text-sm text-brand-text-muted file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-brand-hyperlink file:text-white hover:file:bg-brand-hyperlink/90"
                    />
                    <p className="text-xs text-brand-text-muted">
                      Supported: JPG, JPEG, PNG, GIF (Max: 5MB)
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h1 className="text-brand-text-muted font-medium mb-2">
                  Name{" "}
                  <span className="text-xs text-muted-foreground">
                    (Use only letter number and digits are not supported)
                  </span>
                </h1>
                <input
                  type="text"
                  placeholder="Type name here..."
                  value={formData.name}
                  onChange={(e) => {
                    const value = e.target.value;
                    const nameRegex = /^[A-Za-z\s]*$/; // only letters + spaces
                    if (nameRegex.test(value)) {
                      handleInputChange("name", value);
                    }
                  }}
                  className="border border-brand-text-muted p-3 rounded-lg w-full text-brand-text-primary focus:outline-none focus:ring-2 focus:ring-brand-hyperlink"
                  required
                />
              </div>

              {/* <div>
                <h1 className="text-brand-text-muted font-medium mb-2">Role</h1>
                <select
                  value={formData.role}
                  onChange={(e) => handleInputChange("role", e.target.value)}
                  className="border border-brand-text-muted p-3 rounded-lg w-full text-brand-text-primary focus:outline-none focus:ring-2 focus:ring-brand-hyperlink"
                >
                  <option value="agent">Agent</option>
                  <option value="admin">Admin</option>
                </select>
              </div> */}

              <div>
                <h1 className="text-brand-text-muted font-medium mb-2">
                  Email
                </h1>
                <input
                  type="email"
                  placeholder="Type email here..."
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="border border-brand-text-muted p-3 rounded-lg w-full text-brand-text-primary focus:outline-none focus:ring-2 focus:ring-brand-hyperlink"
                  required
                />
              </div>

              <div className="flex justify-between gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setIsOpenInviteForm(false)}
                  className="px-5 py-2 rounded-lg border-1 border-brand-text-muted text-brand-text-muted font-semibold"
                  disabled={createLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createLoading || uploadLoading}
                  className="px-5 py-2 rounded-lg bg-brand-hyperlink text-white font-semibold disabled:opacity-50"
                >
                  {createLoading || uploadLoading
                    ? "Creating..."
                    : "Send Invite"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Current team */}
      {!isAgent ? (
        <div className="bg-white p-5 mt-3 rounded-[12px] relative">
          <h1 className="text-2xl font-bold mb-2 text-brand-text-primary">
            Your current team
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
            {currentTeam.map((data, index) => (
              <div
                key={index}
                className="flex flex-col gap-5 pl-6 items-start rounded-xl p-4 bg-brand-hyperlink-bg/55 border border-brand-hyperlink"
              >
                <h2 className="text-xl font-semibold text-brand-text-primary">
                  {data.title}
                </h2>
                <h1 className="text-4xl font-bold text-brand-hyperlink">
                  {data.amount}
                </h1>
                <p className="text-md text-brand-text-primary font-medium">
                  {data.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* All team members */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mt-5">
        {paginatedTeamMembers.map((info, index) => (
          <div
            key={index}
            className="flex flex-col bg-white rounded-xl p-4 border border-brand-hyperlink"
          >
            <div className="items-center flex flex-col gap-2">
              {info.image ? (
                <img
                  src={info.image}
                  alt={info.userName}
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <UserRound className="w-24 h-24 bg-brand-hyperlink/10 rounded-full text-brand-hyperlink" />
              )}
              <h1 className="text-base font-semibold text-brand-text-primary py-2">
                {info.userName}
              </h1>
            </div>
            <hr className="border-t border-dashed border-gray-300 mt-3" />
            <div className="flex flex-col gap-4">
              <div className="flex justify-between pt-4">
                <span className="text-brand-text-muted font-medium">Role</span>
                <span className="text-brand-text-primary font-medium">
                  {info.role}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-text-muted font-medium">
                  Loop Managed
                </span>
                <span className="text-brand-text-primary font-medium">
                  {info.loopManaged}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-text-muted font-medium">
                  Closure Rate
                </span>
                <span className="text-brand-text-primary font-medium">
                  {info.closureRate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-text-muted font-medium">
                  Revenue YTD
                </span>
                <span className="text-brand-text-primary font-medium">
                  {info.revenueYTD}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-text-muted font-medium">
                  Status
                </span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    info.isActive
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {info.isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          itemsPerPage={itemsPerPage}
          totalItems={teamsRes?.pagination?.total || AllTeamMember.length}
        />
      )}
    </div>
  );
};

export default Team;
