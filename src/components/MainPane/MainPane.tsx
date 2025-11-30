"use client";

import { type FC } from "react";

import { Box, Heading, Text, VStack, HStack, Badge, Icon, Grid } from "@chakra-ui/react";
import { useTheme } from "next-themes";
import { useAccount } from "wagmi";
import { FiZap, FiDollarSign, FiTrendingUp, FiShield } from "react-icons/fi";

import { FlashLoanForm } from "../FlashLoan/FlashLoanForm";

const MainPane: FC = () => {
  const { isConnected } = useAccount();
  const { resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === "dark";

  return (
    <Box maxW="1400px" mx="auto" px={4}>
      {/* Hero Section */}
      <VStack gap={6} mb={12} textAlign="center" py={8}>
        <Badge colorScheme="blue" fontSize="sm" px={3} py={1} borderRadius="full">
          Powered by Aave V3
        </Badge>
        
        <Heading 
          as="h1" 
          fontSize={{ base: "3xl", md: "5xl" }} 
          fontWeight="bold"
          bgGradient="linear(to-r, blue.400, purple.500)"
          bgClip="text"
        >
          Flash Loan Platform
        </Heading>
        
        <Text fontSize={{ base: "lg", md: "xl" }} color="gray.600" maxW="2xl">
          Execute instant, uncollateralized loans on Ethereum Sepolia testnet. 
          Borrow, use, and repay in a single transaction.
        </Text>
      </VStack>

      {/* How It Works Section */}
      <Box 
        bg={isDarkMode ? "gray.800" : "gray.50"} 
        borderRadius="2xl" 
        p={8} 
        mb={8}
        border={isDarkMode ? "1px solid" : "none"}
        borderColor="gray.700"
      >
        <Heading as="h2" fontSize="2xl" mb={6} textAlign="center">
          How Flash Loans Work
        </Heading>
        
        <Grid templateColumns={{ base: "1fr", md: "repeat(4, 1fr)" }} gap={6}>
          <VStack gap={3}>
            <Box 
              bg={isDarkMode ? "blue.900" : "blue.100"} 
              p={4} 
              borderRadius="full"
            >
              <Icon as={FiZap} boxSize={8} color="blue.500" />
            </Box>
            <Text fontWeight="bold" fontSize="lg">1. Request Loan</Text>
            <Text fontSize="sm" textAlign="center" color="gray.600">
              Borrow any amount of tokens instantly without collateral
            </Text>
          </VStack>

          <VStack gap={3}>
            <Box 
              bg={isDarkMode ? "purple.900" : "purple.100"} 
              p={4} 
              borderRadius="full"
            >
              <Icon as={FiTrendingUp} boxSize={8} color="purple.500" />
            </Box>
            <Text fontWeight="bold" fontSize="lg">2. Use Funds</Text>
            <Text fontSize="sm" textAlign="center" color="gray.600">
              Execute your strategy: arbitrage, liquidations, or swaps
            </Text>
          </VStack>

          <VStack gap={3}>
            <Box 
              bg={isDarkMode ? "green.900" : "green.100"} 
              p={4} 
              borderRadius="full"
            >
              <Icon as={FiDollarSign} boxSize={8} color="green.500" />
            </Box>
            <Text fontWeight="bold" fontSize="lg">3. Repay + Fee</Text>
            <Text fontSize="sm" textAlign="center" color="gray.600">
              Return the loan plus 0.09% fee in the same transaction
            </Text>
          </VStack>

          <VStack gap={3}>
            <Box 
              bg={isDarkMode ? "orange.900" : "orange.100"} 
              p={4} 
              borderRadius="full"
            >
              <Icon as={FiShield} boxSize={8} color="orange.500" />
            </Box>
            <Text fontWeight="bold" fontSize="lg">4. Atomic Safety</Text>
            <Text fontSize="sm" textAlign="center" color="gray.600">
              If repayment fails, the entire transaction reverts
            </Text>
          </VStack>
        </Grid>
      </Box>

      {/* Flash Loan Form */}
      <Box 
        bg={isDarkMode ? "gray.800" : "white"} 
        borderRadius="2xl" 
        p={8}
        border={isDarkMode ? "1px solid" : "1px solid"}
        borderColor={isDarkMode ? "gray.700" : "gray.200"}
        boxShadow="xl"
        mb={8}
      >
        <Heading as="h2" fontSize="2xl" mb={6}>
          Execute Flash Loan
        </Heading>
        
        {!isConnected ? (
          <VStack gap={4} py={8}>
            <Icon as={FiZap} boxSize={12} color="blue.500" />
            <Text fontSize="lg" color="gray.600">
              Connect your wallet to start executing flash loans
            </Text>
            <Text fontSize="sm" color="gray.500">
              Make sure you're on Sepolia testnet
            </Text>
          </VStack>
        ) : (
          <FlashLoanForm />
        )}
      </Box>

      {/* Key Features */}
      <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={6} mb={8}>
        <Box 
          bg={isDarkMode ? "gray.800" : "gray.50"} 
          p={6} 
          borderRadius="xl"
          border={isDarkMode ? "1px solid" : "none"}
          borderColor="gray.700"
        >
          <HStack mb={3}>
            <Icon as={FiZap} color="blue.500" boxSize={6} />
            <Text fontWeight="bold" fontSize="lg">Instant Execution</Text>
          </HStack>
          <Text fontSize="sm" color="gray.600">
            Borrow and repay in a single atomic transaction with no waiting time
          </Text>
        </Box>

        <Box 
          bg={isDarkMode ? "gray.800" : "gray.50"} 
          p={6} 
          borderRadius="xl"
          border={isDarkMode ? "1px solid" : "none"}
          borderColor="gray.700"
        >
          <HStack mb={3}>
            <Icon as={FiShield} color="green.500" boxSize={6} />
            <Text fontWeight="bold" fontSize="lg">No Collateral</Text>
          </HStack>
          <Text fontSize="sm" color="gray.600">
            Access large amounts of capital without putting up any collateral
          </Text>
        </Box>

        <Box 
          bg={isDarkMode ? "gray.800" : "gray.50"} 
          p={6} 
          borderRadius="xl"
          border={isDarkMode ? "1px solid" : "none"}
          borderColor="gray.700"
        >
          <HStack mb={3}>
            <Icon as={FiDollarSign} color="purple.500" boxSize={6} />
            <Text fontWeight="bold" fontSize="lg">Low Fees</Text>
          </HStack>
          <Text fontSize="sm" color="gray.600">
            Only 0.09% fee on borrowed amount, powered by Aave V3 protocol
          </Text>
        </Box>
      </Grid>

      {/* Contract Info */}
      <Box 
        bg={isDarkMode ? "blue.900" : "blue.50"} 
        borderRadius="xl" 
        p={6}
        border={isDarkMode ? "1px solid" : "none"}
        borderColor="blue.700"
      >
        <VStack gap={2} align="start">
          <Text fontWeight="bold" color="blue.600">Smart Contract</Text>
          <Text fontSize="sm" fontFamily="mono" color="gray.600">
            0x65C8e3300599242CEFaaa62058c0Aecc05c30D73
          </Text>
          <Text fontSize="xs" color="gray.500">
            Deployed on Sepolia Testnet • Powered by Aave V3
          </Text>
        </VStack>
      </Box>
    </Box>
  );
};

export default MainPane;
