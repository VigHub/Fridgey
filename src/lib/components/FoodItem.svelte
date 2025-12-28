<script lang="ts">
	import type { FoodItemType } from '$lib/interfaces';

	export let item: FoodItemType;
	export let onDeleteItem: (id: number) => void = () => {};

	function daysUntilExpiry(expireDate: Date | null): number {
		const today = new Date();
		const expiry = expireDate ? new Date(expireDate) : today;
		const time = expiry.getTime() - today.getTime();
		const days = Math.ceil(time / (1000 * 60 * 60 * 24));
		return days;
	}

	function getStatusColor(days: number): string {
		if (days < 0) return 'variant-filled-error';
		if (days <= 3) return 'variant-filled-warning';
		return 'variant-filled-success';
	}

	function getStatusText(days: number): string {
		if (days < 0) return `Expired ${Math.abs(days)} days ago`;
		if (days === 0) return 'Expires today!';
		if (days === 1) return 'Expires tomorrow';
		return `${days} days left`;
	}

	function getCategoryEmoji(category: string): string {
		const emojis: Record<string, string> = {
			Dairy: '🥛',
			Vegetables: '🥬',
			Meat: '🍗',
			Fruits: '🍎',
			Bakery: '🍞',
			Frozen: '🧊',
			Pantry: '🥫',
			Other: '📦'
		};
		return emojis[category] || '📦';
	}

	const days = daysUntilExpiry(item.expirDate);
	const statusColor = getStatusColor(days);
	const statusText = getStatusText(days);

	function handleDelete() {
		onDeleteItem(item.id);
	}
</script>

<div
	class="rounded-lg border p-4 shadow-sm transition-shadow hover:scale-[1.01] hover:shadow-md hover:transition-transform"
>
	<div class="flex items-start justify-between">
		<div class="flex-1">
			<div class="mb-2 flex items-center gap-2">
				<span class="text-2xl">{getCategoryEmoji(item.category)}</span>
				<div>
					<h3 class="font-semibold">{item.name}</h3>
					<p class="text-xs text-surface-200">{item.category}</p>
				</div>
			</div>
			<div class="flex items-center justify-between">
				<p class="text-sm">
					Expires: <span class="font-medium"
						>{item.expirDate
							? new Date(item.expirDate).toLocaleDateString()
							: 'No expiration date'}</span
					>
				</p>
				<div class="badge {statusColor} text-xs font-semibold">
					{statusText}
				</div>
			</div>
		</div>
		<button
			on:click={handleDelete}
			class="ml-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-error-100 text-error-600 transition-colors hover:bg-error-200"
			aria-label="Delete item"
		>
			✕
		</button>
	</div>
</div>

<style>
	.badge {
		padding: 0.25rem 0.5rem;
		border-radius: 0.25rem;
	}
</style>
