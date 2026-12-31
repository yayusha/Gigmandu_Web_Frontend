import RegisterForm from "@/components/auth/RegisterForm";

export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-bold">Create your account</h1>
      <p className="mb-6 text-slate-500">Sign up to continue.</p>
      <RegisterForm />
    </>
  );
}