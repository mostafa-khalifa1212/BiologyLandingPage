import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | A2 Biology - Mostafa Khalifa",
  description: "Privacy policy for the A2 Biology landing page and free notes registration.",
};

export default function PrivacyPage() {
  return (
    <main className="wrap legal">
      <Link href="/" className="pill">Back home</Link>
      <h1>Privacy policy</h1>
      <h2>Information we collect</h2>
      <p>We collect the details you type into the forms on this website. For free notes, that is your name, email address and phone number. For the full course, it is also the student’s school, grade, course choices and a parent’s phone number.</p>
      <h2>How we use your information</h2>
      <p>We use your information to deliver free notes, communicate course updates, and improve our services. Your data is stored securely in Google Sheets and is not sold to third parties.</p>
      <h2>Contact</h2>
      <p>For privacy-related questions, contact <a href="mailto:mostafakhalifaa1212@gmail.com">mostafakhalifaa1212@gmail.com</a>.</p>
    </main>
  );
}
