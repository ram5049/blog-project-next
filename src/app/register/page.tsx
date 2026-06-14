import BackToHome from "../(components)/BackToHome";
import RegisterComponent from "../(components)/RegisterComponent";
import Link from "next/link";

function RegisterPage() {
  return (
    <div className="realtive min-h-screen w-full flex items-center justify-center bg-white">
      <BackToHome />
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create Account
          </h1>
          <p className="text-gray-600">
            Join our community and start reading amazing blogs
          </p>
        </div>
        <RegisterComponent />
        <div className="mt-6 text-center">
          <span className="text-gray-600 text-sm">
            Already have an account?{" "}
          </span>
          <Link
            href="/login"
            className="text-gray-900 font-medium hover:underline"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
