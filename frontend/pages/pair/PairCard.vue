<template>
	<view class="card pair-card-section">
		<text class="card-title">配对</text>
		<input class="input" type="text" :value="partnerEmail" placeholder="123456@email.com" @input="handleInput" />
		<button class="btn primary">配对</button>
	</view>
</template>

<script>
export default {
	name: 'PairCard',
	props: {
		partnerEmail: {
			type: String,
			default: ''
		}
	},
	methods: {
		handleInput(event) {
			this.$emit('update-partner-email', event.detail.value)
		}
	}
}
</script>
