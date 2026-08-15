import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Input } from "../components/form/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "../stores/auth.store";
import { credentialsSchema, type Credentials } from "../schemas/auth.schema";
import { useState } from "react";

export const LoginPage = () => {
  const login = useAuthStore((s) => s.login);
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
    await login(data);
    setSubmitting(false);
  };

  return (
    <div className="flex items-center w-screen h-screen justify-center p-5">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-8 rounded-lg  flex flex-col gap-4 border-2 shadow-lg  w-[90%] sm:max-w-lg lg:w-[450px]  "
      >
        <h1 className="text-center text-3xl lg:text-4xl">Login</h1>
        {error && (
          <div role="alert" className="alert alert-error p-2">
            <span className="text-center">{error}.</span>
          </div>
        )}

        <div className="">
          <label className="form-control space-y-3 w-xs max-w-md">
            <span>Email</span>
            <Input
              classes="input-bordered focus:outline-primary focus:border-none"
              type="email"
              {...register("email")}
            />
            {errors.email && (
              <span className="text-red-500 text-sm">
                {errors.email.message}
              </span>
            )}
          </label>
        </div>

        <div className="">
          <label className="form-control space-y-3 w-full max-w-md">
            <span>Password</span>
            <Input
              classes="input-bordered focus:outline-primary focus:border-none"
              type="password"
              {...register("password")}
            />
            {errors.password && (
              <span className="text-red-500 text-sm">
                {errors.password.message}
              </span>
            )}
          </label>
        </div>

        <span>
          Don't have an account?{" "}
          <Link to={"/register"} className="text-primary underline">
            Sign up
          </Link>
        </span>

        <div className="">
          <Button
            text={submitting ? "Logging in..." : "Login"}
            classes="btn btn-primary w-full"
            disabled={submitting}
          />
        </div>
      </form>
    </div>
  );
};
