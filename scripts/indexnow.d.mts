// Types for scripts/indexnow.mjs, which the tests import.
export const SITE: string;
export function indexNowKey(dir?: string): string | undefined;
export function sitemapEntries(xml: string): Map<string, string>;
export function changedUrls(previousXml: string, nextXml: string): string[];
export function liveSitemap(fetcher?: typeof fetch): Promise<string | undefined>;
export function keyIsLive(key: string, fetcher?: typeof fetch, options?: { tries?: number; waitMs?: number }): Promise<boolean>;
export function submit(urls: string[], key: string, fetcher?: typeof fetch): Promise<string[]>;
