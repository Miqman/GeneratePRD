"use client";

import { useState } from "react";
import { Globe, Lock, Link, Check, Loader2 } from "lucide-react";

interface ShareButtonProps {
  sessionId: string;
  initialIsPublic: boolean;
}

export function ShareButton({ sessionId, initialIsPublic }: ShareButtonProps) {
  const [isPublic, setIsPublic] = useState(initialIsPublic);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const togglePublic = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const next = !isPublic;
      const res = await fetch(`/api/prd/${sessionId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublic: next }),
      });
      if (!res.ok) throw new Error("Gagal mengubah visibilitas");
      setIsPublic(next);
    } catch {
      alert("Gagal mengubah visibilitas. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const copyLink = async () => {
    const url = `${window.location.origin}/prd/${sessionId}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-1">
      {/* Toggle public/private */}
      <button
        onClick={togglePublic}
        disabled={loading}
        title={isPublic ? "Jadikan privat" : "Jadikan publik"}
        className="flex items-center gap-1.5 px-3 py-2 border border-border-subtle text-text-secondary text-sm rounded-lg hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all duration-200 active:scale-[0.98] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : isPublic ? (
          <Globe className="w-4 h-4 text-primary" />
        ) : (
          <Lock className="w-4 h-4" />
        )}
        <span className="font-medium hidden sm:block">
          {isPublic ? "Publik" : "Privat"}
        </span>
      </button>

      {/* Copy link — only show when public */}
      {isPublic && (
        <button
          onClick={copyLink}
          title="Salin link publik"
          className="flex items-center gap-1.5 px-3 py-2 border border-border-subtle text-text-secondary text-sm rounded-lg hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all duration-200 active:scale-[0.98] cursor-pointer"
        >
          {copied ? (
            <Check className="w-4 h-4 text-primary" />
          ) : (
            <Link className="w-4 h-4" />
          )}
          <span className="font-medium hidden sm:block">
            {copied ? "Tersalin!" : "Salin Link"}
          </span>
        </button>
      )}
    </div>
  );
}
