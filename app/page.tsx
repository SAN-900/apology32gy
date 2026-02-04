import { Validate } from "@/components/validate";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-emerald-50 px-4">
      <div>
        <Validate />
      </div>
    </div>
  );
}
