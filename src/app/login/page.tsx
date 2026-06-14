import LoginComponent from "../(components)/LoginComponent";
import Link from "next/link";
import BackToHome from "../(components)/BackToHome";

function LoginPage() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-white">
      <BackToHome />
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600">Sign in to your account to continue</p>
        </div>
        <LoginComponent />
        <div className="mt-6 text-center">
          <span className="text-gray-600 text-sm">
            Don&apos;t have an account?{" "}
          </span>
          <Link
            href="/register"
            className="text-gray-900 font-medium hover:underline"
          >
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
