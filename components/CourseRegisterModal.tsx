"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import Doodle from "@/components/Doodle";
import ModalShell, { Choices, Field } from "@/components/ModalShell";

type CourseRegisterContextValue = {
  openCourseRegister: () => void;
  closeCourseRegister: () => void;
  isOpen: boolean;
};

const CourseRegisterContext = createContext<CourseRegisterContextValue | null>(
  null
);

export function useCourseRegisterModal(): CourseRegisterContextValue {
  const context = useContext(CourseRegisterContext);
  if (!context) {
    throw new Error(
      "useCourseRegisterModal must be used within CourseRegisterProvider"
    );
  }
  return context;
}

type CourseRegisterProviderProps = {
  children: ReactNode;
};

export function CourseRegisterProvider({ children }: CourseRegisterProviderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const openCourseRegister = useCallback(() => setIsOpen(true), []);
  const closeCourseRegister = useCallback(() => setIsOpen(false), []);

  return (
    <CourseRegisterContext.Provider
      value={{ openCourseRegister, closeCourseRegister, isOpen }}
    >
      {children}
      <CourseRegisterModal isOpen={isOpen} onClose={closeCourseRegister} />
    </CourseRegisterContext.Provider>
  );
}

type CourseRegisterModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

type FormState = "idle" | "submitting" | "success" | "error";

const COURSE_OPTIONS = ["AS Biology Cambridge", "A2 Biology Cambridge"] as const;
const SESSION_OPTIONS = ["June 2027"] as const;
const GRADE_OPTIONS = ["11", "12"] as const;
const RETAKE_OPTIONS = ["No, First time", "Yes, retake💔"] as const;
const PREFERENCE_OPTIONS = ["Online", "On Ground"] as const;

function CourseRegisterModal({ isOpen, onClose }: CourseRegisterModalProps) {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [courses, setCourses] = useState<string[]>([]);
  const [session, setSession] = useState<string>(SESSION_OPTIONS[0]);
  const [grade, setGrade] = useState("");
  const [retake, setRetake] = useState("");
  const [preference, setPreference] = useState("");

  const resetForm = () => {
    setFormState("idle");
    setErrorMessage("");
    setConsent(false);
    setCourses([]);
    setSession(SESSION_OPTIONS[0]);
    setGrade("");
    setRetake("");
    setPreference("");
  };

  const handleClose = () => {
    onClose();
    setTimeout(resetForm, 300);
  };

  const toggleCourse = (course: string) => {
    setCourses((prev) =>
      prev.includes(course)
        ? prev.filter((item) => item !== course)
        : [...prev, course]
    );
  };

  const isFormValid =
    consent &&
    courses.length > 0 &&
    session &&
    grade &&
    retake &&
    preference;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isFormValid) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      course: courses,
      session,
      studentFullName: String(formData.get("studentFullName") ?? "").trim(),
      studentPhoneNumber: String(formData.get("studentPhoneNumber") ?? "").trim(),
      studentEmail: String(formData.get("studentEmail") ?? "").trim(),
      parentPhoneNumber: String(formData.get("parentPhoneNumber") ?? "").trim(),
      school: String(formData.get("school") ?? "").trim(),
      preference,
      grade,
      retake,
    };

    setFormState("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/register-course", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data: { message?: string } = await response.json();

      if (!response.ok) {
        throw new Error(data.message ?? `Server error: ${response.status}`);
      }

      setFormState("success");
    } catch (error) {
      setFormState("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "An error occurred. Please try again."
      );
    }
  };

  const opts = (list: readonly string[]) => list.map((value) => ({ value }));

  return (
    <ModalShell isOpen={isOpen} onClose={handleClose} titleId="course-register-modal-title">
      {formState === "success" ? (
        <div className="done">
          <Doodle name="star" size={70} />
          <h2 id="course-register-modal-title">You’re in.</h2>
          <p>We’ll be in touch shortly with next steps.</p>
          <button type="button" className="big" onClick={handleClose}>Done</button>
        </div>
      ) : (
        <>
          <h2 id="course-register-modal-title">Register for the full course</h2>
          <form onSubmit={handleSubmit} className="form">
            <Choices legend="Course" type="checkbox" name="course" options={opts(COURSE_OPTIONS)} isOn={(v) => courses.includes(v)} onPick={toggleCourse} />
            <Choices legend="Where" name="preference" options={opts(PREFERENCE_OPTIONS)} isOn={(v) => preference === v} onPick={setPreference} />
            <Choices legend="Session" name="session" options={opts(SESSION_OPTIONS)} isOn={(v) => session === v} onPick={setSession} />
            <Choices legend="Grade" name="grade" options={GRADE_OPTIONS.map((value) => ({ value, label: `Grade ${value}` }))} isOn={(v) => grade === v} onPick={setGrade} />
            <Choices legend="Retake?" name="retake" options={opts(RETAKE_OPTIONS)} isOn={(v) => retake === v} onPick={setRetake} />
            <div className="two">
              <Field id="studentFullName" name="studentFullName" label="Student’s full name" autoComplete="name" />
              <Field id="school" name="school" label="School" />
              <Field id="studentPhoneNumber" name="studentPhoneNumber" type="tel" label="Student’s phone" placeholder="+20" autoComplete="tel" />
              <Field id="parentPhoneNumber" name="parentPhoneNumber" type="tel" label="Parent’s phone" placeholder="+20" />
            </div>
            <Field id="studentEmail" name="studentEmail" type="email" label="Student’s email" autoComplete="email" />
            <label className="agree">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>I agree to be contacted about course details, schedules, and updates.</span>
            </label>
            {formState === "error" && <p className="err" role="alert">{errorMessage}</p>}
            <button type="submit" className="big" disabled={!isFormValid || formState === "submitting"}>{formState === "submitting" ? "Sending…" : "Send registration"}</button>
          </form>
        </>
      )}
    </ModalShell>
  );
}

export default CourseRegisterModal;
