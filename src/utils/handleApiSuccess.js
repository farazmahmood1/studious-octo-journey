import { toast } from "react-hot-toast";

/**
 * Reusable RTK Query lifecycle handler for showing success messages.
 * Use in endpoints as `onCacheEntryAdded: handleApiSuccess`
 */
const onCacheEntryAdded = async (arg, { cacheDataLoaded }) => {
  try {
    const { data } = await cacheDataLoaded;
    if (data?.message) {
      toast.success(data.message);
    } else {
      toast.success("Action completed successfully");
    }
  } catch {
    // no need to handle errors here (handled globally by onQueryStarted)
  }
};

export default onCacheEntryAdded;
