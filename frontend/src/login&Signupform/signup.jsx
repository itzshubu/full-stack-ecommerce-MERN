import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  HiOutlineKey,
  HiOutlineLockClosed,
  HiOutlineMail,
  HiOutlineUser,
} from "react-icons/hi";
import apiClient from "../config/apiClient.js";
import { addAuth } from "../Store/Slices/Authslice";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/ui/FormField";
import LoadingButton from "../components/ui/LoadingButton";

const RESEND_SECONDS = 30;

const Signup = () => {
  const {
    register,
    handleSubmit,
    getValues,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm();
  const dispatch = useDispatch();
  const [codeSent, setCodeSent] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  const sendCode = async () => {
    try {
      const { data } = await apiClient.post("/send-otp", { email: getValues("email") });
      setCodeSent(true);
      setWait(RESEND_SECONDS);
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not send the code. Please try again.");
    }
  };

  const resend = async () => {
    setIsResending(true);
    await sendCode();
    setIsResending(false);
  };

  const onSubmit = async ({ fullName, email, password, otp }) => {
    if (!codeSent) return sendCode();
    try {
      const { data } = await apiClient.post("/signup", { fullName, email, password, otp });
      toast.success("Welcome to ShopFlick!");
      dispatch(addAuth({ user: data.user }));
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed. Please try again.");
    }
  };

  const editDetails = () => {
    setCodeSent(false);
    resetField("otp");
  };

  return (
    <AuthLayout
      tagline="Join us and start shopping"
      title={codeSent ? "Check your email" : "Create your account"}
      subtitle={
        codeSent
          ? `Enter the 6-digit code sent to ${getValues("email")}`
          : "We will email you a code to verify your address"
      }
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="textmainColor font-semibold hover:underline">
            Login
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {!codeSent ? (
          <>
            <FormField
              label="Full name"
              icon={HiOutlineUser}
              autoComplete="name"
              error={errors.fullName}
              {...register("fullName", {
                required: "Full name is required",
                validate: (value) =>
                  value.trim().length >= 3 || "Full name must be at least 3 characters",
              })}
            />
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
              autoComplete="new-password"
              error={errors.password}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 8, message: "Use at least 8 characters" },
                maxLength: { value: 64, message: "Use at most 64 characters" },
              })}
            />
            <FormField
              label="Confirm password"
              type="password"
              icon={HiOutlineLockClosed}
              autoComplete="new-password"
              error={errors.confirmPassword}
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) => value === getValues("password") || "Passwords do not match",
              })}
            />
          </>
        ) : (
          <FormField
            label="Verification code"
            icon={HiOutlineKey}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            autoFocus
            error={errors.otp}
            {...register("otp", {
              required: "Enter the code from your email",
              pattern: { value: /^\d{6}$/, message: "The code has 6 digits" },
            })}
          />
        )}

        <LoadingButton type="submit" loading={isSubmitting} className="w-full py-3">
          {codeSent
            ? isSubmitting ? "Creating account..." : "Create account"
            : isSubmitting ? "Sending code..." : "Continue"}
        </LoadingButton>

        {codeSent && (
          <div className="flex justify-between text-sm font-medium">
            <button type="button" onClick={editDetails} className="textmainColor hover:underline">
              Edit details
            </button>
            <button
              type="button"
              onClick={resend}
              disabled={wait > 0 || isResending}
              className="textmainColor hover:underline disabled:cursor-not-allowed disabled:text-gray-500 disabled:no-underline"
            >
              {wait > 0 ? `Resend code in ${wait}s` : "Resend code"}
            </button>
          </div>
        )}
      </form>
    </AuthLayout>
  );
};

export default Signup;
