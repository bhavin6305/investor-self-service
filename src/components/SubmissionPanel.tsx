import React, { useState } from "react";
import { 
  Network, 
  FileText, 
  Map, 
  ShieldCheck, 
  Database, 
  Server, 
  Cpu, 
  ArrowRight, 
  UserCheck, 
  Sparkles,
  RefreshCw,
  HelpCircle,
  Clock,
  ArrowUpRight
} from "lucide-react";
import { motion } from "motion/react";

export function SubmissionPanel() {
  const [activeTab, setActiveTab] = useState<"architecture" | "api" | "journeys" | "assumptions">("architecture");

  return (
    <div className="bg-[#FDFBF7] rounded-3xl border border-[#D9D9CF] p-6 shadow-md h-full flex flex-col text-[#4A4A35]">
      <div className="flex items-center justify-between border-b border-[#D9D9CF] pb-4 mb-6">
        <div>
          <h2 className="text-xl font-bold font-serif italic text-[#5A5A40] tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            22N Challenge 3 Deliverables
          </h2>
          <p className="text-xs text-gray-500 mt-1">ABC Mutual Fund Investor Self-Service Hub</p>
        </div>
        <span className="text-[10px] bg-[#5A5A40]/10 text-[#5A5A40] px-2 py-1 rounded border border-[#5A5A40]/20 font-mono font-bold">
          ABC MUTUAL FUND
        </span>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-[#E8E8DF] p-1 rounded-xl mb-6 border border-[#D9D9CF] text-xs">
        <button
          onClick={() => setActiveTab("architecture")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-all cursor-pointer ${
            activeTab === "architecture"
              ? "bg-[#5A5A40] text-[#F5F5F0] font-medium shadow"
              : "text-[#4A4A35]/70 hover:text-[#4A4A35]"
          }`}
        >
          <Network className="w-4 h-4" />
          <span className="hidden sm:inline">Architecture</span>
        </button>
        <button
          onClick={() => setActiveTab("api")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-all cursor-pointer ${
            activeTab === "api"
              ? "bg-[#5A5A40] text-[#F5F5F0] font-medium shadow"
              : "text-[#4A4A35]/70 hover:text-[#4A4A35]"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span className="hidden sm:inline">API Design</span>
        </button>
        <button
          onClick={() => setActiveTab("journeys")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-all cursor-pointer ${
            activeTab === "journeys"
              ? "bg-[#5A5A40] text-[#F5F5F0] font-medium shadow"
              : "text-[#4A4A35]/70 hover:text-[#4A4A35]"
          }`}
        >
          <Map className="w-4 h-4" />
          <span className="hidden sm:inline">User Journeys</span>
        </button>
        <button
          onClick={() => setActiveTab("assumptions")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-all cursor-pointer ${
            activeTab === "assumptions"
              ? "bg-[#5A5A40] text-[#F5F5F0] font-medium shadow"
              : "text-[#4A4A35]/70 hover:text-[#4A4A35]"
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span className="hidden sm:inline">Assumptions</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pr-1">
        {/* Architecture Tab */}
        {activeTab === "architecture" && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-sm font-bold text-[#5A5A40] mb-2 font-serif">Systems Architecture Diagram</h3>
              <p className="text-xs text-gray-600 mb-4">
                A serverless full-stack architecture model showing the Conversational AI Engine executing structured state transitions in real-time.
              </p>
            </div>

            {/* SVG Visual Diagram */}
            <div className="bg-[#F5F5F0] p-4 rounded-xl border border-[#D9D9CF] flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-2 right-2 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-emerald-600 rounded-full animate-pulse"></span>
                <span className="text-[10px] text-gray-500 font-mono font-bold">LIVE SANDBOX READY</span>
              </div>
              
              <div className="w-full max-w-lg flex flex-col md:flex-row items-center justify-between gap-6 relative py-4">
                {/* Investor Box */}
                <div className="w-full md:w-32 bg-white border border-[#D9D9CF] p-3 rounded-lg text-center flex flex-col items-center shadow-sm relative z-10">
                  <UserCheck className="w-6 h-6 text-[#5A5A40] mb-1" />
                  <span className="text-xs font-semibold text-[#4A4A35]">Investor App</span>
                  <span className="text-[9px] text-gray-500">React + Motion</span>
                </div>

                <div className="flex flex-col items-center justify-center md:rotate-0 rotate-90 text-gray-400">
                  <ArrowRight className="w-5 h-5 text-[#5A5A40]" />
                  <span className="text-[8px] text-[#5A5A40]/80 font-mono hidden md:inline">HTTPS / WS</span>
                </div>

                {/* Gateway Box (Express Server + Gemini) */}
                <div className="w-full md:w-44 bg-[#E8E8DF] border border-[#D9D9CF] p-3 rounded-lg text-center flex flex-col items-center shadow relative z-10">
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#5A5A40] text-[8px] text-white px-1.5 py-0.5 rounded font-bold font-mono">
                    MIDDLEWARE
                  </div>
                  <Server className="w-6 h-6 text-[#5A5A40] mb-1" />
                  <span className="text-xs font-semibold text-[#4A4A35]">Express API Router</span>
                  <span className="text-[9px] text-[#5A5A40]/80 font-mono">Vite + Node Server</span>
                  
                  {/* Connected to Gemini */}
                  <div className="w-full border-t border-[#D9D9CF] my-2 pt-1.5 flex items-center justify-center gap-1">
                    <Cpu className="w-3 h-3 text-emerald-700" />
                    <span className="text-[9px] text-emerald-800 font-mono font-bold">Gemini 3.5 Flash</span>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center md:rotate-0 rotate-90 text-gray-400">
                  <ArrowRight className="w-5 h-5 text-[#5A5A40]" />
                  <span className="text-[8px] text-[#5A5A40]/80 font-mono hidden md:inline">State Sync</span>
                </div>

                {/* Sandbox Mock DB / Services Box */}
                <div className="w-full md:w-36 bg-white border border-[#D9D9CF] p-3 rounded-lg text-center flex flex-col items-center shadow-sm relative z-10">
                  <Database className="w-6 h-6 text-[#5A5A40] mb-1" />
                  <span className="text-xs font-semibold text-[#4A4A35]">Core Registries</span>
                  <span className="text-[9px] text-gray-500">In-Memory State</span>
                  <div className="mt-2 flex flex-wrap gap-1 justify-center">
                    <span className="text-[8px] bg-[#E8E8DF] text-gray-600 px-1 py-0.5 rounded font-semibold">RTA (KFinTech)</span>
                    <span className="text-[8px] bg-[#E8E8DF] text-gray-600 px-1 py-0.5 rounded font-semibold">Bank API</span>
                    <span className="text-[8px] bg-[#E8E8DF] text-gray-600 px-1 py-0.5 rounded font-semibold">KYC KRA</span>
                  </div>
                </div>
              </div>

              {/* Live Loop Explanation */}
              <div className="w-full border-t border-[#D9D9CF] pt-3 mt-2">
                <p className="text-[10px] text-gray-600 text-center flex items-center justify-center gap-1.5 leading-relaxed">
                  <Sparkles className="w-3.5 h-3.5 text-[#5A5A40] flex-shrink-0" />
                  <span>
                    When the AI parses a bank mandate, nominee change, or KYC request, it sends a payload token back. The <strong>Express API Router</strong> triggers the mutation on the core registries, updating the client dashboard instantaneously.
                  </span>
                </p>
              </div>
            </div>

            {/* Architecture Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#F5F5F0] p-3.5 rounded-xl border border-[#D9D9CF]">
                <span className="font-bold text-[#5A5A40] flex items-center gap-1.5 mb-1 text-xs">
                  <span className="w-1.5 h-1.5 bg-[#5A5A40] rounded-full"></span>
                  State Management
                </span>
                <p className="text-gray-600 text-[11px] leading-relaxed">
                  In production, the in-memory state would reside in a distributed cache like Redis or a relational cloud system (Cloud SQL Spanner) mapped to the investor's verified login session, preventing race conditions or cross-session data leaks.
                </p>
              </div>
              <div className="bg-[#F5F5F0] p-3.5 rounded-xl border border-[#D9D9CF]">
                <span className="font-bold text-[#5A5A40] flex items-center gap-1.5 mb-1 text-xs">
                  <span className="w-1.5 h-1.5 bg-[#5A5A40] rounded-full"></span>
                  Security & Authorization
                </span>
                <p className="text-gray-600 text-[11px] leading-relaxed">
                  Every mutation operation is validated. The system uses strict OAuth scopes for DigiLocker and banking e-NACH APIs, ensuring complete adherence to SEBI and DPDP Act compliance requirements.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* API Design Tab */}
        {activeTab === "api" && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div>
              <h3 className="text-sm font-bold text-[#5A5A40] mb-2 font-serif">Endpoint Specifications (REST Framework)</h3>
              <p className="text-xs text-gray-600">
                The platform relies on highly structured endpoints to manage state mutations and chat completions dynamically.
              </p>
            </div>

            <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
              {/* Endpoint 1 */}
              <div className="bg-[#F5F5F0] p-3 rounded-lg border border-[#D9D9CF] flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold bg-[#5A5A40]/10 text-[#5A5A40] px-1.5 py-0.5 rounded border border-[#5A5A40]/20 font-mono font-bold">GET</span>
                  <span className="text-xs font-semibold text-gray-700 font-mono">/api/investor</span>
                </div>
                <p className="text-[11px] text-gray-600">Retrieves current mock database state (investor profile, SIP status, KYC, nominee listing).</p>
              </div>

              {/* Endpoint 2 */}
              <div className="bg-[#F5F5F0] p-3 rounded-lg border border-[#D9D9CF] flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold bg-emerald-700/10 text-emerald-800 px-1.5 py-0.5 rounded border border-emerald-700/20 font-mono font-bold">POST</span>
                  <span className="text-xs font-semibold text-gray-700 font-mono">/api/chat</span>
                </div>
                <p className="text-[11px] text-gray-600">Submits user chat input + conversation history. Response generates AI responses and translates intent tags to trigger database updates.</p>
              </div>

              {/* Endpoint 3 */}
              <div className="bg-[#F5F5F0] p-3 rounded-lg border border-[#D9D9CF] flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold bg-emerald-700/10 text-emerald-800 px-1.5 py-0.5 rounded border border-emerald-700/20 font-mono font-bold">POST</span>
                  <span className="text-xs font-semibold text-gray-700 font-mono">/api/investor/update-mandate</span>
                </div>
                <p className="text-[11px] text-gray-600">Directly submits bank name, account number, and IFSC to trigger e-Mandate linking to bank gateways.</p>
              </div>

              {/* Endpoint 4 */}
              <div className="bg-[#F5F5F0] p-3 rounded-lg border border-[#D9D9CF] flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold bg-emerald-700/10 text-emerald-800 px-1.5 py-0.5 rounded border border-emerald-700/20 font-mono font-bold">POST</span>
                  <span className="text-xs font-semibold text-gray-700 font-mono">/api/investor/verify-kyc</span>
                </div>
                <p className="text-[11px] text-gray-600">Verifies user credentials via mock DigiLocker token. Unlocks status to verified on successful completion.</p>
              </div>

              {/* Endpoint 5 */}
              <div className="bg-[#F5F5F0] p-3 rounded-lg border border-[#D9D9CF] flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold bg-emerald-700/10 text-emerald-800 px-1.5 py-0.5 rounded border border-emerald-700/20 font-mono font-bold">POST</span>
                  <span className="text-xs font-semibold text-gray-700 font-mono">/api/investor/update-nominees</span>
                </div>
                <p className="text-[11px] text-gray-600">Mutates Registry Nominee arrays. Returns validation errors if total shares are not 100%.</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* User Journeys Tab */}
        {activeTab === "journeys" && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div>
              <h3 className="text-sm font-bold text-[#5A5A40] mb-1 font-serif">State Machine & Customer Journeys</h3>
              <p className="text-[11px] text-gray-500">
                Below are the decision logic nodes for automating self-service vs routing to live advisors.
              </p>
            </div>

            <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
              {/* Journey 1 */}
              <div className="border border-[#D9D9CF] bg-[#F5F5F0]/60 p-3 rounded-xl">
                <h4 className="text-xs font-bold text-[#5A5A40] flex items-center justify-between">
                  <span>1. SIP Mandate Failure Resolve</span>
                  <span className="text-[9px] font-bold text-emerald-800 font-mono bg-emerald-50 border border-emerald-100 px-1.5 rounded">AUTO-RESOLVED</span>
                </h4>
                <div className="mt-2 text-[10px] text-gray-600 space-y-1">
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Trigger:</span> Monthly payment bounce notification</div>
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Self-Service:</span> Enter IFSC/Bank → Send e-mandate linking token</div>
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Advisor loop:</span> Dispute over bank penalties or 3 consecutive failures</div>
                </div>
              </div>

              {/* Journey 2 */}
              <div className="border border-[#D9D9CF] bg-[#F5F5F0]/60 p-3 rounded-xl">
                <h4 className="text-xs font-bold text-[#5A5A40] flex items-center justify-between">
                  <span>2. Instant Statement Delivery</span>
                  <span className="text-[9px] font-bold text-emerald-800 font-mono bg-emerald-50 border border-emerald-100 px-1.5 rounded">AUTO-RESOLVED</span>
                </h4>
                <div className="mt-2 text-[10px] text-gray-600 space-y-1">
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Trigger:</span> User asks for Capital Gains or SOA tax form</div>
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Self-Service:</span> Bot generates PDF on server &rarr; downloads instantly on dashboard</div>
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Advisor loop:</span> Manual physical copy dispatch or custom tax advice requests</div>
                </div>
              </div>

              {/* Journey 3 */}
              <div className="border border-[#D9D9CF] bg-[#F5F5F0]/60 p-3 rounded-xl">
                <h4 className="text-xs font-bold text-[#5A5A40] flex items-center justify-between">
                  <span>3. Suspended KYC Verification</span>
                  <span className="text-[9px] font-bold text-amber-800 font-mono bg-amber-50 border border-amber-100 px-1.5 rounded">HYBRID</span>
                </h4>
                <div className="mt-2 text-[10px] text-gray-600 space-y-1">
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Trigger:</span> KYC Status returns "SUSPENDED" due to no Aadhaar link</div>
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Self-Service:</span> DigiLocker portal overlay &rarr; verify details &rarr; link complete</div>
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Advisor loop:</span> Name mismatch, face-recognition failures (requires IPV video call)</div>
                </div>
              </div>

              {/* Journey 4 */}
              <div className="border border-[#D9D9CF] bg-[#F5F5F0]/60 p-3 rounded-xl">
                <h4 className="text-xs font-bold text-[#5A5A40] flex items-center justify-between">
                  <span>4. Nominee Updates & Allocation</span>
                  <span className="text-[9px] font-bold text-amber-800 font-mono bg-amber-50 border border-amber-100 px-1.5 rounded">HYBRID</span>
                </h4>
                <div className="mt-2 text-[10px] text-gray-600 space-y-1">
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Trigger:</span> Add/modify nominee beneficiary shares</div>
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Self-Service:</span> Recalculate allocation sums to 100% &rarr; Sign with OTP</div>
                  <div className="flex items-center gap-1"><span className="text-[#5A5A40] font-bold">● Advisor loop:</span> Adding minor nominees without guardians, or transmission upon death</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Assumptions Tab */}
        {activeTab === "assumptions" && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 text-xs"
          >
            <div>
              <h3 className="text-sm font-bold text-[#5A5A40] mb-2 font-serif">Key Assumptions & Technical Tradeoffs</h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                Designed to run as an enterprise-grade banking prototype. The following strategic decisions were made:
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex gap-2">
                <Clock className="w-4 h-4 text-[#5A5A40] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#4A4A35] text-xs">Asynchronous e-NACH Bank Approval</h4>
                  <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">
                    E-mandates normally take 1-3 business days to clear with banks. We assume immediate mock feedback can be polled asynchronously, transitioning status from "Pending Verification" to "Active" once verified.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Database className="w-4 h-4 text-[#5A5A40] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#4A4A35] text-xs">DigiLocker KRA Sync</h4>
                  <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">
                    KYC databases require synchronization with KRA (KYC Registration Agencies) like NDML/CVL. The prototype simulates this API call by updating the PAN status instantly on client confirmation.
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <ShieldCheck className="w-4 h-4 text-[#5A5A40] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#4A4A35] text-xs">DPDP Act & PII Masking</h4>
                  <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">
                    The conversational bot handles sensitive fields (PAN, Bank Acc). In a live deployment, sensitive inputs are scrubbed at the client gateway so the raw numbers never enter GenAI logs or fine-tuning models.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
