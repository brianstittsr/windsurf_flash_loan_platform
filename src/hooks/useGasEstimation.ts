import { useEffect, useState } from "react";
import { useAccount, useEstimateGas, useGasPrice } from "wagmi";
import { type Address, formatUnits, parseUnits } from "viem";
import { FLASH_LOAN_EXECUTOR_ADDRESS, FLASH_LOAN_EXECUTOR_ABI } from "../../lib/contracts";
import { useTokenPrices } from "./useTokenPrices";

interface UseGasEstimationProps {
  asset: Address;
  amount: string;
  decimals: number;
}

export function useGasEstimation({ asset, amount, decimals }: UseGasEstimationProps) {
  const { address } = useAccount();
  const { formatPrice } = useTokenPrices();
  const [estimatedGasEth, setEstimatedGasEth] = useState<string>("0");
  const [estimatedGasUsd, setEstimatedGasUsd] = useState<string>("$0.00");
  const [gasPriceGwei, setGasPriceGwei] = useState<string>("0");
  const [isHighGas, setIsHighGas] = useState(false);

  // Get current gas price
  const { data: gasPrice } = useGasPrice();

  // Estimate gas for flash loan execution
  const { data: estimatedGas } = useEstimateGas({
    address: FLASH_LOAN_EXECUTOR_ADDRESS as Address,
    abi: FLASH_LOAN_EXECUTOR_ABI,
    functionName: "executeFlashLoan",
    args: amount && parseFloat(amount) > 0 
      ? [asset, parseUnits(amount, decimals)]
      : undefined,
    account: address,
    query: {
      enabled: !!address && !!amount && parseFloat(amount) > 0,
    },
  });

  useEffect(() => {
    if (estimatedGas && gasPrice) {
      // Calculate total gas cost in wei
      const totalGasCost = estimatedGas * gasPrice;
      
      // Convert to ETH
      const gasInEth = formatUnits(totalGasCost, 18);
      setEstimatedGasEth(gasInEth);

      // Convert gas price to gwei for display
      const gasPriceInGwei = formatUnits(gasPrice, 9);
      setGasPriceGwei(gasPriceInGwei);

      // Check if gas price is high (>50 gwei is considered high on mainnet, >20 on testnet)
      const gasPriceNum = parseFloat(gasPriceInGwei);
      setIsHighGas(gasPriceNum > 20);

      // Get ETH price and calculate USD value
      const ethPriceStr = formatPrice("WETH");
      const ethPriceMatch = ethPriceStr.match(/\$([\d,]+\.?\d*)/);
      
      if (ethPriceMatch) {
        const ethPrice = parseFloat(ethPriceMatch[1].replace(/,/g, ""));
        const gasInUsd = parseFloat(gasInEth) * ethPrice;
        setEstimatedGasUsd(`$${gasInUsd.toFixed(2)}`);
      }
    }
  }, [estimatedGas, gasPrice, formatPrice]);

  return {
    estimatedGas: estimatedGas?.toString() || "0",
    estimatedGasEth,
    estimatedGasUsd,
    gasPriceGwei,
    isHighGas,
    isLoading: !gasPrice,
  };
}
