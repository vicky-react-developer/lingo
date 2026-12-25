import { useEffect, useState } from "react";
import { X, LockKeyhole, Save } from "lucide-react";
import {
    useGetStudentTaskAccessQuery,
    useUpdateStudentTaskAccessMutation,
} from "../../state/api/adminApi/students.api";

interface Part {
    id: number;
    title: string;
    sortOrder: number;
    isEnabled: boolean;
}

interface ManageStudentTasksProps {
    studentId: number;
    studentName: string;
    onClose: () => void;
}

export default function ManageStudentTasks({
    studentId,
    studentName,
    onClose,
}: ManageStudentTasksProps) {
    const { data, isLoading, isError } = useGetStudentTaskAccessQuery(studentId);

    const [updateAccess, { isLoading: isSaving }] =
        useUpdateStudentTaskAccessMutation();

    const [selectedParts, setSelectedParts] = useState<number[]>([]);

    const parts: Part[] = data?.data ?? [];

    useEffect(() => {
        if (data?.data) {
            setSelectedParts(
                data.data
                    .filter((part: Part) => part.isEnabled)
                    .map((part: Part) => part.id)
            );
        }
    }, [data]);

    const handleToggle = (partId: number) => {
        setSelectedParts(current =>
            current.includes(partId)
                ? current.filter(id => id !== partId)
                : [...current, partId]
        );
    };

    const handleSave = async () => {
        try {
            await updateAccess({
                studentId,
                enabledPartIds: selectedParts,
            }).unwrap();

            onClose();
        } catch (error) {
            console.error("Failed to update student task access:", error);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4">
                    <div>
                        <h2 className="text-lg font-semibold text-stone-900">
                            Manage Tasks
                        </h2>
                        <p className="mt-1 text-sm text-stone-500">
                            Manage Part access for {studentName}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="max-h-[60vh] overflow-y-auto p-6">
                    <div className="mb-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                        Enabling a Part gives the student access to all four
                        task types inside that Part.
                    </div>

                    {isLoading ? (
                        <div className="py-10 text-center text-sm text-stone-500">
                            Loading Parts...
                        </div>
                    ) : isError ? (
                        <div className="py-10 text-center text-sm text-red-500">
                            Failed to load Parts. Please try again.
                        </div>
                    ) : parts.length === 0 ? (
                        <div className="py-10 text-center text-sm text-stone-500">
                            No Parts available.
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            {parts.map(part => {
                                const enabled = selectedParts.includes(part.id);

                                return (
                                    <label
                                        key={part.id}
                                        className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition ${
                                            enabled
                                                ? "border-blue-200 bg-blue-50/50"
                                                : "border-stone-200 bg-white hover:bg-stone-50"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                                                    enabled
                                                        ? "bg-blue-100 text-blue-600"
                                                        : "bg-stone-100 text-stone-400"
                                                }`}
                                            >
                                                <LockKeyhole size={18} />
                                            </div>

                                            <div>
                                                <p className="font-medium text-stone-800">
                                                    {part.title}
                                                </p>
                                                <p className="text-xs text-stone-500">
                                                    {enabled
                                                        ? "Access enabled"
                                                        : "Access disabled"}
                                                </p>
                                            </div>
                                        </div>

                                        <input
                                            type="checkbox"
                                            checked={enabled}
                                            onChange={() => handleToggle(part.id)}
                                            className="h-5 w-5 cursor-pointer rounded border-stone-300 text-blue-600 focus:ring-blue-500"
                                        />
                                    </label>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between border-t border-stone-100 px-6 py-4">
                    <p className="text-sm text-stone-500">
                        {selectedParts.length} of {parts.length} Parts enabled
                    </p>

                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg border border-stone-200 px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={isLoading || isError || isSaving}
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Save size={16} />
                            {isSaving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}