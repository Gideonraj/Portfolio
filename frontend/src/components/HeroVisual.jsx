import React, { useState } from 'react';
import {
  Code2,
  Terminal,
  ExternalLink,
  Layers,
  Server,
  Database,
  Smartphone,
  BarChart3,
  Boxes,
  FileCode2,
  Sparkles,
  GitBranch,
  LineChart,
  BrainCircuit,
  Binary,
  CheckCircle2,
  TrendingUp,
  PieChart,
  ShieldCheck,
  Cpu,
  Activity,
  ArrowUpRight
} from 'lucide-react';

export const HeroVisual = ({ profile, projects = [] }) => {
  // Active code editor tab: 'react' | 'laravel' | 'flutter' | 'python'
  const [activeTab, setActiveTab] = useState('react');

  const codeSnippets = {
    react: {
      filename: 'App.jsx',
      lang: 'JavaScript / React',
      color: 'text-[#FFD369]',
      badge: 'React 19 + Vite',
      code: [
        { num: 1, text: '// Gideon Raj — Full-Stack Architecture' },
        { num: 2, text: 'import { useState, useEffect } from "react";' },
        { num: 3, text: 'import { DelinquencyRiskEngine } from "@/ai";' },
        { num: 4, text: '' },
        { num: 5, text: 'export default function PortfolioApp() {' },
        { num: 6, text: '  const [status, setStatus] = useState("Ready");' },
        { num: 7, text: '  const stack = ["React", "PHP", "Laravel", "MySQL", "Flutter"];' },
        { num: 8, text: '' },
        { num: 9, text: '  return (' },
        { num: 10, text: '    <div className="bg-[#222831] text-white p-6">' },
        { num: 11, text: '      <Header title="Code & Creativity" />' },
        { num: 12, text: '      <MetricGrid metrics={liveTelemetry} />' },
        { num: 13, text: '    </div>' },
        { num: 14, text: '  );' },
        { num: 15, text: '}' }
      ]
    },
    laravel: {
      filename: 'ApiController.php',
      lang: 'PHP / Laravel',
      color: 'text-[#FFD369]',
      badge: 'PHP 8.2 + MVC',
      code: [
        { num: 1, text: '<?php namespace App\\Http\\Controllers;' },
        { num: 2, text: 'use Illuminate\\Http\\Request;' },
        { num: 3, text: 'use App\\Models\\Project;' },
        { num: 4, text: '' },
        { num: 5, text: 'class ApiController extends BaseController {' },
        { num: 6, text: '    public function getPortfolioMetrics() {' },
        { num: 7, text: '        $projects = Project::where("status", 1)->get();' },
        { num: 8, text: '        return response()->json([' },
        { num: 9, text: '            "author" => "Gideon Raj",' },
        { num: 10, text: '            "specialties" => ["Web", "Mobile", "Data"],' },
        { num: 11, text: '            "count" => count($projects)' },
        { num: 12, text: '        ], 200);' },
        { num: 13, text: '    }' },
        { num: 14, text: '}' }
      ]
    },
    flutter: {
      filename: 'main.dart',
      lang: 'Flutter / Dart',
      color: 'text-[#FFD369]',
      badge: 'Flutter 3.x',
      code: [
        { num: 1, text: 'import "package:flutter/material.dart";' },
        { num: 2, text: '' },
        { num: 3, text: 'class MobileApp extends StatelessWidget {' },
        { num: 4, text: '  const MobileApp({super.key});' },
        { num: 5, text: '  @override' },
        { num: 6, text: '  Widget build(BuildContext context) {' },
        { num: 7, text: '    return MaterialApp(' },
        { num: 8, text: '      theme: ThemeData(primaryColor: const Color(0xFFFFD369)),' },
        { num: 9, text: '      home: const ExpenseDashboardScreen(),' },
        { num: 10, text: '    );' },
        { num: 11, text: '  }' },
        { num: 12, text: '}' }
      ]
    },
    python: {
      filename: 'delinquency_model.py',
      lang: 'Python / Analytics',
      color: 'text-[#FFD369]',
      badge: 'Pandas + GenAI',
      code: [
        { num: 1, text: '# AI Credit Card Delinquency Risk Analysis' },
        { num: 2, text: 'import pandas as pd' },
        { num: 3, text: 'import numpy as np' },
        { num: 4, text: '' },
        { num: 5, text: 'df = pd.read_csv("financial_records_10k.csv")' },
        { num: 6, text: 'risk_scores = evaluate_delinquency_factors(df)' },
        { num: 7, text: 'segmented = segment_customer_tiers(risk_scores)' },
        { num: 8, text: 'genai_strategy = generate_responsible_collections(df)' },
        { num: 9, text: 'print(f"Accuracy: {accuracy_score(y_test, y_pred):.2%}")' }
      ]
    }
  };

  const currentSnippet = codeSnippets[activeTab];

  return (
    <div className="relative w-full max-w-[620px] select-none py-4 sm:py-6">
      {/* 1. Ambient Charcoal & Warm Yellow Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#222831]/40 via-[#FFD369]/15 to-[#393E46]/30 rounded-3xl blur-3xl -z-10 pointer-events-none" />

      {/* 2. Main Overlapping Workspace Card (Charcoal Dark Theme) */}
      <div className="relative rounded-3xl bg-[#222831] border border-[#393E46] shadow-elevated overflow-hidden transition-all duration-300">
        
        {/* Editor Title Bar in Charcoal */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#393E46] bg-[#1A1E24]">
          {/* Traffic Lights & Git Branch */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/90 inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#FFD369] inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/90 inline-block" />
            </div>

            <div className="hidden sm:flex items-center gap-1.5 ml-3 px-2 py-0.5 rounded-md bg-[#222831] border border-[#393E46] text-[10px] font-mono text-[#D5D8DC]">
              <GitBranch className="w-3 h-3 text-[#FFD369]" />
              <span>main*</span>
            </div>
          </div>

          {/* Interactive Code Tab Switcher */}
          <div className="flex items-center gap-1 bg-[#14171C] p-1 rounded-xl border border-[#393E46] text-[11px] font-mono">
            {[
              { id: 'react', label: 'React', icon: Layers },
              { id: 'laravel', label: 'PHP', icon: Server },
              { id: 'flutter', label: 'Flutter', icon: Smartphone },
              { id: 'python', label: 'AI/Data', icon: BarChart3 }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#FFD369] text-[#222831] font-bold shadow-xs'
                      : 'text-[#D5D8DC] hover:text-white hover:bg-[#393E46]'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Code File Info Bar in Dark Grey */}
        <div className="flex items-center justify-between px-5 py-2 bg-[#1A1E24] border-b border-[#393E46] text-xs font-mono text-[#D5D8DC]">
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold">{currentSnippet.filename}</span>
            <span className="text-[#393E46]">•</span>
            <span className={currentSnippet.color}>{currentSnippet.lang}</span>
          </div>
          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#FFD369]/15 text-[#FFD369] border border-[#FFD369]/30">
            {currentSnippet.badge}
          </span>
        </div>

        {/* Code Body with Real Syntax Preview */}
        <div className="p-4 sm:p-5 font-mono text-xs leading-relaxed overflow-x-auto bg-[#181C22] text-[#EEEEEE] min-h-[220px]">
          {currentSnippet.code.map((line) => (
            <div key={line.num} className="flex items-baseline gap-4 hover:bg-[#222831]/80 px-1 rounded transition-colors">
              <span className="w-6 text-right text-[#687282] select-none text-[11px] font-mono flex-shrink-0">
                {line.num}
              </span>
              <span className="text-[#EEEEEE] whitespace-pre">
                {line.text}
              </span>
            </div>
          ))}
          <div className="flex items-center gap-2 mt-2 pl-10 text-[11px] text-[#FFD369]">
            <span className="w-2 h-4 bg-[#FFD369] inline-block animate-pulse" />
          </div>
        </div>

        {/* Workspace Footer Bar in Charcoal */}
        <div className="px-5 py-2.5 bg-[#1A1E24] border-t border-[#393E46] flex items-center justify-between text-[11px] font-mono text-[#D5D8DC]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FFD369] inline-block animate-pulse" />
            <span className="text-white font-semibold">Active Session:</span>
            <span>Gideon Raj</span>
          </div>
          <div className="flex items-center gap-3">
            <span>UTF-8</span>
            <span>Prettier</span>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. OVERLAPPING FLOATING PREVIEW CARD (Secondary Dark #393E46) */}
      {/* ========================================================= */}
      <div className="relative sm:absolute -bottom-8 -right-4 sm:-right-6 w-full sm:w-[320px] rounded-3xl bg-[#393E46] text-white border border-[#4E5561] shadow-2xl p-4 sm:p-5 mt-4 sm:mt-0 transition-all duration-300 hover:shadow-card-hover hover:border-[#FFD369] hover:-translate-y-1">
        
        {/* Preview Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#4E5561]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#222831] text-[#FFD369] flex items-center justify-center">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <div>
              <span className="font-heading font-black text-xs text-white block leading-tight">
                AI Delinquency Engine
              </span>
              <span className="text-[10px] font-mono text-[#D5D8DC] block">
                Tata iQ Simulation Project
              </span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#222831] text-[#FFD369] text-[10px] font-mono font-bold border border-[#4E5561]">
            98.4% Acc.
          </span>
        </div>

        {/* Live Visual Metric Bar Chart */}
        <div className="py-3 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-heading font-semibold text-[#D5D8DC]">
            <span>Risk Stratification</span>
            <span className="text-[#FFD369] font-mono font-bold">10,000+ Records</span>
          </div>

          {/* Segmented Risk Progress Bar with Warm Yellow */}
          <div className="w-full h-2.5 rounded-full bg-[#222831] overflow-hidden flex gap-0.5 p-0.5">
            <div className="h-full bg-[#FFD369] rounded-l-full" style={{ width: '68%' }} title="Low Risk: 68%" />
            <div className="h-full bg-amber-400" style={{ width: '22%' }} title="Medium Risk: 22%" />
            <div className="h-full bg-rose-500 rounded-r-full" style={{ width: '10%' }} title="High Risk: 10%" />
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#D5D8DC]">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFD369]" />
              Low: 68%
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              Med: 22%
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              High: 10%
            </span>
          </div>
        </div>

        {/* GenAI Collections Strategy Badge */}
        <div className="p-2.5 rounded-2xl bg-[#222831] border border-[#4E5561] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD369]" />
            <span className="text-[11px] font-heading font-bold text-white">
              GenAI Strategy
            </span>
          </div>
          <span className="text-[10px] font-mono text-[#FFD369] font-semibold">
            Responsible AI
          </span>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 4. FLOATING TOP-LEFT BADGE: Experience Verification       */}
      {/* ========================================================= */}
      <div className="hidden md:flex absolute -top-5 -left-6 items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#222831]/95 text-[#EEEEEE] backdrop-blur-md border border-[#393E46] shadow-lg animate-float-1">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FFD369] animate-pulse" />
        <span className="text-xs font-heading font-bold text-white">
          6+ Full-Stack &amp; AI Projects
        </span>
      </div>

      {/* ========================================================= */}
      {/* 5. FLOATING MOBILE CHIP: Flutter in Secondary Dark       */}
      {/* ========================================================= */}
      <div className="hidden lg:flex absolute top-1/2 -right-8 translate-y-1/2 items-center gap-2 px-3 py-1.5 rounded-2xl bg-[#393E46] text-white border border-[#4E5561] shadow-elevated animate-float-2">
        <Smartphone className="w-3.5 h-3.5 text-[#FFD369]" />
        <span className="text-[11px] font-mono font-semibold">
          Flutter &amp; Dart Mobile
        </span>
      </div>
    </div>
  );
};
