import adapter from "@sveltejs/adapter-node";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { xvelte } from "@xurxomf/xvelte/vite";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [xvelte(), tailwindcss(), sveltekit({ adapter: adapter() })]
});
