"use client";

import { Box, Grid, Heading, Text, VStack, HStack, Badge, Card, Button, Icon } from "@chakra-ui/react";
import { FiActivity, FiDollarSign, FiUsers, FiTrendingUp, FiPause, FiPlay, FiLogOut } from "react-icons/fi";
import { useTheme } from "next-themes";
import { useAdmin } from "../../contexts/AdminContext";
import { useRouter } from "next/navigation";
import { useReadContract, useWriteContract } from "wagmi";
import { FLASH_LOAN_EXECUTOR_ABI, FLASH_LOAN_EXECUTOR_ADDRESS } from "../../../lib/contracts";
import { formatUnits } from "viem";
import { AdminSidebar } from "./AdminSidebar";

export function AdminDashboard() {
  const { logout, isAuthenticated } = useAdmin();
  const router = useRouter();
  const { writeContract } = useWriteContract();
  const { resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === "dark";

  // Read global statistics
  const { data: totalFlashLoans } = useReadContract({
    address: FLASH_LOAN_EXECUTOR_ADDRESS,
    abi: FLASH_LOAN_EXECUTOR_ABI,
    functionName: "totalFlashLoans",
  });

  const { data: totalVolume } = useReadContract({
    address: FLASH_LOAN_EXECUTOR_ADDRESS,
    abi: FLASH_LOAN_EXECUTOR_ABI,
    functionName: "totalVolume",
  });

  const { data: totalFees } = useReadContract({
    address: FLASH_LOAN_EXECUTOR_ADDRESS,
    abi: FLASH_LOAN_EXECUTOR_ABI,
    functionName: "totalFees",
  });

  const { data: isPaused } = useReadContract({
    address: FLASH_LOAN_EXECUTOR_ADDRESS,
    abi: FLASH_LOAN_EXECUTOR_ABI,
    functionName: "paused",
  });

  const handleLogout = () => {
    logout();
    router.push("/admin");
  };

  const handlePause = () => {
    writeContract({
      address: FLASH_LOAN_EXECUTOR_ADDRESS,
      abi: FLASH_LOAN_EXECUTOR_ABI,
      functionName: "pause",
    });
  };

  const handleUnpause = () => {
    writeContract({
      address: FLASH_LOAN_EXECUTOR_ADDRESS,
      abi: FLASH_LOAN_EXECUTOR_ABI,
      functionName: "unpause",
    });
  };

  // TEMPORARY: Disabled authentication check for testing
  // Uncomment this block to re-enable authentication
  /*
  if (!isAuthenticated) {
    router.push("/admin");
    return null;
  }
  */

  return (
    <>
      <AdminSidebar />
      <Box ml="280px" p={8}>
        {/* Hero Section - Matching Home Page Theme */}
        <VStack gap={6} mb={12} textAlign="center" py={8}>
        <Badge colorScheme="purple" fontSize="sm" px={3} py={1} borderRadius="full">
          Admin Dashboard
        </Badge>
        
        <Heading 
          as="h1" 
          fontSize={{ base: "3xl", md: "5xl" }} 
          fontWeight="bold"
          bgGradient="linear(to-r, blue.400, purple.500)"
          bgClip="text"
        >
          Platform Management
        </Heading>
        
        <Text fontSize={{ base: "lg", md: "xl" }} color="gray.600" maxW="2xl">
          Monitor metrics, manage contracts, and control platform operations
        </Text>

        <Button
          onClick={handleLogout}
          colorScheme="red"
          variant="outline"
          size="sm"
        >
          <Icon as={FiLogOut} mr={2} />
          Logout
        </Button>
      </VStack>

      {/* Status Badge */}
      <Box mb={8} textAlign="center">
        <Badge
          colorScheme={isPaused ? "red" : "green"}
          fontSize="md"
          px={4}
          py={2}
          borderRadius="full"
        >
          {isPaused ? "🔴 Contract Paused" : "🟢 Contract Active"}
        </Badge>
      </Box>

      {/* Key Metrics */}
      <Grid templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }} gap={6} mb={8}>
        <Card.Root 
          bg={isDarkMode ? "gray.800" : "white"}
          borderColor={isDarkMode ? "gray.700" : "gray.200"}
        >
          <Card.Body>
            <VStack align="start" gap={3}>
              <HStack>
                <Icon as={FiActivity} boxSize={6} color="blue.500" />
                <Text fontWeight="medium" color="gray.600">Total Flash Loans</Text>
              </HStack>
              <Heading 
                size="2xl"
                bgGradient="linear(to-r, blue.400, purple.500)"
                bgClip="text"
              >
                {totalFlashLoans?.toString() || "0"}
              </Heading>
              <Text fontSize="sm" color="gray.500">All-time executions</Text>
            </VStack>
          </Card.Body>
        </Card.Root>

        <Card.Root 
          bg={isDarkMode ? "gray.800" : "white"}
          borderColor={isDarkMode ? "gray.700" : "gray.200"}
        >
          <Card.Body>
            <VStack align="start" gap={3}>
              <HStack>
                <Icon as={FiDollarSign} boxSize={6} color="green.500" />
                <Text fontWeight="medium" color="gray.600">Total Volume</Text>
              </HStack>
              <Heading 
                size="2xl"
                bgGradient="linear(to-r, green.400, blue.500)"
                bgClip="text"
              >
                {totalVolume ? `$${(Number(formatUnits(totalVolume as bigint, 18)) / 1000).toFixed(1)}K` : "$0"}
              </Heading>
              <Text fontSize="sm" color="gray.500">Cumulative borrowed</Text>
            </VStack>
          </Card.Body>
        </Card.Root>

        <Card.Root 
          bg={isDarkMode ? "gray.800" : "white"}
          borderColor={isDarkMode ? "gray.700" : "gray.200"}
        >
          <Card.Body>
            <VStack align="start" gap={3}>
              <HStack>
                <Icon as={FiTrendingUp} boxSize={6} color="purple.500" />
                <Text fontWeight="medium" color="gray.600">Total Fees</Text>
              </HStack>
              <Heading 
                size="2xl"
                bgGradient="linear(to-r, purple.400, pink.500)"
                bgClip="text"
              >
                {totalFees ? `$${Number(formatUnits(totalFees as bigint, 18)).toFixed(2)}` : "$0"}
              </Heading>
              <Text fontSize="sm" color="gray.500">Platform revenue</Text>
            </VStack>
          </Card.Body>
        </Card.Root>

        <Card.Root 
          bg={isDarkMode ? "gray.800" : "white"}
          borderColor={isDarkMode ? "gray.700" : "gray.200"}
        >
          <Card.Body>
            <VStack align="start" gap={3}>
              <HStack>
                <Icon as={FiUsers} boxSize={6} color="orange.500" />
                <Text fontWeight="medium" color="gray.600">Avg Loan Size</Text>
              </HStack>
              <Heading 
                size="2xl"
                bgGradient="linear(to-r, orange.400, red.500)"
                bgClip="text"
              >
                {totalFlashLoans && totalVolume && Number(totalFlashLoans) > 0
                  ? `$${(Number(formatUnits(totalVolume as bigint, 18)) / Number(totalFlashLoans)).toFixed(0)}`
                  : "$0"}
              </Heading>
              <Text fontSize="sm" color="gray.500">Per transaction</Text>
            </VStack>
          </Card.Body>
        </Card.Root>
      </Grid>

      {/* Contract Controls */}
      <Card.Root 
        mb={8}
        bg={isDarkMode ? "gray.800" : "gray.50"}
        borderColor={isDarkMode ? "gray.700" : "gray.200"}
      >
        <Card.Header>
          <Heading 
            size="lg"
            bgGradient="linear(to-r, blue.400, purple.500)"
            bgClip="text"
          >
            Contract Controls
          </Heading>
        </Card.Header>
        <Card.Body>
          <VStack align="start" gap={4}>
            <Text color="gray.600">
              Emergency controls for the flash loan contract. Use with caution.
            </Text>
            <HStack gap={4}>
              <Button
                onClick={handlePause}
                colorScheme="red"
                disabled={!!isPaused}
              >
                <Icon as={FiPause} mr={2} />
                Pause Contract
              </Button>
              <Button
                onClick={handleUnpause}
                colorScheme="green"
                disabled={!isPaused}
              >
                <Icon as={FiPlay} mr={2} />
                Unpause Contract
              </Button>
            </HStack>
            <Text fontSize="sm" color="gray.500">
              Pausing the contract will prevent new flash loans from being executed.
            </Text>
          </VStack>
        </Card.Body>
      </Card.Root>

      {/* Contract Information */}
      <Card.Root
        bg={isDarkMode ? "gray.800" : "gray.50"}
        borderColor={isDarkMode ? "gray.700" : "gray.200"}
      >
        <Card.Header>
          <Heading 
            size="lg"
            bgGradient="linear(to-r, blue.400, purple.500)"
            bgClip="text"
          >
            Contract Information
          </Heading>
        </Card.Header>
        <Card.Body>
          <VStack align="start" gap={4}>
            <HStack justifyContent="space-between" width="full">
              <Text fontWeight="medium">Contract Address:</Text>
              <Text fontFamily="mono" fontSize="sm">{FLASH_LOAN_EXECUTOR_ADDRESS}</Text>
            </HStack>
            <HStack justifyContent="space-between" width="full">
              <Text fontWeight="medium">Network:</Text>
              <Badge colorScheme="blue">Sepolia Testnet</Badge>
            </HStack>
            <HStack justifyContent="space-between" width="full">
              <Text fontWeight="medium">Protocol:</Text>
              <Badge colorScheme="purple">Aave V3</Badge>
            </HStack>
            <HStack justifyContent="space-between" width="full">
              <Text fontWeight="medium">Fee:</Text>
              <Badge colorScheme="green">0.09%</Badge>
            </HStack>
          </VStack>
        </Card.Body>
      </Card.Root>
      </Box>
    </>
  );
}
