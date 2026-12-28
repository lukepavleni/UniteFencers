import { ShieldCheck } from "lucide-react";
import { LegalPage, SupportEmail } from "~/components/legal-page";

export const metadata = {
  title: "Privacy Policy | UniteFencers",
  description: "How UniteFencers handles account, trip and volunteer information, and how families can request changes or deletion.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" icon={ShieldCheck}>
      <section>
        <h2>What happens when you browse?</h2>
        <p>
          You can explore listings without giving us your name or email.
          Vercel hosts UniteFencers. To deliver pages, fix errors and prevent
          abuse, our providers may log your IP address, browser type, the
          pages you request and when you visit.
        </p>
      </section>

      <section>
        <h2>What do you share when you sign up?</h2>
        <p>
          We ask for an age range to check account eligibility. Teens confirm
          they have permission from a parent or guardian. We rely on that
          answer and don’t independently verify permission.
        </p>
        <p>
          With email sign-up, Supabase Auth uses your email and password to
          create and protect your account. It stores a one-way hash of the
          password. With Google sign-in, Google can share your email, account
          ID and basic profile details such as your name and picture.
          UniteFencers doesn’t receive your Google password.
        </p>
        <p>
          We save your name and whether you’re a minor or an adult. For
          minors, we also ask for a date of birth to check eligibility and
          display your age on your profile.
        </p>
      </section>

      <section>
        <h2>Who can see your plans?</h2>
        <p>
          We use your tournament, city, venue, travel dates, availability and
          fencing schedule to help you plan around competitions. We save the
          opportunities you add, their status and the service hours you log
          so you can track them across visits.
        </p>
        <p>
          Your profile and itinerary aren’t public listings. The site
          administrator can see account emails, trip details and volunteer
          plans, including their status, and can send account messages.
          We store those messages and use emails you send us to respond to
          questions or help with your account.
        </p>
      </section>

      <section>
        <h2>Which services handle your information?</h2>
        <p>
          We use Supabase for sign-in and data storage, Vercel for hosting,
          and Google for optional sign-in and our support inbox. These
          providers process information to run those services. We may also
          share information when required by law or to address a safety issue.
        </p>
        <p>
          A volunteer sign-up link takes you to the host or its registration
          service. Their privacy policy covers information you enter there.
          Contact the host about changing or deleting a registration.
        </p>
      </section>

      <section>
        <h2>What stays in your browser?</h2>
        <p>
          We use cookies to manage sign-in and return you to a listing after
          email confirmation. If you select “Under 13,” a session cookie keeps
          this browser in browse-only mode for new registrations. Your
          browser may also remember your theme. Google may use cookies when
          you use its sign-in option. Clearing site data can sign you out
          and reset your preferences.
        </p>
      </section>

      <section>
        <h2>How long do we keep your information?</h2>
        <p>
          Saved trips, schedules and hours stay in your account so you can
          revisit them. Deleting a trip removes it from your planner. Signing
          out or clearing cookies leaves your account in place.
        </p>
        <p>
          You can request account deletion at any time. Some records may
          remain temporarily in backups or security logs, or longer if
          required by law.
        </p>
      </section>

      <section>
        <h2>How can you or a parent make a request?</h2>
        <p>
          Edit your profile or trips while signed in. To request a copy,
          correction or deletion of your information, email <SupportEmail />.
          We may need to confirm your identity or your authority to act for
          a child before we share or change records. Never send a password.
        </p>
        <p>
          If you think a child under 13 has shared personal information
          with us, please contact us so we can look into it and remove it.
          Include only what we need to locate the account.
        </p>
        <p>
          We’ll post any changes to this policy here and update the date
          at the top.
        </p>
      </section>
    </LegalPage>
  );
}
