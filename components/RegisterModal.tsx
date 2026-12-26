"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Doodle from "@/components/Doodle";
import ModalShell, { Choices, Field } from "@/components/ModalShell";

export type NotesSubject = "a2" | "as" | "both";

type RegisterContextValue = {
  openRegister: (defaultSubject?: NotesSubject | React.MouseEvent) => void;
  closeRegister: () => void;
  isOpen: boolean;
};

const RegisterContext = createContext<RegisterContextValue | null>(null);

export function useRegisterModal(): RegisterContextValue {
  const context = useContext(RegisterContext);
  if (!context) {
    throw new Error("useRegisterModal must be used within RegisterProvider");
  }
  return context;
}

type RegisterProviderProps = {
  children: ReactNode;
};

export function RegisterProvider({ children }: RegisterProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialSubject, setInitialSubject] = useState<NotesSubject>("a2");

  const openRegister = useCallback(
    (defaultSubject?: NotesSubject | React.MouseEvent) => {
      if (
        defaultSubject === "as" ||
        defaultSubject === "a2" ||
        defaultSubject === "both"
      ) {
        setInitialSubject(defaultSubject);
      } else {
        setInitialSubject("a2");
      }
      setIsOpen(true);
    },
    []
  );
  const closeRegister = useCallback(() => setIsOpen(false), []);

  return (
    <RegisterContext.Provider value={{ openRegister, closeRegister, isOpen }}>
      {children}
      <RegisterModal
        isOpen={isOpen}
        onClose={closeRegister}
        initialSubject={initialSubject}
      />
    </RegisterContext.Provider>
  );
}

type RegisterModalProps = {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: NotesSubject;
};

type FormState = "idle" | "submitting" | "success" | "error";

const A2_NOTES_PDF = "/assets/Ch1 Respiration&Energy FREENOTES.pdf";
const AS_NOTES_PDF = "/assets/Ch1 Cell Structure FREENOTES.pdf";

function RegisterModal({
  isOpen,
  onClose,
  initialSubject = "a2",
}: RegisterModalProps) {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [selectedNotes, setSelectedNotes] = useState<NotesSubject>(initialSubject);

  useEffect(() => {
    if (isOpen) {
      setSelectedNotes(initialSubject);
    }
  }, [isOpen, initialSubject]);

  const resetForm = () => {
    setFormState("idle");
    setErrorMessage("");
    setConsent(false);
  };

  const handleClose = () => {
    onClose();
    setTimeout(resetForm, 300);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();

    if (!name || !email || !phone || !consent) return;

    setFormState("submitting");
    setErrorMessage("");

    try {
      const notesLabel =
        selectedNotes === "both"
          ? "Both AS & A2 Notes"
          : selectedNotes === "as"
          ? "AS Biology (Ch01 Cell Structure)"
          : "A2 Biology (Ch12 Respiration & Energy)";

      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          notesChoice: notesLabel,
        }),
      });

      const data: { message?: string } = await response.json();

      if (!response.ok) {
        throw new Error(data.message ?? `Server error: ${response.status}`);
      }

      setFormState("success");

      const triggerDownload = (fileUrl: string, fileName: string) => {
        const link = document.createElement("a");
        link.href = fileUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };

      if (selectedNotes === "a2" || selectedNotes === "both") {
        triggerDownload(A2_NOTES_PDF, "Ch1 Respiration&Energy FREENOTES.pdf");
      }

      if (selectedNotes === "as" || selectedNotes === "both") {
        setTimeout(
          () => {
            triggerDownload(AS_NOTES_PDF, "Ch1 Cell Structure FREENOTES.pdf");
          },
          selectedNotes === "both" ? 400 : 0
        );
      }
    } catch (error) {
      setFormState("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "An error occurred. Please try again."
      );
    }
  };

  const isFormValid = consent;

  return (
    <ModalShell isOpen={isOpen} onClose={handleClose} titleId="register-modal-title">
      {formState === "success" ? (
        <div className="done">
          <Doodle name="star" size={70} />
          <h2 id="register-modal-title">They’re yours.</h2>
          <p>The download should start by itself. If it doesn’t, tap below.</p>
          <div className="ctas">
            {selectedNotes !== "a2" && <a className="pill" href={AS_NOTES_PDF} download="Ch1 Cell Structure FREENOTES.pdf">Cell structure (AS)</a>}
            {selectedNotes !== "as" && <a className="pill" href={A2_NOTES_PDF} download="Ch1 Respiration&Energy FREENOTES.pdf">Respiration and energy (A2)</a>}
          </div>
          <button type="button" className="big" onClick={handleClose}>Done</button>
        </div>
      ) : (
        <>
          <h2 id="register-modal-title">Get a free chapter</h2>
          <form onSubmit={handleSubmit} className="form">
            <Choices legend="Which one?" name="notesChoice"
              options={[
                { value: "as", label: "AS: Cell structure" },
                { value: "a2", label: "A2: Respiration and energy" },
                { value: "both", label: "Both" },
              ]}
              isOn={(v) => selectedNotes === v} onPick={(v) => setSelectedNotes(v as NotesSubject)} />
            <Field id="register-name" name="name" label="Full name" autoComplete="name" />
            <div className="two">
              <Field id="register-email" name="email" type="email" label="Email" autoComplete="email" />
              <Field id="register-phone" name="phone" type="tel" label="Phone" placeholder="+20" autoComplete="tel" />
            </div>
            <label className="agree">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>I agree to be contacted about free notes and course updates.</span>
            </label>
            {formState === "error" && <p className="err" role="alert">{errorMessage}</p>}
            <button type="submit" className="big" disabled={!isFormValid || formState === "submitting"}>{formState === "submitting" ? "Sending…" : "Get my free notes"}</button>
          </form>
        </>
      )}
    </ModalShell>
  );
}

export default RegisterModal;
