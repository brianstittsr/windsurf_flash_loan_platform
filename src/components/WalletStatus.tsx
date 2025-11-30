"use client";

import { useAccount, useBalance, useChainId } from "wagmi";
import {
  Box,
  HStack,
  Text,
  Badge,
  Skeleton,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

export default function WalletStatus() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { data: balance, isLoading } = useBalance({
    address: address,
  });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  if (!isConnected || !address) {
    return (
      <Box p="6" borderRadius="lg" border="1px" textAlign="center">
        <Text color="gray.500">Connect your wallet to get started</Text>
      </Box>
    );
  }

  const getChainName = (chainId: number): string => {
    const chains: Record<number, string> = {
      1: "Ethereum Mainnet",
      11155111: "Sepolia Testnet",
      137: "Polygon",
      56: "BSC",
      97: "BSC Testnet",
    };
    return chains[chainId] || `Chain ${chainId}`;
  };

  const getChainBadgeColor = (chainId: number): string => {
    const colors: Record<number, string> = {
      1: "blue",
      11155111: "purple",
      137: "purple",
      56: "yellow",
      97: "orange",
    };
    return colors[chainId] || "gray";
  };

  return (
    <Box p="6" borderRadius="lg" border="1px">
      <Box display="flex" flexDirection="column" gap="4">
        {/* Header */}
        <HStack justifyContent="space-between">
          <Text fontSize="lg" fontWeight="bold">
            Wallet Status
          </Text>
          <Badge colorScheme="green">Connected</Badge>
        </HStack>

        {/* Network */}
        <Box>
          <Text fontSize="sm" color="gray.500" mb="1">
            Network
          </Text>
          <Badge colorScheme={getChainBadgeColor(chainId)} fontSize="md" px="3" py="1">
            {getChainName(chainId)}
          </Badge>
        </Box>

        {/* Address */}
        <Box>
          <Text fontSize="sm" color="gray.500" mb="1">
            Address
          </Text>
          <Text fontSize="sm" fontFamily="mono" wordBreak="break-all">
            {address}
          </Text>
        </Box>

        {/* Balance */}
        <Box>
          <Text fontSize="sm" color="gray.500" mb="1">
            Balance
          </Text>
          {isLoading ? (
            <Skeleton height="30px" width="150px" />
          ) : (
            <>
              <Text fontSize="2xl" fontWeight="bold">
                {balance?.formatted
                  ? parseFloat(balance.formatted).toFixed(4)
                  : "0.0000"}{" "}
                {balance?.symbol || "ETH"}
              </Text>
              <Text fontSize="sm" color="gray.500">
                Native token balance
              </Text>
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
}
