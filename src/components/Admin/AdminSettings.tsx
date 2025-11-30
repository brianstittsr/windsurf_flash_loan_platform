"use client";

import { useState } from "react";
import { Box, Grid, Heading, Text, VStack, HStack, Card, Badge, Button, Input, Link } from "@chakra-ui/react";
import { Switch } from "@chakra-ui/react/switch";
import { useTheme } from "next-themes";
import { AdminSidebar } from "./AdminSidebar";
import { FLASH_LOAN_EXECUTOR_ADDRESS, SEPOLIA_ADDRESSES } from "../../../lib/contracts";

export function AdminSettings() {
  const { resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === "dark";
  
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  return (
    <>
      <AdminSidebar />
      <Box ml="280px" p={8}>
        {/* Hero Section */}
        <VStack gap={6} mb={12} textAlign="center" py={8}>
          <Badge colorScheme="purple" fontSize="sm" px={3} py={1} borderRadius="full">
            Settings
          </Badge>
          
          <Heading 
            as="h1" 
            fontSize={{ base: "3xl", md: "5xl" }} 
            fontWeight="bold"
            bgGradient="linear(to-r, blue.400, purple.500)"
            bgClip="text"
          >
            Platform Settings
          </Heading>
          
          <Text fontSize={{ base: "lg", md: "xl" }} color="gray.600" maxW="2xl">
            Configure platform preferences and system settings
          </Text>
        </VStack>

        {/* Contract Settings */}
        <Card.Root 
          mb={6}
          bg={isDarkMode ? "gray.800" : "gray.50"}
          borderColor={isDarkMode ? "gray.700" : "gray.200"}
        >
          <Card.Header>
            <Heading 
              size="lg"
              bgGradient="linear(to-r, blue.400, purple.500)"
              bgClip="text"
            >
              Contract Configuration
            </Heading>
          </Card.Header>
          <Card.Body>
            <VStack align="stretch" gap={6}>
              <Box>
                <Text fontWeight="bold" mb={2}>Flash Loan Executor</Text>
                <Input
                  value={FLASH_LOAN_EXECUTOR_ADDRESS}
                  readOnly
                  fontFamily="mono"
                  fontSize="sm"
                  bg={isDarkMode ? "gray.700" : "white"}
                />
                <Text fontSize="xs" color="gray.500" mt={1}>
                  Main contract address on Sepolia
                </Text>
              </Box>

              <Box>
                <Text fontWeight="bold" mb={2}>Pool Address Provider</Text>
                <Input
                  value={SEPOLIA_ADDRESSES.POOL_ADDRESS_PROVIDER}
                  readOnly
                  fontFamily="mono"
                  fontSize="sm"
                  bg={isDarkMode ? "gray.700" : "white"}
                />
                <Text fontSize="xs" color="gray.500" mt={1}>
                  Aave V3 pool provider address
                </Text>
              </Box>

              <Box>
                <Text fontWeight="bold" mb={2}>Flash Loan Fee</Text>
                <HStack>
                  <Badge colorScheme="green" fontSize="md" px={3} py={1}>
                    0.09%
                  </Badge>
                  <Text fontSize="sm" color="gray.500">
                    (9 basis points - Set by Aave V3)
                  </Text>
                </HStack>
              </Box>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* Notification Settings */}
        <Card.Root 
          mb={6}
          bg={isDarkMode ? "gray.800" : "gray.50"}
          borderColor={isDarkMode ? "gray.700" : "gray.200"}
        >
          <Card.Header>
            <Heading 
              size="lg"
              bgGradient="linear(to-r, blue.400, purple.500)"
              bgClip="text"
            >
              Notifications
            </Heading>
          </Card.Header>
          <Card.Body>
            <VStack align="stretch" gap={4}>
              <HStack justify="space-between">
                <VStack align="start" gap={1}>
                  <Text fontWeight="bold">Email Notifications</Text>
                  <Text fontSize="sm" color="gray.500">
                    Receive email alerts for important events
                  </Text>
                </VStack>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={(e: any) => setEmailNotifications(e.checked)}
                  colorPalette="blue"
                />
              </HStack>

              <HStack justify="space-between">
                <VStack align="start" gap={1}>
                  <Text fontWeight="bold">Auto-Refresh Dashboard</Text>
                  <Text fontSize="sm" color="gray.500">
                    Automatically refresh metrics every 30 seconds
                  </Text>
                </VStack>
                <Switch
                  checked={autoRefresh}
                  onCheckedChange={(e: any) => setAutoRefresh(e.checked)}
                  colorPalette="blue"
                />
              </HStack>

              <HStack justify="space-between">
                <VStack align="start" gap={1}>
                  <Text fontWeight="bold">Maintenance Mode</Text>
                  <Text fontSize="sm" color="gray.500">
                    Temporarily disable new flash loans
                  </Text>
                </VStack>
                <Switch
                  checked={maintenanceMode}
                  onCheckedChange={(e: any) => setMaintenanceMode(e.checked)}
                  colorPalette="red"
                />
              </HStack>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* Network Settings */}
        <Card.Root 
          mb={6}
          bg={isDarkMode ? "gray.800" : "gray.50"}
          borderColor={isDarkMode ? "gray.700" : "gray.200"}
        >
          <Card.Header>
            <Heading 
              size="lg"
              bgGradient="linear(to-r, blue.400, purple.500)"
              bgClip="text"
            >
              Network Configuration
            </Heading>
          </Card.Header>
          <Card.Body>
            <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={6}>
              <VStack align="start" gap={3}>
                <Text fontWeight="bold" color="gray.600">Active Network</Text>
                <Badge colorScheme="blue" fontSize="md" px={3} py={1}>
                  Ethereum Sepolia
                </Badge>
                <Text fontSize="sm" color="gray.500">
                  Testnet for development and testing
                </Text>
              </VStack>

              <VStack align="start" gap={3}>
                <Text fontWeight="bold" color="gray.600">Chain ID</Text>
                <Badge colorScheme="purple" fontSize="md" px={3} py={1}>
                  11155111
                </Badge>
                <Text fontSize="sm" color="gray.500">
                  Sepolia network identifier
                </Text>
              </VStack>

              <VStack align="start" gap={3}>
                <Text fontWeight="bold" color="gray.600">Block Explorer</Text>
                <Link href="https://sepolia.etherscan.io" target="_blank">
                  <Button
                    size="sm"
                    colorScheme="blue"
                    variant="outline"
                  >
                    Etherscan Sepolia
                  </Button>
                </Link>
              </VStack>

              <VStack align="start" gap={3}>
                <Text fontWeight="bold" color="gray.600">RPC Provider</Text>
                <Badge colorScheme="green" fontSize="md" px={3} py={1}>
                  Alchemy
                </Badge>
                <Text fontSize="sm" color="gray.500">
                  Enhanced API for blockchain access
                </Text>
              </VStack>
            </Grid>
          </Card.Body>
        </Card.Root>

        {/* Token Addresses */}
        <Card.Root 
          mb={6}
          bg={isDarkMode ? "gray.800" : "gray.50"}
          borderColor={isDarkMode ? "gray.700" : "gray.200"}
        >
          <Card.Header>
            <Heading 
              size="lg"
              bgGradient="linear(to-r, blue.400, purple.500)"
              bgClip="text"
            >
              Token Addresses
            </Heading>
          </Card.Header>
          <Card.Body>
            <VStack align="stretch" gap={4}>
              <Box>
                <HStack mb={2}>
                  <Text fontSize="xl">💵</Text>
                  <Text fontWeight="bold">DAI</Text>
                </HStack>
                <Input
                  value={SEPOLIA_ADDRESSES.DAI}
                  readOnly
                  fontFamily="mono"
                  fontSize="sm"
                  bg={isDarkMode ? "gray.700" : "white"}
                />
              </Box>

              <Box>
                <HStack mb={2}>
                  <Text fontSize="xl">💲</Text>
                  <Text fontWeight="bold">USDC</Text>
                </HStack>
                <Input
                  value={SEPOLIA_ADDRESSES.USDC}
                  readOnly
                  fontFamily="mono"
                  fontSize="sm"
                  bg={isDarkMode ? "gray.700" : "white"}
                />
              </Box>

              <Box>
                <HStack mb={2}>
                  <Text fontSize="xl">💰</Text>
                  <Text fontWeight="bold">USDT</Text>
                </HStack>
                <Input
                  value={SEPOLIA_ADDRESSES.USDT}
                  readOnly
                  fontFamily="mono"
                  fontSize="sm"
                  bg={isDarkMode ? "gray.700" : "white"}
                />
              </Box>

              <Box>
                <HStack mb={2}>
                  <Text fontSize="xl">⟠</Text>
                  <Text fontWeight="bold">WETH</Text>
                </HStack>
                <Input
                  value={SEPOLIA_ADDRESSES.WETH}
                  readOnly
                  fontFamily="mono"
                  fontSize="sm"
                  bg={isDarkMode ? "gray.700" : "white"}
                />
              </Box>

              <Box>
                <HStack mb={2}>
                  <Text fontSize="xl">₿</Text>
                  <Text fontWeight="bold">WBTC</Text>
                </HStack>
                <Input
                  value={SEPOLIA_ADDRESSES.WBTC}
                  readOnly
                  fontFamily="mono"
                  fontSize="sm"
                  bg={isDarkMode ? "gray.700" : "white"}
                />
              </Box>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* API Configuration */}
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
              API Configuration
            </Heading>
          </Card.Header>
          <Card.Body>
            <VStack align="stretch" gap={6}>
              <Box>
                <Text fontWeight="bold" mb={2}>Price Data Provider</Text>
                <HStack>
                  <Badge colorScheme="purple" fontSize="md" px={3} py={1}>
                    CoinGecko API
                  </Badge>
                  <Badge colorScheme="green" fontSize="sm">
                    Active
                  </Badge>
                </HStack>
                <Text fontSize="sm" color="gray.500" mt={2}>
                  Real-time token prices and 24h changes
                </Text>
              </Box>

              <Box>
                <Text fontWeight="bold" mb={2}>Refresh Interval</Text>
                <HStack>
                  <Badge colorScheme="blue" fontSize="md" px={3} py={1}>
                    60 seconds
                  </Badge>
                </HStack>
                <Text fontSize="sm" color="gray.500" mt={2}>
                  Price data updates every minute
                </Text>
              </Box>

              <Box>
                <Text fontWeight="bold" mb={2}>Rate Limits</Text>
                <Grid templateColumns="repeat(2, 1fr)" gap={4} mt={2}>
                  <VStack align="start">
                    <Text fontSize="sm" color="gray.500">Free Tier</Text>
                    <Badge colorScheme="orange">10-50 calls/min</Badge>
                  </VStack>
                  <VStack align="start">
                    <Text fontSize="sm" color="gray.500">Current Usage</Text>
                    <Badge colorScheme="green">Low</Badge>
                  </VStack>
                </Grid>
              </Box>
            </VStack>
          </Card.Body>
        </Card.Root>
      </Box>
    </>
  );
}
