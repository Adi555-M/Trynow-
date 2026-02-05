import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag, Code, Smartphone } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 font-display font-bold text-xl text-primary">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground">G</div>
          GroceryBuilder
        </div>
        <Link href="/builder">
          <Button>Get Started</Button>
        </Link>
      </header>

      <main className="flex-1">
        <section className="py-20 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight text-foreground">
              Build your grocery store in <span className="text-primary">minutes</span>.
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg">
              No coding required. Design your shop, add products, and export a ready-to-use WhatsApp ordering website.
            </p>
            <div className="flex gap-4">
              <Link href="/builder">
                <Button size="lg" className="h-12 px-8 text-lg rounded-full">
                  Start Building <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="flex-1 relative">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl transform translate-x-12 translate-y-12"></div>
            <img 
              src="/images/template-fresh-hero.png" 
              alt="Builder Preview" 
              className="relative rounded-2xl shadow-2xl border-8 border-white transform rotate-[-3deg] hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </section>

        <section className="py-20 bg-muted/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Smartphone className="w-8 h-8 text-primary" />}
                title="WhatsApp Ordering"
                description="Orders go straight to your WhatsApp. No complicated backends or dashboards."
              />
              <FeatureCard 
                icon={<Code className="w-8 h-8 text-primary" />}
                title="Export HTML"
                description="Get full ownership. Download the code and host it anywhere for free."
              />
              <FeatureCard 
                icon={<ShoppingBag className="w-8 h-8 text-primary" />}
                title="Premium Templates"
                description="Choose from professionally designed templates that build trust."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center text-muted-foreground text-sm border-t">
        © 2024 GroceryBuilder. Built with Replit.
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-background p-8 rounded-xl border shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="font-display font-bold text-xl mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
