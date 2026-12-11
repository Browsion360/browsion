import { Crown } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";

const Pricing = () => {
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl py-16 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Crown className="h-7 w-7" />
        </div>
        <h1 className="mt-6 font-display text-4xl font-bold font-bn">প্রিমিয়াম</h1>
        <p className="mt-3 text-muted-foreground font-bn">
          প্রিমিয়াম আপাতত বন্ধ আছে।
        </p>
      </div>
    </AppShell>
  );
};

export default Pricing;
