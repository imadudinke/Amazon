import { AudioWaveform } from "lucide-react";

export const Logo = () => {
  return (
    <a
      href="#"
      aria-label="Nitec Home"
      className="group inline-flex  items-center gap-2"
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-blue-600 to-sky-500 text-white shadow-sm ring-1 ring-white/20">
        <AudioWaveform className="h-5 w-5" />
      </span>
      <span className="text-2xl font-extrabold tracking-tight">
        <span className="bg-linear-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent transition-colors group-hover:from-blue-700 group-hover:to-sky-600">
          nitec
        </span>
        <span className="text-sky-600">.</span>
      </span>
    </a>
  );
};
