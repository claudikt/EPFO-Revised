"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  KeyRound,
  Lock,
  RefreshCw,
  Shield,
  ShieldCheck,
  User,
  Zap,
} from "lucide-react";
import { fetchApi } from "@/services/apiClient";

export function Login({ onLoginSuccess }: { onLoginSuccess: (token: string) => void }) {
  const [uan, setUan] = useState("100984924821");
  const [password, setPassword] = useState("••••••••");
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaCode, setCaptchaCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"uan" | "demo">("uan");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const generateCaptcha = () => {
    const chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
    let code = "";
    for (let i = 0; i < 5; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(code);
    setCaptchaInput("");
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  useEffect(() => {
    if (!captchaCode || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#e8f5f3");
    grad.addColorStop(1, "#d1ebe6");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Random background noise lines
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = `rgba(13, 129, 120, ${0.15 + Math.random() * 0.25})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }

    // Text rendering with random rotation & offset
    ctx.font = "bold 20px 'Courier New', monospace";
    ctx.textBaseline = "middle";
    for (let i = 0; i < captchaCode.length; i++) {
      ctx.save();
      const x = 16 + i * 22;
      const y = canvas.height / 2 + (Math.random() * 4 - 2);
      const angle = (Math.random() - 0.5) * 0.3;
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = i % 2 === 0 ? "#0d8178" : "#102b46";
      ctx.fillText(captchaCode[i], 0, 0);
      ctx.restore();
    }
  }, [captchaCode]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!uan || uan.length < 10) {
      setError("Please enter a valid 12-digit Universal Account Number (UAN).");
      return;
    }

    if (!password) {
      setError("Please enter your member portal password.");
      return;
    }

    if (!captchaInput || captchaInput.toUpperCase() !== captchaCode) {
      setError("Captcha verification failed. Please enter the code shown in the box.");
      generateCaptcha();
      return;
    }

    setLoading(true);
    const res = await fetchApi<{ token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        uan,
        password,
        captcha: captchaInput,
        expectedCaptcha: captchaCode,
      }),
    });

    setLoading(false);
    if (res.success && res.data?.token) {
      onLoginSuccess(res.data.token);
    } else {
      setError(res.error || "Authentication failed. Please verify your UAN and Password.");
      generateCaptcha();
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    setError("");
    const res = await fetchApi<{ token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        uan: "100984924821",
        password: "demo_password",
      }),
    });
    setLoading(false);
    if (res.success && res.data?.token) {
      onLoginSuccess(res.data.token);
    } else {
      onLoginSuccess("demo_session_token_123");
    }
  };

  return (
    <div className="login-page">
      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
      </div>

      <div className="login-wrapper-inner">
        {/* Left Branding Hero Column */}
        <div className="login-hero">
          <div className="hero-top-badge">
            <span className="gov-flag">🇮🇳</span> Govt. of India · Ministry of Labour & Employment
          </div>

          <div className="hero-brand">
            <div className="hero-logo-box">
              <ShieldCheck size={38} className="hero-logo-icon" />
            </div>
            <div>
              <h1 className="hero-title">myEPFO Portal</h1>
              <p className="hero-subtitle">Unified Employees' Provident Fund Organisation Hub</p>
            </div>
          </div>

          <div className="hero-features">
            <div className="feature-item">
              <CheckCircle2 size={18} className="feature-icon" />
              <div>
                <strong>Instant Passbook & Balance</strong>
                <p>Check real-time monthly deposits & interest credits</p>
              </div>
            </div>

            <div className="feature-item">
              <CheckCircle2 size={18} className="feature-icon" />
              <div>
                <strong>Online Claims & Advances</strong>
                <p>Submit Form 31, 19, 10C with automated bank payout</p>
              </div>
            </div>

            <div className="feature-item">
              <CheckCircle2 size={18} className="feature-icon" />
              <div>
                <strong>Seamless Job Switch Transfer</strong>
                <p>Consolidate member IDs under a single UAN</p>
              </div>
            </div>
          </div>

          <div className="hero-footer-stats">
            <div>
              <strong>12 Cr+</strong>
              <span>Active Members</span>
            </div>
            <div className="divider-vertical" />
            <div>
              <strong>256-bit</strong>
              <span>SSL Encryption</span>
            </div>
            <div className="divider-vertical" />
            <div>
              <strong>24 / 7</strong>
              <span>Direct Access</span>
            </div>
          </div>
        </div>

        {/* Right Form Card Column */}
        <div className="login-form-container">
          <div className="login-glass-card">
            <div className="card-top-header">
              <div>
                <h2>Member Sign In</h2>
                <p>Enter your UAN credentials to access your account</p>
              </div>
              <div className="security-pill">
                <Shield size={14} /> Encrypted
              </div>
            </div>

            {/* Mode Segmented Controls */}
            <div className="tab-control">
              <button
                type="button"
                className={`tab-btn ${activeTab === "uan" ? "active" : ""}`}
                onClick={() => setActiveTab("uan")}
              >
                <User size={15} /> UAN Login
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === "demo" ? "active" : ""}`}
                onClick={() => setActiveTab("demo")}
              >
                <Zap size={15} /> Demo Access
              </button>
            </div>

            {error && (
              <div className="error-alert">
                <span>{error}</span>
              </div>
            )}

            {activeTab === "uan" ? (
              <form onSubmit={handleLogin} className="form-body">
                <div className="field-group">
                  <label htmlFor="uan-input">Universal Account Number (UAN)</label>
                  <div className="input-wrapper">
                    <User size={18} className="field-icon" />
                    <input
                      id="uan-input"
                      type="text"
                      maxLength={12}
                      value={uan}
                      onChange={(e) => setUan(e.target.value.replace(/\D/g, ""))}
                      placeholder="12-digit UAN number"
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <div className="field-label-row">
                    <label htmlFor="password-input">Password</label>
                    <a
                      href="#forgot"
                      onClick={(e) => {
                        e.preventDefault();
                        alert("Password reset OTP will be sent to your Aadhaar-linked mobile number.");
                      }}
                      className="link-btn"
                    >
                      Forgot Password?
                    </a>
                  </div>
                  <div className="input-wrapper">
                    <Lock size={18} className="field-icon" />
                    <input
                      id="password-input"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter portal password"
                      required
                      style={{ paddingRight: "48px" }}
                    />
                    <button
                      type="button"
                      className="eye-toggle-btn"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setShowPassword((prev) => !prev);
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <EyeOff size={18} style={{ color: "var(--teal)" }} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="captcha-input">Captcha Security Code</label>
                  <div className="captcha-container">
                    <div className="captcha-canvas-wrap">
                      <canvas ref={canvasRef} width={130} height={38} className="captcha-canvas" />
                      <button
                        type="button"
                        onClick={generateCaptcha}
                        className="captcha-refresh-btn"
                        title="Generate New Captcha"
                      >
                        <RefreshCw size={15} />
                      </button>
                    </div>
                    <input
                      id="captcha-input"
                      type="text"
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
                      placeholder="Enter code"
                      maxLength={5}
                      required
                    />
                  </div>
                </div>

                <button type="submit" disabled={loading} className="btn-primary">
                  {loading ? (
                    "Signing In..."
                  ) : (
                    <>
                      Sign In to Member Portal <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="demo-mode-body">
                <div className="demo-info-box">
                  <Zap size={22} className="demo-icon" />
                  <div>
                    <strong>One-Click Instant Preview</strong>
                    <p>Log in immediately as member <strong>Pranav Varshney (PV)</strong> to test all EPFO workflows.</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDemoLogin}
                  disabled={loading}
                  className="btn-primary demo-btn"
                >
                  {loading ? "Logging in..." : "Launch Demo Portal Now"}
                </button>
              </div>
            )}

            <div className="card-footer-links">
              <a
                href="#activate"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Redirecting to EPFO UAN Activation Portal...");
                }}
              >
                <KeyRound size={14} /> Activate UAN
              </a>
              <a
                href="#help"
                onClick={(e) => {
                  e.preventDefault();
                  alert("EPFO Member Help Desk: Call 1800 118 005 (Toll Free)");
                }}
              >
                <HelpCircle size={14} /> Member Helpdesk
              </a>
            </div>
          </div>

          <div className="login-legal-bar">
            <span>Official Portal of Employees' Provident Fund Organisation, India</span>
            <span>Designed for Accessibility & High Security</span>
          </div>
        </div>
      </div>
    </div>
  );
}
