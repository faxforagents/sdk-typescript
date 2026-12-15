/** Type assertions prevent response fields from falling back to the unknown index signature. */
import { expectTypeOf, it } from 'vitest';

import type {
  Capabilities,
  Extraction,
  ExtractionPage,
  FaxJob,
  InboxItemSummary,
  Number as FaxNumber,
  NumberUpdate,
  OneTimeJob,
  PolicyEvaluation,
  PolicyUsage,
  PolicyVerdict,
  Quote,
} from '../src/index.js';

it('declares the fax and quote fields with their wire types', () => {
  expectTypeOf<FaxJob['approval_id']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<FaxJob['policy_version_id']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<FaxJob['one_time_order_id']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<FaxJob['one_time']>().toEqualTypeOf<OneTimeJob | null | undefined>();
  expectTypeOf<Quote['pricing']>().toEqualTypeOf<'per_page' | 'one_time' | undefined>();
  expectTypeOf<Quote['policy_evaluation']>().toEqualTypeOf<PolicyVerdict | null | undefined>();
  expectTypeOf<Capabilities['one_time']>().toEqualTypeOf<Record<string, unknown> | undefined>();
  expectTypeOf<Capabilities['extraction']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<PolicyEvaluation['usage']>().toEqualTypeOf<PolicyUsage | null | undefined>();
  expectTypeOf<PolicyUsage['day_jobs']>().toEqualTypeOf<number>();
});

it('declares email_pdf on a number and on its update body', () => {
  expectTypeOf<FaxNumber['email_pdf']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<NumberUpdate['email_pdf']>().toEqualTypeOf<boolean | null | undefined>();
});

it('declares no provider cost on an extraction or its pages', () => {
  // API 1.19.0 stopped sending both fields. price_micro is what the wallet paid.
  expectTypeOf<Extract<keyof Declared<Extraction>, 'provider_cost_micro'>>().toBeNever();
  expectTypeOf<Extract<keyof Declared<ExtractionPage>, 'cost_micro'>>().toBeNever();
  expectTypeOf<Extract<keyof Declared<Extraction>, 'price_micro'>>().toEqualTypeOf<'price_micro'>();
  expectTypeOf<Extraction['price_micro']>().toEqualTypeOf<number>();
});

it('declares extraction accounting and inbox metadata', () => {
  expectTypeOf<ExtractionPage['fast_read']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<ExtractionPage['strong_read']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<ExtractionPage['words_count']>().toEqualTypeOf<number | undefined>();
  expectTypeOf<InboxItemSummary['environment']>().toEqualTypeOf<'live' | 'test' | undefined>();
  expectTypeOf<InboxItemSummary['partial_content']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<InboxItemSummary['media_status']>().toEqualTypeOf<string | undefined>();
  expectTypeOf<InboxItemSummary['provider']>().toEqualTypeOf<string | undefined>();
  expectTypeOf<InboxItemSummary['duration_secs']>().toEqualTypeOf<number | null | undefined>();
  expectTypeOf<InboxItemSummary['number_id']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<InboxItemSummary['project_id']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<InboxItemSummary['read_at']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<InboxItemSummary['expires_at']>().toEqualTypeOf<string | null | undefined>();
});

import type * as S from "../src/schema.js";

type Declared<T> = { [K in keyof T as string extends K ? never : K]: T[K] };

