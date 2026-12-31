"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";
import Field from "./Field";
// import Field from "./field";
// import Field from "./Field";

const resolver = classValidatorResolver(LoginDto);

export default function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginDto>({
    resolver,
    defaultValues: { email: "", password: "" },
  });

  return (
        <>
      <form onSubmit={handleSubmit(() => alert("Ready to send to backend"))} noValidate className="space-y-3">
        <Field label="Email" type="email" placeholder="Enter email" error={errors.email?.message} {...register("email")} />
        <Field label="Password" type="password" placeholder="Enter password" error={errors.password?.message} {...register("password")} />
        <button type="button" onClick={() => alert("Password reset is coming soon")} className="ml-auto block text-sm text-slate-500">
          Forgot Password?
        </button>
        <button className="w-full bg-[#3565d8] py-2 text-white">Log In</button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500">
        Don't have an account? <Link href="/register" className="text-[#3565d8]">Sign up</Link>
      </p>
    </>
  
  );
}