import Spinner from "@/components/common/Spinner";
import { useGetUserProfileQuery } from "@/redux/apis/authApi";
import { setAuthenticated, setUnAuthenticated } from "@/redux/slice/auth";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import AppRoutes from "./routes";

const App = () => {
  const dispatch = useDispatch();
  const { data, isSuccess, isError, isLoading } = useGetUserProfileQuery();

  // Exclude auth-related queries from global loading spinner
  const excludedEndpoints = [""];

  const isSomeQueryPending = useSelector(
    (state) =>
      Object.values(state.apis?.queries || {}).some(
        (query) =>
          query?.status === "pending" &&
          !excludedEndpoints.includes(query?.endpointName)
      ) ||
      Object.values(state.apis?.mutations || {}).some(
        (mutation) =>
          mutation?.status === "pending" &&
          !excludedEndpoints.includes(mutation?.endpointName)
      )
  );

  useEffect(() => {
    if (isSuccess && data) {
      dispatch(setAuthenticated({ userData: data }));
    } else if (isError || (isSuccess && !data)) {
      dispatch(setUnAuthenticated());
    }
  }, [isSuccess, isError, data, dispatch]);

  // Only show loading spinner on initial app load, not during auth checks
  if (isLoading && !data) {
    return <Spinner />;
  }

  return (
    <>
      {isSomeQueryPending && <Spinner />}
      <AppRoutes />
    </>
  );
};

export default App;
