<template>
	<view class="card login-card">
		<text class="card-title">登录</text>
		<input class="input" type="text" :value="email" placeholder="123456@email.com" @input="handleEmailInput" />
		<view class="code-row" @click="focusCodeInput">
			<view v-for="(slot, index) in 6" :key="index" class="code-box">
				<text class="code-text">{{ code[index] || '' }}</text>
			</view>
			<input
				class="code-input-hidden"
				type="number"
				maxlength="6"
				:value="code"
				:focus="isCodeFocused"
				@input="handleCodeInput"
				@blur="handleCodeBlur"
			/>
		</view>
		<button class="btn primary" @click="handleSubmit">进入</button>
	</view>
</template>

<script>
export default {
	name: 'LoginCard',
	props: {
		email: {
			type: String,
			default: ''
		},
		code: {
			type: String,
			default: ''
		}
	},
	data() {
		return {
			isCodeFocused: false
		}
	},
	methods: {
		handleEmailInput(event) {
			this.$emit('update-email', event.detail.value)
		},
		handleCodeInput(event) {
			const value = (event.detail.value || '').replace(/\D/g, '').slice(0, 6)
			this.$emit('update-code', value)
		},
		focusCodeInput() {
			this.isCodeFocused = true
		},
		handleCodeBlur() {
			this.isCodeFocused = false
		},
		handleSubmit() {
			this.$emit('submit')
		}
	}
}
</script>
