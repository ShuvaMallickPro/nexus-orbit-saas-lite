import { useCallback, useState } from "react";

export function useShowPassword() {
  const [showPassword, setShowPassword] = useState(false);

  const handleShowPassword = useCallback(() => {
    setShowPassword((state) => !state);
  }, []);

  return { showPassword, handleShowPassword };
}
