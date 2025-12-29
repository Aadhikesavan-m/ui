import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Edit, TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Product {
  id: string;
  name: string;
  type: string;
  category: string;
  riskLevel: string;
  returnRate: string;
  minInvestment: string;
  description: string;
  performance: "up" | "down";
}

const mockProducts: Product[] = [
  { id: "1", name: "Growth Equity Fund", type: "Mutual Fund", category: "Equity", riskLevel: "High", returnRate: "12.5%", minInvestment: "$5,000", description: "High-growth equity fund focused on technology stocks", performance: "up" },
  { id: "2", name: "Balanced Portfolio", type: "Mutual Fund", category: "Hybrid", riskLevel: "Medium", returnRate: "8.2%", minInvestment: "$2,500", description: "60% equity, 40% bonds balanced approach", performance: "up" },
  { id: "3", name: "Tech Stocks Bundle", type: "Shares", category: "Equity", riskLevel: "High", returnRate: "15.8%", minInvestment: "$1,000", description: "Diversified tech sector stocks", performance: "up" },
  { id: "4", name: "Government Bonds", type: "Bonds", category: "Fixed Income", riskLevel: "Low", returnRate: "4.5%", minInvestment: "$10,000", description: "Secure government-backed bonds", performance: "down" },
  { id: "5", name: "Index Fund 500", type: "Mutual Fund", category: "Index", riskLevel: "Medium", returnRate: "10.1%", minInvestment: "$1,500", description: "Tracks S&P 500 performance", performance: "up" },
];

export default function FinancialProducts() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [isOpen, setIsOpen] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    type: "Mutual Fund",
    category: "Equity",
    riskLevel: "Medium",
    performance: "up"
  });

  const handleAdd = () => {
    if (!newProduct.name || !newProduct.returnRate || !newProduct.minInvestment) return;
    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      type: newProduct.type || "Mutual Fund",
      category: newProduct.category || "Equity",
      riskLevel: newProduct.riskLevel || "Medium",
      returnRate: newProduct.returnRate,
      minInvestment: newProduct.minInvestment,
      description: newProduct.description || "",
      performance: newProduct.performance || "up"
    };
    setProducts([...products, product]);
    setNewProduct({ type: "Mutual Fund", category: "Equity", riskLevel: "Medium", performance: "up" });
    setIsOpen(false);
  };

  const handleDelete = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const getRiskColor = (risk: string) => {
    switch(risk) {
      case "High": return "text-accent border-accent/40 bg-accent/10";
      case "Medium": return "text-primary border-primary/40 bg-primary/10";
      case "Low": return "text-secondary border-secondary/40 bg-secondary/10";
      default: return "";
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Financial Products</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">Manage investment products and offerings</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-primary hover:opacity-90 w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Financial Product</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Product Name</Label>
                  <Input 
                    placeholder="Enter product name"
                    value={newProduct.name || ""}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Product Type</Label>
                  <Select value={newProduct.type} onValueChange={(v) => setNewProduct({...newProduct, type: v})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mutual Fund">Mutual Fund</SelectItem>
                      <SelectItem value="Shares">Shares</SelectItem>
                      <SelectItem value="Bonds">Bonds</SelectItem>
                      <SelectItem value="ETF">ETF</SelectItem>
                      <SelectItem value="Real Estate">Real Estate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={newProduct.category} onValueChange={(v) => setNewProduct({...newProduct, category: v})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Equity">Equity</SelectItem>
                      <SelectItem value="Debt">Debt</SelectItem>
                      <SelectItem value="Hybrid">Hybrid</SelectItem>
                      <SelectItem value="Index">Index</SelectItem>
                      <SelectItem value="Fixed Income">Fixed Income</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Risk Level</Label>
                  <Select value={newProduct.riskLevel} onValueChange={(v) => setNewProduct({...newProduct, riskLevel: v})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Expected Return Rate</Label>
                  <Input 
                    placeholder="e.g., 12.5%"
                    value={newProduct.returnRate || ""}
                    onChange={(e) => setNewProduct({...newProduct, returnRate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Minimum Investment</Label>
                  <Input 
                    placeholder="e.g., $5,000"
                    value={newProduct.minInvestment || ""}
                    onChange={(e) => setNewProduct({...newProduct, minInvestment: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea 
                  placeholder="Product description"
                  value={newProduct.description || ""}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  rows={3}
                />
              </div>
              <Button onClick={handleAdd} className="w-full bg-gradient-primary hover:opacity-90">
                Add Product
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <Card className="p-4 sm:p-6">
          <div className="text-center">
            <p className="text-xs sm:text-sm text-muted-foreground">Total Products</p>
            <p className="text-2xl sm:text-3xl font-bold text-primary mt-2">{products.length}</p>
          </div>
        </Card>
        <Card className="p-4 sm:p-6">
          <div className="text-center">
            <p className="text-xs sm:text-sm text-muted-foreground">Mutual Funds</p>
            <p className="text-2xl sm:text-3xl font-bold text-secondary mt-2">
              {products.filter(p => p.type === "Mutual Fund").length}
            </p>
          </div>
        </Card>
        <Card className="p-4 sm:p-6">
          <div className="text-center">
            <p className="text-xs sm:text-sm text-muted-foreground">Shares</p>
            <p className="text-2xl sm:text-3xl font-bold text-accent mt-2">
              {products.filter(p => p.type === "Shares").length}
            </p>
          </div>
        </Card>
        <Card className="p-4 sm:p-6">
          <div className="text-center">
            <p className="text-xs sm:text-sm text-muted-foreground">High Performance</p>
            <p className="text-2xl sm:text-3xl font-bold text-secondary mt-2">
              {products.filter(p => p.performance === "up").length}
            </p>
          </div>
        </Card>
      </div>

      <Card className="p-3 sm:p-6">
        {/* Mobile Card View */}
        <div className="block md:hidden space-y-3">
          {products.map((product) => (
            <Card key={product.id} className="p-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm">{product.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-xs">
                        {product.type}
                      </Badge>
                      <Badge variant="outline" className={`${getRiskColor(product.riskLevel)} text-xs`}>
                        {product.riskLevel}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => handleDelete(product.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">Return:</span>
                    <p className="font-semibold text-secondary">{product.returnRate}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Min Investment:</span>
                    <p className="font-medium">{product.minInvestment}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs pt-2 border-t">
                  <Badge variant="secondary">{product.category}</Badge>
                  {product.performance === "up" ? (
                    <div className="flex items-center gap-1 text-secondary">
                      <TrendingUp className="h-3 w-3" />
                      <span className="font-medium">Up</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-destructive">
                      <TrendingDown className="h-3 w-3" />
                      <span className="font-medium">Down</span>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Return Rate</TableHead>
                <TableHead>Min. Investment</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      {product.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{product.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getRiskColor(product.riskLevel)}>
                      {product.riskLevel}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-semibold text-secondary">{product.returnRate}</TableCell>
                  <TableCell>{product.minInvestment}</TableCell>
                  <TableCell>
                    {product.performance === "up" ? (
                      <div className="flex items-center gap-1 text-secondary">
                        <TrendingUp className="h-4 w-4" />
                        <span className="text-sm font-medium">Up</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-destructive">
                        <TrendingDown className="h-4 w-4" />
                        <span className="text-sm font-medium">Down</span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleDelete(product.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
