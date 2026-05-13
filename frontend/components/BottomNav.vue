<template>
	<view class="bottom-nav" v-if="visible">
		<view 
			class="nav-item" 
			:class="{ active: current === 'focus' }"
			@click="switchTab('focus')"
		>
			<view class="nav-dot" v-if="current === 'focus'"></view>
			<text>专注</text>
		</view>
		<view 
			class="nav-item" 
			:class="{ active: current === 'me' }"
			@click="switchTab('me')"
		>
			<view class="nav-dot" v-if="current === 'me'"></view>
			<text>{{ mode === 'single' ? '我的' : '我们的' }}</text>
		</view>
	</view>
</template>

<script>
export default {
	name: 'BottomNav',
	props: {
		mode: {
			type: String,
			default: 'single'
		},
		visible: {
			type: Boolean,
			default: true
		},
		current: {
			type: String,
			default: 'focus'
		}
	},
	methods: {
		switchTab(tab) {
			if (tab === this.current) return
			this.$emit('change', tab)
		}
	}
}
</script>

<style lang="scss" scoped>
.bottom-nav {
	position: fixed;
	left: 32rpx;
	right: 32rpx;
	bottom: 40rpx;
	background: #f6f2ea;
	border-radius: 999rpx;
	padding: 14rpx 26rpx;
	display: flex;
	justify-content: space-between;
	box-shadow: 0 16rpx 30rpx rgba(94, 98, 86, 0.2);
	z-index: 999;
}

.nav-item {
	flex: 1;
	text-align: center;
	font-size: 24rpx;
	color: #7b8074;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 8rpx;
}

.nav-item.active {
	color: #668863;
	font-weight: 600;
}

.nav-dot {
	width: 10rpx;
	height: 10rpx;
	border-radius: 50%;
	background: currentColor;
}
</style>
