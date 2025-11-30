"use client";

import { Box, VStack, HStack, Text, Icon, Heading } from "@chakra-ui/react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  FiHome,
  FiActivity,
  FiUsers,
  FiSettings,
  FiDollarSign,
  FiShield,
  FiBarChart2,
  FiFileText,
} from "react-icons/fi";

import logo from "../../../public/img/logo_transparent.png";

interface NavItemProps {
  icon: any;
  label: string;
  href: string;
  isActive: boolean;
}

function NavItem({ icon, label, href, isActive }: NavItemProps) {
  const { resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === "dark";

  return (
    <Link href={href} style={{ width: "100%" }}>
      <HStack
        px={4}
        py={3}
        borderRadius="lg"
        cursor="pointer"
        bg={isActive ? (isDarkMode ? "blue.900" : "blue.50") : "transparent"}
        color={isActive ? "blue.500" : isDarkMode ? "gray.300" : "gray.700"}
        _hover={{
          bg: isDarkMode ? "gray.700" : "gray.100",
        }}
        transition="all 0.2s"
      >
        <Icon as={icon} boxSize={5} />
        <Text fontWeight={isActive ? "semibold" : "medium"}>{label}</Text>
      </HStack>
    </Link>
  );
}

export function AdminSidebar() {
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const isDarkMode = resolvedTheme === "dark";

  return (
    <Box
      position="fixed"
      left={0}
      top={0}
      h="100vh"
      w="280px"
      bg={isDarkMode ? "gray.900" : "white"}
      borderRight="1px solid"
      borderColor={isDarkMode ? "gray.700" : "gray.200"}
      overflowY="auto"
      zIndex={100}
    >
      <VStack align="stretch" gap={0} h="full">
        {/* Logo Section */}
        <Box p={6} borderBottom="1px solid" borderColor={isDarkMode ? "gray.700" : "gray.200"}>
          <Link href="/admin/dashboard">
            <VStack gap={3} cursor="pointer">
              <Image src={logo.src} alt="logo" width={60} height={60} />
              <Heading
                size="md"
                bgGradient="linear(to-r, blue.400, purple.500)"
                bgClip="text"
                textAlign="center"
              >
                Flash Loan
                <br />
                Admin
              </Heading>
            </VStack>
          </Link>
        </Box>

        {/* Navigation Items */}
        <VStack align="stretch" gap={1} p={4} flex={1}>
          {/* Overview Section */}
          <Text
            fontSize="xs"
            fontWeight="bold"
            color="gray.500"
            px={4}
            py={2}
            textTransform="uppercase"
          >
            Overview
          </Text>
          <NavItem
            icon={FiHome}
            label="Dashboard"
            href="/admin/dashboard"
            isActive={pathname === "/admin/dashboard"}
          />
          <NavItem
            icon={FiBarChart2}
            label="Analytics"
            href="/admin/analytics"
            isActive={pathname === "/admin/analytics"}
          />

          {/* Management Section */}
          <Text
            fontSize="xs"
            fontWeight="bold"
            color="gray.500"
            px={4}
            py={2}
            mt={4}
            textTransform="uppercase"
          >
            Management
          </Text>
          <NavItem
            icon={FiActivity}
            label="Flash Loans"
            href="/admin/flash-loans"
            isActive={pathname === "/admin/flash-loans"}
          />
          <NavItem
            icon={FiUsers}
            label="Users"
            href="/admin/users"
            isActive={pathname === "/admin/users"}
          />
          <NavItem
            icon={FiDollarSign}
            label="Transactions"
            href="/admin/transactions"
            isActive={pathname === "/admin/transactions"}
          />

          {/* Platform Section */}
          <Text
            fontSize="xs"
            fontWeight="bold"
            color="gray.500"
            px={4}
            py={2}
            mt={4}
            textTransform="uppercase"
          >
            Platform
          </Text>
          <NavItem
            icon={FiShield}
            label="Contract Controls"
            href="/admin/controls"
            isActive={pathname === "/admin/controls"}
          />
          <NavItem
            icon={FiSettings}
            label="Settings"
            href="/admin/settings"
            isActive={pathname === "/admin/settings"}
          />
          <NavItem
            icon={FiFileText}
            label="Logs"
            href="/admin/logs"
            isActive={pathname === "/admin/logs"}
          />
        </VStack>

        {/* Footer */}
        <Box
          p={4}
          borderTop="1px solid"
          borderColor={isDarkMode ? "gray.700" : "gray.200"}
        >
          <Link href="/">
            <HStack
              px={4}
              py={3}
              borderRadius="lg"
              cursor="pointer"
              _hover={{
                bg: isDarkMode ? "gray.700" : "gray.100",
              }}
              transition="all 0.2s"
            >
              <Icon as={FiHome} boxSize={5} />
              <Text fontWeight="medium">Back to Platform</Text>
            </HStack>
          </Link>
        </Box>
      </VStack>
    </Box>
  );
}
