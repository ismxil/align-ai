import { AlertTriangle } from "lucide-react";
import { OutputSection, BulletList } from "@/components/align/output-section";
import { CopyButton } from "@/components/align/copy-button";
import type { MarketingOutput } from "@/lib/schemas";

function CopyBlock({ label, text }: { label: string; text: string }) {
  return (
    <OutputSection title={label}>
      <div className="flex items-start justify-between gap-3">
        <p className="whitespace-pre-wrap">{text}</p>
        <CopyButton getText={() => text} label="Copy" />
      </div>
    </OutputSection>
  );
}

export function MarketingOutputView({ marketing }: { marketing: MarketingOutput }) {
  return (
    <div className="flex flex-col gap-4">
      <OutputSection title="Customer-facing feature description">
        <p>{marketing.customerFacingDescription}</p>
      </OutputSection>

      <OutputSection title="Primary value proposition">
        <p>{marketing.primaryValueProposition}</p>
      </OutputSection>

      <OutputSection title="Customer benefits">
        <BulletList items={marketing.customerBenefits} />
      </OutputSection>

      <OutputSection title="Positioning statement">
        <p>{marketing.positioningStatement}</p>
      </OutputSection>

      <CopyBlock label="Announcement headline" text={marketing.announcementHeadline} />
      <CopyBlock label="Short product announcement" text={marketing.shortAnnouncement} />
      <CopyBlock label="In-app announcement" text={marketing.inAppAnnouncement} />
      <CopyBlock label="Social copy" text={marketing.socialCopy} />
      <CopyBlock label="Email introduction" text={marketing.emailIntroduction} />

      <OutputSection title="Claims requiring validation" icon={AlertTriangle}>
        {marketing.claimsRequiringValidation.length === 0 ? (
          <p className="text-ink-muted">None recorded.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {marketing.claimsRequiringValidation.map((item, i) => (
              <li key={i} className="rounded-md border border-inferred/25 bg-inferred-bg p-3">
                <span className="font-medium">{item.claim}</span>
                <p className="mt-1 text-ink-muted">{item.reason}</p>
              </li>
            ))}
          </ul>
        )}
      </OutputSection>
    </div>
  );
}
