"use client";

import { useState } from "react";
import { AiConnect } from "@tensorpass/aiconnect";
import { AiChatPanel, AiConnectProvider } from "@tensorpass/aiconnect-react";
import "@tensorpass/aiconnect-react/styles.css";
import { chatPolicy } from "../lib/chatPolicy.ts";

function createClient() {
  return new AiConnect({
    siteKey: process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY || undefined,
  });
}

export function AssistantPanel() {
  // Lazy initializer creates one client per page load. Without a site key, AI Wallet
  // and OpenRouter sign-in still work; setting NEXT_PUBLIC_TENSORPASS_SITE_KEY turns on
  // free answers, TensorPass sign-in, and Explore listing.
  const [client] = useState(createClient);

  return (
    <div className="aiconnect-shell overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/70 shadow-2xl">
      <AiConnectProvider client={client} locale="en">
        <AiChatPanel
          mcp="/api/mcp"
          system={chatPolicy.instructions}
          guards={chatPolicy}
          title="Faraz Lab Assistant"
          suggestions={chatPolicy.sampleQuestions}
          toolLabels={{
            search_projects: "Searching shipped projects",
            check_release_readiness: "Checking release-readiness items",
          }}
          credit
        />
      </AiConnectProvider>
    </div>
  );
}
