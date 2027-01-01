// Import libraries
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { DraftPatient, Patient } from "./types";
import { v4 as uuidv4 } from "uuid";

// Define type 
type PatientState = {
    patients: Patient[];
    activeId: Patient['id'];
    isFormOpen: boolean;
    openCreateForm: () => void;
    openEditForm: (id: Patient['id']) => void;
    closeForm: () => void;
    addPatient: (data: DraftPatient) => void;
    updatePatient: (data: DraftPatient) => void;
    deletePatient: (id: string) => void;
}

const createPatient = (patient: DraftPatient) : Patient => {
    return { ...patient, id: uuidv4(), createdAt: new Date()}
}

// Create the store using patient as array
export const usePatientStore = create<PatientState>()(persist((set) => ({
    patients: [],
    activeId: '',
    isFormOpen: false,
    openCreateForm: () => set({ activeId: '', isFormOpen: true }),
    openEditForm: (id) => set({ activeId: id, isFormOpen: true }),
    closeForm: () => set({ isFormOpen: false}),
    addPatient: (data) => {
        const newPatient = createPatient(data);
        set((state) => ({
            patients: [...state.patients, newPatient]
        }));
    },
    updatePatient: (data) => {
        set((state) => ({
            patients: state.patients.map(patient => patient.id === state.activeId ? { ...patient, ...data } : patient)
        }));
    },
    deletePatient: (id) => {
        set((state) => ({
            patients: state.patients.filter((patient) => patient.id !== id)
        }));
    },
}), {
    name: "vetia-patient-store",
    storage: createJSONStorage(() => localStorage),
}));