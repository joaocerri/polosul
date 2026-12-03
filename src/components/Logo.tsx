import Link from "next/link";
import { storeConfig } from "@/config/store.config";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={storeConfig.nome}>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-preto text-white">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2 4 7v6c0 4.5 3.2 7.3 8 9 4.8-1.7 8-4.5 8-9V7l-8-5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M8.5 12.5 11 15l4.5-5" stroke="#0EA5E9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-lg font-extrabold tracking-tight text-preto">
          Polo<span className="text-glacial">Sul</span>
        </span>
      )}
    </Link>
  );
}
