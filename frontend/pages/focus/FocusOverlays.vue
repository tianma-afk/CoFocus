<template>
	<view>
		<view v-if="showTimePicker" class="sheet-mask" @click="$emit('toggle-time-picker')">
			<view class="sheet" @click.stop>
				<view class="sheet-header">
					<text class="sheet-title">选择专注时长</text>
					<text class="sheet-close" @click="$emit('toggle-time-picker')">关闭</text>
				</view>
				<view class="sheet-grid">
					<view v-for="time in timeOptions" :key="time" class="time-chip" @click="$emit('select-time', time)">
						<text :class="['chip-text', time === selectedTime ? 'chip-active' : '']">{{ time }}</text>
					</view>
				</view>
			</view>
		</view>

		<view v-if="isPaused" class="pause-mask">
			<view class="pause-card">
				<text class="pause-title">专注暂停中</text>
				<text class="pause-sub">倒数完后自动继续</text>
				<text class="pause-timer">05:00</text>
				<button class="btn ghost" @click="$emit('resume-focus')">取消暂停</button>
			</view>
		</view>

		<view v-if="showStopConfirm" class="modal-mask">
			<view class="modal-card">
				<text class="modal-title">是否停止专注？</text>
				<text class="muted">停止将计入专注失败</text>
				<view class="modal-actions">
					<button class="btn ghost" @click="$emit('close-stop-confirm')">继续</button>
					<button class="btn danger" @click="$emit('stop-focus')">停止</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	name: 'FocusOverlays',
	props: {
		showTimePicker: {
			type: Boolean,
			default: false
		},
		timeOptions: {
			type: Array,
			default: () => []
		},
		selectedTime: {
			type: Number,
			default: 25
		},
		isPaused: {
			type: Boolean,
			default: false
		},
		showStopConfirm: {
			type: Boolean,
			default: false
		}
	}
}
</script>
