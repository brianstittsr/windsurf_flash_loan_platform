"use client";

import { useState } from "react";
import * as React from "react";
import { Box, Button, Input, VStack, Heading, Text, Card, Stack } from "@chakra-ui/react";
import { useAdmin } from "../../contexts/AdminContext";
import { useRouter } from "next/navigation";

export function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAdmin } = useAdmin();
  const router = useRouter();

  // TEMPORARY: Auto-redirect to dashboard for testing
  // Remove this useEffect to re-enable login
  React.useEffect(() => {
    router.push("/admin/dashboard");
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const success = await login(password);
      if (success) {
        router.push("/admin/dashboard");
      } else {
        setError("Invalid password or not authorized");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // TEMPORARY: Commented out access check for testing
  // Uncomment this block to re-enable access control
  /*
  if (!isAdmin) {
    return (
      <Box maxW="md" mx="auto" mt={20} p={8}>
        <Card.Root>
          <Card.Body>
            <VStack gap={4}>
              <Heading size="lg" color="red.500">Access Denied</Heading>
              <Text>Your wallet is not authorized for admin access.</Text>
              <Text fontSize="sm" color="gray.500">
                Please connect with an admin wallet.
              </Text>
            </VStack>
          </Card.Body>
        </Card.Root>
      </Box>
    );
  }
  */

  return (
    <Box maxW="md" mx="auto" mt={20} p={8}>
      <Card.Root>
        <Card.Body>
          <form onSubmit={handleLogin}>
            <VStack gap={6}>
              <Heading size="lg">Admin Login</Heading>
              <Text color="gray.600">Enter admin password to continue</Text>

              <Stack gap={2} width="full">
                <Text fontWeight="medium">Password</Text>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  size="lg"
                />
                {error && <Text color="red.500" fontSize="sm">{error}</Text>}
              </Stack>

              <Button
                type="submit"
                colorScheme="blue"
                size="lg"
                width="full"
                loading={isLoading}
              >
                Login
              </Button>

              <Text fontSize="sm" color="gray.500">
                Connected as admin wallet
              </Text>
            </VStack>
          </form>
        </Card.Body>
      </Card.Root>
    </Box>
  );
}
