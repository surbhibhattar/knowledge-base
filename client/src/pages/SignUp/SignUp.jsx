import {useState} from 'react'
import { Alert, Box, Button, Link, Stack, TextField } from "@mui/material";

import { Link as RouterLink } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthLayout from "../../layouts/AuthLayout/AuthLayout";
import { signUpSchema } from "./signUp.schema";

import { signUp } from "../../api/auth.api";

import { useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      setApiError("");

      const response = await signUp(data);
      console.log(response);

      navigate("/signin");

      // Navigate to Sign In page later
    } catch (error) {
      setApiError(error.response?.data?.message || "Something went wrong");
      console.error(error);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Create your AI Knowledge Base account"
    >
      {apiError && <Alert severity="error">{apiError}</Alert>}
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={3}>
          <Alert severity="info">
            Create an account to access the knowledge base.
          </Alert>

          <TextField
            label="Full Name"
            fullWidth
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
          />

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
            Create Account
          </Button>

          <Link
            component={RouterLink}
            to="/signin"
            underline="hover"
            textAlign="center"
          >
            Already have an account? Sign In
          </Link>
        </Stack>
      </Box>
    </AuthLayout>
  );
}

export default SignUp;
