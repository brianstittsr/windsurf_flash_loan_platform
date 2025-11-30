"use client";

import { Box, Heading, Text } from "@chakra-ui/react";
import WalletStatus from "@/components/WalletStatus";
import WalletConnect from "@/components/WalletConnect";
import { Header, Footer } from "@/components";

export default function FlashLoanPage() {
  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Header />

      <Box as="main" flex="1" p="8" maxWidth="1200px" width="100%" mx="auto">
        {/* Page Header */}
        <Box mb="8" textAlign="center">
          <Heading as="h1" size="2xl" mb="4">
            Flash Loan Platform
          </Heading>
          <Text fontSize="lg" color="gray.500">
            Execute flash loans across multiple chains with ease
          </Text>
        </Box>

        {/* Connect Wallet Section */}
        <Box mb="8" display="flex" justifyContent="center">
          <WalletConnect />
        </Box>

        {/* Wallet Status */}
        <Box maxWidth="600px" mx="auto">
          <WalletStatus />
        </Box>

        {/* Coming Soon Section */}
        <Box mt="12" p="8" borderRadius="lg" border="1px" textAlign="center">
          <Heading as="h3" size="lg" mb="4">
            🚀 Coming Soon
          </Heading>
          <Text color="gray.500" mb="2">
            • Flash loan execution interface
          </Text>
          <Text color="gray.500" mb="2">
            • Multi-token support (DAI, USDC, USDT, WETH, WBTC)
          </Text>
          <Text color="gray.500" mb="2">
            • Multi-chain support (Ethereum, BSC, Polygon, Tron)
          </Text>
          <Text color="gray.500" mb="2">
            • Real-time transaction status
          </Text>
          <Text color="gray.500">
            • Transaction history and analytics
          </Text>
        </Box>
      </Box>

      <Footer />
    </Box>
  );
}
