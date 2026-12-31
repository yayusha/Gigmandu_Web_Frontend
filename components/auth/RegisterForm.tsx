"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";
// import Field from "./field";
import Field from "./Field";

const resolver = classValidatorResolver(RegisterDto);


export default function RegisterForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterDto>({
    resolver,
    defaultValues: { name: "", email: "", phone: "", role: "", location: "", password: "", confirmPassword: "" },
  });

  return (
    <>
      <form onSubmit={handleSubmit(() => alert("Ready to send to backend"))} noValidate className="space-y-3">
        <Field label="Full Name" placeholder="Enter full name" error={errors.name?.message} {...register("name")} />
        <Field label="Email" type="email" placeholder="Enter email" error={errors.email?.message} {...register("email")} />
        <Field label="Phone" type="tel" placeholder="Enter phone" error={errors.phone?.message} {...register("phone")} />
        <div>
          <label className="block">
            I am a
            <select {...register("role")} className="mt-1 w-full border border-slate-400 bg-white px-2 py-2 text-sm">
              <option value="">Select one</option>
              <option value="seeker">Job seeker</option>
              <option value="employer">Employer</option>
            </select>
          </label>
          {errors.role && <p role="alert" className="text-sm text-red-700">{errors.role.message}</p>}
        </div>
        <Field label="Location" placeholder="Enter your area" error={errors.location?.message} {...register("location")} />
        <Field label="Password" type="password" placeholder="Enter password" error={errors.password?.message} {...register("password")} />
        <Field label="Confirm Password" type="password" placeholder="Enter password again" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
        <button className="w-full bg-[#3565d8] py-2 text-white">Register</button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500">
        Already have an account? <Link href="/login" className="text-[#3565d8]">Sign in</Link>
      </p>
    </>
  );
}