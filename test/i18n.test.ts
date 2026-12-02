import { describe, expect, it } from "vitest";
import { isCjkLanguage, setLanguage, t } from "../src/i18n";
import { en } from "../src/locales/en";
import { ja } from "../src/locales/ja";

describe("isCjkLanguage", () => {
	it("matches Chinese, Japanese and Korean, with regional variants", () => {
		expect(isCjkLanguage("zh")).toBe(true);
		expect(isCjkLanguage("zh-CN")).toBe(true);
		expect(isCjkLanguage("zh-TW")).toBe(true);
		expect(isCjkLanguage("ja")).toBe(true);
		expect(isCjkLanguage("ko")).toBe(true);
	});


	it("ignores case", () => {
		expect(isCjkLanguage("ZH-TW")).toBe(true);
	});


	it("leaves other languages alone", () => {
		expect(isCjkLanguage("en")).toBe(false);
		expect(isCjkLanguage("de")).toBe(false);
		expect(isCjkLanguage("")).toBe(false);
	});
});


describe("Japanese locale selection", () => {
	it("selects Japanese and falls back from regional or unknown codes", () => {
		try {
			setLanguage("ja");
			expect(t()).toBe(ja);
			setLanguage("ja-JP");
			expect(t()).toBe(ja);
			setLanguage("unknown");
			expect(t()).toBe(en);
		} finally {
			setLanguage("en");
		}
	});
});
