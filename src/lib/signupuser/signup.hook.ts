import { useMutation } from "@tanstack/react-query";
import userSignup from "./signup.function";

export function SignupUser() {
  return useMutation({
    mutationKey: [SignupUser],
    mutationFn: userSignup,
  });
}
