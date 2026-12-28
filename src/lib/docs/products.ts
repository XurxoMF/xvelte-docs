export const xvelte = {
	id: "xvelte",
	name: "Xvelte",
	packageName: "@xurxomf/xvelte",
	repository: "https://github.com/XurxoMF/xvelte"
} as const;

export const xvelteTauri = {
	id: "xvelte-tauri",
	name: "Xvelte Tauri",
	packageName: "@xurxomf/xvelte-tauri",
	repository: "https://github.com/XurxoMF/xvelte-tauri"
} as const;

export const products = [xvelte, xvelteTauri] as const;

export type ProductId = (typeof products)[number]["id"];

export const plugin = {
	name: "Tauri Plugin Xvelte",
	repository: "https://github.com/XurxoMF/tauri-plugin-xvelte",
	bindings: "@xurxomf/tauri-plugin-xvelte",
	crate: "tauri-plugin-xvelte"
};
