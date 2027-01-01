// Import libraries
import type { Patient } from "@/types"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Bird, Bug, Cake, Cat, Dog, MessageCircle, PawPrint, PencilIcon, Phone, TrashIcon, User } from "lucide-react";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { dateFormatter, formatPhone, getAge } from "@/lib/helpers";
import { usePatientStore } from "@/store";
import { toast } from "sonner";

// Define prop
type PatientCardProp = {
    patient: Patient;
}

// Icon per species (fallback: paw)
const speciesIcons: Record<string, typeof PawPrint> = {
    dog: Dog,
    cat: Cat,
    bird: Bird,
    reptil: Bug,
};

// Define component
export default function PatientCard({ patient }: PatientCardProp) {
    const Icon = speciesIcons[patient.species] ?? PawPrint;
    const birthDate = new Date(patient.birthDate);

    const deletePatient = usePatientStore((state) => state.deletePatient);
    const openEditForm = usePatientStore((state) => state.openEditForm);

    // Handle delete patient
    const handleDeletePatient = () => {
        deletePatient(patient.id);
        toast.success("Patient deleted", {
            description: `${patient.name} was removed.`,
        });
    }

    return (
        <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
                <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="size-12">
                        <AvatarFallback className="bg-primary/10 text-primary">
                            <Icon className="size-6" aria-hidden/>
                        </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 space-y-1">
                        <CardTitle className="truncate text-lg">{patient.name}</CardTitle>
                        <CardDescription className="flex gap-1.5">
                            <Badge variant="secondary" className="capitalize">{patient.species}</Badge>
                            <Badge variant="outline" className="capitalize">{patient.sex}</Badge>
                        </CardDescription>
                    </div>
                </div>
                <CardAction>
                    <Badge className="bg-primary/10 text-primary">{getAge(birthDate)}</Badge>
                </CardAction>
            </CardHeader>

            <CardContent className="flex-1 space-y-4">
                <Separator />

                <dl className="space-y-2 text-sm">
                    {[
                        { label: "Owner", icon: User, value: patient.owner },
                        { label: "Phone", icon: Phone, value: formatPhone(patient.phone) },
                        { label: "Birth date", icon: Cake, value: dateFormatter.format(birthDate) },
                    ].map(({ label, icon: RowIcon, value }) => (
                        <div key={label} className="flex items-center gap-2">
                            <RowIcon className="size-4 text-muted-foreground" aria-hidden />
                            <dt className="text-muted-foreground">{label}</dt>
                            <dd className="ml-auto truncate font-medium">{value}</dd>
                        </div>
                    ))}
                </dl>

                {patient.notes && (
                    <p className="rounded-lg bg-muted p-3 text-sm wrap-break-word text-muted-foreground">
                        {patient.notes}
                    </p>
                )}
            </CardContent>
            <CardFooter className="flex-col gap-3 bg-card">
                <div className="grid w-full grid-cols-4 gap-2">
                    <Button
                        variant="secondary"
                        className="cursor-pointer"
                    >
                        <Phone aria-hidden />
                        Call
                    </Button>
                    <Button
                        variant="secondary"
                        className="cursor-pointer"
                    >
                        <MessageCircle aria-hidden />
                        Msg
                    </Button>
                    <Button
                        variant="default"
                        className="cursor-pointer"
                        onClick={() => openEditForm(patient.id)}
                    >
                        <PencilIcon aria-hidden />
                        Edit
                    </Button>
                    <Button
                        variant="destructive"
                        className="cursor-pointer"
                        onClick={handleDeletePatient}
                    >
                        <TrashIcon aria-hidden />
                        Delete
                    </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                    Registered {dateFormatter.format(new Date(patient.createdAt))}
                </p>
            </CardFooter>
        </Card>
    )
}
