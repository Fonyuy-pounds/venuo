/**
 * Shared ESLint rules for VENUO packages.
 * Apps extend this config and add framework-specific presets (e.g. next/core-web-vitals).
 */
import { venuoColorGuardRules } from "./no-raw-colors.mjs";

export const venuoBaseRules = {
  "no-console": ["warn", { allow: ["warn", "error"] }],
  "no-restricted-imports": [
    "error",
    {
      patterns: [
        {
          group: ["**/services/*", "@/services/*"],
          message:
            "UI components must not import services directly. Pass data via props or use feature hooks."
        }
      ]
    }
  ],
  "no-restricted-syntax": ["error", ...venuoColorGuardRules]
};
