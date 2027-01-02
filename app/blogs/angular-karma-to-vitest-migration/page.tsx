import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("angular-karma-to-vitest-migration");

export const metadata = getPostMetadata(post);

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed";

const breakClass = "[overflow-wrap:anywhere]";

const GUIDE = "https://angular.dev/guide/testing/migrating-to-vitest";
const SCHEMATIC =
  "https://github.com/angular/angular-cli/tree/22.3.x/packages/schematics/angular/refactor/jasmine-vitest";

const optionTable = [
  ["Which tests run", "include and exclude", "Defaults to *.spec.ts and *.test.ts files"],
  ["Global setup code", "setupFiles", "Files that run before the tests"],
  ["Providers every test needs", "providersFile", "A file that default-exports a providers array"],
  ["Real browser", "browsers", "Needs a Vitest browser provider package"],
  ["Coverage minimums", "coverageThresholds", "Replaces the check block in karma.conf.js"],
  ["Reporters", "reporters", "Karma reporters do not carry over"],
];

const faqs = [
  {
    question: "Is Karma removed from Angular?",
    answer:
      "No. Angular's testing docs say Karma is still supported. Vitest is the default runner for new projects.",
  },
  {
    question: "Is the Karma to Vitest migration stable?",
    answer:
      "Angular describes migrating an existing project as experimental, and the Jasmine refactoring schematic as experimental too. Do it on a branch and review the changes.",
  },
  {
    question: "Do I need the new application builder first?",
    answer:
      "Yes. Angular says the migration requires the application build system. Projects still on the webpack browser builder should move to it first.",
  },
  {
    question: "Do Vitest tests in Angular run in a real browser?",
    answer:
      "Not by default. They run in Node.js with jsdom, or happy-dom if you install it. You can add a Vitest browser provider to run them in a real browser.",
  },
  {
    question: "Can I keep using fakeAsync?",
    answer:
      "Yes, if you add zone.js/plugins/vitest-patch to the test polyfills. Angular no longer recommends fakeAsync and suggests async tests and Vitest fake timers.",
  },
];

