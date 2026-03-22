import { useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  AlertCircle,
  Info,
  CheckCircle,
  AlertTriangle,
  Clock,
  MoreVertical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  useGetNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
} from "@/redux/apis/notificationsApi";

const NotificationsBell = () => {
  const [isOpen, setIsOpen] = useState(false);

  // API Hooks
  const { data: unreadCountData } = useGetUnreadCountQuery();
  const { data: notificationsData, isLoading } = useGetNotificationsQuery({
    page: 1,
    limit: 10,
    show_read: false, // Only show unread notifications
  });

  const [markAsRead] = useMarkNotificationAsReadMutation();
  const [markAllAsRead] = useMarkAllNotificationsAsReadMutation();

  const unreadCount = unreadCountData?.unread_count || 0;
  const notifications = notificationsData?.data || [];

  // Handle mark individual notification as read
  const handleMarkAsRead = async (notificationId) => {
    try {
      await markAsRead(notificationId).unwrap();
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  // Handle mark all as read
  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead().unwrap();
    } catch (error) {
      console.error("Error marking all notifications as read:", error);
    }
  };

  // Get notification type styling with enhanced design
  const getNotificationStyles = (type) => {
    const styles = {
      info: "border-l-blue-500 bg-gradient-to-r from-blue-50 to-blue-25 hover:from-blue-100 hover:to-blue-50",
      warning:
        "border-l-amber-500 bg-gradient-to-r from-amber-50 to-amber-25 hover:from-amber-100 hover:to-amber-50",
      success:
        "border-l-emerald-500 bg-gradient-to-r from-emerald-50 to-emerald-25 hover:from-emerald-100 hover:to-emerald-50",
      error:
        "border-l-red-500 bg-gradient-to-r from-red-50 to-red-25 hover:from-red-100 hover:to-red-50",
    };
    return styles[type] || styles.info;
  };

  // Get notification icon and enhanced styling
  const getNotificationIcon = (type) => {
    const config = {
      info: {
        icon: Info,
        color: "text-blue-600",
        bgColor: "bg-blue-100",
        borderColor: "border-blue-200",
      },
      warning: {
        icon: AlertTriangle,
        color: "text-amber-600",
        bgColor: "bg-amber-100",
        borderColor: "border-amber-200",
      },
      success: {
        icon: CheckCircle,
        color: "text-emerald-600",
        bgColor: "bg-emerald-100",
        borderColor: "border-emerald-200",
      },
      error: {
        icon: AlertCircle,
        color: "text-red-600",
        bgColor: "bg-red-100",
        borderColor: "border-red-200",
      },
    };
    return config[type] || config.info;
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <div className="relative cursor-pointer p-2 hover:bg-background rounded-full transition-colors duration-200">
          <Bell
            className={cn(
              "h-7 w-7 transition-colors duration-200",
              unreadCount > 0 ? "text-[#0499CB]" : "text-gray-600"
            )}
          />
          {unreadCount > 0 && (
            <Badge className="absolute top-0.5 right-1 h-4 w-4 p-0  bg-[#0499CB] hover:bg-[#0499CB] flex items-center justify-center animate-pulse">
              {unreadCount > 99 ? "99+" : unreadCount}
            </Badge>
          )}
        </div>
      </PopoverTrigger>

      <PopoverContent
        className="w-96 p-0 mr-4 shadow-lg border-0 rounded-xl overflow-hidden"
        align="end"
      >
        {/* Enhanced Header with gradient */}
        <div className="bg-gradient-to-r from-[#0499CB] to-[#0582B0] px-4 py-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bell className="h-5 w-5" />
              <h3 className="font-semibold text-lg">Notifications</h3>
            </div>
            {notifications.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleMarkAllAsRead}
                className="text-white/90 hover:text-white hover:bg-white/10 text-sm h-8 px-3"
              >
                <CheckCheck className="w-4 h-4 mr-1" />
                Mark all read
              </Button>
            )}
          </div>
        </div>

        <ScrollArea className="max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0499CB] mx-auto mb-3"></div>
              <p className="text-gray-500 font-medium">
                Loading notifications...
              </p>
            </div>
          ) : notifications.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Bell className="w-8 h-8 text-gray-400" />
              </div>
              <h4 className="text-gray-900 font-semibold mb-1">
                All caught up!
              </h4>
              <p className="text-gray-500 text-sm">
                No new notifications at the moment.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {notifications.map((notification) => {
                const iconConfig = getNotificationIcon(notification.type);
                const IconComponent = iconConfig.icon;

                return (
                  <div
                    key={notification.id}
                    className={`group p-3 cursor-pointer border-l-4 transition-all duration-200 ${getNotificationStyles(
                      notification.type
                    )}`}
                    onClick={() => handleMarkAsRead(notification.id)}
                  >
                    <div className="flex items-start space-x-3">
                      {/* Enhanced notification icon */}
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full ${iconConfig.bgColor} ${iconConfig.borderColor} border flex items-center justify-center mt-0.5`}
                      >
                        <IconComponent
                          className={`w-4 h-4 ${iconConfig.color}`}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-semibold text-gray-900 truncate pr-2">
                            {notification.title}
                          </h4>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMarkAsRead(notification.id);
                              }}
                              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-gray-200 rounded-full"
                            >
                              <Check className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <p className="text-sm text-gray-700 line-clamp-2 mb-1 leading-relaxed">
                          {notification.message}
                        </p>

                        <div className="flex items-center text-xs text-gray-500">
                          <Clock className="w-3 h-3 mr-1" />
                          <span>
                            {new Date(
                              notification.created_at
                            ).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default NotificationsBell;
