"use client";

import { Box, Heading, Text, VStack, HStack, Card, Badge, Table } from "@chakra-ui/react";
import { useTheme } from "next-themes";
import { AdminSidebar } from "./AdminSidebar";
import { SUPPORTED_TOKENS } from "../../../lib/contracts";

// Mock transaction data for demonstration
const mockTransactions = [
  {
    id: "1",
    hash: "0x1234...5678",
    user: "0xabcd...ef01",
    token: "DAI",
    amount: "1000",
    fee: "0.9",
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    status: "success",
  },
  {
    id: "2",
    hash: "0x8765...4321",
    user: "0x9876...5432",
    token: "USDC",
    amount: "500",
    fee: "0.45",
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    status: "success",
  },
  {
    id: "3",
    hash: "0xabcd...1234",
    user: "0x1111...2222",
    token: "WETH",
    amount: "2.5",
    fee: "0.00225",
    timestamp: new Date(Date.now() - 10800000).toISOString(),
    status: "success",
  },
];

export function AdminTransactionHistory() {
  const { resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === "dark";

  const getTokenIcon = (symbol: string) => {
    const token = SUPPORTED_TOKENS.find((t) => t.symbol === symbol);
    return token?.icon || "💰";
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <>
      <AdminSidebar />
      <Box ml="280px" p={8}>
        {/* Hero Section */}
        <VStack gap={6} mb={12} textAlign="center" py={8}>
          <Badge colorScheme="purple" fontSize="sm" px={3} py={1} borderRadius="full">
            Transaction History
          </Badge>
          
          <Heading 
            as="h1" 
            fontSize={{ base: "3xl", md: "5xl" }} 
            fontWeight="bold"
            bgGradient="linear(to-r, blue.400, purple.500)"
            bgClip="text"
          >
            Flash Loan Transactions
          </Heading>
          
          <Text fontSize={{ base: "lg", md: "xl" }} color="gray.600" maxW="2xl">
            Complete history of all flash loan executions
          </Text>
        </VStack>

        {/* Summary Cards */}
        <HStack gap={6} mb={8} justify="center">
          <Card.Root 
            bg={isDarkMode ? "gray.800" : "white"}
            borderColor={isDarkMode ? "gray.700" : "gray.200"}
          >
            <Card.Body>
              <VStack gap={2}>
                <Text fontSize="sm" color="gray.500">Total Transactions</Text>
                <Heading 
                  size="xl"
                  bgGradient="linear(to-r, blue.400, purple.500)"
                  bgClip="text"
                >
                  {mockTransactions.length}
                </Heading>
              </VStack>
            </Card.Body>
          </Card.Root>

          <Card.Root 
            bg={isDarkMode ? "gray.800" : "white"}
            borderColor={isDarkMode ? "gray.700" : "gray.200"}
          >
            <Card.Body>
              <VStack gap={2}>
                <Text fontSize="sm" color="gray.500">Success Rate</Text>
                <Heading 
                  size="xl"
                  bgGradient="linear(to-r, green.400, blue.500)"
                  bgClip="text"
                >
                  100%
                </Heading>
              </VStack>
            </Card.Body>
          </Card.Root>

          <Card.Root 
            bg={isDarkMode ? "gray.800" : "white"}
            borderColor={isDarkMode ? "gray.700" : "gray.200"}
          >
            <Card.Body>
              <VStack gap={2}>
                <Text fontSize="sm" color="gray.500">Total Fees</Text>
                <Heading 
                  size="xl"
                  bgGradient="linear(to-r, purple.400, pink.500)"
                  bgClip="text"
                >
                  $1.58
                </Heading>
              </VStack>
            </Card.Body>
          </Card.Root>
        </HStack>

        {/* Transactions Table */}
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
              Recent Transactions
            </Heading>
          </Card.Header>
          <Card.Body>
            <Box overflowX="auto">
              <Table.Root size="lg" variant="outline">
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeader>Transaction</Table.ColumnHeader>
                    <Table.ColumnHeader>User</Table.ColumnHeader>
                    <Table.ColumnHeader>Token</Table.ColumnHeader>
                    <Table.ColumnHeader>Amount</Table.ColumnHeader>
                    <Table.ColumnHeader>Fee</Table.ColumnHeader>
                    <Table.ColumnHeader>Time</Table.ColumnHeader>
                    <Table.ColumnHeader>Status</Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {mockTransactions.map((tx) => (
                    <Table.Row key={tx.id}>
                      <Table.Cell>
                        <Text fontFamily="mono" fontSize="sm" color="blue.500">
                          {tx.hash}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Text fontFamily="mono" fontSize="sm">
                          {tx.user}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        <HStack gap={2}>
                          <Text fontSize="lg">{getTokenIcon(tx.token)}</Text>
                          <Text fontWeight="bold">{tx.token}</Text>
                        </HStack>
                      </Table.Cell>
                      <Table.Cell>
                        <Text fontWeight="semibold">{tx.amount}</Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Text color="gray.500">{tx.fee}</Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Text fontSize="sm" color="gray.500">
                          {formatTimestamp(tx.timestamp)}
                        </Text>
                      </Table.Cell>
                      <Table.Cell>
                        <Badge colorScheme="green">
                          {tx.status}
                        </Badge>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>
            </Box>

            {mockTransactions.length === 0 && (
              <VStack py={12} gap={3}>
                <Text fontSize="2xl">📊</Text>
                <Text color="gray.500">No transactions yet</Text>
                <Text fontSize="sm" color="gray.600">
                  Flash loan transactions will appear here once executed
                </Text>
              </VStack>
            )}
          </Card.Body>
        </Card.Root>

        {/* Note */}
        <Card.Root 
          mt={6}
          bg={isDarkMode ? "blue.900" : "blue.50"}
          borderColor={isDarkMode ? "blue.700" : "blue.200"}
        >
          <Card.Body>
            <HStack gap={3}>
              <Text fontSize="2xl">ℹ️</Text>
              <VStack align="start" gap={1}>
                <Text fontWeight="bold">Note: Demo Data</Text>
                <Text fontSize="sm" color="gray.600">
                  This page currently shows mock transaction data. In production, this will display real
                  flash loan transactions from the blockchain by listening to contract events.
                </Text>
              </VStack>
            </HStack>
          </Card.Body>
        </Card.Root>
      </Box>
    </>
  );
}
