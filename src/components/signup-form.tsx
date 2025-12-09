"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { SignupUser } from "@/lib/signupuser/signup.hook";

// 1️⃣ Define Zod schema
const signupSchema = z.object({
  user_first_name: z.string().min(1, "First name is required"),
  user_last_name: z.string().min(1, "Last name is required"),
  user_email: z.string().email("Invalid email address"),
  user_password: z.string().min(8, "Password must be at least 8 characters"),
  user_mobile_number: z
    .string()
    .regex(/^\d{10}$/, "Mobile number must be 10 digits"),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const signupMutation = SignupUser();

  const onSubmit = (data: SignupFormValues) => {
    // console.log("Form submitted:", data);
    signupMutation.mutate(data);
  };

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="user_first_name">First Name</FieldLabel>
              <Input
                id="user_first_name"
                {...register("user_first_name")}
                placeholder="John "
              />
              {errors.user_first_name && (
                <FieldDescription className="text-red-500">
                  {errors.user_first_name.message}
                </FieldDescription>
              )}

              <FieldLabel htmlFor="user_last_name">Last Name</FieldLabel>
              <Input
                id="user_last_name"
                {...register("user_last_name")}
                placeholder="Doe"
              />
              {errors.user_last_name && (
                <FieldDescription className="text-red-500">
                  {errors.user_last_name.message}
                </FieldDescription>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                {...register("user_email")}
                placeholder="m@example.com"
              />
              {errors.user_email && (
                <FieldDescription className="text-red-500">
                  {errors.user_email.message}
                </FieldDescription>
              )}
              <FieldDescription>
                We&apos;ll use this to contact you. We will not share your email
                with anyone else.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input
                id="password"
                type="password"
                {...register("user_password")}
              />
              {errors.user_password && (
                <FieldDescription className="text-red-500">
                  {errors.user_password.message}
                </FieldDescription>
              )}
              <FieldDescription>
                Must be at least 8 characters long.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="mobilenumber">Mobile Number</FieldLabel>
              <Input
                id="mobile_number"
                type="tel"
                {...register("user_mobile_number")}
              />
              {errors.user_mobile_number && (
                <FieldDescription className="text-red-500">
                  {errors.user_mobile_number.message}
                </FieldDescription>
              )}
              <FieldDescription>
                Please enter your Mobile number.
              </FieldDescription>
            </Field>
            <FieldGroup>
              <Field>
                <Button type="submit">Create Account</Button>
                <Button variant="outline" type="button">
                  Sign up with Google
                </Button>
                <FieldDescription className="px-6 text-center">
                  Already have an account? <Link href="/">Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
