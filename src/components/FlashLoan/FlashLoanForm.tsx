"use client";

import { useState, useEffect } from "react";
import { useAccount, useChainId } from "wagmi";
import { type Address } from "viem";
import {
  Box,
  Button,
  Card,
  Flex,
  Heading,
  Input,
  Text,
  VStack,
  HStack,
  Badge,
  Alert,
  Spinner,
  createListCollection,
} from "@chakra-ui/react";
import { SelectRoot, SelectTrigger, SelectContent, SelectItem, SelectValueText } from "@chakra-ui/react/select";
import { toaster } from "../Toaster";
import { useFlashLoan, useFlashLoanCalculations } from "../../hooks/useFlashLoan";
import { useTokenPrices } from "../../hooks/useTokenPrices";
import { useTokenBalance } from "../../hooks/useTokenBalance";
import { useGasEstimation } from "../../hooks/useGasEstimation";
import { ChainSelector } from "../ChainSelector";
import { SUPPORTED_TOKENS, FLASH_LOAN_PREMIUM_BPS } from "../../../lib/contracts";
import { getChainTokens, type TokenConfig } from "../../../lib/chains";

type TokenType = typeof SUPPORTED_TOKENS[number] | TokenConfig;

export function FlashLoanForm() {
  const { isConnected } = useAccount();
  const chainId = useChainId();
  
  // Get tokens for current chain
  const chainTokens = getChainTokens(chainId);
  const availableTokens = chainTokens.length > 0 ? chainTokens : SUPPORTED_TOKENS;
  
  const [selectedToken, setSelectedToken] = useState<TokenType>(availableTokens[0]);
  
  // Update selected token when chain changes
  useEffect(() => {
    setSelectedToken(availableTokens[0]);
  }, [chainId]);
  const [amount, setAmount] = useState("");

  const { fee, repayment } = useFlashLoanCalculations(amount, selectedToken.decimals);
  const { formatPrice, calculateUsdValue, getChange24h, isLoading: pricesLoading } = useTokenPrices();
  const { 
    tokenBalance, 
    ethBalance, 
    hasEnoughGas, 
    hasEnoughTokens,
    isLoading: isLoadingBalance 
  } = useTokenBalance({
    tokenAddress: selectedToken.address as Address,
    decimals: selectedToken.decimals,
  });

  const {
    estimatedGasEth,
    estimatedGasUsd,
    gasPriceGwei,
    isHighGas,
    isLoading: isLoadingGas
  } = useGasEstimation({
    asset: selectedToken.address as Address,
    amount,
    decimals: selectedToken.decimals,
  });

  const {
    executeFlashLoan,
    isLoading,
    isSuccess,
    isError,
    error,
    txHash,
    reset,
  } = useFlashLoan({
    asset: selectedToken.address as Address,
    amount,
    decimals: selectedToken.decimals,
  });

  const handleAmountChange = (value: string) => {
    // Only allow numbers and decimal point
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString());
  };

  const handleExecute = () => {
    if (!isConnected) {
      toaster.create({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to execute flash loans",
        type: "error",
        duration: 5000,
      });
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toaster.create({
        title: "Invalid Amount",
        description: "Please enter a valid loan amount greater than 0",
        type: "error",
        duration: 5000,
      });
      return;
    }

    // Check gas balance
    if (!hasEnoughGas) {
      toaster.create({
        title: "Insufficient Gas",
        description: `You need at least 0.001 ETH for gas fees. Current balance: ${parseFloat(ethBalance).toFixed(4)} ETH`,
        type: "error",
        duration: 8000,
      });
      return;
    }

    // Check if user needs to repay the flash loan
    if (!hasEnoughTokens(repayment)) {
      toaster.create({
        title: "Insufficient Balance for Repayment",
        description: `You need ${repayment} ${selectedToken.symbol} to repay the flash loan (including ${fee} ${selectedToken.symbol} fee). Current balance: ${parseFloat(tokenBalance).toFixed(6)} ${selectedToken.symbol}`,
        type: "warning",
        duration: 10000,
      });
      // Allow to continue - they might be doing arbitrage or other strategies
    }

    try {
      toaster.create({
        title: "Initiating Flash Loan",
        description: `Borrowing ${amount} ${selectedToken.symbol}...`,
        type: "info",
        duration: 3000,
      });
      executeFlashLoan();
    } catch (err) {
      console.error("Flash loan execution error:", err);
      toaster.create({
        title: "Execution Failed",
        description: "Failed to initiate flash loan. Please try again.",
        type: "error",
        duration: 5000,
      });
    }
  };

  const handleReset = () => {
    reset();
    setAmount("");
    toaster.create({
      title: "Form Reset",
      description: "Ready for a new flash loan",
      type: "info",
      duration: 2000,
    });
  };

  // Show success toast when transaction succeeds
  useEffect(() => {
    if (isSuccess && txHash) {
      toaster.create({
        title: "Flash Loan Successful! 🎉",
        description: `Transaction: ${txHash.slice(0, 10)}...${txHash.slice(-8)}`,
        type: "success",
        duration: 8000,
        action: {
          label: "View on Etherscan",
          onClick: () => window.open(`https://sepolia.etherscan.io/tx/${txHash}`, "_blank"),
        },
      });
    }
  }, [isSuccess, txHash]);

  // Show error toast when transaction fails
  useEffect(() => {
    if (isError && error) {
      const errorMessage = error.message || "Unknown error occurred";
      let userFriendlyMessage = "Transaction failed. Please try again.";
      
      if (errorMessage.includes("insufficient funds")) {
        userFriendlyMessage = "Insufficient ETH for gas fees. Please add more ETH to your wallet.";
      } else if (errorMessage.includes("user rejected")) {
        userFriendlyMessage = "Transaction was rejected. No worries, try again when ready!";
      } else if (errorMessage.includes("nonce")) {
        userFriendlyMessage = "Transaction nonce error. Please reset your wallet or try again.";
      }

      toaster.create({
        title: "Transaction Failed",
        description: userFriendlyMessage,
        type: "error",
        duration: 8000,
      });
    }
  }, [isError, error]);

  return (
    <Card.Root maxW="600px" mx="auto" p={6}>
      <Card.Body>
        <VStack gap={6} align="stretch">
          <Heading size="lg">Execute Flash Loan</Heading>

          <Text color="gray.400" fontSize="sm">
            Borrow tokens instantly with Aave V3 flash loans. No collateral required - just pay a{" "}
            {FLASH_LOAN_PREMIUM_BPS / 100}% fee.
          </Text>

          {/* Chain Selector */}
          <ChainSelector />

          {/* Token Selection */}
          <Box>
            <Flex justify="space-between" mb={2}>
              <Text fontWeight="medium">Select Token</Text>
              {!pricesLoading && (
                <HStack gap={1}>
                  <Text fontSize="sm" fontWeight="bold">
                    {formatPrice(selectedToken.symbol)}
                  </Text>
                  <Badge
                    colorScheme={getChange24h(selectedToken.symbol) >= 0 ? "green" : "red"}
                    fontSize="xs"
                  >
                    {getChange24h(selectedToken.symbol) >= 0 ? "+" : ""}
                    {getChange24h(selectedToken.symbol).toFixed(2)}%
                  </Badge>
                </HStack>
              )}
            </Flex>
            <SelectRoot
              collection={createListCollection({
                items: availableTokens.map((token) => ({
                  label: `${token.icon} ${token.symbol} - ${token.name}`,
                  value: token.symbol,
                })),
              })}
              value={[selectedToken.symbol]}
              onValueChange={(details) => {
                const token = availableTokens.find((t) => t.symbol === details.value[0]);
                if (token) setSelectedToken(token);
              }}
              size="lg"
            >
              <SelectTrigger>
                <SelectValueText placeholder="Select token" />
              </SelectTrigger>
              <SelectContent>
                {availableTokens.map((token) => (
                  <SelectItem key={token.symbol} item={token.symbol}>
                    {token.icon} {token.symbol} - {token.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </SelectRoot>
            <Text mt={1} fontSize="xs" color="gray.500">
              Contract: {selectedToken.address}
            </Text>
          </Box>

          {/* Balance Display */}
          {isConnected && !isLoadingBalance && (
            <Box p={3} bg="gray.800" borderRadius="md">
              <VStack align="stretch" gap={2}>
                <Flex justify="space-between">
                  <Text fontSize="sm" color="gray.400">Your {selectedToken.symbol} Balance:</Text>
                  <Text fontSize="sm" fontWeight="bold" color="blue.400">
                    {parseFloat(tokenBalance).toFixed(6)} {selectedToken.symbol}
                  </Text>
                </Flex>
                <Flex justify="space-between">
                  <Text fontSize="sm" color="gray.400">ETH Balance (for gas):</Text>
                  <HStack gap={2}>
                    <Text fontSize="sm" fontWeight="bold" color={hasEnoughGas ? "green.400" : "red.400"}>
                      {parseFloat(ethBalance).toFixed(4)} ETH
                    </Text>
                    {!hasEnoughGas && (
                      <Badge colorScheme="red" fontSize="xs">Low</Badge>
                    )}
                  </HStack>
                </Flex>
              </VStack>
            </Box>
          )}

          {/* Amount Input */}
          <Box>
            <Flex justify="space-between" mb={2}>
              <Text fontWeight="medium">Loan Amount</Text>
              <Badge colorPalette="blue">{selectedToken.symbol}</Badge>
            </Flex>
            <Input
              type="text"
              value={amount}
              onChange={(e) => handleAmountChange(e.target.value)}
              placeholder="0.0"
              size="lg"
              fontSize="2xl"
              disabled={isLoading}
            />
            {amount && parseFloat(amount) > 0 && !pricesLoading && (
              <Text mt={2} fontSize="sm" color="gray.500">
                ≈ {calculateUsdValue(selectedToken.symbol, amount, selectedToken.decimals)}
              </Text>
            )}

            {/* Quick Amount Buttons */}
            <HStack mt={3} gap={2}>
              <Button size="sm" variant="outline" onClick={() => handleQuickAmount(10)}>
                10
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleQuickAmount(100)}>
                100
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleQuickAmount(1000)}>
                1,000
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleQuickAmount(10000)}>
                10,000
              </Button>
            </HStack>
          </Box>

          {/* Fee Calculation */}
          {amount && parseFloat(amount) > 0 && (
            <Box p={4} bg="gray.800" borderRadius="md">
              <VStack align="stretch" gap={2}>
                <Flex justify="space-between">
                  <Text color="gray.400">Loan Amount:</Text>
                  <Text fontWeight="bold">
                    {parseFloat(amount).toLocaleString()} {selectedToken.symbol}
                  </Text>
                </Flex>
                <Flex justify="space-between">
                  <Text color="gray.400">Flash Loan Fee ({FLASH_LOAN_PREMIUM_BPS / 100}%):</Text>
                  <Text color="yellow.400">
                    {parseFloat(fee).toFixed(6)} {selectedToken.symbol}
                  </Text>
                </Flex>
                <Box h="1px" bg="gray.700" />
                <Flex justify="space-between">
                  <Text color="gray.400" fontWeight="bold">
                    Total Repayment:
                  </Text>
                  <Text fontWeight="bold" color="green.400">
                    {parseFloat(repayment).toLocaleString()} {selectedToken.symbol}
                  </Text>
                </Flex>
              </VStack>
            </Box>
          )}

          {/* Gas Estimation */}
          {amount && parseFloat(amount) > 0 && !isLoadingGas && (
            <Box p={4} bg="gray.800" borderRadius="md" borderWidth="1px" borderColor={isHighGas ? "orange.500" : "gray.700"}>
              <VStack align="stretch" gap={2}>
                <Flex justify="space-between" align="center">
                  <HStack gap={2}>
                    <Text color="gray.400" fontSize="sm">Estimated Gas:</Text>
                    {isHighGas && (
                      <Badge colorScheme="orange" fontSize="xs">High</Badge>
                    )}
                  </HStack>
                  <VStack align="end" gap={0}>
                    <Text fontWeight="bold" color="blue.400" fontSize="sm">
                      {parseFloat(estimatedGasEth).toFixed(6)} ETH
                    </Text>
                    <Text fontSize="xs" color="gray.500">
                      {estimatedGasUsd}
                    </Text>
                  </VStack>
                </Flex>
                <Flex justify="space-between">
                  <Text color="gray.400" fontSize="sm">Gas Price:</Text>
                  <Text fontSize="sm" color={isHighGas ? "orange.400" : "gray.300"}>
                    {parseFloat(gasPriceGwei).toFixed(2)} gwei
                  </Text>
                </Flex>
                {isHighGas && (
                  <Alert.Root status="warning" size="sm" mt={2}>
                    <Alert.Indicator />
                    <Alert.Description fontSize="xs">
                      Gas prices are currently high. Consider waiting for lower fees.
                    </Alert.Description>
                  </Alert.Root>
                )}
              </VStack>
            </Box>
          )}

          {/* Status Messages */}
          {isSuccess && txHash && (
            <Alert.Root status="success">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>Flash Loan Executed!</Alert.Title>
                <Alert.Description>
                  <Text>Transaction: {txHash.slice(0, 10)}...{txHash.slice(-8)}</Text>
                  <Button
                    asChild
                    size="sm"
                    mt={2}
                    variant="outline"
                  >
                    <a
                      href={`https://sepolia.etherscan.io/tx/${txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on Etherscan
                    </a>
                  </Button>
                </Alert.Description>
              </Alert.Content>
            </Alert.Root>
          )}

          {isError && error && (
            <Alert.Root status="error">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>Transaction Failed</Alert.Title>
                <Alert.Description>
                  {error.message.includes("insufficient")
                    ? "Insufficient balance or liquidity"
                    : error.message.includes("rejected")
                      ? "Transaction rejected by user"
                      : error.message}
                </Alert.Description>
              </Alert.Content>
            </Alert.Root>
          )}

          {/* Action Buttons */}
          {!isSuccess ? (
            <Button
              colorPalette="blue"
              size="lg"
              onClick={handleExecute}
              disabled={!isConnected || !amount || parseFloat(amount) <= 0 || isLoading}
              w="full"
              loading={isLoading}
            >
              {isLoading ? (
                <HStack gap={2}>
                  <Spinner size="sm" />
                  <Text>Executing Flash Loan...</Text>
                </HStack>
              ) : !isConnected ? (
                "Connect Wallet First"
              ) : (
                `Borrow ${amount || "0"} ${selectedToken.symbol}`
              )}
            </Button>
          ) : (
            <Button 
              colorPalette="green" 
              size="lg" 
              onClick={handleReset} 
              w="full"
            >
              ✨ Execute Another Flash Loan
            </Button>
          )}

          {/* Warning */}
          {!isConnected && (
            <Alert.Root status="warning">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Description>
                  Please connect your wallet to Sepolia testnet to execute flash loans.
                </Alert.Description>
              </Alert.Content>
            </Alert.Root>
          )}
        </VStack>
      </Card.Body>
    </Card.Root>
  );
}
