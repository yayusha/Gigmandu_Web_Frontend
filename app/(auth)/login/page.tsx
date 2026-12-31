import LoginForm from "@/components/auth/LoginForm";

export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-bold">Welcome back</h1>
      <p className="mb-6 text-slate-500">Log in to continue</p>
      <LoginForm />
    </>
  );
}