"use client";

import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScheduleVisitModal } from "@/components/modals/ScheduleVisitModal";

export function StickyConsultation() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 hidden md:block">
      <ScheduleVisitModal
        trigger={
          <Button size="lg" className="shadow-luxury gap-2">
            <Calendar className="w-5 h-5" />
            Book Consultation
          </Button>
        }
      />
    </div>
  );
}
