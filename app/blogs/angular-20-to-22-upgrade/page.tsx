import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("angular-20-to-22-upgrade");

export const metadata = getPostMetadata(post);

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed";

const CHANGELOG = "https://github.com/angular/angular/blob/22.0.x/CHANGELOG.md";

const supportTable = [
  ["Angular 20 and older", "Not supported"],
  ["Angular 21", "Long-term support until June 2027"],
  ["Angular 22", "Active until June 2027, then long-term support until June 2028"],
];

const versionTable = [
  ["Angular 21", "20.19, 22.12 or 24.0", "5.9"],
  ["Angular 22", "22.22.3, 24.15 or 26.0", "6.0"],
];

const faqs = [
  {
    question: "Is Angular 20 still supported?",
    answer:
      "No. The Angular team lists versions 2 to 20 as no longer supported. Angular 21 and 22 are the supported versions.",
  },
  {
    question: "Can I upgrade from Angular 20 straight to 22?",
    answer:
      "No. Angular says to update one major version at a time, so go from 20 to 21, test, and then go from 21 to 22.",
  },
  {
    question: "Should I stop at Angular 21?",
    answer:
      "Only if something blocks you, such as a library that does not support 22 yet. Angular 21 has support until June 2027, and Angular 22 has it until June 2028.",
  },
  {
    question: "Do I have to make my app zoneless?",
    answer:
      "No. Since version 21, zone.js change detection is no longer the default, but you can keep it with provideZoneChangeDetection. The update adds it for you.",
  },
];

