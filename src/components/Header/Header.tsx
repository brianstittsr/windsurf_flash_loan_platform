"use client";
import { type FC } from "react";

import { HStack, Heading, Button, Icon } from "@chakra-ui/react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import Image from "next/image";
import Link from "next/link";
import { FiShield } from "react-icons/fi";

import { useWindowSize } from "@/hooks/useWindowSize";
import { useAdmin } from "@/contexts/AdminContext";

import logo from "../../../public/img/logo_transparent.png";
import { DarkModeButton } from "../DarkModeButton";
import { Navbar } from "../Navbar";

const Header: FC = () => {
  const { isTablet } = useWindowSize();
  const { isAdmin } = useAdmin();

  return (
    <HStack
      as="header"
      p="1.5rem"
      position="sticky"
      top={0}
      zIndex={10}
      justifyContent="space-between"
    >
      <HStack gap={4}>
        <Link href="/">
          <Image src={logo.src} alt="logo" width={45} height={45} style={{ cursor: "pointer" }} />
        </Link>
        {!isTablet && (
          <Link href="/" style={{ textDecoration: "none" }}>
            <Heading 
              as="h1" 
              fontSize="1.5rem" 
              className="text-shadow"
              bgGradient="linear(to-r, blue.400, purple.500)"
              bgClip="text"
              fontWeight="bold"
              cursor="pointer"
            >
              Flash Loan Platform
            </Heading>
          </Link>
        )}
        <Navbar />
      </HStack>

      <HStack gap={2}>
        {isAdmin && (
          <Link href="/admin">
            <Button variant="outline" colorScheme="purple" size="sm">
              <Icon as={FiShield} mr={1} />
              Admin
            </Button>
          </Link>
        )}
        <ConnectButton />
        <DarkModeButton />
      </HStack>
    </HStack>
  );
};

export default Header;