export default function AngularKarmaToVitestPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Need help moving your Angular tests to Vitest?"
      ctaText="We can move your test setup to Vitest, fix the specs that fail and leave your team with a CI run they can trust."
      ctaButton="Discuss your test migration"
      service={{
        href: "/services/angular-migration-modernization",
        label: "Angular migration and modernization",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> move to the application builder first. Then install Vitest and jsdom, switch the test builder to <code className={breakClass}>@angular/build:unit-test</code>, and run Angular&apos;s <code className={breakClass}>refactor-jasmine-vitest</code> schematic on your specs. Review every change. Angular still calls this migration experimental, and it still supports Karma.
      </p>

      <H2>Do you have to leave Karma now?</H2>
      <p>
        No. Angular&apos;s <a href="https://angular.dev/guide/testing" className={linkClass}>testing guide</a> says Vitest is the default for new projects and <a href="https://angular.dev/guide/testing/karma" className={linkClass}>Karma is still supported</a>. You can upgrade Angular and change the test runner as two separate pieces of work. We suggest that order: upgrade, release, then move the tests. A failing spec then has one likely cause.
      </p>
      <p>
        If you are still on an older version, start with our <Link href="/blogs/angular-20-to-22-upgrade" className={linkClass}>Angular 20 to 22 upgrade steps</Link>.
      </p>

      <Diagram
        name="angular-karma-to-vitest"
        alt="Karma to Vitest checks. If the project uses the webpack browser builder, move to the application builder first. If the test target has its own styles, assets or polyfills, move them to a build configuration. If specs use Jasmine, run the refactor schematic and review it. If tests need real layout or browser APIs, add a Vitest browser provider. If CI does not set the CI variable, turn watch mode off in the test command."
        caption="What to check before and during the move."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>Check the build system first</H2>
      <p>
        The <a href={GUIDE} className={linkClass}>migration guide</a> requires the application build system. Look at <code>angular.json</code>. If your build target uses the <code>browser</code> builder, run the <a href="https://angular.dev/tools/cli/build-system-migration" className={linkClass}>build system migration</a>:
      </p>
      <pre tabIndex={0} aria-label="Command to migrate to the application builder" className={codeClass}>
        <code>{`ng update @angular/cli --name use-application-builder`}</code>
      </pre>
      <p>
        Build and check the app before you touch any test. This change affects your production output, so treat it as its own release.
      </p>

      <H2>Switch the test runner</H2>
      <p>Install Vitest and a DOM library:</p>
      <pre tabIndex={0} aria-label="Command to install Vitest and jsdom" className={codeClass}>
        <code>{`npm install --save-dev vitest jsdom`}</code>
      </pre>
      <p>
        Then change the <code>test</code> target in <code>angular.json</code>:
      </p>
      <pre tabIndex={0} aria-label="Test target using the unit test builder" className={codeClass}>
        <code>{`"test": {
  "builder": "@angular/build:unit-test"
}`}</code>
      </pre>
      <p>
        The builder uses <code>tsconfig.spec.json</code> and your <code>development</code> build configuration by default. The Karma builder let you set <code>styles</code>, <code>assets</code> and <code>polyfills</code> on the test target. The new one does not. If your test values differ from <code>development</code>, move them into a build configuration, for example <code>testing</code>, and point <code>buildTarget</code> at it.
      </p>
      <p>
        Also change <code className={breakClass}>&quot;jasmine&quot;</code> type entries in <code>tsconfig.spec.json</code> to match Vitest. A new CLI project lists <code className={breakClass}>vitest/globals</code> there.
      </p>

      <H2>Convert the Jasmine specs</H2>
      <pre tabIndex={0} aria-label="Command to run the refactoring schematic" className={codeClass}>
        <code>{`ng g @schematics/angular:refactor-jasmine-vitest --include=src/app/orders`}</code>
      </pre>
      <p>
        Start with one folder, run <code>ng test</code>, then do the rest. The schematic converts <code>fit</code> and <code>xit</code>, <code>spyOn</code>, <code>jasmine.createSpy</code>, <code>jasmine.any</code> and similar calls. It adds TODO comments where it cannot convert code, so search for them afterwards. It does not install packages, edit <code>angular.json</code> or delete Karma files.
      </p>
      <p>
        Watch your spies if you convert any file by hand. Jasmine&apos;s <code>spyOn</code> replaces the method with a stub. <code>vi.spyOn</code> keeps calling the real method unless you say otherwise. The <a href={SCHEMATIC} className={linkClass}>schematic&apos;s source code</a> handles this by adding a return value:
      </p>
      <pre tabIndex={0} aria-label="Spy before and after conversion" className={codeClass}>
        <code>{`// Jasmine: the real save() never runs
spyOn(orderService, 'save');

// Vitest equivalent
vi.spyOn(orderService, 'save').mockReturnValue(undefined);`}</code>
      </pre>
      <p>
        Without that last call, a test can send a real request or change shared data and still look like the old one.
      </p>

      <H2>What happens to fakeAsync tests?</H2>
      <p>
        <code>fakeAsync</code>, <code>flush</code> and <code>waitForAsync</code> depend on zone.js. To keep them working, add <code className={breakClass}>zone.js/plugins/vitest-patch</code> to the test target&apos;s polyfills. Angular recommends moving to <code>async</code> tests with Vitest fake timers over time.
      </p>
      <p>
        In the CLI 22.3 source, the schematic also has an optional <code className={breakClass}>--fake-async</code> setting that rewrites these tests to fake timers. It is off by default. Check the options in your own CLI version before you rely on it.
      </p>
      <p>
        Change detection can surprise you too. <code>TestBed</code> is <a href="https://angular.dev/guide/zoneless" className={linkClass}>zoneless by default</a>, even when zone.js is loaded. If a component only works with zone.js, add <code className={breakClass}>provideZoneChangeDetection()</code> to that test&apos;s providers, and note it as something to fix.
      </p>

      <H2>Where your Karma settings go</H2>
      <p>
        Nothing in <code>karma.conf.js</code> is migrated for you. Read it before you delete it. Most common needs are options on the test target:
      </p>
      <DataTable
        label="Unit test builder options that replace common Karma settings"
        headers={["You need", "Option", "Note"]}
        rows={optionTable}
      />
      <p>
        Coverage needs one more package, <code className={breakClass}>@vitest/coverage-v8</code>. Angular&apos;s <a href="https://angular.dev/guide/testing/code-coverage" className={linkClass}>code coverage guide</a> shows the thresholds:
      </p>
      <pre tabIndex={0} aria-label="Coverage thresholds in angular.json" className={codeClass}>
        <code>{`"options": {
  "coverage": true,
  "coverageThresholds": { "statements": 80, "lines": 80 }
}`}</code>
      </pre>
      <p>
        Use the numbers your project enforces today. For anything else, point <code>runnerConfig</code> at a Vitest config file. Angular does not support the contents of that file or third-party plugins in it.
      </p>

      <H2>When to use a real browser</H2>
      <p>
        By default, tests run in Node.js against a simulated DOM. Keep browser mode for specs that depend on rendering or real browser APIs, such as element sizes, scrolling or canvas. With Playwright:
      </p>
      <pre tabIndex={0} aria-label="Commands to run tests in a browser" className={codeClass}>
        <code>{`npm install --save-dev @vitest/browser-playwright playwright
ng test --browsers=chromiumHeadless`}</code>
      </pre>

      <H2>Finish: CI and cleanup</H2>
      <p>
        <code>ng test</code> runs once when the CI server sets <code>CI=true</code>. If yours does not, use <code>ng test --no-watch --no-progress</code>. Remove or update any old <code>--browsers=ChromeHeadless</code> flag in your pipeline, since that name belongs to your Karma setup.
      </p>
      <p>
        Before you remove Karma, compare the number of tests that ran under each runner. A spec file that is no longer picked up will not fail. Then delete <code>karma.conf.js</code> and <code>src/test.ts</code> and uninstall the packages:
      </p>
      <pre tabIndex={0} aria-label="Command to uninstall Karma packages" className={codeClass}>
        <code>{`npm uninstall karma karma-chrome-launcher karma-coverage \\
  karma-jasmine karma-jasmine-html-reporter jasmine-core`}</code>
      </pre>

      <H2>Related guides</H2>
      <ul>
        <li><Link href="/blogs/angular-20-to-22-upgrade" className={linkClass}>Angular 20 to 22 upgrade</Link></li>
        <li><Link href="/blogs/suitecommerce-angular-hybrid-frontend" className={linkClass}>A hybrid Angular frontend for SuiteCommerce</Link></li>
        <li><Link href="/services/angular-consultant" className={linkClass}>Angular consulting</Link></li>
      </ul>
    </ArticleLayout>
  );
}
