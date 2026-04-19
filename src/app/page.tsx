"use client";
import React, { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

interface FormData { [key: string]: string; }

export default function Home() {
  const [form, setForm] = useState<FormData>({});
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const appTitle = "AI Fashion Closet Digital Twin";
  const accent = "from-cyan-500 via-blue-400 to-indigo-400";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const filled = `Build a digital wardrobe twin. Wardrobe: {wardrobe}, Style: {style}, Problem: {problem}, Goal: {goal}. Provide: outfit combinations maximizing existing pieces, most versatile items, what is missing to unlock new combinations, and a weekly rotation plan.`.replace(/\{\{(wardrobe|style|problem|goal)\}\}/g, (_, k) => form[k] || "");
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: filled, ...form })
      });
      const data = await res.json();
      setResult(data.result || "No result generated.");
    } catch { setResult("Error generating result."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className={`text-center mb-10 bg-gradient-to-r ${accent} bg-clip-text text-transparent`}>
          <h1 className="text-4xl font-bold mb-2">{appTitle}</h1>
          <p className="text-gray-400">AI-powered fashion assistant</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div key="wardrobe">
            <label className="block text-sm font-medium text-gray-300 mb-1">Wardrobe Summary</label>
            <input type="text" value={form["wardrobe"] || ""} onChange={e => setForm({...form, "wardrobe": e.target.value})}
              placeholder="e.g. 45 tops, 20 bottoms, 12 dresses" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="style">
            <label className="block text-sm font-medium text-gray-300 mb-1">Style</label>
            <input type="text" value={form["style"] || ""} onChange={e => setForm({...form, "style": e.target.value})}
              placeholder="e.g. mix of business casual and casual" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="problem">
            <label className="block text-sm font-medium text-gray-300 mb-1">Problem</label>
            <input type="text" value={form["problem"] || ""} onChange={e => setForm({...form, "problem": e.target.value})}
              placeholder="e.g. cannot create interesting weekend looks" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <div key="goal">
            <label className="block text-sm font-medium text-gray-300 mb-1">Goal</label>
            <input type="text" value={form["goal"] || ""} onChange={e => setForm({...form, "goal": e.target.value})}
              placeholder="e.g. maximize outfit combinations, reduce impulse buys" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"/>
          </div>
          <button type="submit" disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 bg-gradient-to-r ${accent} text-white hover:opacity-90 disabled:opacity-50 transition`}>
            {loading ? <><Loader2 className="animate-spin w-5 h-5"/>Generating...</> : <><Sparkles className="w-5 h-5"/>Generate</>}
          </button>
        </form>
        {result && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-3 text-pink-400">Result</h3>
            <div className="prose prose-invert prose-pink max-w-none whitespace-pre-wrap text-gray-300">{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}
