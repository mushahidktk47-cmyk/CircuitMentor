import { Zap } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import CircuitDivider from "../components/CircuitDivider";

export default function Login() {
  const { loginWithGoogle, loginAsGuest } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div
        className="w-full max-w-sm p-8 rounded-xl border"
        style={{ background: "var(--color-surface)", borderColor: "var(--color-line)" }}
      >
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center mb-5"
          style={{ background: "var(--color-blue)", boxShadow: "0 0 18px var(--color-blue)" }}
        >
          <Zap className="text-[#0a0e13]" />
        </div>
        <h1 className="font-[var(--font-display)] text-xl font-semibold mb-1">
          CircuitMentor
        </h1>
        <p className="text-sm text-[var(--color-muted)] mb-6">
          Stuck on a circuit or a confusing paragraph at 1am? Explain it, save it,
          and test yourself — built for EE students.
        </p>

        <CircuitDivider />

        <button
          onClick={loginWithGoogle}
          className="w-full py-2.5 rounded-md font-medium text-sm mb-3 transition-transform hover:scale-[1.01]"
          style={{ background: "var(--color-blue)", color: "#0a0e13" }}
        >
          Continue with Google
        </button>
        <button
          onClick={loginAsGuest}
          className="w-full py-2.5 rounded-md font-medium text-sm border"
          style={{ borderColor: "var(--color-line)", color: "var(--color-text)" }}
        >
          Continue as guest
        </button>
        <p className="text-[11px] text-[var(--color-muted)] mt-4">
          Guest sessions can use the tutor and reference sheet, but the
          Study Library needs an account so your notes are saved.
        </p>
      </div>
    </div>
  );
}
