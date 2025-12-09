import toast from "react-hot-toast";
import { urlapi } from "../Api";
import { Signupdata } from "../types/formdata";

export default async function userSignup(data: Signupdata) {
  const res = await fetch(`${urlapi}/api/auth/register`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
  });

  const json = await res.json();

  if (res.ok) {
    toast.success("Signup successful!");
  }
}
