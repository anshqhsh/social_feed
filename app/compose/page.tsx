import { ComposeCard } from "@/components/compose-card";
import { Header } from "@/components/header";

export default function ComposePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto max-w-[600px]">
        <ComposeCard />
      </div>
    </div>
  );
}