it("declares every property in the saved serializer shapes", () => {
  const balance = ["available_micro", "currency", "environment", "held_micro"] satisfies Array<keyof Declared<S.Balance>>;
  expectTypeOf(balance).toExtend<Array<keyof Declared<S.Balance>>>();
  const capabilities = ["approvals", "environment", "formats", "limits", "max_pages", "max_upload_bytes", "numbers", "one_time", "price_version", "provider", "rates", "receive", "routes", "scopes", "send"] satisfies Array<keyof Declared<S.Capabilities>>;
  expectTypeOf(capabilities).toExtend<Array<keyof Declared<S.Capabilities>>>();
  const document = ["content_type", "created_at", "deleted_at", "environment", "expires_at", "filename", "id", "page_count", "render_reason", "render_status", "sha256", "size_bytes", "source", "status", "upload_id", "validation"] satisfies Array<keyof Declared<S.Document>>;
  expectTypeOf(document).toExtend<Array<keyof Declared<S.Document>>>();
  const extractionPage = ["confidence", "escalated", "fast_read", "language", "model", "page", "status", "strong_read", "text", "warnings", "words_count"] satisfies Array<keyof Declared<S.ExtractionPage>>;
  expectTypeOf(extractionPage).toExtend<Array<keyof Declared<S.ExtractionPage>>>();
  const faxJob = ["amount_micro", "approval_id", "attempt_count", "billable_pages", "cancel_requested_at", "captured_micro", "client_reference", "completed_at", "cover_pages", "created_at", "currency", "direction", "document_id", "document_sha256", "environment", "evidence", "failure_code", "from", "id", "one_time", "one_time_order_id", "pages_sent", "policy_version_id", "provider", "provider_ref", "quote_id", "route", "state", "to", "transmitted_sha256", "updated_at"] satisfies Array<keyof Declared<S.FaxJob>>;
  expectTypeOf(faxJob).toExtend<Array<keyof Declared<S.FaxJob>>>();
  const inboxItem = ["amount_micro", "document_id", "duration_secs", "environment", "expires_at", "from", "id", "media_status", "note", "number_id", "pages", "partial_content", "project_id", "provider", "read_at", "received_at", "status", "to"] satisfies Array<keyof Declared<S.InboxItem>>;
  expectTypeOf(inboxItem).toExtend<Array<keyof Declared<S.InboxItem>>>();
  const inboxItemSummary = ["amount_micro", "document_id", "duration_secs", "environment", "expires_at", "from", "id", "media_status", "note", "number_id", "pages", "partial_content", "project_id", "provider", "read_at", "received_at", "status", "to"] satisfies Array<keyof Declared<S.InboxItemSummary>>;
  expectTypeOf(inboxItemSummary).toExtend<Array<keyof Declared<S.InboxItemSummary>>>();
  const invoice = ["amount_due_micro", "amount_paid_micro", "created_at", "currency", "hosted_invoice_url", "id", "invoice_pdf", "number", "status", "subscription_id"] satisfies Array<keyof Declared<S.Invoice>>;
  expectTypeOf(invoice).toExtend<Array<keyof Declared<S.Invoice>>>();
  const ledgerEntry = ["account", "amount_micro", "created_at", "id", "kind", "memo", "ref_id", "ref_type", "txn_id"] satisfies Array<keyof Declared<S.LedgerEntry>>;
  expectTypeOf(ledgerEntry).toExtend<Array<keyof Declared<S.LedgerEntry>>>();
  const number = ["activated_at", "country", "created_at", "currency", "e164", "email_pdf", "environment", "id", "inbound_status", "inbound_webhook_id", "included_with_workspace", "label", "locality", "monthly_micro", "number_type", "order_id", "project_id", "provider", "released_at", "renews_at", "status"] satisfies Array<keyof Declared<S.Number>>;
  expectTypeOf(number).toExtend<Array<keyof Declared<S.Number>>>();
  const policy = ["created_at", "created_by", "current_version_id", "enabled", "id", "name", "purpose", "rules", "updated_at", "version"] satisfies Array<keyof Declared<S.Policy>>;
  expectTypeOf(policy).toExtend<Array<keyof Declared<S.Policy>>>();
  const policyEvaluation = ["decision", "denials", "executed", "plan", "policy_id", "policy_name", "policy_version_id", "reason", "rule", "usage", "version"] satisfies Array<keyof Declared<S.PolicyEvaluation>>;
  expectTypeOf(policyEvaluation).toExtend<Array<keyof Declared<S.PolicyEvaluation>>>();
  const quote = ["amount_micro", "authorization_required", "billable_pages", "consumed_by_job_id", "cover", "cover_pages", "created_at", "currency", "document_id", "document_pages", "document_sha256", "environment", "expired", "expires_at", "from", "id", "live_amount_micro", "policy_evaluation", "price_version", "pricing", "route", "to", "warnings"] satisfies Array<keyof Declared<S.Quote>>;
  expectTypeOf(quote).toExtend<Array<keyof Declared<S.Quote>>>();
  const topupSession = ["amount_micro", "auto_topup_id", "completed_at", "created_at", "currency", "environment", "error", "expires_at", "id", "kind", "status", "stripe_payment_intent_id", "stripe_session_id", "url"] satisfies Array<keyof Declared<S.TopupSession>>;
  expectTypeOf(topupSession).toExtend<Array<keyof Declared<S.TopupSession>>>();
  const uploadSession = ["completed_at", "content_type", "created_at", "declared_size", "expires_at", "filename", "id", "received_size", "sha256", "status"] satisfies Array<keyof Declared<S.UploadSession>>;
  expectTypeOf(uploadSession).toExtend<Array<keyof Declared<S.UploadSession>>>();
});

it('keeps the response fields of API 1.20.6 optional', () => {
  // The server gives these a default. The saved spec leaves the default out, so older payloads still fit.
  expectTypeOf<S.Balance['held_jobs']>().toEqualTypeOf<number | undefined>();
  expectTypeOf<S.InboxPage['unread']>().toEqualTypeOf<number | undefined>();
  expectTypeOf<S.Quote['route_paused']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<S.InventoryNumber['owned']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<S.OneTimeQueue['paused']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<S.AgentActivity['actor_label']>().toEqualTypeOf<string | undefined>();
  expectTypeOf<S.Webhook['failing']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<S.WebhookWithSecret['failing']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<S.DocumentPage['total']>().toEqualTypeOf<number | null | undefined>();
  expectTypeOf<S.Receipt['seller']>().toEqualTypeOf<S.Seller | null | undefined>();
  expectTypeOf<S.PolicyEvaluation['subject']>().toEqualTypeOf<string | null | undefined>();
});

