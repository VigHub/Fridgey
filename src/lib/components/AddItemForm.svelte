<script lang="ts">
	import type { FormData } from '$lib/interfaces';
	import DateComponent from './DateComponent.svelte';

	export let onAddItem: (data: FormData) => void = () => {};

	let formData: FormData = {
		name: '',
		expirDate: new Date(),
		category: 'Other'
	};

	const categories = [
		'Dairy',
		'Vegetables',
		'Meat',
		'Fruits',
		'Bakery',
		'Frozen',
		'Pantry',
		'Other'
	];

	function handleSubmit(e: Event) {
		e.preventDefault();
		console.log('Submitting form with data:', formData);
		if (formData.name.trim() && formData.expirDate) {
			onAddItem({ ...formData });
			formData = {
				name: '',
				expirDate: new Date(),
				category: 'Other'
			};
		}
	}
</script>

<form on:submit={handleSubmit} class="rounded-lg border p-4 shadow-sm">
	<h3 class="mb-4 font-semibold">Add Food Item</h3>

	<fieldset class="mb-3 space-y-10">
		<!-- Item Name -->
		<label for="name">
			<span class="mb-1 label-text">Input</span>
			<input class="input" type="text" placeholder="Food name" bind:value={formData.name} />
		</label>

		<!-- Expiration Date -->
		<label for="expirDate">
			<span class="mb-1 label-text">Expiration Date</span>
			<DateComponent bind:value={formData.expirDate} />
		</label>

		<!-- Category -->
		<label for="category"
			><span class="mb-1 label-text">Category</span>
			<select id="category" bind:value={formData.category} class="select">
				{#each categories as cat}
					<option value={cat}>{cat}</option>
				{/each}
			</select>
		</label>
	</fieldset>

	<!-- Submit Button -->
	<button type="submit" class="btn w-full preset-filled-primary-500"> + Add Item </button>
</form>
