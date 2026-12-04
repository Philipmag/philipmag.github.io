const unavailableMessages = {
  not_configured:
    "Live AI is not configured on this server. You can still use the local guidance below.",
  configuration_error:
    "The live AI connection needs attention from the site team. You can still use the local guidance below.",
  rate_limited:
    "The AI service is busy or has reached its usage limit. Please try again later; local guidance is available below.",
  timeout:
    "The AI service did not answer within the time limit. Local guidance is available below, or you can try again later.",
  provider_unavailable:
    "The AI service is temporarily unavailable. Local guidance is available below, or you can try again later.",
  invalid_response:
    "The AI answer did not pass our response checks, so we are showing local guidance instead.",
  safety_rejected:
    "The AI answer did not pass our safety checks, so we are showing local guidance instead.",
} as const;

export type AIUnavailableReason = keyof typeof unavailableMessages;

// Never display arbitrary exception text or an upstream provider response.
export function explainAIUnavailable(reason: unknown): string {
  if (
    typeof reason === "string" &&
    Object.hasOwn(unavailableMessages, reason)
  ) {
    return unavailableMessages[reason as AIUnavailableReason];
  }
  return "Live AI is unavailable for this request. You can still use the local guidance below.";
}