it('keeps the response fields of API 1.20.8 optional', () => {
  // The server gives route_paused and pricing a default. The saved spec leaves it out, as for 1.20.6.
  expectTypeOf<S.FaxJob['route_paused']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<S.Quote['pricing']>().toEqualTypeOf<'per_page' | 'one_time' | undefined>();
  expectTypeOf<S.PolicyEvaluation['managed']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<S.PolicyVerdict['usage']>().toEqualTypeOf<S.PolicyUsage | null | undefined>();
  expectTypeOf<S.OneTimeCoverRoom['lines_left']>().toEqualTypeOf<number | null | undefined>();
  expectTypeOf<S.OneTimeCoverRoom['fits']>().toEqualTypeOf<boolean>();
});

it('keeps the response fields of API 1.20.10 optional', () => {
  // The public document requires Delivery.webhook_deleted. The saved spec leaves it out of required.
  expectTypeOf<S.Delivery['webhook_deleted']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<S.DeliveryDetail['webhook_deleted']>().toEqualTypeOf<boolean>();
  expectTypeOf<S.TopupSession['checkout_status']>().toEqualTypeOf<
    'open' | 'complete' | 'processing' | 'expired' | null | undefined
  >();
  expectTypeOf<NonNullable<S.operations['get_topup_session']['parameters']['query']>>().toEqualTypeOf<{
    check_checkout?: boolean;
  }>();
});

it('keeps the response fields of API 1.21.0 optional', () => {
  // The public document requires SubscriptionList.plan. The saved spec leaves it out of required, and
  // the new fields with a server default have no default declared, so older payloads still fit.
  expectTypeOf<S.SubscriptionList['plan']>().toEqualTypeOf<S.WorkspacePlan | undefined>();
  expectTypeOf<S.WorkspacePlan['export_open']>().toEqualTypeOf<boolean>();
  expectTypeOf<S.WorkspacePlan['ended_at']>().toEqualTypeOf<string | null>();
  expectTypeOf<S.Number['included_with_workspace']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<S.OneTimeOrder['refund_pending_micro']>().toEqualTypeOf<number | undefined>();
  expectTypeOf<S.OneTimeOrderCreated['refund_pending_micro']>().toEqualTypeOf<number | undefined>();
  expectTypeOf<S.Quote['live_amount_micro']>().toEqualTypeOf<number | null | undefined>();
  expectTypeOf<Extract<S.OneTimeOrder['status'], 'refunding' | 'refunded' | 'canceled'>>().toEqualTypeOf<
    'refunding' | 'refunded' | 'canceled'
  >();
  type FaxQuery = NonNullable<S.operations['list_faxes']['parameters']['query']>;
  expectTypeOf<FaxQuery['created_after']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<FaxQuery['created_before']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<S.operations['get_fax_history_csv']['responses'][200]['content']['text/csv']>().toEqualTypeOf<string>();
});

it('keeps the response fields of API 1.21.2 optional', () => {
  // The public document requires Subscription.cancel_at and ends_at. The saved spec leaves both out of
  // required, so a subscription from an older server still fits.
  expectTypeOf<S.Subscription['cancel_at']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<S.Subscription['ends_at']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<S.Subscription['cancel_at_period_end']>().toEqualTypeOf<boolean>();
  expectTypeOf<S.OneTimeConfirmSummary['state']>().toEqualTypeOf<'ok' | 'link_used' | 'link_canceled' | 'link_expired'>();
  expectTypeOf<
    S.operations['create_subscription_checkout']['responses'][409]['content']['application/json']
  >().toEqualTypeOf<S.ErrorEnvelope>();
});

it('declares the project fields and the wider balance of API 1.22.0', () => {
  expectTypeOf<S.Balance['available_micro']>().toEqualTypeOf<number | null>();
  expectTypeOf<S.Balance['scope']>().toEqualTypeOf<'organization' | 'project' | undefined>();
  expectTypeOf<S.ApiKey['project_bound']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<S.Agent['project_bound']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<S.InventoryNumber['documents_required']>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<S.TopupSession['action_required_at']>().toEqualTypeOf<string | null | undefined>();
  expectTypeOf<S.Project['status']>().toEqualTypeOf<string>();
});

it('leaves the environment of a wallet refusal optional', () => {
  type Details = S.InsufficientBalance['error']['details'];
  expectTypeOf<Details['environment']>().toEqualTypeOf<'live' | 'test' | undefined>();
  expectTypeOf<Details['available_micro']>().toEqualTypeOf<number | undefined>();
  expectTypeOf<Details['needed_micro']>().toEqualTypeOf<number>();
});
