import { useI18n } from "../i18n";
import { useState, type FormEvent } from "react";
import { ArrowRight, LockKeyhole, Eye, EyeOff } from "lucide-react";
import { post, setCsrf } from "../api";
import { Dialog } from "./Dialog";
export function Login({
  owner,
  onClose,
  onLogin,
}: {
  owner: boolean;
  onClose: () => void;
  onLogin: () => Promise<void>;
}) {
  const { t } = useI18n();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await post<{ csrfToken: string }>("/api/auth/login", {
        role: owner ? "owner" : "viewer",
        password,
        rememberMe: !owner && rememberMe,
      });
      setCsrf(result.csrfToken);
      setPassword("");
      await onLogin();
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <Dialog
      title={owner ? t("Owner sign-in") : t("A closer look")}
      onClose={onClose}
    >
      <div className="dialog-body">
        <LockKeyhole className="large-icon" size={28} strokeWidth={1.4} />
        <p className="dialog-intro">
          {owner
            ? t("Sign in to manage calendar sources, access, and preferences.")
            : t(
                "Enter the shared password to see event names, places, and details. Private events stay private.",
              )}
        </p>
        <form onSubmit={submit} className="form-stack">
          <label htmlFor="login-password">
            {owner ? t("Owner password") : t("Calendar password")}
          </label>
          <div className="password-input">
            <input
              id="login-password"
              autoFocus
              type={show ? "text" : "password"}
              autoComplete="current-password"
              required
              maxLength={256}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
              aria-invalid={Boolean(error)}
              aria-describedby="login-message"
            />
            <button
              type="button"
              className="icon-button"
              aria-label={show ? t("Hide password") : t("Show password")}
              onClick={() => setShow(!show)}
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {!owner && (
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
              <span>{t("Keep me signed in")}</span>
            </label>
          )}
          <p
            id="login-message"
            className="form-message error"
            role={error ? "alert" : undefined}
          >
            {error ? t(error) : "\u00a0"}
          </p>
          <button
            className="button primary full-width"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? t("Opening…") : owner ? t("Sign in") : t("View details")}
            <ArrowRight size={17} />
          </button>
        </form>
        {!owner && (
          <p className="fine-print">
            {rememberMe
              ? t("Read-only access. Remember this browser for 30 days.")
              : t("Read-only access. This session lasts up to 12 hours.")}
          </p>
        )}
      </div>
    </Dialog>
  );
}
