import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Target,
  Users,
  BarChart3,
  Handshake,
  ArrowRight,
  CheckCircle,
  Zap,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Lead Management",
    description: "Capture and nurture leads through your sales funnel with automated tracking.",
  },
  {
    icon: Handshake,
    title: "Deal Pipeline",
    description: "Visualize your sales pipeline and move deals through custom stages effortlessly.",
  },
  {
    icon: Users,
    title: "Contact Management",
    description: "Keep all your contacts and companies organized with rich relationship data.",
  },
  {
    icon: BarChart3,
    title: "Sales Analytics",
    description: "Get insights into your team's performance with real-time reports and forecasting.",
  },
  {
    icon: Zap,
    title: "Activity Logging",
    description: "Track every call, email, and meeting to never miss a follow-up opportunity.",
  },
  {
    icon: Shield,
    title: "Team Permissions",
    description: "Sales reps own their leads while managers get full visibility into team performance.",
  },
];

const stats = [
  { value: "50%", label: "Faster Deal Closure" },
  { value: "3x", label: "Lead Conversion" },
  { value: "100%", label: "Pipeline Visibility" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between gap-4 px-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
              CRM
            </div>
            <span className="font-semibold text-lg hidden sm:inline">Sales CRM</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#benefits" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Benefits
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild data-testid="button-login">
              <a href="/api/login">
                Sign In
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10" />
          <div className="container px-4 mx-auto max-w-7xl relative">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 text-accent-foreground text-sm font-medium mb-6">
                <Zap className="h-4 w-4" />
                Built for modern sales teams
              </div>

              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text">
                Close more deals with{" "}
                <span className="text-primary">intelligent CRM</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                The complete customer relationship management system for sales teams.
                Track leads, manage contacts, and close deals faster with powerful
                pipeline management and analytics.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button size="lg" asChild data-testid="button-get-started">
                  <a href="/api/login">
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#features">Learn More</a>
                </Button>
              </div>

              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-chart-2" />
                  <span>Free forever plan</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-chart-2" />
                  <span>No credit card required</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 border-y bg-muted/30">
          <div className="container px-4 mx-auto max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="py-20 md:py-28">
          <div className="container px-4 mx-auto max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Everything you need to close more deals
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Powerful features designed to streamline your sales process and
                help your team perform at their best.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="hover-elevate border-card-border">
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="benefits" className="py-20 md:py-28 bg-muted/30">
          <div className="container px-4 mx-auto max-w-7xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Built for teams that want to{" "}
                  <span className="text-primary">win together</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Whether you're a solo sales rep or managing a team, our CRM adapts
                  to your workflow. Sales reps own their pipeline while managers
                  get the visibility they need.
                </p>

                <ul className="space-y-4">
                  {[
                    "Individual ownership with team transparency",
                    "Real-time pipeline visibility for managers",
                    "Automated activity tracking and reminders",
                    "Powerful search across all your data",
                    "Import and export your data anytime",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-chart-2 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Button className="mt-8" asChild>
                  <a href="/api/login">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>

              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-accent/20 to-chart-2/20 p-8 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                    <Card className="p-4">
                      <div className="text-2xl font-bold text-primary">12</div>
                      <div className="text-sm text-muted-foreground">Active Deals</div>
                    </Card>
                    <Card className="p-4">
                      <div className="text-2xl font-bold text-chart-2">$45K</div>
                      <div className="text-sm text-muted-foreground">Pipeline Value</div>
                    </Card>
                    <Card className="p-4">
                      <div className="text-2xl font-bold text-chart-3">8</div>
                      <div className="text-sm text-muted-foreground">Won This Month</div>
                    </Card>
                    <Card className="p-4">
                      <div className="text-2xl font-bold text-chart-4">67%</div>
                      <div className="text-sm text-muted-foreground">Win Rate</div>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container px-4 mx-auto max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to transform your sales process?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of sales teams using our CRM to close more deals and
              grow their business.
            </p>
            <Button size="lg" asChild>
              <a href="/api/login">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container px-4 mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xs">
                CRM
              </div>
              <span className="text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} Sales CRM. All rights reserved.
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
