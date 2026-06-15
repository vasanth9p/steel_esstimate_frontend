"use client";

import { FileUp, FolderPlus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useProjectStore } from "@/contexts/ProjectStoreContext";
import type { BlankProjectForm } from "@/types/project";
import { BlankProjectTab } from "./BlankProjectTab";
import { UploadFileTab } from "./UploadFileTab";

type ModalTab = "upload" | "blank";

const DEFAULT_BLANK_FORM: BlankProjectForm = {
  paperSize: "ARCH D",
  scale: `1/4" = 1'-0"`,
  pages: 1,
  name: "",
  projectNumber: "",
  status: "In Progress",
  designStandard: "AISC (United States)",
  unitSystem: "Imperial",
  location: "",
  analyticsOptIn: false,
};

interface AddProjectModalProps {
  open: boolean;
  onClose: () => void;
}

export function AddProjectModal({ open, onClose }: AddProjectModalProps) {
  const { createFromUpload, createFromBlank } = useProjectStore();
  const [activeTab, setActiveTab] = useState<ModalTab>("upload");
  const [blankForm, setBlankForm] =
    useState<BlankProjectForm>(DEFAULT_BLANK_FORM);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const tabs: { id: ModalTab; label: string; icon: typeof FileUp }[] = [
    { id: "upload", label: "Upload File", icon: FileUp },
    { id: "blank", label: "Blank Project", icon: FolderPlus },
  ];

  const handleCreate = async () => {
    setError(null);
    setSubmitting(true);
    try {
      if (activeTab === "upload") {
        if (!uploadFile) {
          setError("Select a PDF file to upload.");
          return;
        }
        await createFromUpload({ file: uploadFile });
      } else {
        if (!blankForm.name.trim()) {
          setError("Enter a project name.");
          return;
        }
        await createFromBlank(blankForm);
      }
      onClose();
      setUploadFile(null);
      setBlankForm(DEFAULT_BLANK_FORM);
    } catch {
      setError("Could not create project. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-project-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-steel-950/50 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close modal"
      />

      <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-steel-200 px-6 py-4">
          <h2 id="add-project-title" className="text-lg font-semibold text-steel-900">
            Add project
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-steel-400 transition-colors hover:bg-steel-100 hover:text-steel-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex border-b border-steel-200 px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "border-accent text-accent"
                  : "border-transparent text-steel-500 hover:text-steel-700"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          {activeTab === "upload" ? (
            <UploadFileTab file={uploadFile} onFileChange={setUploadFile} />
          ) : (
            <BlankProjectTab
              form={blankForm}
              onChange={(updates) =>
                setBlankForm((prev) => ({ ...prev, ...updates }))
              }
            />
          )}
          {error && (
            <p className="mt-3 text-sm text-red-600" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-3 border-t border-steel-200 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-steel-600 transition-colors hover:bg-steel-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleCreate}
            disabled={submitting}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
          >
            {submitting
              ? "Creating…"
              : activeTab === "upload"
                ? "Upload & Create"
                : "Create Project"}
          </button>
        </div>
      </div>
    </div>
  );
}
