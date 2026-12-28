import { SIDEBAR_COOKIE_NAME } from "@xurxomf/xvelte/components/sidebar";
import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = ({ cookies }) => ({
	sidebarOpen: cookies.get(SIDEBAR_COOKIE_NAME) !== "false"
});
