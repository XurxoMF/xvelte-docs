<script lang="ts">
	import * as Alert from "@xurxomf/xvelte/components/alert";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Alert.Root>
	<Alert.Title>{m.alert_maintenance()}</Alert.Title>
	<Alert.Description>{m.alert_maintenance_detail()}</Alert.Description>
</Alert.Root>
