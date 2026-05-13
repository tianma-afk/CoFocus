<template>
	<view class="hero">
		<view class="hero-top">
			<view class="brand">
				<view class="brand-dot"></view>
				<text class="brand-title">CoFocus</text>
			</view>
			<view class="mode-switch" @click="$emit('toggle-mode')">
				<text class="mode-icon">{{ mode === 'single' ? '👥' : '👤' }}</text>
				<text class="mode-text">{{ mode === 'single' ? '双人' : '单人' }}</text>
			</view>
		</view>

		<view class="ring-wrap">
			<view class="ring">
				<view class="ring-inner">
					<text class="ring-time">{{ displayTime }}</text>
					<text class="ring-sub">{{ mode === 'single' ? '单人专注' : '双人专注' }}</text>
				</view>
			</view>
		</view>

		<view class="time-select" @click="$emit('toggle-time-picker')">
			<text class="time-label">选择时长</text>
			<text class="time-value">{{ selectedTime }} 分钟</text>
		</view>

		<view class="action-row">
			<button v-if="!isRunning" class="btn primary" @click="$emit('start-focus')">开始</button>
			<view v-else class="running-actions">
				<view v-if="showGraceCancel" class="grace-wrap">
					<button class="btn ghost" @click="$emit('cancel-within-grace')">取消</button>
					<view class="grace-hint">
						<text class="muted">10秒内可取消</text>
						<text class="grace-action" @click="$emit('expire-grace')">进入专注</text>
					</view>
				</view>
				<view v-else class="running-actions">
					<button class="btn danger" @click="$emit('request-stop')">停止</button>
					<button class="btn ghost" @click="$emit('pause-focus')">暂停</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	name: 'FocusHero',
	props: {
		mode: {
			type: String,
			default: 'single'
		},
		displayTime: {
			type: String,
			default: '25:00'
		},
		selectedTime: {
			type: Number,
			default: 25
		},
		isRunning: {
			type: Boolean,
			default: false
		},
		showGraceCancel: {
			type: Boolean,
			default: false
		}
	}
}
</script>
