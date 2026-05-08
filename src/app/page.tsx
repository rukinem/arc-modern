"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  Coins,
  Layers3,
  Rocket,
  ShieldCheck,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";

type ActionKey = "bridge" | "swap" | "send" | "balance";

const features = [
  {
    icon: Coins,
    title: "USDC as gas",
    description: "Arc uses USDC for gas, so payment flows feel closer to real programmable money UX.",
  },
  {
    icon: Layers3,
    title: "Unified balance",
    description: "Design around one spendable balance across chains instead of fragmented wallet states.",
  },
  {
    icon: Zap,
    title: "Fast finality",
    description: "Arc settles quickly, so the dashboard can feel instant and confident for end users.",
  },
  {
    icon: ShieldCheck,
    title: "Agent ready",
    description: "Prepared for AI agents, onchain jobs, and programmable treasury actions.",
  },
];

const stats = [
  { label: "Network", value: "Arc Testnet" },
  { label: "Gas token", value: "USDC" },
  { label: "Finality", value: "< 1s" },
  { label: "Mode", value: "Interactive MVP" },
];

const actionCards = [
  {
    key: "bridge" as ActionKey,
    title: "Bridge USDC",
    description: "Move USDC between supported chains and Arc testnet.",
  },
  {
    key: "swap" as ActionKey,
    title: "Swap assets",
    description: "Prepare same-chain or crosschain asset swaps with a cleaner UX.",
  },
  {
    key: "send" as ActionKey,
    title: "Send payments",
    description: "Handle wallet-to-wallet payments with programmable money primitives.",
  },
  {
    key: "balance" as ActionKey,
    title: "Unified balance",
    description: "Track one spendable balance view for multi-chain USDC usage.",
  },
];

const chainOptions = ["Ethereum", "Base", "Arbitrum", "Solana", "Arc Testnet"];

