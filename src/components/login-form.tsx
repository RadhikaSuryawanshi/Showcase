"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { LoginUser } from "@/lib/loginuser/login.hook";
import { FieldDescription } from "./ui/field";
import Link from "next/link";

// 1️⃣ Create Zod schema
const LoginSchema = z.object({
  user_email: z.string().email("Invalid email address"),
  user_password: z.string().min(6, "Password must be at least 6 characters"),
});

// 2️⃣ Infer TS type from schema
type LoginValues = z.infer<typeof LoginSchema>;

export function LoginForm() {
  // 3️⃣ Setup React Hook Form
  const form = useForm<LoginValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      user_email: "",
      user_password: "",
    },
  });

  const loginMutation = LoginUser();

  // 4️⃣ Submit handler
  function onSubmit(values: LoginValues) {
    // console.log("Form Submitted:", values);
    loginMutation.mutate(values);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-7 p-6 border-2 rounded-lg shadow-xs shadow-neutral-300"
      >
        <div className="space-y-1">
          {" "}
          <p className="font-bold text-[1.2rem]">Login to your account</p>
          <p className="text-[0.9rem] text-neutral-400">
            Enter your email below to login to your account
          </p>
        </div>

        {/* Email */}
        <FormField
          control={form.control}
          name="user_email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Enter email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Password */}
        <FormField
          control={form.control}
          name="user_password"
          render={({ field }) => (
            <FormItem className="">
              <div className="flex justify-between">
                <FormLabel>Password</FormLabel>{" "}
                <a
                  href="google.com"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">
          Login
        </Button>
        <FieldDescription className="text-center">
          Don&apos;t have an account? <Link href="/auth/signup">Sign up</Link>
        </FieldDescription>
      </form>
    </Form>
  );
}
