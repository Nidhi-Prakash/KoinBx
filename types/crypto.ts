export interface CryptoPair {
  id: string;
  pair: string;
  symbol: string;
  icon: string;
  price: number;
  high24h: number;
  low24h: number;
  change24h: number;
  volume24h: number;
}

export interface MarketData {
  hotList: CryptoPair[];
  newList: CryptoPair[];
  lastUpdated: number;
}


