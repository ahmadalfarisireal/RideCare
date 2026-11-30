import { afterEach, describe, expect, it, vi } from "vitest";

import {
  COMPLAINT_SESSION_KEY,
  COMPLAINT_SESSION_VERSION,
  clearComplaintInput,
  loadComplaintInput,
  saveComplaintInput,
} from "@/lib/storage/complaint-session";
import type { StoredComplaintInput } from "@/lib/storage/complaint-session";

const sampleInput: StoredComplaintInput = {
  motorcycleType: "matik",
  complaint: "Motor susah hidup pagi",
  answers: { engineTemperature: "dingin" },
};

describe("complaint-session freeText", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("menyimpan dan membaca freeText", () => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });

    const input: StoredComplaintInput = {
      ...sampleInput,
      freeText: "Motor brebet, rem juga berbunyi.",
    };

    expect(saveComplaintInput(input)).toBe(true);
    expect(loadComplaintInput()?.freeText).toBe("Motor brebet, rem juga berbunyi.");
  });

  it("menyimpan freeText terlebih panjang, lalu melepasai batas Unicode tanpa pemecah", () => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });

    expect(saveComplaintInput({ ...sampleInput, freeText: "a".repeat(400) })).toBe(true);
    expect(loadComplaintInput()?.freeText).toBe("a".repeat(300));

    expect(saveComplaintInput({ ...sampleInput, freeText: "😀".repeat(301) })).toBe(true);
    expect(loadComplaintInput()?.freeText).toBe("😀".repeat(300));
  });

  it("membaca data lama tanpa freeText", () => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });

    store.set(COMPLAINT_SESSION_KEY, JSON.stringify({
      version: COMPLAINT_SESSION_VERSION,
      input: {
        motorcycleType: "matik",
        complaint: "Motor susah hidup pagi",
        answers: { engineTemperature: "dingin" },
      },
    }));

    expect(loadComplaintInput()).toEqual(sampleInput);
  });

  it("mengabaikan freeText bertipe salah dan memakai field lain", () => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });

    store.set(COMPLAINT_SESSION_KEY, JSON.stringify({
      version: COMPLAINT_SESSION_VERSION,
      input: {
        motorcycleType: "matik",
        complaint: "Motor brebet",
        answers: { engineTemperature: "dingin" },
        freeText: 123,
      },
    }));

    const loaded = loadComplaintInput();
    expect(loaded?.complaint).toBe("Motor brebet");
    expect(loaded?.answers).toEqual({ engineTemperature: "dingin" });
    expect(loaded?.freeText).toBeUndefined();
  });

  it("menghapus data dengan aman", () => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });

    saveComplaintInput({ ...sampleInput, freeText: "Motor brebet" });
    expect(clearComplaintInput()).toBe(true);
    expect(loadComplaintInput()).toBeNull();
  });
});
