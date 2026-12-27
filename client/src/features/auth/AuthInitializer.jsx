import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { useGetMeQuery } from "./authApi";
import { logout } from "./authSlice";
import PageLoader from "../../components/common/PageLoader";

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();

  const token = useSelector((state) => state.auth.token);

  const { isLoading, isError } = useGetMeQuery(undefined, {
    skip: !token,
  });

  useEffect(() => {
    if (isError) {
      dispatch(logout());
    }
  }, [isError, dispatch]);

  if (token && isLoading) {
    return <PageLoader />;
  }

  return children;
};

export default AuthInitializer;
