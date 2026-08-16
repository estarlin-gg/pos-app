import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Input } from "../components/form/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "../stores/auth.store";
import { credentialsSchema, type Credentials } from "../schemas/auth.schema";
import { useState } from "react";
import { BiDish } from "react-icons/bi";

export const RegisterPage = () => {
  const registerUser = useAuthStore((s) => s.register);
  const error = useAuthStore((s) => s.error);
  const [submitting, setSubmitting] = useState(false);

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
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-2">
            <BiDish size={36} />
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-base-content">
            Create account
          </h1>
          <p className="text-base-content/60 text-sm">
            Set up your business in minutes
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-8 rounded-2xl flex flex-col gap-5 bg-base-100/80 backdrop-blur-xl border border-base-300 shadow-xl"
        >
          {error && (
            <div role="alert" className="alert alert-error alert-sm">
              <span className="text-center text-sm">{error}.</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-base-content">
              Email
            </label>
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

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-base-content">
              Password
            </label>
            <Input
              classes="input-bordered focus:outline-primary focus:border-primary w-full"
              type="password"
              placeholder="At least 6 characters"
              {...register("password")}
            />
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

          <p className="text-center text-sm text-base-content/60">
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
    </div>
  );
};
