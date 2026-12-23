import { useState } from "react";
import { Eye, EyeOff, Globe } from "lucide-react";
export default function Login({
  busy,
  submit,
}: {
  busy: boolean;
  submit: (data: FormData) => void;
}) {
  const invited =
    typeof window !== "undefined" && location.hash.startsWith("#invite=");
  const [visible, show] = useState(false),
    [help, toggle] = useState(false),
    [valid, enable] = useState(false);
  return (
    <div className="portal">
      <div className="art">
        <svg
          viewBox="0 0 517 779"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path fill="#23517c" d="M0 133H100V779H0Z" />
          <path fill="#2c659a" d="M100 133 517 360V779H100Z" />
          <path
            fill="none"
            stroke="#5294d1"
            strokeWidth="3"
            d="M0 338H100L517 544"
          />
          <path fill="#478ac8" stroke="#205481" d="M138 413 517 592V779H138Z" />
          <path fill="#71a5d5" stroke="#205481" d="M138 430 517 610V779H138Z" />
        </svg>
        <span>
          <Globe size={24} />
          Management Portal
        </span>
        <div
          className="wordmark"
          role="img"
          aria-label="Workforce Deal Lab Africa"
        />
      </div>
      <form
        onInput={(e) => enable(e.currentTarget.checkValidity())}
        onSubmit={(e) => {
          e.preventDefault();
          submit(new FormData(e.currentTarget));
        }}
      >
        <h1>
          {invited
            ? "Set your account password."
            : "Welcome, login to your account."}
        </h1>
        <label>
          Email Address
          <input type="email" name="email" autoComplete="username" required />
        </label>
        <label>
          {invited ? "New password (12+ characters)" : "Password"}
          <input
            type={visible ? "text" : "password"}
            name="password"
            autoComplete={invited ? "new-password" : "current-password"}
            minLength={12}
            required
          />
          <button
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => show(!visible)}
          >
            {visible ? <Eye size={17} /> : <EyeOff size={17} />}
          </button>
        </label>
        <button
          type="button"
          className="forgot"
          aria-expanded={help}
          onClick={() => toggle(!help)}
        >
          Forgot password?
        </button>
        {help && (
          <p>
            Contact your Super Admin to restore access. Workspace owners can
            update their password in the server environment.
          </p>
        )}
        <button className="submit" disabled={!valid || busy}>
          {busy ? "Signing in…" : invited ? "Accept invitation" : "Sign in"}
        </button>
        <p>Need access? Ask your Super Admin for an invitation.</p>
      </form>
    </div>
  );
}
