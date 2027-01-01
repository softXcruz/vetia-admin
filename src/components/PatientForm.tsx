// Import libraries
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useEffect } from "react";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CalendarIcon, Plus } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { cn } from "cn";
import { format } from "date-fns";
import { Calendar } from "./ui/calendar";
import { patientFormSchema, type DraftPatient, type PatientFormValues } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePatientStore } from "@/store";
import { toast } from "sonner";

// Define the values for the patient
const emptyValues: Partial<PatientFormValues> = {
  name: "",
  species: "dog",
  sex: "male",
  birthDate: undefined,
  owner: "",
  phone: "",
  notes: "",
};

// Define form component
export function PatientForm() {
    // Initialize store
    const { activeId, isFormOpen, openCreateForm, closeForm, addPatient, updatePatient } =
    usePatientStore();

    const isEditing = Boolean(activeId);
    
    // Initialice hook form
    const {
        register,
        handleSubmit,
        control,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<PatientFormValues>({
            resolver: zodResolver(patientFormSchema),
            defaultValues: {
                ...emptyValues,
        },
    });

    // when modal is open, it load the patient data
    useEffect(() => {
        if (!isFormOpen) return;

        const { patients, activeId } = usePatientStore.getState();
        const patient = patients.find((p) => p.id === activeId);

        reset(patient
            ? { ...patient, birthDate: new Date(patient.birthDate), notes: patient.notes ?? "" }
            : emptyValues
        );
    }, [isFormOpen, reset]);

    const handleOpenChange = (nextOpen: boolean) => {
        if (isSubmitting) return;
        if (nextOpen) openCreateForm();
        else closeForm();
    };

    const savePatient = async (data: DraftPatient) => {
        await new Promise((resolve) => setTimeout(resolve, 800));
        if(isEditing) {
            updatePatient(data);
            toast.success("Patient updated successfully", {
                description: `${data.name}'s information has been updated successfully.`
            });
        }
        else {
            addPatient(data);
            toast.success("Patient registered successfully", {
                description: `${data.name} has been registered successfully.`
            });
        }
        closeForm();
    }

    return (
        <Dialog open={isFormOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger
                render={
                <Button
                    aria-label="New patient"
                    className="w-full sm:w-auto cursor-pointer gap-2 font-semibold dark:text-zinc-50"
                >
                    <Plus size="5" />
                    <span>New patient</span>
                </Button>
                }
            />
            <DialogContent className="sm:max-w-md bg-card">
                <form onSubmit={handleSubmit(savePatient)}>
                    <DialogHeader>
                        <DialogTitle className="text-xl font-medium">
                            {isEditing ? "Edit patient" : "New patient"}
                        </DialogTitle>
                        <DialogDescription className="text-muted-foreground">
                            Register your new patients and help them make better progress
                        </DialogDescription>
                    </DialogHeader>

                    <FieldGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 my-5">
                        <Field data-invalid={!!errors.name}>
                            <Label htmlFor="name">Patient&apos;s name</Label>
                            <Input
                                id="name"
                                aria-invalid={!!errors.name}
                                placeholder="Mikalot"
                                {...register("name")}
                            />
                            {errors.name && (
                                <p className="text-xs text-destructive">
                                {errors.name.message}
                                </p>
                            )}
                        </Field>

                        <Field data-invalid={!!errors.species}>
                            <Label htmlFor="species">Species</Label>
                            <Controller
                                name="species"
                                control={control}
                                defaultValue="dog"
                                render={({ field }) => (
                                <Select value={field.value} onValueChange={field.onChange}>
                                    <SelectTrigger
                                    id="species"
                                    aria-invalid={!!errors.species}
                                    className="w-full"
                                    >
                                    <SelectValue
                                        placeholder="Select species"
                                        className="capitalize"
                                    />
                                    </SelectTrigger>
                                    <SelectContent>
                                    <SelectItem value="dog">Dog</SelectItem>
                                    <SelectItem value="cat">Cat</SelectItem>
                                    <SelectItem value="bird">Bird</SelectItem>
                                    <SelectItem value="reptile">Reptile</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                                )}
                            />
                            {errors.species && (
                                <p className="text-xs text-destructive">
                                {errors.species.message}
                                </p>
                            )}
                        </Field>

                        <Field data-invalid={!!errors.sex}>
                            <Label htmlFor="sex">Sex</Label>
                            <Controller
                                name="sex"
                                control={control}
                                defaultValue="male"
                                render={({ field }) => (
                                <Select value={field.value} onValueChange={field.onChange}>
                                    <SelectTrigger id="sex" aria-invalid={!!errors.sex} className="w-full capitalize">
                                        <SelectValue placeholder="Select sex" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="male">Male</SelectItem>
                                        <SelectItem value="female">Female</SelectItem>
                                        <SelectItem value="unknown">Unknown</SelectItem>
                                    </SelectContent>
                                </Select>
                                )}
                            />
                            {errors.sex && (
                                <p className="text-xs text-destructive">
                                {errors.sex.message}
                                </p>
                            )}
                        </Field>

                        <Field data-invalid={!!errors.birthDate}>
                            <Label htmlFor="birthDate">Birth date</Label>
                            <Controller
                                name="birthDate"
                                control={control}
                                render={({ field }) => (
                                <Popover>
                                    <PopoverTrigger
                                    render={
                                        <Button
                                            id="birthDate"
                                            type="button"
                                            variant="outline"
                                            aria-invalid={!!errors.birthDate}
                                            className={cn(
                                                "w-full justify-start text-left font-normal bg-transparent",
                                                !field.value && "text-muted-foreground",
                                                errors.birthDate && "border-destructive text-destructive"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 size-4" />
                                            {field.value
                                                ? format(field.value, "PPP")
                                                : "Pick a date"}
                                        </Button>
                                    }
                                    />
                                    <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={field.value}
                                        onSelect={field.onChange}
                                        disabled={(date) =>
                                        date > new Date() || date < new Date("1900-01-01")
                                        }
                                        captionLayout="dropdown"
                                    />
                                    </PopoverContent>
                                </Popover>
                                )}
                            />
                            {errors.birthDate && (
                                <p className="text-xs text-destructive">
                                {errors.birthDate.message}
                                </p>
                            )}
                        </Field>

                        <Field data-invalid={!!errors.owner}>
                            <Label htmlFor="owner">Owner</Label>
                            <Input
                                id="owner"
                                placeholder="Select or enter owner"
                                aria-invalid={!!errors.owner}
                                {...register("owner")}
                            />
                            {errors.owner && (
                                <p className="text-xs text-destructive">
                                {errors.owner.message}
                                </p>
                            )}
                        </Field>

                        <Field data-invalid={!!errors.phone}>
                            <Label htmlFor="phone">Phone number</Label>
                            <Input
                                id="phone"
                                placeholder="+52 33..."
                                aria-invalid={!!errors.phone}
                                {...register("phone")}
                            />
                            {errors.phone && (
                                <p className="text-xs text-destructive">
                                {errors.phone.message}
                                </p>
                            )}
                        </Field>

                        <Field className="sm:col-span-2">
                            <Label htmlFor="notes">Notes <span className="text-muted-foreground text-xs">(Optional)</span></Label>
                            <textarea
                                id="notes"
                                rows={3}
                                placeholder="Additional notes about the patient..."
                                className="border-input bg-background flex w-full rounded-md border px-3 py-2 text-sm shadow-xs"
                                {...register("notes")}
                            />
                        </Field>
                    </FieldGroup>

                    <DialogFooter>
                        <DialogClose
                            disabled={isSubmitting}
                            render={<Button type="button" variant="outline">Cancel</Button>}
                        />
                        <Button type="submit" className="cursor-pointer" disabled={isSubmitting}>
                            {isSubmitting && <Spinner />}
                            {isSubmitting ?
                                "Saving..." : isEditing ? "Save changes" : "Register patient"
                            }
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
