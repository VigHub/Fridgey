<script lang="ts">
	import AddItemForm from '../lib/components/AddItemForm.svelte';
	import FoodItem from '../lib/components/FoodItem.svelte';

	import type { FormData, FoodItemType } from '$lib/interfaces';

	let foodItems: FoodItemType[] = [
		{
			id: 1,
			name: 'Milk',
			expirDate: new Date('2025-01-15'),
			category: 'Dairy'
		},
		{
			id: 2,
			name: 'Carrots',
			expirDate: new Date('2025-02-10'),
			category: 'Vegetables'
		},
		{
			id: 3,
			name: 'Chicken Breast',
			expirDate: new Date('2025-01-08'),
			category: 'Meat'
		}
	];

	function handleAddItem(data: FormData) {
		foodItems = [
			...foodItems,
			{
				id: Math.max(...foodItems.map((i) => i.id), 0) + 1,
				...data
			}
		];
	}

	function handleDeleteItem(itemId: number) {
		foodItems = foodItems.filter((item) => item.id !== itemId);
	}
</script>

<div class="flex min-h-screen flex-col">
	<!-- Header -->
	<header class="sticky top-0 z-10 bg-linear-to-r px-4 py-6 shadow-lg">
		<div class="mx-auto max-w-2xl">
			<h1 class="text-2xl font-bold">Fridgey</h1>
			<p class="text-sm">Track your food expiration dates</p>
		</div>
	</header>

	<!-- Main Content -->
	<main class="mx-auto w-full max-w-2xl flex-1 px-4 py-6">
		<!-- Add Item Form -->
		<div class="mb-8">
			<AddItemForm onAddItem={handleAddItem} />
		</div>

		<!-- Food Items List -->
		<div>
			<h2 class="mb-4 text-lg font-semibold">Your Items</h2>
			{#if foodItems.length === 0}
				<div class="rounded-lg border-2 border-dashed py-8 text-center">
					<p class="">No items in your fridge yet. Add one to get started!</p>
				</div>
			{:else}
				<div class="space-y-3">
					{#each foodItems as item (item.id)}
						<FoodItem {item} onDeleteItem={handleDeleteItem} />
					{/each}
				</div>
			{/if}
		</div>
	</main>

	<!-- Footer -->
	<footer class="border-t px-4 py-4 text-center text-sm">
		<div class="mx-auto max-w-2xl">
			<p>Keep your food fresh! 🍎</p>
		</div>
	</footer>
</div>