export default function Home() {
  const [selectedAction, setSelectedAction] = useState<ActionKey>("bridge");
  const [walletState, setWalletState] = useState<"idle" | "connecting" | "connected">("idle");
  const [sourceChain, setSourceChain] = useState("Ethereum");
  const [destinationChain, setDestinationChain] = useState("Arc Testnet");
  const [amount, setAmount] = useState("250");
  const [recipient, setRecipient] = useState("0xArcRecipient...");

  const selectedContent = useMemo(() => {
    switch (selectedAction) {
      case "swap":
        return {
          eyebrow: "Swap flow",
          title: "Same-chain and crosschain swap UX",
          body: "Ready for Arc App Kit swap logic. Use the panel to simulate route setup before wiring real quotes and execution.",
          cta: "Preview swap route",
        };
      case "send":
        return {
          eyebrow: "Send flow",
          title: "Simple payment experience",
          body: "Prepared for wallet-to-wallet sends with USDC-first UX, recipient handling, and quick settlement on Arc.",
          cta: "Draft payment",
        };
      case "balance":
        return {
          eyebrow: "Unified balance",
          title: "Multi-chain spendable USDC",
          body: "Built to summarize chain balances, spendable USDC, and funding origin before adding live reads.",
          cta: "Refresh balances",
        };
      default:
        return {
          eyebrow: "Bridge flow",
          title: "Bridge into Arc with a cleaner UI",
          body: "Prepared for App Kit bridge integration. Use this to simulate source chain, destination chain, and transfer amount.",
          cta: "Prepare bridge",
        };
    }
  }, [selectedAction]);

  const handleConnect = async () => {
    if (typeof window === "undefined" || !(window as typeof window & { ethereum?: unknown }).ethereum) {
      toast.error("Wallet extension belum kebaca", {
        description: "Install MetaMask atau wallet EVM lain dulu biar tombol connect bisa jalan.",
      });
      return;
    }

    try {
      setWalletState("connecting");
      const ethereum = (window as typeof window & {
        ethereum: { request: (args: { method: string }) => Promise<string[]> };
      }).ethereum;
      const accounts = await ethereum.request({ method: "eth_requestAccounts" });
      setWalletState("connected");
      toast.success("Wallet connected", {
        description: accounts[0] ? `Connected: ${accounts[0].slice(0, 6)}...${accounts[0].slice(-4)}` : "Injected wallet connected.",
      });
    } catch {
      setWalletState("idle");
      toast.error("Wallet connect gagal", {
        description: "User cancel atau provider lagi error. Coba lagi bentar.",
      });
    }
  };

  const handlePrimaryAction = () => {
    const messages: Record<ActionKey, { title: string; description: string }> = {
      bridge: {
        title: "Bridge draft prepared",
        description: `${amount} USDC dari ${sourceChain} ke ${destinationChain} siap dihubungkan ke Arc App Kit.`,
      },
      swap: {
        title: "Swap route draft ready",
        description: `Swap ${amount} USDC di ${destinationChain} siap disambung ke quote engine.`,
      },
      send: {
        title: "Payment draft created",
        description: `Draft kirim ${amount} USDC ke ${recipient} sudah siap untuk flow transaksi.`,
      },
      balance: {
        title: "Balance refresh simulated",
        description: "Unified balance panel udah siap buat dihubungkan ke live balance fetch Arc.",
      },
    };

    toast.success(messages[selectedAction].title, {
      description: messages[selectedAction].description,
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#050816] text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(76,201,240,0.18),_transparent_26%),radial-gradient(circle_at_bottom_right,_rgba(114,9,183,0.2),_transparent_28%),linear-gradient(180deg,_#07111f_0%,_#050816_100%)]" />

      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 lg:px-10">
        <header className="mb-16 flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Arc Modern</p>
            <p className="text-xs text-white/60">Programmable money dashboard concept</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300 md:inline-flex">
              Testnet Ready
            </span>
            <button
              onClick={handleConnect}
              className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
            >
              {walletState === "connected"
                ? "Wallet Connected"
                : walletState === "connecting"
                  ? "Connecting..."
                  : "Connect Wallet"}
            </button>
          </div>
        </header>

        <div className="grid flex-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              <Sparkles className="h-4 w-4" />
              Modern dApp starter for Arc Network
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
              Build a cleaner <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">Arc experience</span> for programmable money.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68">
              Sekarang tombol inti udah hidup. Wallet connect sudah ada logic dasar, panel aksi bisa diganti, dan form interaktif siap dipasang ke flow Arc yang real.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => {
                  setSelectedAction("bridge");
                  handlePrimaryAction();
                }}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
              >
                Open bridge panel
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </button>
              <button
                onClick={handleConnect}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/85 backdrop-blur transition hover:bg-white/10"
              >
                <Rocket className="h-4 w-4" />
                Try wallet connect
              </button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/45">{stat.label}</p>
                  <p className="mt-3 text-xl font-semibold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[32px] bg-cyan-500/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/7 p-6 shadow-2xl backdrop-blur-2xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">Arc overview</p>
                  <h2 className="mt-2 text-2xl font-semibold">Unified balance dashboard</h2>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-3 text-cyan-300">
                  <Wallet className="h-5 w-5" />
                </div>
              </div>

              <div className="rounded-[28px] border border-white/10 bg-[#0a1224] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-white/55">Spendable USDC</p>
                    <p className="mt-2 text-4xl font-semibold tracking-tight">12,480.00</p>
                    <p className="mt-1 text-sm text-emerald-300">Ready across supported chains</p>
                  </div>
                  <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                    Unified
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {actionCards.map((action) => (
                    <button
                      key={action.key}
                      onClick={() => setSelectedAction(action.key)}
                      className={`rounded-2xl border px-4 py-4 text-left text-sm transition ${selectedAction === action.key ? "border-cyan-400/40 bg-cyan-400/12 text-white" : "border-white/10 bg-white/5 text-white/80 hover:bg-white/10"}`}
                    >
                      <p className="font-semibold">{action.title}</p>
                      <p className="mt-1 text-xs text-white/55">{action.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-cyan-400/15 bg-black/15 p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/70">{selectedContent.eyebrow}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{selectedContent.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/60">{selectedContent.body}</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <label className="text-sm text-white/70">
                    Source Chain
                    <select
                      value={sourceChain}
                      onChange={(e) => setSourceChain(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
                    >
                      {chainOptions.map((chain) => (
                        <option key={chain} value={chain} className="bg-slate-900 text-white">
                          {chain}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="text-sm text-white/70">
                    Destination
                    <select
                      value={destinationChain}
                      onChange={(e) => setDestinationChain(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
                    >
                      {chainOptions.map((chain) => (
                        <option key={chain} value={chain} className="bg-slate-900 text-white">
                          {chain}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="text-sm text-white/70">
                    Amount (USDC)
                    <input
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
                    />
                  </label>

                  <label className="text-sm text-white/70">
                    Recipient / Target
                    <input
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
                    />
                  </label>
                </div>

                <button
                  onClick={handlePrimaryAction}
                  className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  {selectedContent.cta}
                </button>
              </div>

              <div className="mt-6 grid gap-4">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.title} className="flex items-start gap-4 rounded-3xl border border-white/8 bg-black/10 p-4">
                      <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{feature.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-white/60">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
