// Import libraries
import { useState } from "react";
import { usePatientStore } from "@/store";
import PatientCard from "./PatientCard";
import PatientEmptyState from "./PatientEmptyState";
import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { PatientForm } from "./PatientForm";
import { normalize } from "@/lib/helpers";

// Labels shown in each trigger (Base UI would otherwise show the raw value)
const speciesItems = [
    { value: "all", label: "All species" },
    { value: "dog", label: "Dog" },
    { value: "cat", label: "Cat" },
    { value: "rabbit", label: "Rabbit" },
    { value: "other", label: "Other" },
];

const sexItems = [
    { value: "all", label: "All" },
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
];

// Define component
export default function PatientList() {
    // Initialize the store
    const patients = usePatientStore(state => state.patients);

    // Filter state
    const [search, setSearch] = useState("");
    const [species, setSpecies] = useState("all");
    const [sex, setSex] = useState("all");

    // Derived data: recalculated on every render, no extra state needed
    const query = normalize(search);

    const filteredPatients = patients.filter((patient) => {
        const matchesSearch =
            normalize(patient.name).includes(query) ||
            normalize(patient.owner).includes(query);
        const matchesSpecies = species === "all" || patient.species.toLowerCase() === species;
        const matchesSex = sex === "all" || patient.sex.toLowerCase() === sex;

        return matchesSearch && matchesSpecies && matchesSex;
    });

    const isFiltering = query !== "" || species !== "all" || sex !== "all";

    const clearFilters = () => {
        setSearch("");
        setSpecies("all");
        setSex("all");
    };

    return (
        <>
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-4">
                <div className="flex flex-col items-start shrink-0">
                    <h2 className="text-2xl font-black">My patients</h2>
                    <p className="text-sm text-accent-foreground">
                        {isFiltering && `${filteredPatients.length} of `}
                        {patients.length} {patients.length === 1 ? "patient" : "patients"}
                    </p>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-2">
                    <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center lg:w-auto lg:justify-end">
                        {/* Search */}
                        <div className="relative col-span-2 sm:w-64">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search patient or owner..."
                                aria-label="Search patient or owner"
                                className="w-full pl-9 bg-card"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        {/* By specie */}
                        <Select items={speciesItems} value={species} onValueChange={(value) => setSpecies(value ?? "all")}>
                            <SelectTrigger className="w-full bg-card sm:w-36">
                                <SelectValue placeholder="Species" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All species</SelectItem>
                                <SelectItem value="dog">Dog</SelectItem>
                                <SelectItem value="cat">Cat</SelectItem>
                                <SelectItem value="rabbit">Rabbit</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>

                        {/* By sex */}
                        <Select items={sexItems} value={sex} onValueChange={(value) => setSex(value ?? "all")}>
                            <SelectTrigger className="w-full bg-card sm:w-32">
                                <SelectValue placeholder="Sex" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All</SelectItem>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    {/* Add patient */}
                    <PatientForm/>
                </div>
            </div>

            {patients.length === 0 ? (
                <PatientEmptyState/>
            ) : filteredPatients.length === 0 ? (
                <div className="py-12 text-center">
                    <p className="text-muted-foreground">No patients match these filters.</p>
                    <button type="button" onClick={clearFilters} className="mt-2 text-sm underline">
                        Clear filters
                    </button>
                </div>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredPatients.map((patient) => (
                        <PatientCard key={patient.id} patient={patient}/>
                    ))}
                </div>
            )}
        </>
    )
}