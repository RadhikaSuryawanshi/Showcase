import toast from "react-hot-toast";
import { urlapi } from "../Api";
import { Logindata } from "../types/formdata";

export async function userLogin(data: Logindata, router: any) {
  const res = await fetch(`${urlapi}/api/auth/login`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
  });

  const json = await res.json();

  if (res.ok) {
    toast.success("Login successful!");
    router.push("home/dashboard");
  } else {
    toast.error(json.message || "Login failed");
  }
  return json;
}
