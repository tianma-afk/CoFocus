<template>
	<view class="page">
		<pair-card
			:partner-email="partnerEmail"
			@update-partner-email="updatePartnerEmail"
		/>
	</view>
</template>

<script>
import PairCard from '../pair/PairCard.vue'
export default {
	components: { PairCard },
	data() {
		return {
			partnerEmail: ''
		}
	},
	methods: {
		updatePartnerEmail(value) {
			this.partnerEmail = value
		}
	}
}
</script>

<style lang="scss" src="../index/index.scss"></style>
