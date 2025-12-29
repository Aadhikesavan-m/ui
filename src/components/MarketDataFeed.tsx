import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import { useEffect, useState } from "react";

interface MarketData {
  symbol: string;
  name: string;
  price: string;
  change: string;
  changePercent: string;
  trend: "up" | "down";
}

const initialMarketData: MarketData[] = [
  { symbol: "SPY", name: "S&P 500 ETF", price: "$456.78", change: "+5.23", changePercent: "+1.16%", trend: "up" },
  { symbol: "NIFTY", name: "NIFTY 50", price: "₹21,890", change: "+145.30", changePercent: "+0.67%", trend: "up" },
  { symbol: "GOLD", name: "Gold Futures", price: "$2,054.20", change: "-12.45", changePercent: "-0.60%", trend: "down" },
  { symbol: "BTC", name: "Bitcoin", price: "$43,567", change: "+1,234", changePercent: "+2.91%", trend: "up" },
  { symbol: "EUR/USD", name: "Euro to USD", price: "$1.0892", change: "-0.0023", changePercent: "-0.21%", trend: "down" },
];

export function MarketDataFeed() {
  const [marketData, setMarketData] = useState<MarketData[]>(initialMarketData);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setMarketData(prev => prev.map(item => {
        const randomChange = (Math.random() - 0.5) * 2;
        const newTrend = randomChange > 0 ? "up" : "down";
        const basePrice = parseFloat(item.price.replace(/[^0-9.]/g, ''));
        const newPrice = (basePrice + randomChange).toFixed(2);
        
        return {
          ...item,
          price: item.price.includes('₹') ? `₹${newPrice}` : `$${newPrice}`,
          change: randomChange > 0 ? `+${randomChange.toFixed(2)}` : randomChange.toFixed(2),
          changePercent: `${randomChange > 0 ? '+' : ''}${((randomChange / basePrice) * 100).toFixed(2)}%`,
          trend: newTrend
        };
      }));
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Live Market Data</h3>
        </div>
        <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/40 animate-pulse">
          Live
        </Badge>
      </div>
      
      <div className="space-y-3">
        {marketData.map((item) => (
          <div
            key={item.symbol}
            className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors border border-border/50"
          >
            <div className="flex items-center gap-3">
              <div>
                <p className="font-semibold text-foreground">{item.symbol}</p>
                <p className="text-xs text-muted-foreground">{item.name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-foreground">{item.price}</p>
              <div className="flex items-center gap-1 justify-end">
                {item.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-secondary" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-destructive" />
                )}
                <span className={`text-xs font-medium ${item.trend === "up" ? "text-secondary" : "text-destructive"}`}>
                  {item.change} ({item.changePercent})
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <p className="text-xs text-muted-foreground text-center mt-4">
        Last updated: {lastUpdate.toLocaleTimeString()}
      </p>
    </Card>
  );
}
