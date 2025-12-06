import { motion } from "framer-motion";
import { 
  Workflow, 
  MessageSquare, 
  Calculator, 
  Users, 
  BarChart3,
  ArrowRight 
} from "lucide-react";

const services = [
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Automate repetitive tasks with intelligent workflows. Connect apps, trigger actions, and streamline your processes effortlessly.",
    color: "primary",
  },
  {
    icon: MessageSquare,
    title: "AI Support",
    description: "24/7 intelligent customer support with AI-powered chatbots. Resolve queries instantly and improve customer satisfaction.",
    color: "success",
  },
  {
    icon: Calculator,
    title: "Finance Management",
    description: "Automated invoicing, payment tracking, and financial reporting. Keep your finances organized without the manual work.",
    color: "warning",
  },
  {
    icon: Users,
    title: "HR Operations",
    description: "Streamline recruitment, onboarding, and leave management. Give your HR team superpowers with automation.",
    color: "primary",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description: "Real-time dashboards and AI-powered insights. Make data-driven decisions with automated reporting.",
    color: "success",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-6">
            Everything you need to{" "}
            <span className="gradient-text">automate your business</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From workflow automation to AI-powered support, we provide all the tools
            you need to scale your operations efficiently.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group relative glass rounded-2xl p-8 hover-lift cursor-pointer"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-${service.color}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className={`w-7 h-7 text-${service.color}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-6">{service.description}</p>

              {/* Link */}
              <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                Learn more
                <ArrowRight className="w-4 h-4" />
              </div>

              {/* Hover gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-success/5 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
