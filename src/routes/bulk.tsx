import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { bulkCreateEmails } from "@/lib/am-api.functions";

export const Route = createFileRoute("/bulk")({
  component: BulkPage,
});

function BulkPage() {
  const [amount, setAmount] = useState(5);
  const [emails, setEmails] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleBulk() {
    setLoading(true);
    setError("");
    setEmails([]);
    const res = await bulkCreateEmails({ data: { amount } });
    setLoading(false);
    if (!res.ok) {
      setError(res.message ?? "Gagal membuat akun");
      return;
    }
    if (res.emails.length > 10) {
      const blob = new Blob([res.emails.join("\n")], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `am-bulk-${Date.now()}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    } else {
      setEmails(res.emails);
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-4 p-4">
      <h1 className="text-2xl font-bold">Bulk Create Akun</h1>
      <input
        type="number"
        min={1}
        max={50}
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="w-full rounded border p-2"
      />
      <button
        onClick={handleBulk}
        disabled={loading}
        className="rounded bg-primary px-4 py-2 text-primary-foreground"
      >
        {loading ? "Memproses…" : "Generate"}
      </button>
      {error && <p className="text-red-500">{error}</p>}
      {emails.length > 0 && (
        <pre className="rounded bg-muted p-3 text-sm">{emails.join("\n")}</pre>
      )}
    </div>
  );
}
