import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";
import { getLoginUrl } from "@/const";
import { ArrowRight, BarChart3, Package, TrendingUp, DollarSign, Calendar } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { t } = useTranslation();
  const [, setLocation] = useLocation();

  if (isAuthenticated) {
    setLocation("/dashboard");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
              <span className="text-white font-bold text-lg">AM</span>
            </div>
            <h1 className="text-xl font-bold text-foreground">Al Makkah Motors</h1>
          </div>
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            className="gap-2"
          >
            Sign In
            <ArrowRight size={16} />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
          Professional Car Showroom Management
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Streamline your vehicle inventory, sales, expenses, and financial tracking with our elegant, comprehensive management system.
        </p>
        <Button
          size="lg"
          onClick={() => (window.location.href = getLoginUrl())}
          className="gap-2 text-lg px-8 py-6"
        >
          Get Started
          <ArrowRight size={20} />
        </Button>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h3 className="text-3xl font-bold text-center mb-12 text-foreground">Powerful Features</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Package,
              title: "Vehicle Inventory",
              description: "Manage your complete vehicle collection with detailed specifications and status tracking",
            },
            {
              icon: TrendingUp,
              title: "Sales Tracking",
              description: "Record and monitor all vehicle sales transactions with buyer information and pricing",
            },
            {
              icon: DollarSign,
              title: "Expense Management",
              description: "Track vehicle and showroom expenses with categorization and detailed reporting",
            },
            {
              icon: Calendar,
              title: "Installment Plans",
              description: "Create and manage payment schedules for sold vehicles with automated tracking",
            },
            {
              icon: BarChart3,
              title: "Financial Dashboard",
              description: "Visualize your profit, loss, and financial metrics with interactive charts",
            },
            {
              icon: Package,
              title: "Document Management",
              description: "Securely upload and store vehicle documents with S3 integration",
            },
          ].map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-lg transition-shadow"
              >
                <Icon className="w-10 h-10 text-blue-600 mb-4" />
                <h4 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h4>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Showroom?</h3>
          <p className="text-lg mb-8 opacity-90">Start managing your vehicle inventory professionally today.</p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => (window.location.href = getLoginUrl())}
            className="gap-2"
          >
            Sign In Now
            <ArrowRight size={20} />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 py-8 text-center text-muted-foreground">
        <p>&copy; 2026 Al Makkah Motors. All rights reserved.</p>
      </footer>
    </div>
  );
}
