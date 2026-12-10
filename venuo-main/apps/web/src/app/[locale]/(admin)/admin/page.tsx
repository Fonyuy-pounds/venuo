import { StubNoticeCard } from '@/components/venuo/stub-notice';

export default async function AdminDashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <StubNoticeCard
      title="Admin Verification & Moderation"
      description="Organizer verification queue, event moderation, and refund oversight. Server-side RBAC enforcement requires the backend API."
      statusLabel="Stub — RBAC Pending"
      backHref={`/${locale}`}
    />
  );
}
