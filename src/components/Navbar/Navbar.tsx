"use client";

import { HStack, Button } from "@chakra-ui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <HStack gap={2}>
      <Link href="/">
        <Button
          variant={isActive("/") ? "solid" : "ghost"}
          colorScheme={isActive("/") ? "blue" : "gray"}
          size="sm"
        >
          Home
        </Button>
      </Link>
      
      <Link href="/documentation">
        <Button
          variant={isActive("/documentation") ? "solid" : "ghost"}
          colorScheme={isActive("/documentation") ? "blue" : "gray"}
          size="sm"
        >
          Documentation
        </Button>
      </Link>
    </HStack>
  );
}
