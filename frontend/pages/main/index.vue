<template>
	<view class="page">
		<view class="content">
			<focus-page
				v-if="currentTab === 'focus'"
				:mode="mode"
				@toggle-mode="toggleMode"
				@focus-complete="handleFocusComplete"
			/>
			<me-page v-else :mode="mode" :stats="currentStats" />
		</view>
		<bottom-nav
			:mode="mode"
			:visible="currentTab !== 'focus' || !isFocusRunning"
			:current="currentTab"
			@change="switchTab"
		/>
	</view>
</template>

<script>
import FocusPage from '../focus/FocusPage.vue'
import MePage from '../me/MePage.vue'
import BottomNav from '../../components/BottomNav.vue'
import focusStore from '../../mixins/focusStore'

export default {
	components: {
		FocusPage,
		MePage,
		BottomNav
	},
	mixins: [focusStore],
	data() {
		return {
			currentTab: 'focus',
			mode: 'single',
			isFocusRunning: false
		}
	},
	computed: {
		currentStats() {
			return this.getFocusStats(this.mode)
		}
	},
	methods: {
		switchTab(tab) {
			this.currentTab = tab
		},
		toggleMode() {
			this.mode = this.mode === 'single' ? 'double' : 'single'
		},
		handleFocusComplete(duration) {
			this.addFocusRecord(this.mode, duration)
		}
	}
}
</script>

<style lang="scss" src="../index/index.scss"></style>
