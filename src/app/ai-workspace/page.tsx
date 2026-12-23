import type { Metadata } from "next";
import { AiWorkflowStudio } from "@/components/v2/ai-workflow-studio";

export const metadata: Metadata = {
  title: "My AI Workspace",
  description:
    "How Rajayogi Nandina uses ChatGPT, Claude, and Google Antigravity in his design and prototyping workflow, with Manduwa and Jemara as sample projects.",
  alternates: {
    canonical: "/ai-workspace",
  },
};

export default function AiWorkspacePage() {
  return (
    <main className="bg-[#F5F4EF] text-[#171717]">
      <AiWorkflowStudio />
    </main>
  );
}
