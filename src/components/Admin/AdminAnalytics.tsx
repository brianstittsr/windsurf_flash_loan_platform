"use client";

import { Box, Grid, Heading, Text, VStack, HStack, Card, Badge, Flex } from "@chakra-ui/react";
import { useTheme } from "next-themes";
import { useReadContract } from "wagmi";
import { FLASH_LOAN_EXECUTOR_ABI, FLASH_LOAN_EXECUTOR_ADDRESS, SUPPORTED_TOKENS } from "../../../lib/contracts";
import { formatUnits } from "viem";
import { useTokenPrices } from "../../hooks/useTokenPrices";
import { AdminSidebar } from "./AdminSidebar";

export function AdminAnalytics() {
  const { resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === "dark";
  const { formatPrice, getChange24h } = useTokenPrices();

  // Read contract statistics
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

  return (
    <>
      <AdminSidebar />
      <Box ml="280px" p={8}>
        {/* Hero Section */}
        <VStack gap={6} mb={12} textAlign="center" py={8}>
          <Badge colorScheme="purple" fontSize="sm" px={3} py={1} borderRadius="full">
            Analytics Dashboard
          </Badge>
          
          <Heading 
            as="h1" 
            fontSize={{ base: "3xl", md: "5xl" }} 
            fontWeight="bold"
            bgGradient="linear(to-r, blue.400, purple.500)"
            bgClip="text"
          >
            Platform Analytics
          </Heading>
          
          <Text fontSize={{ base: "lg", md: "xl" }} color="gray.600" maxW="2xl">
            Detailed insights and performance metrics
          </Text>
        </VStack>

        {/* Quick Stats */}
        <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={6} mb={8}>
          <Card.Root 
            bg={isDarkMode ? "gray.800" : "white"}
            borderColor={isDarkMode ? "gray.700" : "gray.200"}
          >
            <Card.Body>
              <VStack align="start" gap={3}>
                <Text fontWeight="medium" color="gray.600">Total Transactions</Text>
                <Heading 
                  size="2xl"
                  bgGradient="linear(to-r, blue.400, purple.500)"
                  bgClip="text"
                >
                  {totalFlashLoans?.toString() || "0"}
                </Heading>
                <Text fontSize="sm" color="gray.500">All-time flash loans</Text>
              </VStack>
            </Card.Body>
          </Card.Root>

          <Card.Root 
            bg={isDarkMode ? "gray.800" : "white"}
            borderColor={isDarkMode ? "gray.700" : "gray.200"}
          >
            <Card.Body>
              <VStack align="start" gap={3}>
                <Text fontWeight="medium" color="gray.600">Total Volume</Text>
                <Heading 
                  size="2xl"
                  bgGradient="linear(to-r, green.400, blue.500)"
                  bgClip="text"
                >
                  ${totalVolume ? (Number(formatUnits(totalVolume as bigint, 18)) / 1000).toFixed(1) : "0"}K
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
                <Text fontWeight="medium" color="gray.600">Total Fees Collected</Text>
                <Heading 
                  size="2xl"
                  bgGradient="linear(to-r, purple.400, pink.500)"
                  bgClip="text"
                >
                  ${totalFees ? Number(formatUnits(totalFees as bigint, 18)).toFixed(2) : "0"}
                </Heading>
                <Text fontSize="sm" color="gray.500">Platform revenue</Text>
              </VStack>
            </Card.Body>
          </Card.Root>
        </Grid>

        {/* Token Prices Overview */}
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
              Token Prices
            </Heading>
          </Card.Header>
          <Card.Body>
            <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap={4}>
              {SUPPORTED_TOKENS.map((token) => (
                <Box 
                  key={token.symbol}
                  p={4}
                  bg={isDarkMode ? "gray.700" : "white"}
                  borderRadius="lg"
                  border="1px solid"
                  borderColor={isDarkMode ? "gray.600" : "gray.200"}
                >
                  <Flex justify="space-between" align="center">
                    <HStack gap={2}>
                      <Text fontSize="2xl">{token.icon}</Text>
                      <VStack align="start" gap={0}>
                        <Text fontWeight="bold">{token.symbol}</Text>
                        <Text fontSize="xs" color="gray.500">{token.name}</Text>
                      </VStack>
                    </HStack>
                    <VStack align="end" gap={1}>
                      <Text fontWeight="bold" fontSize="lg">
                        {formatPrice(token.symbol)}
                      </Text>
                      <Badge
                        colorScheme={getChange24h(token.symbol) >= 0 ? "green" : "red"}
                        fontSize="xs"
                      >
                        {getChange24h(token.symbol) >= 0 ? "+" : ""}
                        {getChange24h(token.symbol).toFixed(2)}%
                      </Badge>
                    </VStack>
                  </Flex>
                </Box>
              ))}
            </Grid>
          </Card.Body>
        </Card.Root>

        {/* Performance Metrics */}
        <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={6} mb={8}>
          <Card.Root 
            bg={isDarkMode ? "gray.800" : "gray.50"}
            borderColor={isDarkMode ? "gray.700" : "gray.200"}
          >
            <Card.Header>
              <Heading size="md">Average Loan Size</Heading>
            </Card.Header>
            <Card.Body>
              <VStack align="start" gap={4}>
                <Heading 
                  size="3xl"
                  bgGradient="linear(to-r, orange.400, red.500)"
                  bgClip="text"
                >
                  {totalFlashLoans && totalVolume && Number(totalFlashLoans) > 0
                    ? `$${(Number(formatUnits(totalVolume as bigint, 18)) / Number(totalFlashLoans)).toFixed(0)}`
                    : "$0"}
                </Heading>
                <Text color="gray.500">Per transaction</Text>
              </VStack>
            </Card.Body>
          </Card.Root>

          <Card.Root 
            bg={isDarkMode ? "gray.800" : "gray.50"}
            borderColor={isDarkMode ? "gray.700" : "gray.200"}
          >
            <Card.Header>
              <Heading size="md">Platform Fee Rate</Heading>
            </Card.Header>
            <Card.Body>
              <VStack align="start" gap={4}>
                <Heading 
                  size="3xl"
                  bgGradient="linear(to-r, blue.400, cyan.500)"
                  bgClip="text"
                >
                  0.09%
                </Heading>
                <Text color="gray.500">Aave V3 flash loan fee</Text>
              </VStack>
            </Card.Body>
          </Card.Root>
        </Grid>

        {/* Network Information */}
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
              Network Information
            </Heading>
          </Card.Header>
          <Card.Body>
            <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={6}>
              <VStack align="start" gap={3}>
                <Text fontWeight="bold" color="gray.600">Active Network</Text>
                <Badge colorScheme="blue" fontSize="md" px={3} py={1}>
                  Ethereum Sepolia Testnet
                </Badge>
              </VStack>
              <VStack align="start" gap={3}>
                <Text fontWeight="bold" color="gray.600">Protocol</Text>
                <Badge colorScheme="purple" fontSize="md" px={3} py={1}>
                  Aave V3
                </Badge>
              </VStack>
              <VStack align="start" gap={3}>
                <Text fontWeight="bold" color="gray.600">Supported Tokens</Text>
                <Text color="gray.500">{SUPPORTED_TOKENS.length} tokens</Text>
              </VStack>
              <VStack align="start" gap={3}>
                <Text fontWeight="bold" color="gray.600">Contract Status</Text>
                <Badge colorScheme="green" fontSize="md" px={3} py={1}>
                  Active
                </Badge>
              </VStack>
            </Grid>
          </Card.Body>
        </Card.Root>
      </Box>
    </>
  );
}
