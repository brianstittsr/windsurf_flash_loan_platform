"use client";

import { Box, Heading, Text, VStack } from "@chakra-ui/react";
import { AdminSidebar } from "@/components/Admin";

export default function ControlsPage() {
  return (
    <>
      <AdminSidebar />
      <Box ml="280px" p={8}>
        <VStack align="start" gap={4}>
          <Heading
            size="2xl"
            bgGradient="linear(to-r, blue.400, purple.500)"
            bgClip="text"
          >
            Contract Controls
          </Heading>
          <Text color="gray.600">
            Coming soon: Advanced contract control features.
          </Text>
        </VStack>
      </Box>
    </>
  );
}
