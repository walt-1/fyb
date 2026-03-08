"use client"

import { StyleOverview } from "@/components/cards/style-overview"
import { TypographyHierarchy } from "@/components/cards/typography-hierarchy"
import { CodespacesCard } from "@/components/cards/codespaces-card"
import { Invoice } from "@/components/cards/invoice"
import { UIElements } from "@/components/cards/ui-elements"
import { ObservabilityCard } from "@/components/cards/observability-card"
import { VisitorsCard } from "@/components/cards/visitors-card"
import { Shortcuts } from "@/components/cards/shortcuts"
import { EnvironmentVariables } from "@/components/cards/environment-variables"
import { BarChartCard } from "@/components/cards/bar-chart-card"
import { InviteTeam } from "@/components/cards/invite-team"
import { ActivateAgent } from "@/components/cards/activate-agent"
import { SkeletonLoading } from "@/components/cards/skeleton-loading"
import { PieChartCard } from "@/components/cards/pie-chart-card"
import { NoTeamMembers } from "@/components/cards/no-team-members"
import { ReportBug } from "@/components/cards/report-bug"
import { Contributors } from "@/components/cards/contributors"
import { FeedbackForm } from "@/components/cards/feedback-form"
import { BookAppointment } from "@/components/cards/book-appointment"
import { SleepReport } from "@/components/cards/sleep-report"
import { GithubProfile } from "@/components/cards/github-profile"
import { WeeklyFitnessSummary } from "@/components/cards/weekly-fitness-summary"
import { FileUpload } from "@/components/cards/file-upload"
import { AnalyticsCard } from "@/components/cards/analytics-card"
import { UsageCard } from "@/components/cards/usage-card"
import { ContributionsActivity } from "@/components/cards/contributions-activity"
import { AnomalyAlert } from "@/components/cards/anomaly-alert"
import { ShippingAddress } from "@/components/cards/shipping-address"
import { NotFound } from "@/components/cards/not-found"

export default function Page() {
  return (
    <div className="overflow-x-auto overflow-y-hidden">
      <div className="grid w-[2800px] grid-cols-8 items-start gap-4 bg-muted p-4 md:w-[3400px] md:gap-10 md:p-10 dark:bg-background [&>div]:gap-4 md:[&>div]:gap-10">
        {/* Column 1 — Color Palette */}
        <div className="flex flex-col">
          <StyleOverview />
        </div>

        {/* Column 2 — Typography */}
        <div className="flex flex-col">
          <TypographyHierarchy />
        </div>

        {/* Column 3 — UI Elements */}
        <div className="flex flex-col">
          <UIElements />
          <ObservabilityCard />
          <VisitorsCard />
          <Shortcuts />
        </div>

        {/* Column 4 */}
        <div className="flex flex-col">
          <CodespacesCard />
          <EnvironmentVariables />
          <BarChartCard />
          <InviteTeam />
          <ActivateAgent />
        </div>

        {/* Column 5 */}
        <div className="flex flex-col">
          <SkeletonLoading />
          <PieChartCard />
          <NoTeamMembers />
          <ReportBug />
          <Contributors />
        </div>

        {/* Column 6 */}
        <div className="flex flex-col">
          <FeedbackForm />
          <BookAppointment />
          <SleepReport />
          <GithubProfile />
        </div>

        {/* Column 7 */}
        <div className="flex flex-col">
          <WeeklyFitnessSummary />
          <FileUpload />
          <AnalyticsCard />
          <UsageCard />
          <ContributionsActivity />
        </div>

        {/* Column 8 */}
        <div className="flex flex-col">
          <AnomalyAlert />
          <Invoice />
          <ShippingAddress />
          <NotFound />
        </div>
      </div>
    </div>
  )
}
