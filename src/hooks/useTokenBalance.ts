import { useAccount, useBalance, useReadContract } from "wagmi";
import { type Address, formatUnits, parseUnits } from "viem";
import { erc20Abi } from "viem";

interface UseTokenBalanceProps {
  tokenAddress: Address;
  decimals: number;
}

export function useTokenBalance({ tokenAddress, decimals }: UseTokenBalanceProps) {
  const { address, isConnected } = useAccount();

  // Get ETH balance for gas
  const { data: ethBalance, isLoading: isLoadingEth } = useBalance({
    address,
  });

  // Get token balance
  const { data: tokenBalance, isLoading: isLoadingToken } = useReadContract({
    address: tokenAddress,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && isConnected,
    },
  });

  const formattedTokenBalance = tokenBalance
    ? formatUnits(tokenBalance as bigint, decimals)
    : "0";

  const formattedEthBalance = ethBalance
    ? formatUnits(ethBalance.value, 18)
    : "0";

  const hasEnoughGas = ethBalance ? ethBalance.value > parseUnits("0.001", 18) : false;

  const hasEnoughTokens = (requiredAmount: string) => {
    if (!tokenBalance || !requiredAmount) return false;
    try {
      const required = parseUnits(requiredAmount, decimals);
      return (tokenBalance as bigint) >= required;
    } catch {
      return false;
    }
  };

  return {
    tokenBalance: formattedTokenBalance,
    ethBalance: formattedEthBalance,
    hasEnoughGas,
    hasEnoughTokens,
    isLoading: isLoadingEth || isLoadingToken,
    isConnected,
  };
}
