"use client";

import { Box, Heading, Text, VStack, Card, Grid, HStack, Icon, Badge, Code } from "@chakra-ui/react";
import { FiZap, FiDollarSign, FiShield, FiTrendingUp, FiAlertCircle, FiCheckCircle } from "react-icons/fi";

export default function DocumentationPage() {
  return (
    <Box maxW="1200px" mx="auto" p={8}>
      <VStack align="start" gap={8}>
        {/* Header */}
        <VStack align="start" gap={3}>
          <Heading size="3xl">Documentation</Heading>
          <Text fontSize="xl" color="gray.600">
            Complete guide to using the Flash Loan Platform
          </Text>
        </VStack>

        {/* What are Flash Loans */}
        <Card.Root>
          <Card.Header>
            <HStack>
              <Icon as={FiZap} boxSize={6} color="blue.500" />
              <Heading size="xl">What are Flash Loans?</Heading>
            </HStack>
          </Card.Header>
          <Card.Body>
            <VStack align="start" gap={4}>
              <Text>
                Flash loans are a revolutionary DeFi primitive that allows you to borrow any amount of assets
                without collateral, as long as the loan is repaid within the same transaction.
              </Text>
              <Text>
                If the loan is not repaid, the entire transaction reverts, making flash loans completely risk-free
                for lenders.
              </Text>
              <Badge colorScheme="blue" fontSize="md" px={3} py={1}>
                No Collateral Required • Instant Execution • Atomic Transactions
              </Badge>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* How to Use */}
        <Card.Root>
          <Card.Header>
            <HStack>
              <Icon as={FiCheckCircle} boxSize={6} color="green.500" />
              <Heading size="xl">How to Use the Platform</Heading>
            </HStack>
          </Card.Header>
          <Card.Body>
            <VStack align="start" gap={6}>
              <Box>
                <Heading size="md" mb={3}>Step 1: Connect Your Wallet</Heading>
                <Text color="gray.600">
                  Click the "Connect Wallet" button in the top right corner and select your wallet provider
                  (MetaMask, WalletConnect, etc.). Make sure you're on the Sepolia testnet.
                </Text>
              </Box>

              <Box>
                <Heading size="md" mb={3}>Step 2: Select a Token</Heading>
                <Text color="gray.600">
                  Choose which token you want to borrow from the dropdown menu. Currently supported tokens with real-time prices:
                </Text>
                <HStack mt={2} gap={2} flexWrap="wrap">
                  <Badge colorScheme="blue">💵 DAI</Badge>
                  <Badge colorScheme="green">💲 USDC</Badge>
                  <Badge colorScheme="purple">💰 USDT</Badge>
                  <Badge colorScheme="cyan">⟠ WETH</Badge>
                  <Badge colorScheme="orange">₿ WBTC</Badge>
                </HStack>
              </Box>

              <Box>
                <Heading size="md" mb={3}>Step 3: Enter Amount</Heading>
                <Text color="gray.600">
                  Enter the amount you want to borrow. You can use the quick amount buttons (10, 100, 1000)
                  or enter a custom amount.
                </Text>
              </Box>

              <Box>
                <Heading size="md" mb={3}>Step 4: Review Fee</Heading>
                <Text color="gray.600">
                  The platform will automatically calculate the 0.09% fee. This fee goes to the Aave protocol
                  for providing the liquidity.
                </Text>
              </Box>

              <Box>
                <Heading size="md" mb={3}>Step 5: Execute</Heading>
                <Text color="gray.600">
                  Click "Execute Flash Loan" and confirm the transaction in your wallet. The loan will be
                  borrowed, used, and repaid all in a single transaction.
                </Text>
              </Box>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* Fees & Costs */}
        <Card.Root>
          <Card.Header>
            <HStack>
              <Icon as={FiDollarSign} boxSize={6} color="green.500" />
              <Heading size="xl">Fees & Costs</Heading>
            </HStack>
          </Card.Header>
          <Card.Body>
            <VStack align="start" gap={4}>
              <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={4} width="full">
                <Box p={4} borderWidth={1} borderRadius="md">
                  <Text fontWeight="bold" mb={2}>Flash Loan Fee</Text>
                  <Heading size="lg" color="green.500">0.09%</Heading>
                  <Text fontSize="sm" color="gray.600" mt={2}>
                    Charged by Aave V3 protocol
                  </Text>
                </Box>
                <Box p={4} borderWidth={1} borderRadius="md">
                  <Text fontWeight="bold" mb={2}>Gas Fees</Text>
                  <Heading size="lg" color="blue.500">Variable</Heading>
                  <Text fontSize="sm" color="gray.600" mt={2}>
                    Depends on network congestion
                  </Text>
                </Box>
              </Grid>
              <Text fontSize="sm" color="gray.600">
                Example: Borrowing 1000 DAI costs 0.9 DAI (0.09%) + gas fees
              </Text>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* Use Cases */}
        <Card.Root>
          <Card.Header>
            <HStack>
              <Icon as={FiTrendingUp} boxSize={6} color="purple.500" />
              <Heading size="xl">Common Use Cases</Heading>
            </HStack>
          </Card.Header>
          <Card.Body>
            <VStack align="start" gap={4}>
              <Box>
                <Heading size="md" mb={2}>1. Arbitrage</Heading>
                <Text color="gray.600">
                  Exploit price differences between different exchanges. Borrow tokens, buy on one exchange,
                  sell on another, repay the loan, and keep the profit.
                </Text>
              </Box>
              <Box>
                <Heading size="md" mb={2}>2. Collateral Swap</Heading>
                <Text color="gray.600">
                  Change your collateral type in lending protocols without closing your position. Useful for
                  managing risk or taking advantage of better rates.
                </Text>
              </Box>
              <Box>
                <Heading size="md" mb={2}>3. Liquidation</Heading>
                <Text color="gray.600">
                  Liquidate undercollateralized positions on lending platforms and earn liquidation bonuses
                  without needing upfront capital.
                </Text>
              </Box>
              <Box>
                <Heading size="md" mb={2}>4. Self-Liquidation</Heading>
                <Text color="gray.600">
                  Close your own position on a lending platform to avoid liquidation penalties by using a
                  flash loan to repay your debt.
                </Text>
              </Box>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* Security */}
        <Card.Root>
          <Card.Header>
            <HStack>
              <Icon as={FiShield} boxSize={6} color="orange.500" />
              <Heading size="xl">Security & Safety</Heading>
            </HStack>
          </Card.Header>
          <Card.Body>
            <VStack align="start" gap={4}>
              <Box>
                <Heading size="md" mb={2}>Atomic Transactions</Heading>
                <Text color="gray.600">
                  All flash loan operations happen in a single transaction. If any step fails, the entire
                  transaction reverts, ensuring you never lose funds.
                </Text>
              </Box>
              <Box>
                <Heading size="md" mb={2}>Smart Contract Audits</Heading>
                <Text color="gray.600">
                  Our contract uses battle-tested OpenZeppelin libraries and integrates with Aave V3, one of
                  the most secure DeFi protocols.
                </Text>
              </Box>
              <Box>
                <Heading size="md" mb={2}>Testnet First</Heading>
                <Text color="gray.600">
                  Always test on Sepolia testnet before using real funds. This platform is currently on testnet
                  for safe experimentation.
                </Text>
              </Box>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* Important Notes */}
        <Card.Root bg="orange.50" borderColor="orange.200">
          <Card.Header>
            <HStack>
              <Icon as={FiAlertCircle} boxSize={6} color="orange.500" />
              <Heading size="xl">Important Notes</Heading>
            </HStack>
          </Card.Header>
          <Card.Body>
            <VStack align="start" gap={3}>
              <Text fontWeight="bold">⚠️ This is a testnet deployment</Text>
              <Text>
                • Use only Sepolia testnet ETH and tokens
              </Text>
              <Text>
                • Get test tokens from the Aave faucet
              </Text>
              <Text>
                • No real money is at risk
              </Text>
              <Text>
                • Perfect for learning and experimentation
              </Text>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* Technical Details */}
        <Card.Root>
          <Card.Header>
            <Heading size="xl">Technical Details</Heading>
          </Card.Header>
          <Card.Body>
            <VStack align="start" gap={4}>
              <Box>
                <Text fontWeight="bold" mb={2}>Contract Address</Text>
                <Code fontSize="sm">0x65C8e3300599242CEFaaa62058c0Aecc05c30D73</Code>
              </Box>
              <Box>
                <Text fontWeight="bold" mb={2}>Network</Text>
                <Badge colorScheme="blue">Sepolia Testnet</Badge>
              </Box>
              <Box>
                <Text fontWeight="bold" mb={2}>Protocol</Text>
                <Badge colorScheme="purple">Aave V3</Badge>
              </Box>
              <Box>
                <Text fontWeight="bold" mb={2}>Supported Tokens</Text>
                <HStack gap={2} flexWrap="wrap">
                  <Badge>💵 DAI (18 decimals)</Badge>
                  <Badge>💲 USDC (6 decimals)</Badge>
                  <Badge>💰 USDT (6 decimals)</Badge>
                  <Badge>⟠ WETH (18 decimals)</Badge>
                  <Badge>₿ WBTC (8 decimals)</Badge>
                </HStack>
              </Box>
            </VStack>
          </Card.Body>
        </Card.Root>

        {/* Resources */}
        <Card.Root>
          <Card.Header>
            <Heading size="xl">Additional Resources</Heading>
          </Card.Header>
          <Card.Body>
            <VStack align="start" gap={3}>
              <Text>
                <strong>Aave V3 Documentation:</strong>{" "}
                <a href="https://docs.aave.com/developers/" target="_blank" rel="noopener noreferrer" style={{ color: "#3182CE" }}>
                  https://docs.aave.com/developers/
                </a>
              </Text>
              <Text>
                <strong>Get Sepolia ETH:</strong>{" "}
                <a href="https://sepoliafaucet.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#3182CE" }}>
                  https://sepoliafaucet.com/
                </a>
              </Text>
              <Text>
                <strong>Get Test Tokens:</strong>{" "}
                <a href="https://staging.aave.com/faucet/" target="_blank" rel="noopener noreferrer" style={{ color: "#3182CE" }}>
                  https://staging.aave.com/faucet/
                </a>
              </Text>
              <Text>
                <strong>Sepolia Explorer:</strong>{" "}
                <a href="https://sepolia.etherscan.io/" target="_blank" rel="noopener noreferrer" style={{ color: "#3182CE" }}>
                  https://sepolia.etherscan.io/
                </a>
              </Text>
            </VStack>
          </Card.Body>
        </Card.Root>
      </VStack>
    </Box>
  );
}
