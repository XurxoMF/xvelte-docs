<script lang="ts">
	import * as Questionnaire from "@xurxomf/xvelte/components/questionnaire";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const items = [{ name: "updates", choices: [{ value: "releases" }, { value: "events" }] }];
	let count = $state<number>();

	function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
		event.preventDefault();
		count = new FormData(event.currentTarget).getAll("updates").length;
	}
</script>

<Questionnaire.Root {items} shortcuts="numbers" onSubmit={submit}>
	<Questionnaire.Item name="updates" multiple>
		<Questionnaire.Title>{m.questionnaire_updates()}</Questionnaire.Title>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="releases">{m.questionnaire_releases()}</Questionnaire.Choice>
			<Questionnaire.Choice value="events">{m.questionnaire_events()}</Questionnaire.Choice>
		</Questionnaire.Choices>
	</Questionnaire.Item>
	<Questionnaire.Actions>
		<Questionnaire.Submit />
	</Questionnaire.Actions>
</Questionnaire.Root>
<Typography.P class="mt-2" role="status">
	{#if count !== undefined}{m.questionnaire_selected()} {count}{/if}
</Typography.P>
