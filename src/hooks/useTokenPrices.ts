import { useState, useEffect } from "react";
import { SUPPORTED_TOKENS } from "../../lib/contracts";

interface TokenPrice {
  symbol: string;
  price: number;
  change24h: number;
  lastUpdated: number;
}

interface TokenPrices {
  [symbol: string]: TokenPrice;
}

export function useTokenPrices() {
  const [prices, setPrices] = useState<TokenPrices>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Get all CoinGecko IDs
        const ids = SUPPORTED_TOKENS.map((token) => token.coingeckoId).join(",");

        // Fetch from CoinGecko API
        const response = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch prices");
        }

        const data = await response.json();

        // Transform data to our format
        const newPrices: TokenPrices = {};
        SUPPORTED_TOKENS.forEach((token) => {
          const priceData = data[token.coingeckoId];
          if (priceData) {
            newPrices[token.symbol] = {
              symbol: token.symbol,
              price: priceData.usd || 0,
              change24h: priceData.usd_24h_change || 0,
              lastUpdated: Date.now(),
            };
          }
        });

        setPrices(newPrices);
      } catch (err) {
        console.error("Error fetching token prices:", err);
        setError(err instanceof Error ? err.message : "Failed to fetch prices");
      } finally {
        setIsLoading(false);
      }
    };

    // Fetch immediately
    fetchPrices();

    // Refresh every 60 seconds
    const interval = setInterval(fetchPrices, 60000);

    return () => clearInterval(interval);
  }, []);

  const getPrice = (symbol: string): number => {
    return prices[symbol]?.price || 0;
  };

  const getChange24h = (symbol: string): number => {
    return prices[symbol]?.change24h || 0;
  };

  const formatPrice = (symbol: string): string => {
    const price = getPrice(symbol);
    if (price === 0) return "$0.00";
    if (price < 0.01) return `$${price.toFixed(6)}`;
    if (price < 1) return `$${price.toFixed(4)}`;
    if (price < 100) return `$${price.toFixed(2)}`;
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const calculateUsdValue = (symbol: string, amount: string, decimals: number): string => {
    const price = getPrice(symbol);
    if (!amount || price === 0) return "$0.00";

    try {
      const numAmount = parseFloat(amount);
      const usdValue = numAmount * price;
      return `$${usdValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } catch {
      return "$0.00";
    }
  };

  return {
    prices,
    isLoading,
    error,
    getPrice,
    getChange24h,
    formatPrice,
    calculateUsdValue,
  };
}
