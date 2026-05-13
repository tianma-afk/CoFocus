<template>
	<view class="card history-card">
		<view class="history-title">历史记录</view>
		<view class="history-list">
			<view 
				class="history-item" 
				v-for="(item, index) in history" 
				:key="index"
			>
				<text class="history-date">{{ item.date }}</text>
				<text class="history-duration">{{ formatDuration(item.duration) }}</text>
			</view>
			<view v-if="history.length === 0" class="history-empty">
				<text class="muted">暂无记录</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	name: 'HistoryCard',
	props: {
		history: {
			type: Array,
			default: () => []
		}
	},
	methods: {
		formatDuration(minutes) {
			if (minutes < 60) {
				return `${minutes}分钟`
			}
			const hours = Math.floor(minutes / 60)
			const mins = minutes % 60
			return mins > 0 ? `${hours}小时${mins}分钟` : `${hours}小时`
		}
	}
}
</script>
