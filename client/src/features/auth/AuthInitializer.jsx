import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { useGetMeQuery } from "./authApi";
import { logout } from "./authSlice";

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
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-white/60 mt-4 text-sm">
            Restoring your session...
          </p>
        </div>
      </div>
    );
  }

  return children;
};

export default AuthInitializer;
