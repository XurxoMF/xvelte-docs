import { m } from "#lib/paraglide/messages.js";

export type InstallationPage = {
	href: string;
	label: () => string;
};

export const tauriWebSpa = {
	href: "/xvelte-tauri/installation/tauri-web-spa",
	label: m.docs_tauri_web_spa
} satisfies InstallationPage;

export const xvelteInstallation = [
	{ href: "/xvelte/installation/web-ssr", label: m.docs_web_ssr },
	{ href: "/xvelte/installation/web-ssg", label: m.docs_web_ssg },
	{ href: "/xvelte/installation/web-spa", label: m.docs_web_spa }
] satisfies InstallationPage[];

export const tauriInstallation = [
	{ href: "/xvelte-tauri/installation/tauri-spa", label: m.docs_tauri_spa },
	tauriWebSpa,
	{ href: "/xvelte-tauri/installation/mobile", label: m.docs_tauri_mobile }
] satisfies InstallationPage[];
