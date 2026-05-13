<template>
	<view class="card profile-card">
		<text class="card-title">{{ mode === 'single' ? '我的' : '我们的' }}</text>
		<view class="profile-row">
			<view class="avatar"></view>
			<view>
				<text class="profile-name">暖暖</text>
				<text class="muted">目标：今日完成两段专注</text>
			</view>
		</view>
		<view v-if="mode === 'double'" class="team-row">
			<text class="team-badge">双人队名</text>
			<text class="team-name">森林午后</text>
		</view>
	</view>
</template>

<script>
export default {
	name: 'ProfileCard',
	props: {
		mode: {
			type: String,
			default: 'single'
		}
	}
}
</script>
