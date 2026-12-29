<script lang="ts">
	import * as Alert from "@xurxomf/xvelte/components/alert";
	import { AlertErrorIcon } from "@xurxomf/xvelte/icons";
	import { m } from "#lib/paraglide/messages.js";
</script>

<Alert.Root variant="danger">
	<AlertErrorIcon aria-hidden="true" />
	<Alert.Title>{m.alert_upload()}</Alert.Title>
	<Alert.Description>{m.alert_upload_detail()}</Alert.Description>
</Alert.Root>
