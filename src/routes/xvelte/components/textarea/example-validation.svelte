<script lang="ts">
	import * as Textarea from "@xurxomf/xvelte/components/textarea";
	import * as Field from "@xurxomf/xvelte/components/field";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	let feedback = $state("");
	let result = $state("");
	const invalid = $derived(result === "invalid");

	function submit(event: SubmitEvent) {
		event.preventDefault();
		result = feedback.trim() ? "saved" : "invalid";
	}
</script>

<form class="space-y-3" novalidate onsubmit={submit}>
	<Field.Field>
		<Field.Label for={id}>{m.textarea_feedback()}</Field.Label>
		<Textarea.Root
			{id}
			bind:value={feedback}
			oninput={() => (result = "")}
			required
			aria-invalid={invalid}
			aria-describedby={invalid ? id + "-error" : undefined}
		/>
		{#if invalid}
			<Field.Error id={id + "-error"}>{m.textarea_feedback_error()}</Field.Error>
		{/if}
	</Field.Field>
	<Button.Root type="submit">{m.textarea_submit()}</Button.Root>
	{#if result === "saved"}
		<Typography.P role="status">{m.textarea_feedback_received()}</Typography.P>
	{/if}
</form>
