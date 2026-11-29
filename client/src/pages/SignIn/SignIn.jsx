import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  Link,
  Stack,
  TextField,
} from "@mui/material";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthLayout from "../../layouts/AuthLayout/AuthLayout";
import { signInSchema } from "./signIn.schema";
import { signIn } from "../../api/auth.api";

function SignIn() {
  const navigate = useNavigate();

  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      setApiError("");

      const response = await signIn(data);

      // We'll improve this later
      localStorage.setItem("token", response.token);

      navigate("/dashboard");
    } catch (error) {
      setApiError(
        error.response?.data?.message || "Invalid email or password"
      );
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
    >
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={3}>
           <Alert severity="info">
            Sign in into your account to access the knowledge base.
          </Alert>
          {apiError && (
            <Alert severity="error">
              {apiError}
            </Alert>
          )}

          <TextField
            label="Email"
            fullWidth
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={isSubmitting}
          >
            Sign In
          </Button>

          <Link
            component={RouterLink}
            to="/signup"
            underline="hover"
            textAlign="center"
          >
            Don't have an account? Create one
          </Link>

        </Stack>
      </Box>
    </AuthLayout>
  );
}

export default SignIn;