import { useWriteContract, useWaitForTransactionReceipt, useReadContract } from "wagmi";
import { parseUnits, formatUnits, type Address } from "viem";
import { FLASH_LOAN_EXECUTOR_ABI, FLASH_LOAN_EXECUTOR_ADDRESS, calculateFlashLoanFee, calculateRepaymentAmount } from "../../lib/contracts";

export interface FlashLoanParams {
  asset: Address;
  amount: string;
  decimals: number;
}

export interface FlashLoanResult {
  executeFlashLoan: () => void;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  error: Error | null;
  txHash: Address | undefined;
  reset: () => void;
}

/**
 * Hook for executing flash loans
 */
export function useFlashLoan({ asset, amount, decimals }: FlashLoanParams): FlashLoanResult {
  const {
    data: hash,
    writeContract,
    isPending: isWritePending,
    isError: isWriteError,
    error: writeError,
    reset,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
    isError: isConfirmError,
    error: confirmError,
  } = useWaitForTransactionReceipt({
    hash,
  });

  const executeFlashLoan = () => {
    if (!amount || parseFloat(amount) <= 0) {
      throw new Error("Invalid amount");
    }

    const amountInWei = parseUnits(amount, decimals);

    writeContract({
      address: FLASH_LOAN_EXECUTOR_ADDRESS as Address,
      abi: FLASH_LOAN_EXECUTOR_ABI,
      functionName: "executeFlashLoan",
      args: [asset, amountInWei],
    });
  };

  return {
    executeFlashLoan,
    isLoading: isWritePending || isConfirming,
    isSuccess: isConfirmed,
    isError: isWriteError || isConfirmError,
    error: (writeError || confirmError) as Error | null,
    txHash: hash,
    reset,
  };
}

/**
 * Hook for reading user flash loan statistics
 */
export function useUserFlashLoanStats(userAddress: Address | undefined) {
  const { data, isLoading, isError, refetch } = useReadContract({
    address: FLASH_LOAN_EXECUTOR_ADDRESS as Address,
    abi: FLASH_LOAN_EXECUTOR_ABI,
    functionName: "getUserStats",
    args: userAddress ? [userAddress] : undefined,
    query: {
      enabled: !!userAddress,
    },
  });

  return {
    count: data ? Number(data[0]) : 0,
    totalBorrowed: data ? data[1] : BigInt(0),
    isLoading,
    isError,
    refetch,
  };
}

/**
 * Hook for reading global flash loan statistics
 */
export function useGlobalFlashLoanStats() {
  const { data, isLoading, isError, refetch } = useReadContract({
    address: FLASH_LOAN_EXECUTOR_ADDRESS as Address,
    abi: FLASH_LOAN_EXECUTOR_ABI,
    functionName: "getGlobalStats",
  });

  return {
    totalLoans: data ? Number(data[0]) : 0,
    totalVolume: data ? data[1] : BigInt(0),
    isLoading,
    isError,
    refetch,
  };
}

/**
 * Calculate flash loan fee and repayment
 */
export function useFlashLoanCalculations(amount: string, decimals: number) {
  if (!amount || parseFloat(amount) <= 0) {
    return {
      fee: "0",
      repayment: "0",
      feeInWei: BigInt(0),
      repaymentInWei: BigInt(0),
    };
  }

  const amountInWei = parseUnits(amount, decimals);
  const feeInWei = calculateFlashLoanFee(amountInWei);
  const repaymentInWei = calculateRepaymentAmount(amountInWei);

  return {
    fee: formatUnits(feeInWei, decimals),
    repayment: formatUnits(repaymentInWei, decimals),
    feeInWei,
    repaymentInWei,
  };
}
