import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { FileText, Lock, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: FileText,
    title: "Smart Templates",
    description:
      "Create reusable contract templates with {{PLACEHOLDER}} syntax",
  },
  {
    icon: Zap,
    title: "Instant Generation",
    description:
      "Fill placeholders and generate professional contracts in seconds",
  },
  {
    icon: Shield,
    title: "Digital Signatures",
    description: "Collect typed signatures with name and timestamp validation",
  },
  {
    icon: Lock,
    title: "Secure Vault",
    description: "All documents stored on-chain — private and tamper-proof",
  },
];

export default function LoginPage() {
  const { login, isLoading } = useAuth();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left — branding panel */}
      <div className="hidden lg:flex w-1/2 flex-col bg-card border-r border-border p-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/8 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-accent/8 blur-3xl pointer-events-none" />

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display font-semibold text-xl tracking-tight">
            Contract<span className="text-primary">Forge</span>
          </span>
        </div>

        {/* Headline */}
        <div className="mt-auto mb-12 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl font-semibold leading-tight text-foreground mb-4"
          >
            Professional contracts,
            <br />
            <span className="text-primary">automated.</span>
          </motion.h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-sm">
            Generate, sign, and manage all your contracts in one secure place.
            Built for freelancers and teams.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 gap-4 relative z-10">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
              className="p-4 rounded-xl bg-background/60 border border-border"
            >
              <f.icon className="w-5 h-5 text-primary mb-2" />
              <p className="font-medium text-sm text-foreground mb-0.5">
                {f.title}
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right — login panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-10 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <FileText className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-semibold text-lg tracking-tight">
              Contract<span className="text-primary">Forge</span>
            </span>
          </div>

          <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
            Sign in to continue
          </h2>
          <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
            Use Internet Identity for secure, passwordless authentication. Your
            identity is tied to your device — no email or password needed.
          </p>

          <Button
            onClick={login}
            disabled={isLoading}
            size="lg"
            className="w-full gap-3 h-12 text-base font-medium bg-primary hover:bg-primary/90 text-primary-foreground"
            data-ocid="login-btn"
          >
            <Lock className="w-5 h-5" />
            {isLoading ? "Connecting…" : "Sign in with Internet Identity"}
          </Button>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Your identity is private and cryptographically secured.
            <br />
            No personal data is stored.
          </p>

          <div className="mt-10 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              © {new Date().getFullYear()}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                Built with love using caffeine.ai
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
