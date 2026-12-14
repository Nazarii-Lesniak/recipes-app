import { RECIPE_LIMITS } from "@recipes/domain";
import { afterEach, describe, expect, it, vi } from "vitest";
import { extractImageFileFromDataTransfer } from "../shared/lib/drop-image";

function createMockDataTransfer(options: {
  files?: File[];
  data?: Record<string, string>;
}): DataTransfer {
  const map = options.data ?? {};
  const files = options.files ?? [];
  return {
    files: files as unknown as FileList,
    getData: (type: string) => map[type] ?? "",
  } as unknown as DataTransfer;
}

describe("extractImageFileFromDataTransfer", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns a valid image file from dataTransfer.files", async () => {
    const file = new File([new Uint8Array([1, 2, 3])], "photo.jpg", { type: "image/jpeg" });
    const dt = createMockDataTransfer({ files: [file] });

    const result = await extractImageFileFromDataTransfer(dt);
    expect(result).toBe(file);
  });

  it("throws on unsupported file type in dataTransfer.files", async () => {
    const file = new File([new Uint8Array([1, 2, 3])], "anim.gif", { type: "image/gif" });
    const dt = createMockDataTransfer({ files: [file] });

    await expect(extractImageFileFromDataTransfer(dt)).rejects.toThrow(/unsupported/i);
  });

  it("throws on oversized file in dataTransfer.files", async () => {
    const oversized = new File([new Uint8Array(RECIPE_LIMITS.maxImageBytes + 1)], "huge.png", {
      type: "image/png",
    });
    const dt = createMockDataTransfer({ files: [oversized] });

    await expect(extractImageFileFromDataTransfer(dt)).rejects.toThrow(/maximum size/i);
  });

  it("fetches an image URL from text/uri-list (ignoring comment lines)", async () => {
    const blob = new Blob([new Uint8Array([10, 20, 30])], { type: "image/webp" });
    const fetchMock = vi.fn().mockResolvedValue(new Response(blob, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const dt = createMockDataTransfer({
      data: {
        "text/uri-list": "# comment line\nhttps://cdn.example.com/dishes/borshch.webp\n",
      },
    });

    const result = await extractImageFileFromDataTransfer(dt);
    expect(fetchMock).toHaveBeenCalledWith("https://cdn.example.com/dishes/borshch.webp");
    expect(result).toBeInstanceOf(File);
    expect(result?.name).toBe("borshch.webp");
    expect(result?.type).toBe("image/webp");
  });

  it("extracts <img src> from text/html and decodes HTML entities", async () => {
    const blob = new Blob([new Uint8Array([1, 2, 3])], { type: "image/png" });
    const fetchMock = vi.fn().mockResolvedValue(new Response(blob, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    const dt = createMockDataTransfer({
      data: {
        "text/html":
          '<meta charset="utf-8"><img src="https://example.com/img?a=1&amp;b=2" alt="dish">',
      },
    });

    const result = await extractImageFileFromDataTransfer(dt);
    expect(fetchMock).toHaveBeenCalledWith("https://example.com/img?a=1&b=2");
    expect(result).toBeInstanceOf(File);
    expect(result?.type).toBe("image/png");
  });

  it("throws when fetching a dropped URL fails (e.g. CORS)", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));

    const dt = createMockDataTransfer({
      data: {
        "text/plain": "https://blocked.example.com/photo.jpg",
      },
    });

    await expect(extractImageFileFromDataTransfer(dt)).rejects.toThrow(/CORS/i);
  });

  it("returns null when dataTransfer has neither files nor image URLs", async () => {
    const dt = createMockDataTransfer({
      data: {
        "text/plain": "just some plain text",
      },
    });

    await expect(extractImageFileFromDataTransfer(dt)).resolves.toBeNull();
  });
});
