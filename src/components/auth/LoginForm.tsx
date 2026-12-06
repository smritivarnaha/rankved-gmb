"use client";

import { signIn, useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { Loader2, AlertCircle, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { PublicNav } from "@/components/marketing/PublicNav";

const RECAPTCHA_SITE_KEY = "6Lf1lrwsAAAAAMSCfj2I-Hrusva3fWQ0mfGE8V3b";

interface LoginFormProps {
  settings: {
    loginBgUrl: string;
    loginHeading: string;
    loginDescription: string;
    loginBgOpacity: number;
  };
}

export function LoginForm({ settings }: LoginFormProps) {
  const { status } = useSession();
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  useEffect(() => {
    // Keep manual sign-in flow predictable
  }, [status, router]);

  useEffect(() => {
    const render = () => {
      const el = document.getElementById("g-recaptcha");
      if (!el || el.childElementCount > 0) return;
      try {
        (window as any).grecaptcha.render("g-recaptcha", {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: (t: string) => setCaptchaToken(t),
          "expired-callback": () => setCaptchaToken(null),
          theme: "light",
          size: "normal",
        });
      } catch {}
    };
    if ((window as any).grecaptcha?.render) {
      render();
    } else {
      const s = document.createElement("script");
      s.src = "https://www.google.com/recaptcha/api.js?render=explicit";
      s.async = true;
      s.onload = () => (window as any).grecaptcha?.ready(render);
      document.head.appendChild(s);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaToken) {
      setError("Please complete the captcha verification below.");
      return;
    }
    setLoading(true);
    setError("");
    const result = await signIn("credentials", {
      email: identifier,
      password,
      redirect: false,
    });
    if (result?.error) {
      setError("Invalid username/email or password.");
      setLoading(false);
    } else {
      window.location.href = "/dashboard";
    }
  };

  return (
    <div className="login-page-root">
      <style>{`
        .login-page-root {
          height: 100vh;
          width: 100%;
          overflow-y: auto;
          overflow-x: hidden;
          display: flex;
          flex-direction: column;
          background: #FAFAFA;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        @keyframes spin { to { transform: rotate(360deg); } }
        .spin { animation: spin 0.9s linear infinite; }

        /* Split layout below 66px top navbar */
        .login-shell {
          flex: 1;
          display: flex;
          width: 100%;
          min-height: calc(100vh - 66px);
        }

        /* Left visual panel: clean artwork with zero duplicate logo or washed-out text */
        .login-left {
          flex: 1;
          position: relative;
          overflow: hidden;
          background-color: #0f172a;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 36px 40px;
        }

        .login-left-caption {
          position: relative;
          z-index: 2;
          max-width: 520px;
          padding: 18px 22px;
          border-radius: 14px;
          background: rgba(15, 23, 42, 0.78);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #ffffff;
        }

        .login-left-caption-title {
          font-size: 18px;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: -0.02em;
          line-height: 1.3;
          margin-bottom: 6px;
        }

        .login-left-caption-desc {
          font-size: 13.5px;
          color: rgba(226, 232, 240, 0.9);
          line-height: 1.55;
        }

        /* Right sign-in panel */
        .login-right {
          width: 470px;
          flex-shrink: 0;
          background: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 40px;
          border-left: 1px solid #e2e8f0;
        }

        .login-form-wrap {
          width: 100%;
          max-width: 360px;
        }

        .form-heading {
          font-size: 26px;
          font-weight: 700;
          color: #0f172a;
          letter-spacing: -0.025em;
          margin-bottom: 6px;
          line-height: 1.2;
        }

        .form-subheading {
          font-size: 14px;
          color: #64748b;
          margin-bottom: 28px;
          line-height: 1.5;
        }

        .form-error {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          border-radius: 8px;
          background: #FEF2F2;
          border: 1px solid #FECACA;
          margin-bottom: 20px;
          font-size: 13px;
          color: #991B1B;
        }

        .field-group { margin-bottom: 16px; }
        .field-label-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }
        .field-label {
          font-size: 13px;
          font-weight: 600;
          color: #1e293b;
        }
        .field-forgot {
          font-size: 13px;
          color: #64748b;
          text-decoration: none;
          transition: color 0.1s;
        }
        .field-forgot:hover { color: #0f172a; text-decoration: underline; }

        .field-input {
          width: 100%;
          height: 44px;
          padding: 0 14px;
          border-radius: 9px;
          border: 1px solid #cbd5e1;
          background: #FFFFFF;
          font-size: 14px;
          font-family: inherit;
          color: #0f172a;
          outline: none;
          transition: border-color 0.12s, box-shadow 0.12s;
        }
        .field-input::placeholder { color: #94a3b8; }
        .field-input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
        }

        .checkbox-row {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 18px;
        }
        .checkbox-custom {
          width: 16px;
          height: 16px;
          border-radius: 4px;
          border: 1px solid #cbd5e1;
          background: #fff;
          appearance: none;
          -webkit-appearance: none;
          cursor: pointer;
          position: relative;
          flex-shrink: 0;
        }
        .checkbox-custom:checked {
          background: #0f172a;
          border-color: #0f172a;
        }
        .checkbox-custom:checked::after {
          content: '';
          position: absolute;
          left: 4px;
          top: 2px;
          width: 5px;
          height: 8px;
          border: 2px solid #fff;
          border-top: none;
          border-left: none;
          transform: rotate(45deg);
        }
        .checkbox-label {
          font-size: 13px;
          color: #475569;
          cursor: pointer;
        }

        .recaptcha-wrap {
          margin-bottom: 18px;
          display: flex;
          justify-content: center;
          padding: 12px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
        }

        .btn-signin {
          width: 100%;
          height: 44px;
          border-radius: 9px;
          border: none;
          background: #0f172a;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: background 0.12s;
        }
        .btn-signin:hover:not(:disabled) { background: #1e293b; }
        .btn-signin:disabled { opacity: 0.55; cursor: not-allowed; }

        .form-divider {
          height: 1px;
          background: #e2e8f0;
          margin: 20px 0;
        }
        .form-footer-text {
          text-align: center;
          font-size: 13px;
          color: #64748b;
          line-height: 1.5;
        }
        .form-legal-links {
          display: flex;
          justify-content: center;
          gap: 14px;
          margin-top: 18px;
          font-size: 12px;
          color: #94a3b8;
        }
        .form-legal-links a {
          color: #64748b;
          text-decoration: none;
        }
        .form-legal-links a:hover {
          color: #0f172a;
          text-decoration: underline;
        }

        @media (max-width: 900px) {
          .login-left { display: none; }
          .login-right {
            width: 100%;
            border-left: none;
            padding: 32px 24px;
          }
        }
        @media (max-width: 480px) {
          .login-right { padding: 24px 20px; }
        }
      `}</style>

      {/* Single Header With One Local Panda Logo & Full Public Navigation Menu */}
      <PublicNav compact />

      <div className="login-shell">
        {/* LEFT VISUAL PANEL (Clean graphic + readable frosted caption card, zero extra logos) */}
        <div
          className="login-left"
          style={{ backgroundImage: `url(${settings.loginBgUrl})` }}
        >
          <div className="login-left-caption">
            <h2 className="login-left-caption-title">
              {settings.loginHeading || "Your Google Business, Managed in One Place."}
            </h2>
            <p className="login-left-caption-desc">
              {settings.loginDescription ||
                "Schedule geo-tagged GBP posts, automate crisp AI review replies, track local rankings, and send WhatsApp client updates from one workspace."}
            </p>
          </div>
        </div>

        {/* RIGHT FORM PANEL (Clean heading, zero duplicate logo) */}
        <div className="login-right">
          <div className="login-form-wrap">
            <h1 className="form-heading">Welcome back</h1>
            <p className="form-subheading">
              Sign in to <strong style={{ color: "#0f172a", fontWeight: 600 }}>Local Panda GMB Manager</strong>
            </p>

            {error && (
              <div className="form-error">
                <AlertCircle style={{ width: 15, height: 15, flexShrink: 0 }} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin}>
              <div className="field-group">
                <div className="field-label-row">
                  <label className="field-label" htmlFor="login-identifier">
                    Email or Username
                  </label>
                </div>
                <input
                  id="login-identifier"
                  className="field-input"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="you@practice.com"
                  required
                  autoComplete="username"
                />
              </div>

              <div className="field-group">
                <div className="field-label-row">
                  <label className="field-label" htmlFor="login-password">
                    Password
                  </label>
                  <a href="#" className="field-forgot">
                    Forgot password?
                  </a>
                </div>
                <div style={{ position: "relative" }}>
                  <input
                    id="login-password"
                    className="field-input"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    autoComplete="current-password"
                    style={{ paddingRight: "40px" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "#94a3b8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="checkbox-row">
                <input
                  type="checkbox"
                  id="remember"
                  className="checkbox-custom"
                  defaultChecked
                />
                <label htmlFor="remember" className="checkbox-label">
                  Remember me for 30 days
                </label>
              </div>

              <div className="recaptcha-wrap">
                <div id="g-recaptcha" />
              </div>

              <button type="submit" className="btn-signin" disabled={loading}>
                {loading && <Loader2 style={{ width: 15, height: 15 }} className="spin" />}
                {loading ? "Signing in..." : "Sign in"}
              </button>

              <div className="form-divider" />
              <p className="form-footer-text">
                New to Local Panda?{" "}
                <a href="/pricing" style={{ color: "#2563eb", fontWeight: 600 }}>
                  Explore Plans ($50 to $99/mo)
                </a>
              </p>
              <div className="form-legal-links">
                <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </a>
                <span>&bull;</span>
                <a href="/terms-of-service" target="_blank" rel="noopener noreferrer">
                  Terms of Service
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
