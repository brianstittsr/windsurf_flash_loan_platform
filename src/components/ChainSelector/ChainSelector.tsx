"use client";

import { Button, HStack, Text, Badge, Box } from "@chakra-ui/react";
import { useAccount, useChainId, useSwitchChain } from "wagmi";
import { SUPPORTED_CHAINS, CHAIN_ICONS, getChainName } from "../../../lib/chains";
import { toaster } from "../Toaster";

export function ChainSelector() {
  const chainId = useChainId();
  const { isConnected } = useAccount();
  const { switchChain, isPending } = useSwitchChain();

  const currentChain = SUPPORTED_CHAINS[
    Object.keys(SUPPORTED_CHAINS).find(
      (key) => SUPPORTED_CHAINS[key].id === chainId
    ) || "sepolia"
  ];

  const handleSwitchChain = async (targetChainId: number) => {
    if (!isConnected) {
      toaster.create({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to switch chains",
        type: "error",
        duration: 5000,
      });
      return;
    }

    try {
      switchChain({ chainId: targetChainId });
      toaster.create({
        title: "Switching Chain",
        description: `Switching to ${getChainName(targetChainId)}...`,
        type: "info",
        duration: 3000,
      });
    } catch (error) {
      console.error("Chain switch error:", error);
      toaster.create({
        title: "Chain Switch Failed",
        description: "Failed to switch chain. Please try again.",
        type: "error",
        duration: 5000,
      });
    }
  };

  return (
    <Box>
      <Text fontSize="sm" fontWeight="medium" mb={2} color="gray.400">
        Select Network
      </Text>
      <HStack gap={2} flexWrap="wrap">
        {Object.values(SUPPORTED_CHAINS).map((chain) => {
          const isActive = chain.id === chainId;
          const icon = CHAIN_ICONS[chain.id] || "🔗";

          return (
            <Button
              key={chain.id}
              size="sm"
              variant={isActive ? "solid" : "outline"}
              colorPalette={isActive ? "blue" : "gray"}
              onClick={() => handleSwitchChain(chain.id)}
              disabled={isPending || !isConnected}
              position="relative"
            >
              <HStack gap={2}>
                <Text>{icon}</Text>
                <Text>{chain.shortName}</Text>
                {isActive && (
                  <Badge colorScheme="green" fontSize="xs" ml={1}>
                    Active
                  </Badge>
                )}
              </HStack>
            </Button>
          );
        })}
      </HStack>
      
      {!isConnected && (
        <Text fontSize="xs" color="gray.500" mt={2}>
          Connect your wallet to switch networks
        </Text>
      )}

      {isConnected && currentChain && (
        <HStack mt={3} gap={2}>
          <Badge colorScheme="blue" fontSize="xs">
            {CHAIN_ICONS[currentChain.id]} {currentChain.name}
          </Badge>
          <Text fontSize="xs" color="gray.500">
            {currentChain.nativeCurrency.symbol} for gas
          </Text>
        </HStack>
      )}
    </Box>
  );
}
