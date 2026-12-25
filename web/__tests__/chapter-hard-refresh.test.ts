import { afterEach, describe, expect, it, vi } from "vitest";
import {
  durableChapterKey,
  forgetChapterMemory,
  getCachedChapter,
  hardRefreshChapterCache,
  rememberDurableChapter,
  type ChapterPayload,
} from "@/lib/chapter-prefetch";

const urlA = "/api/chapter/story/1256";
const urlB = "/api/chapter/story/1257";

function payload(title: string): ChapterPayload {
  return { index: 1, title, paragraphs: ["Đoạn cũ."] };
}

describe("hardRefreshChapterCache", () => {
  afterEach(() => {
    forgetChapterMemory();
    localStorage.clear();
    vi.unstubAllGlobals();
  });

  it("drops stored chapter bodies, keeps other keys, and re-requests urls with cache reload", async () => {
    const fetchMock = vi.fn(() => Promise.resolve(new Response("{}")));
    vi.stubGlobal("fetch", fetchMock);
    rememberDurableChapter(urlA, payload("A"));
    rememberDurableChapter(urlB, payload("B"));
    localStorage.setItem("progress-story", "{}");
    expect(getCachedChapter(urlA)).toBeDefined();

    await hardRefreshChapterCache();

    expect(getCachedChapter(urlA)).toBeUndefined();
    expect(localStorage.getItem(durableChapterKey(urlA))).toBeNull();
    expect(localStorage.getItem(durableChapterKey(urlB))).toBeNull();
    expect(localStorage.getItem("progress-story")).toBe("{}");
    const calls = fetchMock.mock.calls as unknown as [string, RequestInit][];
    expect(calls.map((c) => c[0]).sort()).toEqual([urlA, urlB]);
    expect(calls.every((c) => c[1].cache === "reload")).toBe(true);
  });

  it("does not throw when the network is down", async () => {
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new Error("offline"))));
    rememberDurableChapter(urlA, payload("A"));
    await expect(hardRefreshChapterCache()).resolves.toBeUndefined();
    expect(localStorage.getItem(durableChapterKey(urlA))).toBeNull();
  });
});
