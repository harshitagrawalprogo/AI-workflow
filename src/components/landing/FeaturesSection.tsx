import { motion } from "framer-motion";
import { Badge } from "@/components/ui/custom-badge";
import { 
  Zap, 
  Shield, 
  Brain, 
  DollarSign,
  Clock,
  Globe,
  Lock,
  Sparkles
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Real-time Automation",
    description: "Trigger workflows instantly when events occur. No delays, no manual intervention.",
    badge: "Popular",
    badgeVariant: "popular" as const,
    size: "large",
  },
  {
    icon: Shield,
    title: "Error-free Processing",
    description: "AI-powered validation ensures accuracy in every automated task.",
    size: "small",
  },
  {
    icon: Brain,
    title: "AI-Driven Decisions",
    description: "Machine learning algorithms analyze patterns and make intelligent recommendations.",
    badge: "New",
    badgeVariant: "new" as const,
    size: "small",
  },
  {
    icon: DollarSign,
    title: "Cost Efficiency",
    description: "Reduce operational costs by up to 60% with intelligent automation.",
    size: "medium",
  },
  {
    icon: Clock,
    title: "24/7 Operations",
    description: "Your automated workflows never sleep. Run business processes around the clock.",
    size: "small",
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Deploy across regions with edge computing for minimal latency worldwide.",
    size: "small",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "SOC 2 Type II certified with end-to-end encryption and role-based access control.",
    badge: "Enterprise",
    badgeVariant: "default" as const,
    size: "medium",
  },
  {
    icon: Sparkles,
    title: "Smart Insights",
    description: "Get actionable insights from your automation data with beautiful dashboards.",
    size: "large",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-success/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Features
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-6">
            Powerful features for{" "}
            <span className="gradient-text">modern businesses</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Built with the latest technology to help you automate, scale, and succeed.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`
                relative glass rounded-2xl p-6 hover-lift group
                ${feature.size === "large" ? "col-span-2 row-span-2" : ""}
                ${feature.size === "medium" ? "col-span-2" : ""}
              `}
            >
              {/* Badge */}
              {feature.badge && (
                <div className="absolute top-4 right-4">
                  <Badge variant={feature.badgeVariant}>{feature.badge}</Badge>
                </div>
              )}

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-success/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className={`font-semibold mb-2 ${feature.size === "large" ? "text-2xl" : "text-lg"}`}>
                {feature.title}
              </h3>
              <p className={`text-muted-foreground ${feature.size === "large" ? "text-base" : "text-sm"}`}>
                {feature.description}
              </p>

              {/* Large card decoration */}
              {feature.size === "large" && (
                <div className="absolute bottom-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <feature.icon className="w-32 h-32" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