export default function AngularUpgradePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Need help with an Angular upgrade?"
      ctaText="We upgrade Angular apps one version at a time and test after each step, including apps that are several versions behind."
      ctaButton="Discuss your upgrade"
      service={{
        href: "/services/angular-consultant",
        label: "Angular consulting",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Angular 20 is no longer supported. Move to 22 in two steps: 20 to 21, then 21 to 22. Before the second step you need Node.js 22.22.3 or later and TypeScript 6. Check screens that stop refreshing first, because components now use OnPush by default.
      </p>

      <H2>Which Angular versions are supported</H2>
      <p>
        From Angular&apos;s <a href="https://angular.dev/reference/releases" className={linkClass}>release page</a>, in December 2026:
      </p>
      <DataTable
        label="Angular version support in December 2026"
        headers={["Version", "Support"]}
        rows={supportTable}
      />
      <p>
        An unsupported app keeps running, but new security fixes are made for the supported versions. We suggest going all the way to 22, since it gives you an extra year over 21.
      </p>

      <H2>Before you start</H2>
      <p>
        Check Node.js and TypeScript against Angular&apos;s <a href="https://angular.dev/reference/versions" className={linkClass}>compatibility table</a>. These are the lowest versions that work:
      </p>
      <DataTable
        label="Lowest Node.js and TypeScript versions for Angular 21 and 22"
        headers={["Version", "Node.js", "TypeScript"]}
        rows={versionTable}
      />
      <ul>
        <li>Node.js 20 does not work with Angular 22. Update your build server and hosting too, not only your laptop.</li>
        <li>List your Angular libraries, such as a component kit, grid or state library, and check that each one has a version for 22. This often decides your date.</li>
        <li>Make sure the tests pass today. If you have few tests, write down the main screens to check by hand.</li>
        <li>Work on a separate branch with everything committed.</li>
      </ul>

      <H2>Step 1: upgrade from 20 to 21</H2>
      <pre tabIndex={0} aria-label="Command to update to Angular 21" className={codeClass}>
        <code>{`ng update @angular/cli@^21 @angular/core@^21`}</code>
      </pre>
      <p>
        The command also runs migrations that change your code. Read the changes before you commit them. In the <a href={CHANGELOG} className={linkClass}>Angular changelog</a>, these are the ones most likely to affect a business app:
      </p>
      <ul>
        <li><strong>Change detection:</strong> zone.js is no longer set up by default. A migration adds <code className="[overflow-wrap:anywhere]">provideZoneChangeDetection</code>, so check that it is there.</li>
        <li><strong>Server rendering:</strong> <code className="[overflow-wrap:anywhere]">bootstrapApplication</code> on the server now needs a context. A migration updates <code className="[overflow-wrap:anywhere]">main.server.ts</code>.</li>
        <li><strong>Host bindings:</strong> the compiler now checks their types, so old mistakes can show up as build errors.</li>
        <li><strong>Router tests:</strong> navigation can take slightly longer to finish. Tests that depend on exact timing may fail.</li>
        <li><strong>AngularJS hybrids:</strong> <code className="[overflow-wrap:anywhere]">UpgradeAdapter</code> is gone. Use <code className="[overflow-wrap:anywhere]">upgrade/static</code>.</li>
      </ul>
      <p>
        Build, run the tests, check the main screens and commit. If you can, release this version before you go on. Problems are easier to trace when only one version has changed.
      </p>

      <H2>Step 2: upgrade from 21 to 22</H2>
      <p>Update Node.js first, then run:</p>
      <pre tabIndex={0} aria-label="Command to update to Angular 22" className={codeClass}>
        <code>{`ng update @angular/cli@^22 @angular/core@^22`}</code>
      </pre>
      <p>This step has more to check:</p>
      <ul>
        <li><strong>OnPush is the default.</strong> A component with no <code className="[overflow-wrap:anywhere]">changeDetection</code> setting now uses OnPush.</li>
        <li><strong>HttpClient uses fetch.</strong> If you show upload progress, keep the old backend with <code className="[overflow-wrap:anywhere]">provideHttpClient(withXhr())</code>.</li>
        <li><strong>Route parameters:</strong> child routes now inherit parameters and data from their parents by default. Check pages that read an ID from the URL.</li>
        <li><strong>Removed code:</strong> <code className="[overflow-wrap:anywhere]">ComponentFactoryResolver</code>, <code className="[overflow-wrap:anywhere]">createNgModuleRef</code>, <code className="[overflow-wrap:anywhere]">provideRoutes</code> and the Hammer.js integration.</li>
        <li><strong>Forms:</strong> <code>min</code> and <code>max</code> no longer accept text values.</li>
        <li><strong>Server rendering:</strong> a request with an unknown host now gets a 400 error. Add your domains to <code className="[overflow-wrap:anywhere]">allowedHosts</code> before you release.</li>
      </ul>

      <H2>Why a screen stops updating after the upgrade</H2>
      <p>
        With OnPush, Angular does not check a component on every event. It checks when an input changes, when an event fires in that component or one inside it, or when a signal or async pipe used in the template changes. Code that edits an object in place can leave the old value on the screen.
      </p>
      <p>
        The update adds a setting to existing components where it applies, to keep the old behavior:
      </p>
      <pre tabIndex={0} aria-label="Component that keeps the old change detection" className={codeClass}>
        <code>{`@Component({
  selector: 'app-orders',
  templateUrl: './orders.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})`}</code>
      </pre>
      <p>
        Leave it there during the upgrade. New components that you write or copy in will not have it, so tell your team. Later, move one screen at a time to OnPush and signals.
      </p>

      <H2>What to test before you release</H2>
      <ul>
        <li>Lists and totals that change without a page reload</li>
        <li>File uploads, with the progress bar</li>
        <li>Pages that read an ID from the URL, opened directly and through a link</li>
        <li>Forms with minimum and maximum values</li>
        <li>Swipe and other touch actions, if you used Hammer.js</li>
        <li>The production build on the real server, not only on your laptop</li>
      </ul>

      <p>
        Still running Karma? Plan that as its own step with our <Link href="/blogs/angular-karma-to-vitest-migration" className={linkClass}>Karma to Vitest migration guide</Link>.
      </p>

      <H2>If you are further behind</H2>
      <p>
        The same rule applies from any version: one major version at a time, with a test after each. An app on AngularJS (1.x) is different. That is a migration, not an update. See <Link href="/services/angular-consultant" className={linkClass}>how we handle Angular upgrades and AngularJS migrations</Link>.
      </p>
    </ArticleLayout>
  );
}
