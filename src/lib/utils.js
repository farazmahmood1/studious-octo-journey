import { clsx } from "clsx";
import { useSelector } from "react-redux";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const useIsAgentUser = () => {
  const { userData } = useSelector((state) => state.auth);
  return userData?.role === "agent";
};

export const queryStringGenerator = (url = "", filters = {}) => {
  if (!filters || typeof filters !== "object") return url;

  // Filter out undefined, null, empty string values
  const validFilters = Object.entries(filters).filter(([, value]) => {
    if (value === undefined || value === null || value === "") return false;
    if (Array.isArray(value) && value.length === 0) return false;
    return true;
  });

  if (validFilters.length === 0) return url;

  // Use URLSearchParams for proper encoding
  const searchParams = new URLSearchParams();

  validFilters.forEach(([key, value]) => {
    if (Array.isArray(value)) {
      // Handle arrays by joining with comma or adding multiple entries
      value.forEach((item) => searchParams.append(key, item.toString()));
    } else {
      searchParams.append(key, value.toString());
    }
  });

  const queryString = searchParams.toString();
  const separator = url.includes("?") ? "&" : "?";

  return `${url}${separator}${queryString}`;
};

// Calculate date range based on selected period
export const calculateDateRange = (period) => {
  const today = new Date();
  const endDate = new Date(today);
  let startDate = new Date(today);

  switch (period) {
    case "daily":
      startDate = new Date(today);
      break;
    case "weekly":
      startDate.setDate(today.getDate() - 7);
      break;
    case "monthly":
      startDate.setMonth(today.getMonth() - 1);
      break;
    case "quarterly":
      startDate.setMonth(today.getMonth() - 3);
      break;
    case "yearly":
      startDate.setFullYear(today.getFullYear() - 1);
      break;
    default:
      startDate.setMonth(today.getMonth() - 1);
  }

  return {
    startDate: startDate.toISOString().split("T")[0],
    endDate: endDate.toISOString().split("T")[0],
  };
};

export const getInitialDateRange = () => {
  const today = new Date();
  const endDate = new Date(today);
  const startDate = new Date(today);
  startDate.setMonth(today.getMonth() - 1);

  return {
    startDate: startDate.toISOString().split("T")[0],
    endDate: endDate.toISOString().split("T")[0],
  };
};

// export const convertToSeconds = (timeStr) => {
//   if (!timeStr || timeStr === "00:00:00") return 0;

//   // Handle "4d 7h 9m" format
//   const dayHourMinRegex = /(\d+)d\s*(\d+)h\s*(\d+)m/;
//   const dayHourMinMatch = timeStr.match(dayHourMinRegex);
//   if (dayHourMinMatch) {
//     const days = parseInt(dayHourMinMatch[1]);
//     const hours = parseInt(dayHourMinMatch[2]);
//     const minutes = parseInt(dayHourMinMatch[3]);
//     return days * 24 * 60 * 60 + hours * 60 * 60 + minutes * 60;
//   }

//   // Handle "HH:MM:SS" format
//   const timeRegex = /(\d+):(\d+):(\d+)/;
//   const timeMatch = timeStr.match(timeRegex);
//   if (timeMatch) {
//     const hours = parseInt(timeMatch[1]);
//     const minutes = parseInt(timeMatch[2]);
//     const seconds = parseInt(timeMatch[3]);
//     return hours * 60 * 60 + minutes * 60 + seconds;
//   }

//   return 0;
// };

export const convertToSeconds = (timeStr) => {
  if (!timeStr || timeStr === "00:00:00") return 0;

  // Handle "Xd Yh Zm" (e.g. "4d 7h 9m")
  const dayHourMinRegex =
    /(?:(\d+)d)?\s*(?:(\d+)h)?\s*(?:(\d+)m)?\s*(?:(\d+)s)?/i;
  const dhmsMatch = timeStr.match(dayHourMinRegex);
  if (
    dhmsMatch &&
    (dhmsMatch[1] || dhmsMatch[2] || dhmsMatch[3] || dhmsMatch[4])
  ) {
    const days = parseInt(dhmsMatch[1] || 0);
    const hours = parseInt(dhmsMatch[2] || 0);
    const minutes = parseInt(dhmsMatch[3] || 0);
    const seconds = parseInt(dhmsMatch[4] || 0);
    return days * 24 * 3600 + hours * 3600 + minutes * 60 + seconds;
  }

  // Handle "HH:MM:SS"
  const timeRegex = /^(\d+):(\d+):(\d+)$/;
  const timeMatch = timeStr.match(timeRegex);
  if (timeMatch) {
    const hours = parseInt(timeMatch[1]);
    const minutes = parseInt(timeMatch[2]);
    const seconds = parseInt(timeMatch[3]);
    return hours * 3600 + minutes * 60 + seconds;
  }

  // Handle "Xm", "Xh", "Xs" individually (e.g. "4m")
  const singleRegex = /(\d+)([hms])/i;
  const singleMatch = timeStr.match(singleRegex);
  if (singleMatch) {
    const value = parseInt(singleMatch[1]);
    const unit = singleMatch[2].toLowerCase();
    if (unit === "h") return value * 3600;
    if (unit === "m") return value * 60;
    if (unit === "s") return value;
  }

  return 0;
};

export function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const formatPhone = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  const parts = [];

  if (digits.length > 0) parts.push("(" + digits.slice(0, 3));
  if (digits.length >= 4) parts.push(") " + digits.slice(3, 6));
  if (digits.length >= 7) parts.push("-" + digits.slice(6, 10));

  return parts.join("");
};
