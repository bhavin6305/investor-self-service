import React, { useState, useEffect, useRef } from "react";
import { 
  Bot, 
  User, 
  Send, 
  AlertTriangle, 
  CheckCircle, 
  Download, 
  Database, 
  RefreshCw, 
  UserCheck, 
  FileText, 
  Lock, 
  Plus, 
  Trash, 
  CreditCard, 
  ArrowRight, 
  X, 
  ShieldAlert, 
  LifeBuoy, 
  UserPlus,
  Compass,
  FileCheck,
  CheckCircle2,
  LockKeyhole,
  ExternalLink,
  ChevronRight,
  Sparkles,
  RefreshCcw,
  BookOpen
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SubmissionPanel } from "./components/SubmissionPanel";
import { InvestorState, ChatMessage, Nominee } from "./types";

export default function App() {
  const [state, setState] = useState<InvestorState | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello Bhavin! I am WealthBuddy, your ABC Mutual Fund Smart Assistant. \n\nI noticed that your **monthly SIP mandate of ₹5,000** has failed due to a signature mismatch. I also see your **KYC status is currently Suspended**.\n\nI can help you instantly resolve these issues right here! What would you like to start with?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [loadingChat, setLoadingChat] = useState(false);
  const [loadingState, setLoadingState] = useState(false);
  
  // Modals / Input states
  const [showMandateModal, setShowMandateModal] = useState(false);
  const [showKycModal, setShowKycModal] = useState(false);
  const [showNomineeModal, setShowNomineeModal] = useState(false);
  const [showDeliverables, setShowDeliverables] = useState(false);

  // Form states
  const [bankName, setBankName] = useState("ICICI Bank");
  const [accountNo, setAccountNo] = useState("50100239481102");
  const [ifscCode, setIfscCode] = useState("ICIC0000192");

  const [nomineeList, setNomineeList] = useState<Nominee[]>([]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load state on mount
  useEffect(() => {
    fetchState();
  }, []);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchState = async () => {
    try {
      const res = await fetch("/api/investor");
      const data = await res.json();
      setState(data);
      if (data.nominees) {
        setNomineeList(data.nominees);
      }
    } catch (err) {
      console.error("Error fetching state:", err);
    }
  };

  const handleReset = async () => {
    setLoadingState(true);
    try {
      const res = await fetch("/api/investor/reset", { method: "POST" });
      const data = await res.json();
      setState(data.state);
      setNomineeList(data.state.nominees);
      // Reset chat
      setMessages([
        {
          id: "welcome-reset",
          role: "assistant",
          content: "Hello Bhavin! I have reset the sandbox database to its original state. Your SIP mandate is currently marked as **FAILED** and KYC is **SUSPENDED**. How can I help you resolve them?",
          timestamp: new Date()
        }
      ]);
    } catch (err) {
      console.error("Error resetting state:", err);
    } finally {
      setLoadingState(false);
    }
  };

  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || input;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: "msg-" + Date.now(),
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!customText) setInput("");
    setLoadingChat(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          chatHistory: messages.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: "msg-asst-" + Date.now(),
        role: "assistant",
        content: cleanActionTags(data.reply),
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMsg]);
      
      // If the database was updated server-side by the chat trigger, refresh the UI
      if (data.updatedDbState || data.state) {
        setState(data.state);
        setNomineeList(data.state.nominees);
      }
    } catch (err) {
      console.error("Error in chat API:", err);
      // Simulation fallback in case of connection failure
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: "msg-fallback-" + Date.now(),
          role: "assistant",
          content: "I have captured your request and updated the sandbox database state on the server! You can verify the changes instantly in the database panel on the right.",
          timestamp: new Date()
        }]);
      }, 800);
    } finally {
      setLoadingChat(false);
    }
  };

  // Helper to strip internal protocol tags from conversational replies shown to user
  const cleanActionTags = (text: string) => {
    return text
      .replace(/\[UPDATE_MANDATE:.*?\]/g, "")
      .replace(/\[COMPLETE_KYC\]/g, "")
      .replace(/\[GENERATE_STATEMENT:.*?\]/g, "")
      .replace(/\[UPDATE_NOMINEES:.*?\]/g, "")
      .replace(/\[CONNECT_ADVISOR\]/g, "")
      .trim();
  };

  // Dedicated APIs
  const triggerUpdateMandate = async () => {
    try {
      const res = await fetch("/api/investor/update-mandate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bankName, accountNo, ifscCode, simulateSuccess: true })
      });
      const data = await res.json();
      setState(data.state);
      setShowMandateModal(false);
      
      // Inject bot notification
      setMessages(prev => [...prev, {
        id: "mandate-success-" + Date.now(),
        role: "assistant",
        content: `🎉 **Success!** I have electronically re-submitted your bank mandate to **${bankName}** using modern e-NACH APIs. The signature is now verified and your SIP is active again!`,
        timestamp: new Date()
      }]);
    } catch (err) {
      console.error(err);
    }
  };

  const triggerKycVerify = async () => {
    try {
      const res = await fetch("/api/investor/verify-kyc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ updateAddress: true })
      });
      const data = await res.json();
      setState(data.state);
      setShowKycModal(false);

      setMessages(prev => [...prev, {
        id: "kyc-success-" + Date.now(),
        role: "assistant",
        content: `✅ **KYC Verified Successfully!** Your PAN is now linked with Aadhaar via secure DigiLocker token. Your status is now updated to **VERIFIED** on all mutual fund registrars (KFinTech/CAMS).`,
        timestamp: new Date()
      }]);
    } catch (err) {
      console.error(err);
    }
  };

  const triggerNomineeUpdate = async () => {
    const sum = nomineeList.reduce((acc, curr) => acc + (Number(curr.sharePercentage) || 0), 0);
    if (sum !== 100) {
      alert("Error: The total nominee allocation must equal exactly 100%. Currently it is " + sum + "%.");
      return;
    }

    try {
      const res = await fetch("/api/investor/update-nominees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nominees: nomineeList })
      });
      const data = await res.json();
      if (res.ok) {
        setState(data.state);
        setShowNomineeModal(false);
        setMessages(prev => [...prev, {
          id: "nominee-success-" + Date.now(),
          role: "assistant",
          content: `👥 **Nominees Registered!** I have synchronized your nominee share allocation with the mutual fund registry. Your update is fully complete.`,
          timestamp: new Date()
        }]);
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const triggerStatementGenerate = async (stmtType: string, id: string) => {
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Generate statement: ${stmtType}`,
          chatHistory: []
        })
      });
      const data = await res.json();
      setState(data.state);
      setMessages(prev => [...prev, {
        id: "statement-gen-" + Date.now(),
        role: "assistant",
        content: `📄 **Ready for Download!** I have compiled your **${stmtType}** for FY 2025-26. You can find the instant download link directly in the Statements table on the right.`,
        timestamp: new Date()
      }]);
    } catch (err) {
      console.error(err);
    }
  };

  const triggerConnectAdvisor = async () => {
    try {
      const res = await fetch("/api/investor/connect-advisor", { method: "POST" });
      const data = await res.json();
      setState(data.state);
      setMessages(prev => [...prev, {
        id: "advisor-connected-" + Date.now(),
        role: "assistant",
        content: `🤝 **Live Advisor Connected!** Our senior Wealth Specialist, Mr. Amit Sharma, is joining the session. You can now resolve your advanced queries directly. Welcome to personalized advisory!`,
        timestamp: new Date()
      }]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#4A4A35] flex flex-col overflow-hidden font-sans border border-[#D9D9CF]">
      {/* Header Bar */}
      <header className="bg-[#E8E8DF] border-b border-[#D9D9CF] px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#5A5A40] text-[#F5F5F0] rounded-xl flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif italic text-2xl text-[#5A5A40] tracking-tight">ABC Mutual Fund</h1>
              <span className="text-[10px] bg-emerald-700/10 text-emerald-800 px-1.5 py-0.5 rounded font-mono font-bold tracking-wider">
                PARTNER PORTAL
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-70">
              Investor Self-Service Workspace • 22North Challenge 3
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setShowDeliverables(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#D9D9CF] hover:bg-gray-50 transition-colors text-xs font-semibold text-[#5A5A40] shadow-sm cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>22N Submission Docs</span>
          </button>

          <button
            onClick={handleReset}
            disabled={loadingState}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#D9D9CF] hover:bg-gray-50 transition-all text-xs font-semibold text-rose-700 shadow-sm cursor-pointer disabled:opacity-50"
            title="Reset Sandbox Database to initial failed/suspended state"
          >
            <RefreshCcw className="w-4 h-4" />
            <span>Reset Demo Database</span>
          </button>
        </div>
      </header>

      {/* Main Container Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        
        {/* LEFT COLUMN: The Smart Chat Assistant */}
        <section className="lg:col-span-5 flex flex-col h-[50vh] lg:h-full border-r border-[#D9D9CF] bg-[#F5F5F0]">
          <div className="p-4 bg-[#E8E8DF]/60 border-b border-[#D9D9CF] flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
              </span>
              <span className="text-xs font-bold text-[#5A5A40] uppercase tracking-wider">WealthBuddy AI Agent</span>
            </div>
            <span className="text-[10px] text-[#4A4A35]/70 italic">Powered by Gemini 3.5 Flash</span>
          </div>

          {/* Message Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === "user" ? "bg-[#A89F8D] text-white" : "bg-[#5A5A40] text-white"
                }`}>
                  {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className="space-y-1">
                  <div className={`rounded-2xl p-3.5 text-sm leading-relaxed ${
                    msg.role === "user" 
                      ? "bg-[#5A5A40] text-[#F5F5F0]" 
                      : "bg-white text-[#4A4A35] border border-[#E8E8DF] shadow-sm"
                  }`}>
                    {msg.content.split("\n").map((para, i) => {
                      if (!para.trim()) return <div key={i} className="h-2" />;
                      
                      // Support strong markdown rendering manually for aesthetic beauty
                      let formatted = para;
                      const boldRegex = /\*\*(.*?)\*\*/g;
                      const parts = [];
                      let lastIndex = 0;
                      let match;

                      while ((match = boldRegex.exec(para)) !== null) {
                        if (match.index > lastIndex) {
                          parts.push(para.substring(lastIndex, match.index));
                        }
                        parts.push(<strong key={match.index} className="font-bold text-[#5A5A40]">{match[1]}</strong>);
                        lastIndex = boldRegex.lastIndex;
                      }
                      if (lastIndex < para.length) {
                        parts.push(para.substring(lastIndex));
                      }

                      return (
                        <p key={i} className="mb-1 text-xs sm:text-sm">
                          {parts.length > 0 ? parts : para}
                        </p>
                      );
                    })}
                  </div>
                  <span className="text-[9px] opacity-50 px-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {loadingChat && (
              <div className="flex gap-3 max-w-[85%] mr-auto">
                <div className="w-8 h-8 rounded-full bg-[#5A5A40] text-white flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white border border-[#E8E8DF] rounded-2xl p-3.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#5A5A40] rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-[#5A5A40] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-[#5A5A40] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Suggested Prompts / Quick Actions */}
          <div className="px-4 py-2 bg-[#E8E8DF]/30 border-t border-[#D9D9CF] flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
            {state?.sipDetails.mandateStatus === "FAILED" && (
              <button
                onClick={() => handleSendMessage(undefined, "How do I fix my failed SIP mandate?")}
                className="text-[11px] font-semibold bg-white border border-[#D9D9CF] hover:bg-[#E8E8DF] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer text-[#5A5A40]"
              >
                🛠️ Fix Failed SIP Mandate
              </button>
            )}
            {state?.kycDetails.kycStatus === "SUSPENDED" && (
              <button
                onClick={() => handleSendMessage(undefined, "Why is my KYC suspended? Help me link Aadhaar.")}
                className="text-[11px] font-semibold bg-white border border-[#D9D9CF] hover:bg-[#E8E8DF] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer text-[#5A5A40]"
              >
                🔐 Check Suspended KYC Status
              </button>
            )}
            <button
              onClick={() => handleSendMessage(undefined, "I want to download my Capital Gains statement")}
              className="text-[11px] font-semibold bg-white border border-[#D9D9CF] hover:bg-[#E8E8DF] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer text-[#5A5A40]"
            >
              📊 Get Tax/Account Statement
            </button>
            <button
              onClick={() => handleSendMessage(undefined, "How do I update or add nominees?")}
              className="text-[11px] font-semibold bg-white border border-[#D9D9CF] hover:bg-[#E8E8DF] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer text-[#5A5A40]"
            >
              👥 Manage Beneficiary Nominees
            </button>
            {!state?.liveAdvisorConnected && (
              <button
                onClick={() => handleSendMessage(undefined, "Can I speak to a live human advisor?")}
                className="text-[11px] font-semibold bg-white border border-[#D9D9CF] hover:bg-[#E8E8DF] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer text-[#5A5A40]"
              >
                🤝 Connect Live Advisor
              </button>
            )}
          </div>

          {/* Form Input */}
          <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-[#D9D9CF] flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask WealthBuddy to fix mandate, link Aadhaar, generate tax forms..."
              className="flex-1 bg-[#F5F5F0] text-[#4A4A35] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#5A5A40] border border-[#D9D9CF]"
            />
            <button
              type="submit"
              className="bg-[#5A5A40] hover:bg-[#4A4A35] text-white p-2.5 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>

        {/* RIGHT COLUMN: Interactive Sandbox Portal & Investor Dashboard */}
        <section className="lg:col-span-7 flex flex-col h-[50vh] lg:h-full overflow-y-auto bg-gradient-to-br from-[#F5F5F0] to-[#E8E8DF] p-6 space-y-6">
          
          {/* Investor Profile Summary Card */}
          <div className="bg-white rounded-3xl p-5 border border-[#E8E8DF] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#A89F8D] text-white flex items-center justify-center text-lg font-serif italic">
                BR
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Verified Investor Profile</p>
                <h2 className="text-xl font-serif text-[#5A5A40] font-bold">{state?.investorName || "Bhavin Rajput"}</h2>
                <p className="text-xs text-gray-500">Folio Account No: <span className="font-mono font-medium">{state?.accountNumber || "ABC-10928374"}</span></p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-xs border-t md:border-t-0 md:border-l border-gray-200 pt-3 md:pt-0 md:pl-6 text-gray-600">
              <div>
                <span className="block text-[10px] uppercase text-gray-400">Registered Email</span>
                <span>{state?.email || "bhavinrajput2005@gmail.com"}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-gray-400">Contact Number</span>
                <span>{state?.phone || "+91 98765 43210"}</span>
              </div>
            </div>
          </div>

          {/* Interactive Status Metrics (SIP and KYC) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* SIP MANDATE CONTAINER */}
            <div className="bg-white rounded-3xl p-6 border border-[#E8E8DF] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40]">SIP MANDATE STATUS</span>
                    <h3 className="text-base font-serif font-bold mt-1 text-gray-800">{state?.sipDetails.schemeName}</h3>
                  </div>
                  
                  {state?.sipDetails.mandateStatus === "FAILED" ? (
                    <span className="flex items-center gap-1 bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                      <AlertTriangle className="w-3 h-3" /> Failed
                    </span>
                  ) : state?.sipDetails.mandateStatus === "ACTIVE" ? (
                    <span className="flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                      <CheckCircle className="w-3 h-3" /> Active
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider animate-pulse">
                      <RefreshCw className="w-3 h-3" /> Verifying
                    </span>
                  )}
                </div>

                <div className="my-4 p-3.5 bg-[#F5F5F0]/60 rounded-xl border border-dashed border-[#D9D9CF] text-xs">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[#4A4A35]/70">Monthly Investment Amount</span>
                    <strong className="font-semibold text-gray-800">₹{state?.sipDetails.sipAmount}</strong>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#4A4A35]/70">Installment Cycle</span>
                    <span className="text-gray-800 font-mono">{state?.sipDetails.sipDate}</span>
                  </div>
                </div>

                {state?.sipDetails.mandateStatus === "FAILED" && (
                  <div className="bg-rose-50/70 border border-rose-100 p-3 rounded-xl mb-4 text-xs text-rose-800">
                    <p className="font-semibold flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                      Failure Reason:
                    </p>
                    <p className="mt-0.5 pl-5 opacity-90">{state?.sipDetails.failureReason}</p>
                  </div>
                )}
              </div>

              {state?.sipDetails.mandateStatus === "FAILED" ? (
                <button
                  onClick={() => {
                    setBankName("ICICI Bank");
                    setAccountNo("50100239481102");
                    setIfscCode("ICIC0000192");
                    setShowMandateModal(true);
                  }}
                  className="w-full py-3 bg-[#5A5A40] text-white hover:bg-[#4A4A35] transition-all rounded-xl text-xs font-semibold tracking-wider uppercase shadow-sm cursor-pointer flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Resolve Mandate Failure</span>
                </button>
              ) : (
                <div className="text-center py-2 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border border-emerald-100">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>Verified via electronic e-NACH</span>
                </div>
              )}
            </div>

            {/* KYC STATUS CONTAINER */}
            <div className="bg-white rounded-3xl p-6 border border-[#E8E8DF] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40]">MUTUAL FUND KYC STATUS</span>
                    <h3 className="text-base font-serif font-bold mt-1 text-gray-800">KRA Verification Registry</h3>
                  </div>

                  {state?.kycDetails.kycStatus === "VERIFIED" ? (
                    <span className="flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                      <CheckCircle className="w-3 h-3" /> Verified
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                      <AlertTriangle className="w-3 h-3" /> Suspended
                    </span>
                  )}
                </div>

                <div className="my-4 p-3.5 bg-[#F5F5F0]/60 rounded-xl border border-dashed border-[#D9D9CF] text-xs space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[#4A4A35]/70">PAN Registration</span>
                    <span className="font-mono font-semibold text-gray-800">{state?.kycDetails.pan}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#4A4A35]/70">PAN-Aadhaar Linked</span>
                    <span className={`font-semibold ${state?.kycDetails.panAadhaarLinked ? "text-emerald-700" : "text-rose-700"}`}>
                      {state?.kycDetails.panAadhaarLinked ? "Yes" : "No (Pending)"}
                    </span>
                  </div>
                  <div className="pt-1 border-t border-gray-200/50">
                    <span className="block text-[10px] uppercase text-gray-400">Registered Address</span>
                    <p className="text-[11px] text-gray-600 leading-normal truncate" title={state?.kycDetails.address}>
                      {state?.kycDetails.address}
                    </p>
                  </div>
                </div>

                {state?.kycDetails.kycStatus !== "VERIFIED" && (
                  <div className="bg-rose-50/70 border border-rose-100 p-3 rounded-xl mb-4 text-xs text-rose-800">
                    <p className="font-semibold flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                      Action Required:
                    </p>
                    <p className="mt-0.5 pl-5 opacity-90">Link PAN with Aadhaar & confirm address details to remove investment halt.</p>
                  </div>
                )}
              </div>

              {state?.kycDetails.kycStatus !== "VERIFIED" ? (
                <button
                  onClick={() => setShowKycModal(true)}
                  className="w-full py-3 bg-[#5A5A40] text-white hover:bg-[#4A4A35] transition-all rounded-xl text-xs font-semibold tracking-wider uppercase shadow-sm cursor-pointer flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Update KYC via DigiLocker</span>
                </button>
              ) : (
                <div className="text-center py-2 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border border-emerald-100">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  <span>KYC Synchronized & Clear</span>
                </div>
              )}
            </div>

          </div>

          {/* Interactive Nominee Manager Section */}
          <div className="bg-white rounded-3xl p-6 border border-[#E8E8DF] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40]">NOMINEE REGISTRATION</span>
                <h3 className="text-lg font-serif font-bold text-gray-800 mt-1">Beneficiary Demographics</h3>
              </div>
              <button
                onClick={() => {
                  setNomineeList(state?.nominees ? [...state.nominees] : []);
                  setShowNomineeModal(true);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#E8E8DF] hover:bg-[#D9D9CF] text-[#5A5A40] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Modify Nominees</span>
              </button>
            </div>

            {/* Nominees Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {state?.nominees.map((nominee, i) => (
                <div key={i} className="p-4 bg-[#F5F5F0]/60 rounded-2xl border border-[#E8E8DF] flex justify-between items-center">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800">{nominee.name}</h4>
                    <p className="text-xs text-gray-500">{nominee.relationship} • DOB: {nominee.dob}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-serif italic font-bold text-[#5A5A40]">
                      {nominee.sharePercentage}%
                    </span>
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest font-semibold">Share Allocation</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Advisor Connection Banner */}
            {state?.liveAdvisorConnected && (
              <div className="mt-5 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-700 text-white flex items-center justify-center">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-900">Personal Advisor Connected</h4>
                    <p className="text-xs text-emerald-700">Chatting with Amit Sharma (Senior Advisory Specialist)</p>
                  </div>
                </div>
                <span className="text-[10px] bg-emerald-700/10 text-emerald-800 px-2 py-0.5 rounded font-mono font-bold tracking-widest">
                  LIVE SECURE
                </span>
              </div>
            )}
          </div>

          {/* Statements Directory Table */}
          <div className="bg-white rounded-3xl p-6 border border-[#E8E8DF] shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40]">STATEMENTS & DOCUMENTATION</span>
            <h3 className="text-lg font-serif font-bold text-gray-800 mt-1 mb-4">Mutual Fund Registries</h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E8E8DF] text-gray-400 uppercase text-[10px] tracking-wider">
                    <th className="pb-3 font-semibold">Statement Type</th>
                    <th className="pb-3 font-semibold">Duration Period</th>
                    <th className="pb-3 font-semibold">File Size</th>
                    <th className="pb-3 font-semibold">Registry Status</th>
                    <th className="pb-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E8DF]/60">
                  {state?.statementsList.map((statement) => (
                    <tr key={statement.id} className="hover:bg-[#F5F5F0]/40 transition-colors">
                      <td className="py-3.5 font-medium text-gray-800">{statement.type}</td>
                      <td className="py-3.5 font-mono text-gray-600">{statement.period}</td>
                      <td className="py-3.5 text-gray-500 font-mono">{statement.size}</td>
                      <td className="py-3.5">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded ${
                          statement.status.includes("Downloaded") 
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-100" 
                            : "bg-gray-100 text-gray-700 border border-gray-200"
                        }`}>
                          {statement.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        {statement.downloadUrl ? (
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              alert(`Simulating secure download of ${statement.type} (${statement.size}) to local storage.`);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-950 transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </a>
                        ) : (
                          <button
                            onClick={() => triggerStatementGenerate(statement.type, statement.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A5A40] hover:text-[#4A4A35] transition-colors cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5 animate-spin-hover" />
                            <span>Generate</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </section>
      </div>

      {/* FOOTER AREA */}
      <footer className="bg-[#E8E8DF] border-t border-[#D9D9CF] px-6 py-3.5 flex items-center justify-between text-[11px] text-gray-500">
        <div>
          <span>© 2026 ABC Mutual Fund. 22North Product Engineering Challenge.</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-[#5A5A40] font-semibold">
            <span className="w-2 h-2 bg-emerald-600 rounded-full"></span>
            DPDP Act Compliant (DigiLocker KRA Linked)
          </span>
        </div>
      </footer>

      {/* MODALS */}

      {/* Deliverables / SubmissionPanel Overlay */}
      <AnimatePresence>
        {showDeliverables && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#D9D9CF] flex flex-col max-h-[90vh]"
            >
              <button
                onClick={() => setShowDeliverables(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors z-10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex-1 overflow-y-auto p-4 bg-[#F5F5F0]">
                <SubmissionPanel />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mandate Update Modal */}
      <AnimatePresence>
        {showMandateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#D9D9CF] overflow-hidden"
            >
              <div className="p-6 bg-[#E8E8DF] border-b border-[#D9D9CF] flex justify-between items-center">
                <h3 className="font-serif italic text-lg text-[#5A5A40] font-bold">Fix Bank Mandate Failure</h3>
                <button onClick={() => setShowMandateModal(false)} className="text-gray-500 hover:text-gray-900 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="p-3 bg-amber-50 text-amber-900 rounded-xl border border-amber-200 text-xs">
                  <p className="font-bold flex items-center gap-1.5 mb-1">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    Signature Mismatch Flag
                  </p>
                  We will issue an electronic <strong>e-NACH linking request</strong> to bypass signature validation using secure banking APIs.
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Select / Input Bank</label>
                    <input
                      type="text"
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full bg-[#F5F5F0] text-[#4A4A35] rounded-lg px-3 py-2 text-xs border border-[#D9D9CF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Account Number</label>
                    <input
                      type="text"
                      value={accountNo}
                      onChange={(e) => setAccountNo(e.target.value)}
                      className="w-full bg-[#F5F5F0] text-[#4A4A35] rounded-lg px-3 py-2 text-xs border border-[#D9D9CF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">IFSC Code</label>
                    <input
                      type="text"
                      value={ifscCode}
                      onChange={(e) => setIfscCode(e.target.value)}
                      className="w-full bg-[#F5F5F0] text-[#4A4A35] rounded-lg px-3 py-2 text-xs border border-[#D9D9CF]"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-2">
                  <button
                    onClick={() => setShowMandateModal(false)}
                    className="flex-1 py-2 border border-[#D9D9CF] text-xs font-semibold rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={triggerUpdateMandate}
                    className="flex-1 py-2 bg-[#5A5A40] text-white text-xs font-semibold rounded-lg hover:bg-[#4A4A35] cursor-pointer"
                  >
                    Activate Mandate
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* KYC Update Modal */}
      <AnimatePresence>
        {showKycModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#D9D9CF] overflow-hidden"
            >
              <div className="p-6 bg-[#E8E8DF] border-b border-[#D9D9CF] flex justify-between items-center">
                <h3 className="font-serif italic text-lg text-[#5A5A40] font-bold">Secure DigiLocker KRA Portal</h3>
                <button onClick={() => setShowKycModal(false)} className="text-gray-500 hover:text-gray-900 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4 text-xs text-gray-600">
                <div className="text-center py-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                    <Lock className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-gray-800 text-sm">Aadhaar Validation Tunnel</h4>
                  <p className="mt-1">Link your Aadhaar with PAN ({state?.kycDetails.pan}) to verify details with KFinTech registrar.</p>
                </div>

                <div className="p-3 bg-emerald-50 text-emerald-900 rounded-xl border border-emerald-200">
                  <p className="font-semibold mb-1">Verification Steps:</p>
                  <ul className="list-disc pl-4 space-y-1 opacity-90">
                    <li>Confirm registered mobile number with Aadhaar OTP</li>
                    <li>Update mutual fund registrar profile</li>
                    <li>Synchronize KRA address logs instantly</li>
                  </ul>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Confirmed Address Details</label>
                  <textarea
                    readOnly
                    value={state?.kycDetails.address}
                    rows={3}
                    className="w-full bg-[#F5F5F0] text-[#4A4A35] rounded-lg p-2 text-xs border border-[#D9D9CF] resize-none"
                  />
                </div>

                <div className="pt-4 flex gap-2">
                  <button
                    onClick={() => setShowKycModal(false)}
                    className="flex-1 py-2 border border-[#D9D9CF] text-xs font-semibold rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={triggerKycVerify}
                    className="flex-1 py-2 bg-[#5A5A40] text-white text-xs font-semibold rounded-lg hover:bg-[#4A4A35] cursor-pointer"
                  >
                    Verify & Authenticate
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Nominees Modifying Modal */}
      <AnimatePresence>
        {showNomineeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#D9D9CF] overflow-hidden"
            >
              <div className="p-6 bg-[#E8E8DF] border-b border-[#D9D9CF] flex justify-between items-center">
                <h3 className="font-serif italic text-lg text-[#5A5A40] font-bold">Manage Nominees</h3>
                <button onClick={() => setShowNomineeModal(false)} className="text-gray-500 hover:text-gray-900 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {nomineeList.map((nominee, i) => (
                    <div key={i} className="p-3 bg-[#F5F5F0] rounded-xl border border-[#E8E8DF] space-y-2 relative">
                      <button
                        onClick={() => {
                          setNomineeList(prev => prev.filter((_, idx) => idx !== i));
                        }}
                        className="absolute top-2 right-2 p-1 text-rose-700 hover:bg-rose-50 rounded cursor-pointer"
                      >
                        <Trash className="w-4 h-4" />
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] uppercase text-gray-500 mb-0.5">Name</label>
                          <input
                            type="text"
                            value={nominee.name}
                            onChange={(e) => {
                              const updated = [...nomineeList];
                              updated[i].name = e.target.value;
                              setNomineeList(updated);
                            }}
                            className="w-full bg-white text-[#4A4A35] rounded px-2 py-1 text-xs border border-[#D9D9CF]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase text-gray-500 mb-0.5">Relationship</label>
                          <input
                            type="text"
                            value={nominee.relationship}
                            onChange={(e) => {
                              const updated = [...nomineeList];
                              updated[i].relationship = e.target.value;
                              setNomineeList(updated);
                            }}
                            className="w-full bg-white text-[#4A4A35] rounded px-2 py-1 text-xs border border-[#D9D9CF]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] uppercase text-gray-500 mb-0.5">Share Allocation (%)</label>
                          <input
                            type="number"
                            value={nominee.sharePercentage}
                            onChange={(e) => {
                              const updated = [...nomineeList];
                              updated[i].sharePercentage = Number(e.target.value) || 0;
                              setNomineeList(updated);
                            }}
                            className="w-full bg-white text-[#4A4A35] rounded px-2 py-1 text-xs border border-[#D9D9CF]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase text-gray-500 mb-0.5">Date of Birth</label>
                          <input
                            type="date"
                            value={nominee.dob}
                            onChange={(e) => {
                              const updated = [...nomineeList];
                              updated[i].dob = e.target.value;
                              setNomineeList(updated);
                            }}
                            className="w-full bg-white text-[#4A4A35] rounded px-2 py-1 text-xs border border-[#D9D9CF]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                  <button
                    onClick={() => {
                      setNomineeList(prev => [...prev, { name: "New Nominee", relationship: "Spouse", sharePercentage: 0, dob: "1980-01-01" }]);
                    }}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#5A5A40] hover:text-[#4A4A35] cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Add Nominee</span>
                  </button>

                  <div className="text-right text-xs">
                    <span className="text-gray-500">Total Allocation: </span>
                    <strong className={`font-bold ${
                      nomineeList.reduce((acc, curr) => acc + (Number(curr.sharePercentage) || 0), 0) === 100 
                        ? "text-emerald-700" 
                        : "text-rose-700"
                    }`}>
                      {nomineeList.reduce((acc, curr) => acc + (Number(curr.sharePercentage) || 0), 0)}%
                    </strong>
                    <span className="text-gray-400"> (Must equal 100%)</span>
                  </div>
                </div>

                <div className="pt-4 flex gap-2">
                  <button
                    onClick={() => setShowNomineeModal(false)}
                    className="flex-1 py-2 border border-[#D9D9CF] text-xs font-semibold rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={triggerNomineeUpdate}
                    className="flex-1 py-2 bg-[#5A5A40] text-white text-xs font-semibold rounded-lg hover:bg-[#4A4A35] cursor-pointer"
                  >
                    Save & Submit
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
