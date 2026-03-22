import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Bell,
  Plus,
  Edit3,
  Trash2,
  AlertTriangle,
  CheckCircle,
  Info,
  XCircle,
} from "lucide-react";

// Components
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// API Hooks
import {
  useGetNotificationsQuery,
  useCreateNotificationMutation,
  useUpdateNotificationMutation,
  useDeleteNotificationMutation,
} from "@/redux/apis/notificationsApi";

// Notification schema
const notificationSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(255, "Title must be less than 255 characters"),
  message: z
    .string()
    .min(1, "Message is required")
    .max(5000, "Message must be less than 5000 characters"),
  type: z.enum(["info", "warning", "success", "error"], {
    required_error: "Please select a notification type",
  }),
});

// Notification type icons and colors
const notificationTypeConfig = {
  info: {
    icon: Info,
    color: "text-blue-500",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-yellow-500",
    bg: "bg-yellow-50",
    border: "border-yellow-200",
  },
  success: {
    icon: CheckCircle,
    color: "text-green-500",
    bg: "bg-green-50",
    border: "border-green-200",
  },
  error: {
    icon: XCircle,
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-200",
  },
};

const NotificationsManager = () => {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingNotification, setEditingNotification] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // API Hooks
  const { data: notificationsData, isLoading: isLoadingNotifications } =
    useGetNotificationsQuery({
      page: currentPage,
      limit: 10,
      show_read: true,
    });

  const [createNotification] = useCreateNotificationMutation();
  const [updateNotification] = useUpdateNotificationMutation();
  const [deleteNotification] = useDeleteNotificationMutation();

  // Forms
  const createForm = useForm({
    resolver: zodResolver(notificationSchema),
    defaultValues: {
      title: "",
      message: "",
      type: "info",
    },
  });

  const editForm = useForm({
    resolver: zodResolver(notificationSchema),
    defaultValues: {
      title: "",
      message: "",
      type: "info",
    },
  });

  // Handle create notification
  const handleCreateNotification = async (data) => {
    try {
      await createNotification(data).unwrap();
      createForm.reset();
      setIsCreateDialogOpen(false);
    } catch (error) {
      console.error("Create notification error:", error);
    }
  };

  // Handle edit notification
  const handleEditNotification = async (data) => {
    try {
      await updateNotification({
        id: editingNotification.id,
        ...data,
      }).unwrap();
      editForm.reset();
      setIsEditDialogOpen(false);
      setEditingNotification(null);
    } catch (error) {
      console.error("Update notification error:", error);
    }
  };

  // Handle delete notification
  const handleDeleteNotification = async (id) => {
    if (window.confirm("Are you sure you want to delete this notification?")) {
      try {
        await deleteNotification(id).unwrap();
      } catch (error) {
        console.error("Delete notification error:", error);
      }
    }
  };

  // Open edit dialog
  const openEditDialog = (notification) => {
    setEditingNotification(notification);
    editForm.reset({
      title: notification.title,
      message: notification.message,
      type: notification.type,
    });
    setIsEditDialogOpen(true);
  };

  const notifications = notificationsData?.data || [];
  const pagination = notificationsData?.pagination || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-brand-text-primary">
            Notifications Management
          </h2>
          <p className="text-brand-text-secondary">
            Create and manage system notifications for all users
          </p>
        </div>

        {/* Create Notification Button */}
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-brand-hyperlink hover:bg-brand-hyperlink/90">
              <Plus className="w-4 h-4 mr-2" />
              Create Notification
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Create New Notification</DialogTitle>
            </DialogHeader>
            <form
              onSubmit={createForm.handleSubmit(handleCreateNotification)}
              className="space-y-4"
            >
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  {...createForm.register("title")}
                  placeholder="Enter notification title"
                />
                {createForm.formState.errors.title && (
                  <p className="text-red-500 text-sm mt-1">
                    {createForm.formState.errors.title.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  {...createForm.register("message")}
                  placeholder="Enter notification message"
                  rows={4}
                />
                {createForm.formState.errors.message && (
                  <p className="text-red-500 text-sm mt-1">
                    {createForm.formState.errors.message.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="type">Type</Label>
                <Select
                  value={createForm.watch("type")}
                  onValueChange={(value) => createForm.setValue("type", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select notification type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="info">Info</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="error">Error</SelectItem>
                  </SelectContent>
                </Select>
                {createForm.formState.errors.type && (
                  <p className="text-red-500 text-sm mt-1">
                    {createForm.formState.errors.type.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsCreateDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-brand-hyperlink hover:bg-brand-hyperlink/90"
                >
                  Create Notification
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {isLoadingNotifications ? (
          <div className="text-center py-8">
            <p>Loading notifications...</p>
          </div>
        ) : notifications.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <Bell className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">No notifications found</p>
              <p className="text-sm text-gray-400">
                Create your first notification to get started
              </p>
            </CardContent>
          </Card>
        ) : (
          notifications.map((notification) => {
            const config = notificationTypeConfig[notification.type];
            const Icon = config.icon;

            return (
              <Card
                key={notification.id}
                className={`border-l-4 ${config.border}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className={`p-2 rounded-full ${config.bg}`}>
                        <Icon className={`w-4 h-4 ${config.color}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-brand-text-primary">
                          {notification.title}
                        </h3>
                        <p className="text-brand-text-secondary mt-1 text-sm">
                          {notification.message}
                        </p>
                        <div className="flex items-center space-x-4 mt-2 text-xs text-brand-text-muted">
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.bg} ${config.color}`}
                          >
                            {notification.type}
                          </span>
                          <span>
                            Created:{" "}
                            {new Date(
                              notification.created_at
                            ).toLocaleDateString()}
                          </span>
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              notification.is_active
                                ? "bg-green-50 text-green-700"
                                : "bg-gray-50 text-gray-700"
                            }`}
                          >
                            {notification.is_active ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditDialog(notification)}
                      >
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          handleDeleteNotification(notification.id)
                        }
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Pagination */}
      {pagination.total_pages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-brand-text-muted">
            Showing {notifications.length} of {pagination.total} notifications
          </p>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === pagination.total_pages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Edit Notification Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Notification</DialogTitle>
          </DialogHeader>
          <form
            onSubmit={editForm.handleSubmit(handleEditNotification)}
            className="space-y-4"
          >
            <div>
              <Label htmlFor="edit-title">Title</Label>
              <Input
                id="edit-title"
                {...editForm.register("title")}
                placeholder="Enter notification title"
              />
              {editForm.formState.errors.title && (
                <p className="text-red-500 text-sm mt-1">
                  {editForm.formState.errors.title.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="edit-message">Message</Label>
              <Textarea
                id="edit-message"
                {...editForm.register("message")}
                placeholder="Enter notification message"
                rows={4}
              />
              {editForm.formState.errors.message && (
                <p className="text-red-500 text-sm mt-1">
                  {editForm.formState.errors.message.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="edit-type">Type</Label>
              <Select
                value={editForm.watch("type")}
                onValueChange={(value) => editForm.setValue("type", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select notification type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                </SelectContent>
              </Select>
              {editForm.formState.errors.type && (
                <p className="text-red-500 text-sm mt-1">
                  {editForm.formState.errors.type.message}
                </p>
              )}
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-brand-hyperlink hover:bg-brand-hyperlink/90"
              >
                Update Notification
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default NotificationsManager;
