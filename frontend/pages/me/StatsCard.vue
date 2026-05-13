<template>
	<view class="card stats-card">
		<view class="focus-stats">
			<view class="stat-item">
				<view class="stat-value">{{ stats.days }}</view>
				<view class="stat-label">{{ mode === 'single' ? '专注天数' : '一起天数' }}</view>
			</view>
			<view class="stat-item">
				<view class="stat-value">{{ stats.counts }}</view>
				<view class="stat-label">{{ mode === 'single' ? '专注次数' : '一起次数' }}</view>
			</view>
			<view class="stat-item">
				<view class="stat-value">{{ formatDuration(stats.totalDuration) }}</view>
				<view class="stat-label">总时长</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	name: 'StatsCard',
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
				totalDuration: 0
			})
		}
	},
	methods: {
		formatDuration(minutes) {
			if (minutes < 60) {
				return `${minutes}m`
			}
			const hours = Math.floor(minutes / 60)
			const mins = minutes % 60
			return mins > 0 ? `${hours}h${mins}m` : `${hours}h`
		}
	}
}
</script>
