# Remove account and subscription features while keeping the app open

## Outcome

Open the assessments to every visitor without sign-in, a paywall, trial, or purchase flow. Remove account and subscription controls from the app. Preserve all assessment content, scoring, results and exports, bilingual support, patient-local storage, history, themes, offline behavior, notifications, and PWA behavior.

## Files and changes

### App entry and navigation

- `src/App.tsx` — remove `SubscriptionProvider` and `AuthGuard`; remove `/account`, `/account-deleted`, and `/checkout/success` routes. Keep the existing clinical routes and the language, offline, patient, notification, and theme providers.
- `src/components/AssessmentSelector.tsx` — remove entitlement/trial checks, lock-driven paywall actions, and the subscription promotional banner. Every existing assessment opens directly; keep lazy loading, navigation, assessment logic, and patient-data clearing behavior unchanged.
- `src/components/SettingsView.tsx` — remove membership status, upgrade/restore controls, account access, account/billing navigation, trial controls, and account deletion actions. Keep language, theme, offline, history, and local-data controls.

### Account and purchase interface

- Delete app-only screens/components that have no remaining use: `src/components/AuthGuard.tsx`, `src/components/PaywallModal.tsx`, `src/components/Paywall.tsx`, `src/components/AccessDiagnostic.tsx`, `src/components/AccountAccessCard.tsx`, `src/components/GoogleSignInButton.tsx`, `src/components/AdBanner.tsx`, `src/pages/Account.tsx`, `src/pages/AccountDeleted.tsx`, and `src/pages/CheckoutSuccess.tsx`.
- Delete the app-only client access and purchase modules once their imports are removed: `src/contexts/SubscriptionContext.tsx`, `src/hooks/usePremiumEntitlement.ts`, `src/lib/entitlement.ts`, `src/config/trialScope.ts`, `src/services/subscriptionService.ts`, `src/services/accountService.ts`, `src/lib/webBilling.ts`, `src/lib/appbuild/revenuecat.ts`, and `src/lib/appbuild/revenuecatKeys.ts`.
- Keep `src/lib/appbuild/wrapper.ts` and its tests because the wrapper also supports notifications; do not remove unrelated native capabilities.

### Tests and project guidance

- Update `src/components/AssessmentSelector.lock.test.tsx` and `src/components/AssessmentSelector.lockRender.test.tsx` into open-access regression coverage: representative assessments remain directly selectable without subscription state.
- Remove tests that only cover deleted account/purchase UI or client entitlement logic: `src/components/AdBanner.test.tsx`, `src/components/AuthGuard.test.tsx`, `src/components/GoogleSignInButton.test.tsx`, `src/components/PaywallModal.checkout.test.tsx`, `src/components/PaywallModal.native.test.tsx`, `src/components/PaywallModal.restore.test.tsx`, `src/components/PaywallModal.trial.test.tsx`, `src/contexts/SubscriptionContext.test.tsx`, `src/contexts/SubscriptionContext.trial.test.tsx`, `src/config/trialScope.test.ts`, `src/lib/entitlement.test.ts`, `src/lib/webBilling.test.ts`, `src/lib/appbuild/revenuecat.test.ts`, `src/pages/Account.test.tsx`, `src/pages/CheckoutSuccess.test.tsx`, and `src/services/subscriptionService.test.ts`.
- Keep backend billing/webhook tests and `src/lib/appbuild/wrapper.test.ts`; they cover services and notification behavior outside the removed app interface.
- Update `AGENTS.md` to record the lasting rule that clinical assessments are open-access and must not be gated by account or purchase state. Keep `roadmap.md` focused on this transition.

## Safety boundaries

- Do not alter assessment/questionnaire logic, scoring, exports, report generation, local patient records, or patient privacy behavior.
- Do not change database tables or rows, deployed billing functions, payment secrets, store products, OAuth settings, or AppBuild configuration. Removing the app interface does not cancel existing Apple, Google, or Razorpay renewals; users would still manage those through their respective stores or payment provider.
- Keep PWA service-worker ownership, offline storage, and notification handling unchanged.

## Verification

- Run the affected open-access and remaining notification tests, then the project build.
- Verify `/`, a direct assessment URL, history, and settings are usable without signing in; confirm no account, checkout, or paywall screen appears.
- Confirm local history, patient data behavior, offline settings, and notification provider wiring remain intact.

## Approval gate

No application files are changed until this plan is approved.