
interface MarketDataResponse {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
}

interface OptionsData {
  callVolume: number;
  putVolume: number;
  callPutRatio: number;
  impliedVolatility: number;
}

interface SentimentData {
  score: number;
  mentions: number;
  sentiment: 'positive' | 'negative' | 'neutral';
}

// Mock API service - In production, this would connect to real APIs like Alpha Vantage, IEX Cloud, etc.
export class MarketDataService {
  private baseUrl = 'https://finnhub.io/api/v1/'; // Replace with real API
  private apiKey = 'd1vfu7hr01qqgeelaks0d1vfu7hr01qqgeelaksg'; // This would come from environment variables or user input

  // Simulate real-time data with some randomization
  private generateMockData(symbol: string): MarketDataResponse {
    const basePrice = this.getBasePriceForSymbol(symbol);
    const volatility = Math.random() * 0.1 - 0.05; // -5% to +5%
    const price = basePrice * (1 + volatility);
    const change = price - basePrice;
    const changePercent = (change / basePrice) * 100;
    
    return {
      symbol,
      price: Number(price.toFixed(2)),
      change: Number(change.toFixed(2)),
      changePercent: Number(changePercent.toFixed(2)),
      volume: Math.floor(Math.random() * 100000000) + 1000000,
      high: Number((price * 1.02).toFixed(2)),
      low: Number((price * 0.98).toFixed(2)),
      open: Number((basePrice * 0.995).toFixed(2)),
      previousClose: basePrice,
      marketCap: Math.floor(Math.random() * 1000000000000)
    };
  }

  private getBasePriceForSymbol(symbol: string): number {
    const basePrices: Record<string, number> = {
      'NVTA': 12.45,
      'AAPL': 185.25,
      'TSLA': 248.50,
      'GOOGL': 142.30,
      'MSFT': 378.85,
      'AMZN': 144.05,
      'META': 485.20,
      'NFLX': 485.73
    };
    return basePrices[symbol] || 100;
  }

async getStockData(symbols: string[]): Promise<MarketDataResponse[]> {
  const results: MarketDataResponse[] = [];
  for (const symbol of symbols) {
    const url = `${this.baseUrl}quote?symbol=${symbol}&token=${this.apiKey}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      console.log(`Fetched data for ${symbol}:`, data);
      results.push({
        symbol,
        price: data.c,
        change: data.c - data.pc,
        changePercent: ((data.c - data.pc) / data.pc) * 100,
        volume: data.v,
        high: data.h,
        low: data.l,
        open: data.o,
        previousClose: data.pc,
        marketCap: undefined // Finnhub's quote endpoint does not provide market cap
      });
    } catch (error) {
      // Handle error (e.g., push mock data or skip)
    }
  }
  return results;
}

  async getOptionsData(symbol: string): Promise<OptionsData> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const callVolume = Math.floor(Math.random() * 50000) + 10000;
    const putVolume = Math.floor(Math.random() * 30000) + 5000;
    
    return {
      callVolume,
      putVolume,
      callPutRatio: Number((callVolume / putVolume).toFixed(2)),
      impliedVolatility: Number((Math.random() * 0.5 + 0.2).toFixed(3))
    };
  }

  async getSentimentData(symbol: string): Promise<SentimentData> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const score = Math.random() * 2 - 1; // -1 to 1
    const mentions = Math.floor(Math.random() * 5000) + 100;
    
    let sentiment: 'positive' | 'negative' | 'neutral';
    if (score > 0.2) sentiment = 'positive';
    else if (score < -0.2) sentiment = 'negative';
    else sentiment = 'neutral';
    
    return {
      score: Number(score.toFixed(2)),
      mentions,
      sentiment
    };
  }
}

export const marketDataService = new MarketDataService();
