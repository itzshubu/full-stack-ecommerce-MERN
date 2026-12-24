import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineLockClosed, HiOutlineMail } from "react-icons/hi";
import apiClient from "../config/apiClient.js";
import { addAuth } from "../Store/Slices/Authslice";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/ui/FormField";
import LoadingButton from "../components/ui/LoadingButton";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    try {
      const response = await apiClient.post("/login", data);
      toast.success("Logged in successfully");
      // The router sends logged-in users from /login to the home page
      dispatch(addAuth({ user: response.data.user }));
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed. Please try again.");
    }
  };

  return (
    <AuthLayout
      tagline="Sign in to continue shopping"
      title="Welcome back"
      subtitle="Enter your account details below"
      footer={
        <>
          New to ShopFlick?{" "}
          <Link to="/signup" className="textmainColor font-semibold hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <FormField
          label="Email"
          type="email"
          icon={HiOutlineMail}
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email}
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" },
          })}
        />
        <FormField
          label="Password"
          type="password"
          icon={HiOutlineLockClosed}
          autoComplete="current-password"
          error={errors.password}
          {...register("password", { required: "Password is required" })}
        />
        <LoadingButton type="submit" loading={isSubmitting} className="w-full py-3">
          {isSubmitting ? "Signing in..." : "Login"}
        </LoadingButton>
      </form>
    </AuthLayout>
  );
};

export default Login;
