"use client";

import { useState } from "react";
import { AiConnect } from "@tensorpass/aiconnect";
import { AiChatInline, AiConnectProvider } from "@tensorpass/aiconnect-react";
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
    <div data-aic-theme="dark" className="aiconnect-shell overflow-hidden rounded-2xl shadow-2xl">
      <AiConnectProvider client={client} locale="en">
        <AiChatInline
          mcp="/api/mcp"
          system={chatPolicy.instructions}
          guards={chatPolicy}
          title="Faraz Lab Assistant"
          intro="Ask about shipped projects or release/QA blocker checks. Powered by your own AI account."
          placeholder="Ask about projects, stacks, or QA checks..."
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
