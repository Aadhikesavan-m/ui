import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, TrendingUp, Users, DollarSign } from "lucide-react";

interface Suggestion {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  category: string;
  icon: React.ElementType;
}

const suggestions: Suggestion[] = [
  {
    id: "1",
    title: "Follow up with high-value leads",
    description: "12 leads with potential value >$50K haven't been contacted in 7+ days",
    priority: "high",
    category: "Leads",
    icon: Users
  },
  {
    id: "2",
    title: "Diversify client portfolios",
    description: "45% of clients are heavily invested in tech stocks. Consider rebalancing.",
    priority: "medium",
    category: "Portfolio",
    icon: TrendingUp
  },
  {
    id: "3",
    title: "Upsell opportunities detected",
    description: "23 clients meet criteria for premium wealth management services",
    priority: "high",
    category: "Revenue",
    icon: DollarSign
  },
  {
    id: "4",
    title: "Review pending financial plans",
    description: "8 financial plans have been in draft status for >14 days",
    priority: "medium",
    category: "Tasks",
    icon: TrendingUp
  }
];

export function AISuggestions() {
  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case "high": return "bg-accent/20 text-accent border-accent/40";
      case "medium": return "bg-primary/20 text-primary border-primary/40";
      case "low": return "bg-secondary/20 text-secondary border-secondary/40";
      default: return "";
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">AI-Powered Suggestions</h3>
        <Badge variant="outline" className="ml-auto bg-primary/10 text-primary border-primary/20">
          Smart Insights
        </Badge>
      </div>
      
      <div className="space-y-3">
        {suggestions.map((suggestion) => {
          const Icon = suggestion.icon;
          return (
            <div
              key={suggestion.id}
              className="p-4 rounded-lg bg-gradient-to-r from-muted/30 to-muted/10 border border-border/50 hover:border-primary/50 transition-all group"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-semibold text-foreground text-sm">{suggestion.title}</h4>
                    <Badge variant="outline" className={`text-xs ${getPriorityColor(suggestion.priority)} shrink-0`}>
                      {suggestion.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {suggestion.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {suggestion.category}
                    </Badge>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-7 text-xs hover:text-primary group-hover:translate-x-1 transition-transform"
                    >
                      Take Action
                      <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
