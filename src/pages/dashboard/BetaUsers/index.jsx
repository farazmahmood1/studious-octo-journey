import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useDeleteBetaUserMutation,
  useGetAllBetaUsersQuery,
} from "@/redux/apis/authApi";
import {
  Calendar,
  MoreHorizontal,
  Mail,
  Trash2,
  Search,
  X,
} from "lucide-react";
import React from "react";
import { useDebounce } from "use-debounce";

// 🧭 Import custom pagination component here
import Pagination from "@/components/common/Pagination";
import toast from "react-hot-toast";
import { getLocalDateString } from "@/lib/utils";
import { CSVLink } from "react-csv";

const BetaUsers = () => {
  const todayLocal = getLocalDateString();

  const [startDate, setStartDate] = React.useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() - 1);
    return getLocalDateString(d);
  });

  const [endDate, setEndDate] = React.useState(todayLocal);

  const [search, setSearch] = React.useState("");
  const [debouncedSearch] = useDebounce(search, 500);
  const [type, setType] = React.useState("");
  const [isActive, setIsActive] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [size, _setSize] = React.useState(10);

  const { data, isLoading, refetch } = useGetAllBetaUsersQuery({
    search: debouncedSearch || undefined,
    type: type || undefined,
    is_active: isActive !== "" ? isActive : undefined,
    created_from: startDate,
    created_to: endDate,
    page,
    size,
  });

  const [deleteDialog, setDeleteDialog] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState(null);
  const [deleteBetaUser] = useDeleteBetaUserMutation();

  const handleDelete = async () => {
    try {
      await deleteBetaUser(selectedId);
      setDeleteDialog(false);
      refetch();
      toast.success("User deleted Successfully");
    } catch (error) {
      console.log("Something went wrong", error);
      toast.error("Something went wrong");
    }
  };

  const hasActiveFilters = search || type || isActive !== "";

  const handleResetFilters = () => {
    setSearch("");
    setType("");
    setIsActive("");
    setPage(1);
  };

  const totalItems =
    data?.meta?.total || data?.total || data?.data?.length || 0;
  const totalPages = Math.ceil(totalItems / size);

  const csvHeaders = [
    { label: "Email", key: "email" },
    { label: "Type", key: "type" },
    { label: "Status", key: "status" },
    { label: "Joined At", key: "created_at" },
  ];
  const csvData =
    data?.data?.map((user) => ({
      email: user.email,
      type: user.type || "N/A",
      status: user.is_active ? "Active" : "Inactive",
      created_at: new Date(user.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
    })) || [];

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Beta Users</h1>
        <p className="text-gray-500 mt-1">
          Manage and monitor your beta testing community
        </p>
      </div>

      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-gray-50 border-gray-200 focus:bg-white"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex md:items-center max-sm:flex-col md:gap-2 justify-between">
          {/* Type Filter */}
          <div className="flex gap-2">
            <Select
              value={type || "all"}
              onValueChange={(val) => setType(val === "all" ? "" : val)}
            >
              <SelectTrigger className="bg-gray-50 border-gray-200">
                <SelectValue placeholder="User Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="early_access">Early Access</SelectItem>
              </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select
              value={isActive || "all"}
              onValueChange={(val) => setIsActive(val === "all" ? "" : val)}
            >
              <SelectTrigger className="bg-gray-50 border-gray-200">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="true">Active</SelectItem>
                <SelectItem value="false">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex md:flex-row flex-col gap-2 items-end">
            {/* Date Range */}
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="bg-gray-50 border-gray-200 w-56 text-gray-700 hover:bg-gray-100 max-sm:mt-4"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  <span className="text-sm">
                    {startDate} - {endDate}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-56 p-4" align="start">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-700 block mb-2">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      max={todayLocal}
                      onChange={(e) => {
                        const chosen = e.target.value;
                        setStartDate(chosen > todayLocal ? todayLocal : chosen);
                        if (endDate < chosen) {
                          setEndDate(chosen);
                        }
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 block mb-2">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      min={startDate}
                      max={todayLocal}
                      onChange={(e) => {
                        const chosen = e.target.value;
                        if (chosen < startDate) {
                          setEndDate(startDate);
                        } else {
                          setEndDate(chosen);
                        }
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </PopoverContent>
            </Popover>
            <CSVLink
              data={csvData}
              headers={csvHeaders}
              filename="beta_users.csv"
              className="w-[132px] px-4 py-1.5 border-2 border-brand-hyperlink text-black text-sm rounded-md hover:text-brand-hyperlink  transition"
            >
              Download CSV
            </CSVLink>
          </div>

          {/* Reset Filters */}
        </div>
        {hasActiveFilters && (
          <Button
            variant="outline"
            onClick={handleResetFilters}
            // className="text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            <X className="h-4 w-4 mr-2" />
            Clear Filters
          </Button>
        )}
      </div>

      {/* Table Section */}
      {isLoading ? (
        <div className="bg-white rounded-lg border border-gray-200 h-64 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-3"></div>
            <p className="text-gray-500">Loading beta users...</p>
          </div>
        </div>
      ) : data?.data?.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 py-16 text-center">
          <Mail className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No beta users found</p>
          <p className="text-gray-400 text-sm mt-1">
            Try adjusting your filters or search criteria
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="h-14">
              <TableRow className="border-b border-gray-200 bg-brand-hyperlink hover:bg-brand-hyperlink">
                <TableHead className="font-semibold text-white">
                  Email
                </TableHead>
                <TableHead className="font-semibold text-white pl-10">
                  Type
                </TableHead>
                <TableHead className="font-semibold text-white pl-4">
                  Status
                </TableHead>
                <TableHead className="font-semibold text-white">
                  Created
                </TableHead>
                <TableHead className="font-semibold text-white text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.data.map((user) => (
                <TableRow
                  key={user.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <TableCell className="font-medium text-gray-900">
                    {user.email}
                  </TableCell>
                  <TableCell>
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full">
                      {user.type || "N/A"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`px-3 py-1 text-sm font-medium rounded-full ${
                        user.is_active
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {user.is_active ? "Active" : "Inactive"}
                    </span>
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {new Date(user.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-gray-100"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedId(user.id);
                            setDeleteDialog(true);
                          }}
                          className="text-red-600  cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          itemsPerPage={size}
          totalItems={totalItems}
        />
      )}

      <Dialog open={deleteDialog} onOpenChange={setDeleteDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-red-600">Delete User</DialogTitle>
          </DialogHeader>
          <p className="text-gray-600">
            Are you sure you want to delete this beta user? This action cannot
            be undone.
          </p>
          <DialogFooter className="mt-6">
            <Button
              variant="outline"
              className="cursor-pointer"
              onClick={() => setDeleteDialog(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-700 cursor-pointer"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BetaUsers;
