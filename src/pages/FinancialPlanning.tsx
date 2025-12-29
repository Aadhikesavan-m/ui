import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, Send, FileText } from "lucide-react";

export default function FinancialPlanning() {
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Financial Planning Questionnaire</h1>
        <p className="text-muted-foreground mt-1">Gather client information for financial planning</p>
      </div>

      <Card className="p-4 sm:p-6">
        <form className="space-y-4 sm:space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="clientName">Client Name *</Label>
              <Input id="clientName" placeholder="Enter full name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input id="email" type="email" placeholder="client@example.com" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="age">Age *</Label>
              <Input id="age" type="number" placeholder="Enter age" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maritalStatus">Marital Status *</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent className="bg-popover z-50">
                  <SelectItem value="single">Single</SelectItem>
                  <SelectItem value="married">Married</SelectItem>
                  <SelectItem value="divorced">Divorced</SelectItem>
                  <SelectItem value="widowed">Widowed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="annualIncome">Annual Income *</Label>
            <Input id="annualIncome" type="number" placeholder="Enter annual income" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="assets">Current Assets & Investments</Label>
            <Textarea 
              id="assets" 
              placeholder="Describe current assets, investments, savings, etc."
              className="min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="liabilities">Liabilities & Debts</Label>
            <Textarea 
              id="liabilities" 
              placeholder="List any loans, mortgages, credit card debts, etc."
              className="min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="goals">Financial Goals *</Label>
            <Textarea 
              id="goals" 
              placeholder="What are your short-term and long-term financial goals?"
              className="min-h-[120px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="riskTolerance">Risk Tolerance *</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select risk tolerance" />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50">
                <SelectItem value="conservative">Conservative - Prefer safety over growth</SelectItem>
                <SelectItem value="moderate">Moderate - Balance of growth and safety</SelectItem>
                <SelectItem value="aggressive">Aggressive - Maximize growth potential</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="timeHorizon">Investment Time Horizon *</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select time horizon" />
              </SelectTrigger>
              <SelectContent className="bg-popover z-50">
                <SelectItem value="short">Short-term (1-3 years)</SelectItem>
                <SelectItem value="medium">Medium-term (3-7 years)</SelectItem>
                <SelectItem value="long">Long-term (7+ years)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea 
              id="notes" 
              placeholder="Any other information you'd like to share..."
              className="min-h-[100px]"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button type="button" className="bg-gradient-primary hover:opacity-90 w-full sm:w-auto">
              <FileText className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button type="button" variant="outline" className="w-full sm:w-auto">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            <Button type="button" className="bg-gradient-accent hover:opacity-90 w-full sm:w-auto">
              <Send className="h-4 w-4 mr-2" />
              Send to Client
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
