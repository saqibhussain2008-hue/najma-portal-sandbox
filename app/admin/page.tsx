import { Suspense } from "react";
import { AddTutorForm } from "../../src/components/AddTutorForm";
import { TutorDirectory } from "../../src/components/TutorDirectory";
import { AdminQueueFeed } from "../../src/components/AdminQueueFeed";
import { PortalHeader } from "../../src/components/PortalHeader";
import { getAllTutors } from "../../src/lib/tutors-data";
import { BRAND_CONFIG } from "../../src/lib/brand-config";

async function AdminTutorsSection() {
  const tutors = await getAllTutors();
  return (
    <TutorDirectory
      title="Registered Tutors"
      tutors={tutors}
      brandName={BRAND_CONFIG.name}
    />
  );
}

export default function AdminPortalPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fb] text-[#0f233c]">
      <PortalHeader
        active="admin"
        title="Admin Portal"
        subtitle="Manage tutor profiles & review live bookings"
      />

      <main className="mx-auto max-w-6xl space-y-10 px-6 py-10">
        <AddTutorForm />

        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading tutor directory...
            </div>
          }
        >
          <AdminTutorsSection />
        </Suspense>

        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading approval queue...
            </div>
          }
        >
          <AdminQueueFeed />
        </Suspense>
      </main>
    </div>
  );
}
