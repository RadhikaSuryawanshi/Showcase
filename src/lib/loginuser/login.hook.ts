import { useMutation } from "@tanstack/react-query";
import { userLogin } from "./login.function";
import { useRouter } from "next/navigation";
import { Logindata } from "../types/formdata";

export function LoginUser() {
  const router = useRouter();

  return useMutation<void, unknown, Logindata>({
    mutationKey: [LoginUser],
    mutationFn: async (data) => {
      await userLogin(data, router);
      return;
    },
  });
}
