import LoginForm from "@/components/auth/LoginForm";
import SocialLogins from "@/components/auth/SocialLogins";

const LoginPage = () => {
  return (
    <section className="min-h-screen grid place-items-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 px-4">

      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl p-8 space-y-6">

        <div className="text-center">
          <h4 className="text-3xl font-bold">Welcome Back</h4>
          <p className="text-sm text-gray-500 mt-1">
            Sign in to continue your journey
          </p>
        </div>

        <LoginForm />

        <SocialLogins mode='login' />

      </div>

    </section>
  );
};

export default LoginPage;
