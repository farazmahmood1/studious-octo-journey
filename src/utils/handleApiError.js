import { toast } from "react-hot-toast";

const DEFAULT_ERROR_MESSAGE = "Something went wrong. Please try again later.";

const STATUS_MESSAGES = {
  400: "Bad Request",
  401: "You are not authorized. Please log in again.",
  403: "You do not have permission to access this resource.",
  404: "Resource not found.",
  408: "Request timed out. Please try again.",
  429: "Too many requests. Please slow down.",
  500: "Internal Server Error.",
  502: "Bad Gateway.",
  503: "Service Unavailable.",
  504: "Gateway Timeout.",
};

const extractErrorData = ({ error }) => {
  if (!error) return {};
  console.log("ERROR OBJECT", error);
  // RTK Query style
  if (error?.status && error?.data) {
    return { status: error.status, data: error.data };
  }

  // Axios style
  if (error?.response) {
    return { status: error.response.status, data: error.response.data };
  }

  // Fetch style
  if (error?.status && error?.error) {
    return { status: error.status, data: error.error };
  }

  return { status: null, data: null };
};

const onQueryStarted = async (args, { queryFulfilled }) => {
  try {
    await queryFulfilled;
  } catch (err) {
    const { status, data } = extractErrorData(err);

    // if (status === 401 && endpointName === "getUserProfile") {
    //   return; // skip toast
    // }

    if (!navigator.onLine) {
      toast.error("You appear to be offline. Please check your connection.");
      return;
    }
    const message =
      data?.message ||
      data?.detail ||
      STATUS_MESSAGES[status] ||
      DEFAULT_ERROR_MESSAGE;

    toast.error(message);
  }
};

export default onQueryStarted;
