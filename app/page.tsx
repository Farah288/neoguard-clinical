"use client";

import { useState } from "react";
import {
  Shield,
  Bell,
  Activity,
  AlertTriangle,
  CheckCircle,
  Stethoscope,
  Heart,
  Baby,
  Thermometer,
} from "lucide-react";

interface FormData {
  maternalAge: string;
  gestationalAge: string;
  efw: string;
  systolicBP: string;
  diastolicBP: string;
}

interface AssessmentResult {
  isHighRisk: boolean;
  riskScore: number;
  efwFlag: boolean;
  bpFlag: boolean;
  gaFlag: boolean;
}

export default function NeoguardDashboard() {
  const [form, setForm] = useState<FormData>({
    maternalAge: "28",
    gestationalAge: "28",
    efw: "1100",
    systolicBP: "135",
    diastolicBP: "88",
  });

  const [result, setResult] = useState<AssessmentResult | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const runAssessment = () => {
    const efw = parseFloat(form.efw);
    const gestationalAge = parseFloat(form.gestationalAge);
    const systolicBP = parseFloat(form.systolicBP);

    const efwFlag = efw < 1200;
    const bpFlag = systolicBP > 130;
    const gaFlag = gestationalAge <= 28;

    const isHighRisk = efwFlag && gaFlag && bpFlag;

    setResult({
      isHighRisk,
      riskScore: isHighRisk ? 87 : 12,
      efwFlag,
      bpFlag,
      gaFlag,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* ── Top Navigation ── */}
      <nav className="bg-slate-800 border-b border-slate-700 px-6 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 rounded-lg p-1.5">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-white font-bold text-lg tracking-wide">
              NEOGUARD
            </span>
            <span className="text-slate-400 font-light text-sm">Clinical</span>
          </div>
          <div className="hidden sm:flex ml-3 items-center px-2.5 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full">
            <span className="text-blue-400 text-xs font-medium">
              SGA Risk Assessment
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-lg hover:bg-slate-700">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 bg-blue-500 rounded-full" />
          </button>
          <div className="flex items-center gap-3 pl-3 border-l border-slate-700">
            <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-bold">DI</span>
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="text-white text-sm font-semibold">Dr. Izzat</p>
              <p className="text-slate-400 text-xs">Consultant Obstetrician</p>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Page Header ── */}
      <div className="bg-white border-b border-slate-200 px-8 py-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-slate-800 text-xl font-semibold">
            Fetal Risk Assessment
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Enter patient parameters below to generate a real-time SGA risk
            prediction.
          </p>
        </div>
      </div>

      {/* ── Main Two-Panel Layout ── */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* ━━━ LEFT PANEL — Input ━━━ */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Panel header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Activity className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <h2 className="text-slate-800 font-semibold text-sm">
                  Patient Parameters
                </h2>
                <p className="text-slate-400 text-xs">
                  Clinical data for risk modelling
                </p>
              </div>
            </div>

            <div className="p-6 space-y-5">
              {/* Maternal Age */}
              <div>
                <label className="block text-slate-600 text-sm font-medium mb-1.5">
                  Maternal Age
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="maternalAge"
                    value={form.maternalAge}
                    onChange={handleChange}
                    min={15}
                    max={55}
                    className="w-full px-4 py-2.5 pr-14 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-300"
                    placeholder="e.g. 28"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-medium pointer-events-none">
                    years
                  </span>
                </div>
              </div>

              {/* Gestational Age */}
              <div>
                <label className="block text-slate-600 text-sm font-medium mb-1.5">
                  Gestational Age
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="gestationalAge"
                    value={form.gestationalAge}
                    onChange={handleChange}
                    min={20}
                    max={42}
                    className="w-full px-4 py-2.5 pr-16 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-300"
                    placeholder="e.g. 28"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-medium pointer-events-none">
                    weeks
                  </span>
                </div>
              </div>

              {/* Estimated Fetal Weight */}
              <div>
                <label className="block text-slate-600 text-sm font-medium mb-1.5">
                  Estimated Fetal Weight (EFW)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="efw"
                    value={form.efw}
                    onChange={handleChange}
                    min={200}
                    max={5000}
                    className="w-full px-4 py-2.5 pr-14 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-300"
                    placeholder="e.g. 1100"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-medium pointer-events-none">
                    grams
                  </span>
                </div>
              </div>

              {/* Blood Pressure */}
              <div>
                <label className="block text-slate-600 text-sm font-medium mb-1.5">
                  Blood Pressure
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="relative">
                      <input
                        type="number"
                        name="systolicBP"
                        value={form.systolicBP}
                        onChange={handleChange}
                        min={70}
                        max={220}
                        className="w-full px-4 py-2.5 pr-14 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-300"
                        placeholder="120"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none">
                        mmHg
                      </span>
                    </div>
                    <p className="text-slate-400 text-xs mt-1 pl-1">Systolic</p>
                  </div>
                  <div>
                    <div className="relative">
                      <input
                        type="number"
                        name="diastolicBP"
                        value={form.diastolicBP}
                        onChange={handleChange}
                        min={40}
                        max={140}
                        className="w-full px-4 py-2.5 pr-14 border border-slate-200 rounded-lg text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-300"
                        placeholder="80"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs pointer-events-none">
                        mmHg
                      </span>
                    </div>
                    <p className="text-slate-400 text-xs mt-1 pl-1">Diastolic</p>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  onClick={runAssessment}
                  className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold py-3.5 rounded-xl transition-all duration-150 shadow-sm flex items-center justify-center gap-2 text-sm tracking-wide"
                >
                  <Activity className="h-4 w-4" />
                  Run Risk Assessment
                </button>
              </div>

              <p className="text-xs text-slate-400 text-center leading-relaxed pt-1">
                For clinical decision support only. Results must be interpreted
                by a qualified clinician.
              </p>
            </div>
          </div>

          {/* ━━━ RIGHT PANEL — Output ━━━ */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Panel header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
              <div className="p-2 bg-slate-50 rounded-lg">
                <Stethoscope className="h-4 w-4 text-slate-600" />
              </div>
              <div>
                <h2 className="text-slate-800 font-semibold text-sm">
                  Clinical Assessment
                </h2>
                <p className="text-slate-400 text-xs">
                  SGA risk prediction output
                </p>
              </div>
            </div>

            <div className="p-6">
              {!result ? (
                /* Awaiting state */
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="p-5 bg-slate-50 rounded-2xl mb-4 border border-slate-100">
                    <Stethoscope className="h-10 w-10 text-slate-300" />
                  </div>
                  <h3 className="text-slate-400 font-semibold text-sm">
                    Awaiting Assessment
                  </h3>
                  <p className="text-slate-300 text-xs mt-1.5 max-w-xs">
                    Complete the patient parameters on the left and press{" "}
                    <span className="font-medium">Run Risk Assessment</span> to
                    view results.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* ── Risk Score Card ── */}
                  <div
                    className={`rounded-xl p-6 text-center ${
                      result.isHighRisk
                        ? "bg-red-50 border border-red-100"
                        : "bg-green-50 border border-green-100"
                    }`}
                  >
                    {/* Badge */}
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${
                        result.isHighRisk
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {result.isHighRisk ? (
                        <AlertTriangle className="h-3 w-3" />
                      ) : (
                        <CheckCircle className="h-3 w-3" />
                      )}
                      {result.isHighRisk ? "High Risk" : "Low Risk"}
                    </div>

                    {/* Huge number */}
                    <div
                      className={`text-8xl font-black leading-none tabular-nums ${
                        result.isHighRisk ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      {result.riskScore}
                      <span className="text-5xl">%</span>
                    </div>

                    <p
                      className={`text-sm font-semibold mt-2 ${
                        result.isHighRisk ? "text-red-400" : "text-green-500"
                      }`}
                    >
                      SGA Probability Score
                    </p>
                  </div>

                  {/* ── Risk Factor Indicators ── */}
                  <div>
                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3">
                      Risk Factor Indicators
                    </p>
                    <div className="grid grid-cols-3 gap-2.5">
                      {/* EFW */}
                      <div
                        className={`rounded-xl p-3 text-center border ${
                          result.efwFlag
                            ? "bg-red-50 border-red-100"
                            : "bg-green-50 border-green-100"
                        }`}
                      >
                        <Baby
                          className={`h-4 w-4 mx-auto mb-1.5 ${
                            result.efwFlag ? "text-red-500" : "text-green-500"
                          }`}
                        />
                        <p className="text-xs font-bold text-slate-600">EFW</p>
                        <p
                          className={`text-xs mt-0.5 font-medium ${
                            result.efwFlag ? "text-red-500" : "text-green-600"
                          }`}
                        >
                          {result.efwFlag ? "Low" : "Normal"}
                        </p>
                      </div>
                      {/* BP */}
                      <div
                        className={`rounded-xl p-3 text-center border ${
                          result.bpFlag
                            ? "bg-red-50 border-red-100"
                            : "bg-green-50 border-green-100"
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 mx-auto mb-1.5 ${
                            result.bpFlag ? "text-red-500" : "text-green-500"
                          }`}
                        />
                        <p className="text-xs font-bold text-slate-600">
                          Syst. BP
                        </p>
                        <p
                          className={`text-xs mt-0.5 font-medium ${
                            result.bpFlag ? "text-red-500" : "text-green-600"
                          }`}
                        >
                          {result.bpFlag ? "Elevated" : "Normal"}
                        </p>
                      </div>
                      {/* GA */}
                      <div
                        className={`rounded-xl p-3 text-center border ${
                          result.gaFlag
                            ? "bg-amber-50 border-amber-100"
                            : "bg-green-50 border-green-100"
                        }`}
                      >
                        <Thermometer
                          className={`h-4 w-4 mx-auto mb-1.5 ${
                            result.gaFlag ? "text-amber-500" : "text-green-500"
                          }`}
                        />
                        <p className="text-xs font-bold text-slate-600">GA</p>
                        <p
                          className={`text-xs mt-0.5 font-medium ${
                            result.gaFlag ? "text-amber-600" : "text-green-600"
                          }`}
                        >
                          {result.gaFlag ? "≤28 wks" : "Normal"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ── Divider ── */}
                  <div className="border-t border-slate-100" />

                  {/* ── Recommended Clinical Action ── */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        className={`p-1.5 rounded-lg ${
                          result.isHighRisk ? "bg-red-100" : "bg-green-100"
                        }`}
                      >
                        {result.isHighRisk ? (
                          <AlertTriangle className="h-3.5 w-3.5 text-red-600" />
                        ) : (
                          <CheckCircle className="h-3.5 w-3.5 text-green-600" />
                        )}
                      </div>
                      <p className="text-slate-700 text-sm font-semibold">
                        Recommended Clinical Action
                      </p>
                    </div>

                    <div
                      className={`rounded-xl p-4 border ${
                        result.isHighRisk
                          ? "bg-red-50 border-red-100"
                          : "bg-green-50 border-green-100"
                      }`}
                    >
                      {result.isHighRisk ? (
                        <ul className="space-y-2.5">
                          {[
                            "Initiate immediate obstetric review and escalate to senior clinician.",
                            "Consider corticosteroid therapy for fetal lung maturation.",
                            "Schedule urgent growth scan within 24 hours.",
                            "Alert neonatal team for possible preterm delivery planning.",
                          ].map((action) => (
                            <li
                              key={action}
                              className="flex items-start gap-2.5 text-sm text-red-800 leading-snug"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                              {action}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <ul className="space-y-2.5">
                          {[
                            "Continue routine antenatal monitoring schedule.",
                            "Repeat growth ultrasound at 32 weeks gestation.",
                            "Standard dietary and lifestyle counselling.",
                          ].map((action) => (
                            <li
                              key={action}
                              className="flex items-start gap-2.5 text-sm text-green-800 leading-snug"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                              {action}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 bg-white px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-slate-400 text-xs">
            NEOGUARD Clinical &copy; 2025 — Prototype v0.1
          </p>
          <p className="text-slate-400 text-xs">
            For investigational use only. Not cleared for clinical decision-making.
          </p>
        </div>
      </footer>
    </div>
  );
}
