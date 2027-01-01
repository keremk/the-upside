import { siteConfig } from "../../site.config.ts";
import { PrivacyLinks } from "../components/consent.tsx";

const CONTACT = "support@codingventures.com";

export function PrivacyPage() {
  const site = siteConfig.domain;
  return (
    <article className="wrap about-body privacy">
      <header className="page-intro">
        <p className="kicker">Privacy</p>
        <h1>Privacy notice</h1>
        <p className="updated">Last updated: 19 December 2026</p>
      </header>

      <p>
        This notice explains how {site} handles information. Kerem Karatal runs {siteConfig.name} and is responsible
        for the website and its analytics. Contact: <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>

      <h2>Hosting</h2>
      <p>
        {siteConfig.name} runs on Cloudflare. When you visit, Cloudflare processes technical request information such as
        your IP address, browser details and the requested address, to deliver and protect the website, and keeps request
        logs for a few days so we can fix errors. This happens whatever you choose in the analytics banner. Our legal
        basis is our legitimate interest in running and securing the website. See{" "}
        <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">
          Cloudflare’s privacy policy
        </a>
        .
      </p>
      <p>
        The fonts are served from this site, so no font service sees your visit. Some story pictures load from the
        site that published them, such as a lab’s website or X, which receives your IP address and browser details
        when a page loads.
      </p>

      <h2>Videos and outside links</h2>
      <p>
        Some stories have a film from YouTube, Vimeo, or X. The player loads only when you press play: from YouTube’s
        privacy-enhanced mode (youtube-nocookie.com), Vimeo’s player, or a native video file originally hosted on X’s
        CDN (video.twimg.com) and streamed through this site so it can play in the page. An X post page may still be
        linked under the player. Those hosts use their own privacy policies. Links to sources, posts and people open
        the other site in a new tab, under that site’s policy.
      </p>

      <h2>Light or dark theme</h2>
      <p>
        If you switch the theme, the website remembers your choice in your browser’s local storage. It is not sent
        anywhere.
      </p>

      <h2>Website analytics</h2>
      <p>
        We use PostHog’s EU service to learn how people find {site} and which stories and sources they find useful. We
        count visits anonymously unless you choose No, and the analytics banner asks whether we may also store an
        analytics identifier in your browser.
      </p>
      <p>
        <b>Until you answer,</b> we only count page views, and we store nothing in your browser. Each page view carries
        the page address, the story or field you are on, which website or tagged link brought you here, and the time. To
        tell visits apart within one day, PostHog calculates a code on its servers from your network address, browser
        details and the website’s name, combined with a random value it replaces every day. PostHog does not keep your
        network address, a location, or your browser and device details with these page views, and the daily change
        means a returning visitor is counted again on another day. These page views are held in the page until you
        answer or leave: when you leave without answering they are sent as described here, and when you answer they are
        handled as your answer says below. Nothing else you do on the website is sent. Our legal
        basis for this counting is our legitimate interest in knowing how many people visit and which stories they read.
      </p>
      <p>
        <b>If you choose Yes,</b> PostHog stores a browser identifier in your browser’s local storage. It receives page
        views and when you leave a page, which website or tagged link brought you here, and a few actions: opening a
        source, post or person’s profile (we record the kind of link and the website it goes to), playing a story’s
        film, opening the RSS feed, and switching between the light and dark theme. This can include the page address,
        the story you are on, the event time, the browser identifier, browser and device information, and approximate
        location derived from your network address. The pages you viewed on this visit before choosing Yes are sent
        then, in the same way.
      </p>
      <p>
        <b>If you choose No,</b> the website sends nothing to PostHog, not even the anonymous count for the pages you
        viewed before answering, and stores nothing
        for analytics in your browser except your choice.
      </p>
      <p>
        We do not use analytics to record your screen, capture every click automatically, or identify you by name, and we
        do not use it for advertising or automated decisions. See{" "}
        <a href="https://posthog.com/privacy" target="_blank" rel="noreferrer">
          PostHog’s privacy policy
        </a>
        .
      </p>

      <h2>Your analytics choice</h2>
      <p>
        We save your Yes or No in your browser’s local storage so you are not asked on every visit, and PostHog keeps its
        own copy of it there. You can change it at any time with <b>Analytics choice</b> in the footer. Changing from Yes
        to No removes PostHog’s browser identifier and stops all analytics. If you clear your browser’s site data, your
        choice is removed too, and visits are counted anonymously again until you answer.
      </p>

      <h2>Sharing and retention</h2>
      <p>
        We do not sell personal information. Requests are handled by Cloudflare, which runs a global network, and
        analytics by PostHog’s EU service; their policies describe their own service providers and any international
        transfers. PostHog deletes analytics events after one year under our current plan. If you email us, we use your
        address and message to reply, and keep them only as long as needed for that request or a legal obligation.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may ask to access, correct, delete or limit the use of personal information we
        hold about you, object to its use, or receive a copy of it. You can withdraw analytics consent at any time
        without affecting earlier processing. Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. You may also complain
        to your local data protection authority.
      </p>

      <h2>Changes</h2>
      <p>We update this notice when the website or its data practices change. The date above shows the last revision.</p>

      <p className="privacy-links">
        <PrivacyLinks />
      </p>
    </article>
  );
}
