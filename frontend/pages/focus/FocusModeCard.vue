<template>
	<view class="card focus-mode">
		<text class="card-title">{{ mode === 'single' ? '单人模式' : '双人模式' }}</text>
		<view class="mode-content" v-if="mode === 'single'">
			<text class="muted">10秒内可取消，之后进入正式专注</text>
			<view class="focus-stats">
				<view class="stat-item">
					<text class="stat-value">7</text>
					<text class="stat-label">专注天数</text>
				</view>
				<view class="stat-item">
					<text class="stat-value">18</text>
					<text class="stat-label">专注次数</text>
				</view>
				<view class="stat-item">
					<text class="stat-value">12h</text>
					<text class="stat-label">总时长</text>
				</view>
			</view>
			<view class="history">
				<text class="history-title">历史记录</text>
				<view class="history-item">
					<text>今天 25 分钟</text>
					<text class="muted">19:30</text>
				</view>
				<view class="history-item">
					<text>昨天 40 分钟</text>
					<text class="muted">21:00</text>
				</view>
			</view>
		</view>
		<view class="mode-content" v-else>
			<view class="pair-card">
				<view class="pair-circle">
					<text class="pair-plus">+</text>
				</view>
				<view>
					<text class="pair-title">邀请搭子一起专注</text>
					<text class="muted">点击配对，组队后开启双人专注</text>
				</view>
			</view>
			<view class="focus-stats">
				<view class="stat-item">
					<text class="stat-value">3</text>
					<text class="stat-label">一起专注天数</text>
				</view>
				<view class="stat-item">
					<text class="stat-value">9</text>
					<text class="stat-label">一起专注次数</text>
				</view>
				<view class="stat-item">
					<text class="stat-value">6h</text>
					<text class="stat-label">总时长</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	name: 'FocusModeCard',
	props: {
		mode: {
			type: String,
			default: 'single'
		}
	}
}
</script>
