<template>
	<view class="page">
		<profile-card :mode="mode" />
		<stats-card :mode="mode" :stats="stats" />
		<history-card :history="stats.history" />
	</view>
</template>

<script>
import ProfileCard from '../me/ProfileCard.vue'
import StatsCard from './StatsCard.vue'
import HistoryCard from './HistoryCard.vue'

export default {
	components: { ProfileCard, StatsCard, HistoryCard },
	props: {
		mode: {
			type: String,
			default: 'single'
		},
		stats: {
			type: Object,
			default: () => ({
				days: 0,
				counts: 0,
				totalDuration: 0,
				history: []
			})
		}
	}
}
</script>

<style lang="scss" src="../index/index.scss"></style>
