import { useRouter } from "next/router";
import { motion } from "framer-motion";
import Button from "../components/ui/button";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-700 p-8 grid place-items-center">
      <motion.div
        className="text-center max-w-4xl bg-white rounded-2xl shadow-2xl p-14"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-6xl font-extrabold mb-6 text-indigo-700">InsightIQ</h1>
        <p className="text-lg text-gray-700 mb-8">
          AI-powered enterprise data lake with predictive decision support and real-time insights.
        </p>
        <Button onClick={() => router.push("/dashboard")} className="text-lg">
          Launch Platform
        </Button>
      </motion.div>
    </div>
  );
}
