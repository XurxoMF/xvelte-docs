import LayersIcon from "@tabler/icons-svelte/icons/stack-2";
import TerminalIcon from "@tabler/icons-svelte/icons/terminal-2";
import { m } from "#lib/paraglide/messages.js";
import type { ProductId } from "./products";

export const productIcons = { xvelte: LayersIcon, "xvelte-tauri": TerminalIcon };

export const productDescriptions = {
	xvelte: m.product_xvelte_description,
	"xvelte-tauri": m.product_tauri_description
} satisfies Record<ProductId, () => string>;
