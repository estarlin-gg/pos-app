import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Input } from "../components/form/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "../stores/auth.store";
import { credentialsSchema, type Credentials } from "../schemas/auth.schema";
import { useState } from "react";
import { BsEye, BsEyeSlash } from "react-icons/bs";

export const RegisterPage = () => {
  const registerUser = useAuthStore((s) => s.register);
  const error = useAuthStore((s) => s.error);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Credentials>({
    resolver: zodResolver(credentialsSchema),
  });

  const onSubmit = async (data: Credentials) => {
    setSubmitting(true);
    await registerUser(data);
    setSubmitting(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary/20 via-base-100 to-secondary/20 p-5">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md p-10 rounded-2xl flex flex-col gap-6 bg-base-100 border border-base-200 shadow-lg"
      >
        <div className="text-center">
          <h1 className="text-4xl font-bold text-base-content">
            Create account
          </h1>
          <p className="text-base-content/50 mt-2">
            Set up your business in minutes
          </p>
        </div>

        {error && (
          <div role="alert" className="alert alert-error alert-sm">
            <span className="text-center text-sm">{error}.</span>
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium text-base-content">Email</label>
          <Input
            classes="input-bordered focus:outline-primary focus:border-primary w-full"
            type="email"
            placeholder="you@company.com"
            {...register("email")}
          />
          {errors.email && (
            <span className="text-error text-xs">{errors.email.message}</span>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-base-content">
            Password
          </label>
          <div className="relative">
            <Input
              classes="input-bordered focus:outline-primary focus:border-primary w-full pr-10"
              type={showPassword ? "text" : "password"}
              placeholder="At least 6 characters"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <BsEyeSlash size={18} /> : <BsEye size={18} />}
            </button>
          </div>
          {errors.password && (
            <span className="text-error text-xs">
              {errors.password.message}
            </span>
          )}
        </div>

        <Button
          text={submitting ? "Creating account..." : "Create account"}
          classes="btn btn-primary w-full rounded-xl mt-2"
          disabled={submitting}
        />

        <p className="text-center text-sm text-base-content/50">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-primary font-semibold hover:underline"
          >
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
};
