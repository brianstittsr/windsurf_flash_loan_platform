"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Box, Button, Text, Badge } from "@chakra-ui/react";

export default function WalletConnect() {

  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
        openChainModal,
        openConnectModal,
        authenticationStatus,
        mounted,
      }) => {
        const ready = mounted && authenticationStatus !== "loading";
        const connected =
          ready &&
          account &&
          chain &&
          (!authenticationStatus || authenticationStatus === "authenticated");

        return (
          <Box
            {...(!ready && {
              "aria-hidden": true,
              style: {
                opacity: 0,
                pointerEvents: "none",
                userSelect: "none",
              },
            })}
          >
            {(() => {
              if (!connected) {
                return (
                  <Button
                    onClick={openConnectModal}
                    colorScheme="blue"
                    size="lg"
                    fontWeight="bold"
                    px={8}
                  >
                    Connect Wallet
                  </Button>
                );
              }

              if (chain.unsupported) {
                return (
                  <Button
                    onClick={openChainModal}
                    colorScheme="red"
                    size="lg"
                    fontWeight="bold"
                  >
                    Wrong Network
                  </Button>
                );
              }

              return (
                <Box display="flex" gap="3" alignItems="center">
                  {/* Chain Selector */}
                  <Button
                    onClick={openChainModal}
                    border="1px"
                    display="flex"
                    alignItems="center"
                    gap="2"
                  >
                    {chain.hasIcon && (
                      <Box
                        style={{
                          background: chain.iconBackground,
                          width: 20,
                          height: 20,
                          borderRadius: 999,
                          overflow: "hidden",
                        }}
                      >
                        {chain.iconUrl && (
                          <img
                            alt={chain.name ?? "Chain icon"}
                            src={chain.iconUrl}
                            style={{ width: 20, height: 20 }}
                          />
                        )}
                      </Box>
                    )}
                    <Text fontSize="sm" fontWeight="medium">
                      {chain.name}
                    </Text>
                  </Button>

                  {/* Account Button */}
                  <Button
                    onClick={openAccountModal}
                    border="1px"
                  >
                    <Box display="flex" alignItems="center" gap="2">
                      <Badge colorScheme="green" fontSize="xs">
                        {account.displayBalance
                          ? account.displayBalance
                          : "0.00"}
                      </Badge>
                      <Text fontSize="sm" fontWeight="medium">
                        {account.displayName}
                      </Text>
                    </Box>
                  </Button>
                </Box>
              );
            })()}
          </Box>
        );
      }}
    </ConnectButton.Custom>
  );
}
