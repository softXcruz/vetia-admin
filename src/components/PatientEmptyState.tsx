// Import libraries
import { Cat, Dog, PawPrint } from "lucide-react";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";

const circle = "flex items-center justify-center rounded-full border bg-background shadow-sm";

// Define component
export default function PatientEmptyState() {
    return (
        <Empty className="border border-dashed bg-linear-to-b from-primary/5 to-background py-16 flex-1">
            <EmptyHeader>
                <EmptyMedia>
                    <div className="flex items-center -space-x-3" aria-hidden>
                        <div className={`${circle} size-12 -rotate-12 text-muted-foreground`}>
                            <Cat className="size-5" />
                        </div>
                        <div className={`${circle} relative z-10 size-16 text-primary ring-8 ring-primary/10`}>
                            <PawPrint className="size-7" />
                        </div>
                        <div className={`${circle} size-12 rotate-12 text-muted-foreground`}>
                            <Dog className="size-5" />
                        </div>
                    </div>
                </EmptyMedia>
                <EmptyTitle className="mt-2 text-lg">No patients yet</EmptyTitle>
                <EmptyDescription>
                    Add your first patient to keep their details, owner contact and notes in one place.
                </EmptyDescription>
            </EmptyHeader>
        </Empty>
    );
}