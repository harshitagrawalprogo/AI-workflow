import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/custom-badge";
import { 
  Search, Package, Truck, CheckCircle2, MapPin, 
  Clock, ChevronDown, Download, FileText
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const mockOrder = {
  id: "ORD-2024-001234",
  date: "Dec 3, 2024",
  status: "out_for_delivery",
  estimatedDelivery: "Dec 6, 2024",
  items: [
    { name: "Enterprise Automation License", quantity: 1, price: 2999.00 },
    { name: "Priority Support (1 Year)", quantity: 1, price: 499.00 },
    { name: "Custom Integration Setup", quantity: 2, price: 750.00 },
  ],
  timeline: [
    { status: "placed", label: "Order Placed", time: "Dec 3, 2024 - 10:30 AM", completed: true },
    { status: "processing", label: "Processing", time: "Dec 3, 2024 - 2:15 PM", completed: true },
    { status: "shipped", label: "Shipped", time: "Dec 4, 2024 - 9:00 AM", completed: true },
    { status: "out_for_delivery", label: "Out for Delivery", time: "Dec 6, 2024 - 8:45 AM", completed: true, active: true },
    { status: "delivered", label: "Delivered", time: "Expected by 6:00 PM", completed: false },
  ],
  shippingAddress: {
    name: "John Doe",
    address: "123 Business Ave, Suite 400",
    city: "San Francisco, CA 94102",
    country: "United States",
  },
};

export default function Track() {
  const [searchQuery, setSearchQuery] = useState("");
  const [order, setOrder] = useState<typeof mockOrder | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>("shipping");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setOrder(mockOrder);
      setIsLoading(false);
    }, 1000);
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "delivered": return "success";
      case "out_for_delivery": return "warning";
      case "processing": return "default";
      default: return "default";
    }
  };

  const getStatusLabel = (status: string) => {
    return status.split("_").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">
              Track Your Order
            </h1>
            <p className="text-muted-foreground text-lg">
              Enter your order ID to see real-time updates on your order status.
            </p>
          </motion.div>

          {/* Search */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSearch}
            className="max-w-2xl mx-auto mb-12"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Enter your order ID (e.g., ORD-2024-001234)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-32 h-14 text-lg"
              />
              <Button
                type="submit"
                variant="hero"
                className="absolute right-2 top-1/2 -translate-y-1/2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Track
                  </>
                )}
              </Button>
            </div>
          </motion.form>

          {/* Order Details */}
          <AnimatePresence>
            {order && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto"
              >
                {/* Timeline */}
                <div className="glass rounded-2xl p-6 lg:p-8 mb-6">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-xl font-semibold mb-1">Order {order.id}</h2>
                      <p className="text-muted-foreground">Placed on {order.date}</p>
                    </div>
                    <Badge variant={getStatusBadgeVariant(order.status)}>
                      {getStatusLabel(order.status)}
                    </Badge>
                  </div>

                  {/* Progress Timeline */}
                  <div className="relative">
                    <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-border" />
                    <div className="space-y-6">
                      {order.timeline.map((step, index) => (
                        <div key={step.status} className="relative flex gap-4">
                          <div
                            className={cn(
                              "w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10",
                              step.completed
                                ? step.active
                                  ? "bg-warning text-warning-foreground animate-pulse"
                                  : "bg-success text-success-foreground"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {step.completed && !step.active ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : index === 0 ? (
                              <Package className="w-5 h-5" />
                            ) : index === order.timeline.length - 1 ? (
                              <MapPin className="w-5 h-5" />
                            ) : (
                              <Truck className="w-5 h-5" />
                            )}
                          </div>
                          <div className="flex-1 pb-6">
                            <div className="flex items-center justify-between">
                              <h3 className={cn(
                                "font-medium",
                                step.active && "text-warning"
                              )}>
                                {step.label}
                              </h3>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Clock className="w-4 h-4" />
                                {step.time}
                              </div>
                            </div>
                            {step.active && (
                              <p className="text-sm text-muted-foreground mt-1">
                                Your package is on its way! Expected delivery by 6:00 PM today.
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Order Details Card */}
                <div className="glass rounded-2xl overflow-hidden">
                  {/* Items Table */}
                  <div className="p-6 lg:p-8">
                    <h3 className="text-lg font-semibold mb-4">Order Items</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 text-sm font-medium text-muted-foreground">Item</th>
                            <th className="text-center py-3 text-sm font-medium text-muted-foreground">Qty</th>
                            <th className="text-right py-3 text-sm font-medium text-muted-foreground">Price</th>
                          </tr>
                        </thead>
                        <tbody>
                          {order.items.map((item) => (
                            <tr key={item.name} className="border-b border-border/50">
                              <td className="py-4">{item.name}</td>
                              <td className="py-4 text-center">{item.quantity}</td>
                              <td className="py-4 text-right font-mono">${item.price.toFixed(2)}</td>
                            </tr>
                          ))}
                          <tr>
                            <td colSpan={2} className="py-4 font-semibold">Total</td>
                            <td className="py-4 text-right font-mono font-bold text-lg">
                              ${order.items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Expandable Sections */}
                  <div className="border-t border-border">
                    {/* Shipping Address */}
                    <button
                      onClick={() => setExpandedSection(expandedSection === "shipping" ? null : "shipping")}
                      className="w-full flex items-center justify-between p-6 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-muted-foreground" />
                        <span className="font-medium">Shipping Address</span>
                      </div>
                      <ChevronDown className={cn(
                        "w-5 h-5 text-muted-foreground transition-transform",
                        expandedSection === "shipping" && "rotate-180"
                      )} />
                    </button>
                    <AnimatePresence>
                      {expandedSection === "shipping" && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pl-14">
                            <p className="font-medium">{order.shippingAddress.name}</p>
                            <p className="text-muted-foreground">{order.shippingAddress.address}</p>
                            <p className="text-muted-foreground">{order.shippingAddress.city}</p>
                            <p className="text-muted-foreground">{order.shippingAddress.country}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Invoice Download */}
                    <button
                      onClick={() => setExpandedSection(expandedSection === "invoice" ? null : "invoice")}
                      className="w-full flex items-center justify-between p-6 hover:bg-muted/50 transition-colors border-t border-border"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-muted-foreground" />
                        <span className="font-medium">Invoice & Documents</span>
                      </div>
                      <ChevronDown className={cn(
                        "w-5 h-5 text-muted-foreground transition-transform",
                        expandedSection === "invoice" && "rotate-180"
                      )} />
                    </button>
                    <AnimatePresence>
                      {expandedSection === "invoice" && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pl-14 flex gap-4">
                            <Button variant="outline">
                              <Download className="w-4 h-4 mr-2" />
                              Download Invoice
                            </Button>
                            <Button variant="outline">
                              <FileText className="w-4 h-4 mr-2" />
                              View Receipt
                            </Button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty State */}
          {!order && !isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center max-w-md mx-auto"
            >
              <div className="w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-6">
                <Package className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Enter your order ID</h3>
              <p className="text-muted-foreground">
                You can find your order ID in your confirmation email or in your account dashboard.
              </p>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
