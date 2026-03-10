// url : http://localhost:3000/signup
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "@/lib/axios-instance";

interface SignupResponse {
  message: string;
  user: {
    id: number;
    email: string;
  };
}

export function signup() {
    const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleClick() {
      setIsLoading(true);
      setErrorMessage("");
  
      try {
        const response = await apiClient.post<SignupResponse>("/auth/signup", {
          email,
          password,
            });
        }
    }
}