import type { Metadata } from "next";
import { Suspense } from "react";

import { Container } from "@/components/ui/Container";
import { ACCOUNT_COPY } from "@/features/account/config/copy";
import { AccountPageHeader } from "@/features/account/components/AccountPageHeader";
import { ProfileFormsSkeleton } from "@/features/account/components/AccountSkeletons";
import { ProfileContent } from "@/features/account/components/ProfileContent";

export const metadata: Metadata = {
  title: "Profile",
  robots: { index: false, follow: false },
};

export default function ProfilePage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-10">
        <AccountPageHeader
          active="profile"
          title={ACCOUNT_COPY.profileTitle}
          description={ACCOUNT_COPY.profileDescription}
        />
        <Suspense fallback={<ProfileFormsSkeleton />}>
          <ProfileContent />
        </Suspense>
      </Container>
    </section>
  );
}
