import { FileText } from "lucide-react";
import { LegalPage, SupportEmail } from "~/components/legal-page";

export const metadata = {
  title: "Terms of Use | UniteFencers",
  description: "Account rules, host registration and service hours for fencers and families using UniteFencers.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" icon={FileText}>
      <section>
        <h2>What you’re agreeing to</h2>
        <p>
          By creating an account, you agree to these terms. UniteFencers is
          free to use. We help fencers and families find local volunteer
          opportunities near tournaments, plan trips and keep a record of
          service hours.
        </p>
      </section>

      <section>
        <h2>How do you reserve a spot?</h2>
        <p>
          Follow the sign-up link and complete registration with the host.
          Saving a listing to your trip only adds it to your planner.
          The host decides who can participate and confirms your spot.
        </p>
        <p>
          Listings and schedules can change. Check the date, address,
          availability and requirements directly with the host before you
          travel. Each organization runs its own activity and sets its own
          rules.
        </p>
      </section>

      <section>
        <h2>Before you volunteer</h2>
        <p>
          If you’re under 18, make a plan with a parent or guardian for
          transportation, supervision and getting home. Check the host’s age
          limits and ask whether an adult needs to come along or sign a
          waiver. Permission to use UniteFencers does not replace any of
          those steps.
        </p>
        <p>
          UniteFencers doesn’t supervise shifts or arrange rides. You and
          your family decide whether an activity is right for you.
        </p>
      </section>

      <section>
        <h2>How do service hours work?</h2>
        <p>
          Log only the time you actually volunteered. Ask the host to
          verify your hours and keep any paperwork your school requires.
          Your UniteFencers log is a personal record. Your school or program
          decides which hours count.
        </p>
      </section>

      <section>
        <h2>Looking after your account</h2>
        <p>
          Use accurate information, keep your password private and sign out
          on shared devices. Use your own account. Don’t post someone else’s
          personal information, impersonate another person, harass others,
          interfere with the site or try to access anyone else’s records.
        </p>
        <p>
          We may restrict or close an account to address misuse, protect
          users or respond to a violation of these terms. Contact us if you
          think someone has accessed your account or if you believe we made
          a mistake.
        </p>
      </section>

      <section>
        <h2>Questions or changes</h2>
        <p>
          We’ll post changes to these terms here and update the date above.
          To ask a question, report an outdated listing or request account
          closure, email <SupportEmail />.
        </p>
      </section>
    </LegalPage>
  );
}
