<template>
	<view class="content">
		<view class="login-cont">
			<view class="login-form-item">
				<img src="static/logo.png" class="login-logo"/>
				<form @submit="formSubmit">
					<input type="text" placeholder="请输入用户名" v-model="baseFormData.username" class="login-input"/>
					<input type="password" placeholder="请输入密码" v-model="baseFormData.password" class="login-input"/>
					<view style="text-align: left;margin-bottom: 20px;">
						<checkbox-group @change="checkboxChange">
							<checkbox value="jzmm" checked="true" />记住密码
						</checkbox-group>
					</view>
					<button class="login-btn" form-type="submit">登录</button>
				</form>
				<view class="jsq" v-show="isShowTaxCalculator">
					<view class="jsq-title">税收计算器</view>
					<view class="jsq-icon" @click="gotojsq()">
						<img src="static/calculator.png" class="jsq-icon-img">
					</view>
				</view>
			</view>
			
		</view>
	</view>
</template>

<script>
import base from '../../common/base';
	export default {
			data() {
				return {
					isShowTaxCalculator: false,
					// 基础表单数据
					baseFormData: {
						isRemember:true,
						username: '',
						password: ''
					}
				}
			},
			computed: {
			},
			onLoad() {
				plus.navigator.closeSplashscreen();
			},
			onReady() {
				let userInfo = uni.getStorageSync(base.fxmmc+'_userInfo');
				// console.log(userInfo)
				if(userInfo){
					userInfo = JSON.parse(userInfo);
					this.baseFormData.username = userInfo.username;
					this.baseFormData.password = userInfo.password;
				}
			},
			methods: {
				checkboxChange(e){
					this.baseFormData.isRemember= e.detail.value.length > 0 ? true : false;
				},
				gotojsq(){
					uni.navigateTo({
						url: '../index/calculator',
						success(){
							console.log("成功")
						},
						fail(e){
							console.log(JSON.stringify(e))
						}
					});
				},
				formSubmit(e){
					
					uni.showLoading({
						title: '正在登录..'
					});
					var that = this;
					var formdata = this.baseFormData
					if(formdata.username == ""){
						uni.showToast({
							title: '请输入用户名',
							icon:'none',
							duration: 2000
						});
						return false;
					}
					if(formdata.password == "" ||formdata.password.length < 5){
						uni.showToast({
							title: '密码格式不对，请检查后重新登录',
							icon:'none',
							duration: 2000
						});
						return false;
					}
					uni.request({
						url:base.api+"appLogin",
						data:formdata,
						header:{
							'Content-Type':'application/x-www-form-urlencoded; charset=utf-8'
						},
						timeout:3000,
						dataType:'json',
						method:'POST',
						sslVerify: false,
						success: (res) => {
							uni.hideLoading()
							if(res.data.msg == "ok" ||(res.data.code && res.data.code != "-1")){
								if(formdata.isRemember){
									uni.setStorageSync(base.fxmmc+'_userInfo',JSON.stringify(formdata))
								}
								uni.setStorageSync(base.fxmmc+'_userId',res.data.userID);
								uni.setStorageSync(base.fxmmc+'_token', res.data.token);
								uni.setStorageSync(base.fxmmc+'_loginTime', new Date());
								uni.reLaunch({
									url: '../index/index'
								});
							}else{
								uni.showToast({
									title: "账号或密码错误，请重新输入！",
									icon:'none',
									duration: 2000
								});
							}
						},
						fail: (res) => {
							uni.hideLoading()
							var errMsg = "服务器错误";
							if(res.errMsg.indexOf("timeout") != -1){
								errMsg = "请求超时，连接服务器失败"
							}
								uni.showToast({
									title: errMsg,
									icon:'none',
									duration: 2000
								});
						}
					})
					return false;
				}
			}
		}
</script>

<style>
	.status_bar {
		height: var(--status-bar-height);
		width: 100%;
	}
	.sbh-content{
		position: fixed;
		top: 0;
		left: 0;
		bottom: 0;
		right: 0;
		width: calc(100% - 40px);
		height: calc(100% - 180px);
		padding: 20px;
		padding-top: 160px;
		background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);
	}
	.sj{
		position: absolute;
		top: 60px;
		width: 100%;
		color: #fff;
		font-size: 52px;
	}
	.login-tsk{
		position: absolute;
		top: 160px;
		left: 20px;
		right: 20px;
		bottom: 20px;
		background: #fff;
		border-radius: 16px;
	}
	.fgx{
		position: relative;
		width: 100%;
		height: 1px;
		background-color: #ebebeb;
	}
	.fgx:before{
		content: "";
		position: absolute;
		width: 16px;
		height: 16px;
		border-radius: 8px;
		background-color: #4facfe;
		/*background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);*/
		left: -8px;
		top: -8px;
	}
	.fgx::after{
		content: "";
		position: absolute;
		width: 16px;
		height: 16px;
		border-radius: 8px;
		background-color: #00f2fe;
		/*background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);*/
		right: -8px;
		top: -8px;
	}
	.login-tips-title{
		position: relative;
		color: #333;
		text-align: center;
		line-height: 36px;
		margin-bottom: 10px;
	}
	.login-tips-title:before{
		content: "";
		position: absolute;
		bottom: -2px;
		width: 26px;
		height: 2px;
		background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);
	}
	.sbh{
		text-align: center !important;
		font-size: 26px;
		margin-bottom: 10px !important;
		border: none;
		color: #02a3fe;
		
	}
	.login-sbm-title{
		text-align: center;
		line-height: 86px;
		color: #02a3fe;
	}
	.jsq{
		margin-top: 60px;
	}
	.jsq-title{
		position: relative;
		line-height: 36px;
		color: #999;
		text-align: center;
	}
	.jsq-icon{
		width: 88px;
		height: 88px;
		text-align: center;
		line-height: 88px;
		border-radius: 88px;
		margin: 0 auto;
		background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);
	}
	.login-ts,
	.login-tips{
		text-align: center !important;
		color: #333;
	}
	.login-ts{
		width: 90%;
		margin: 0 5%;
		margin-bottom:20px;
	}
	.login-tips{
		text-align: left;
		padding: 0 15px;
	}
	.jsq-icon-img{
		width: 56px;
		height: 56px;
		margin-top: 16px;
	}
	.login-cont{
		background-color: #fff;
		text-align: center;
		padding-top: 40rpx;
	}
	.login-logo{
		width: 260rpx;
		height: auto;
		margin-bottom: 40rpx;
	}
	.login-logos{
		width: 82%;
		height: auto;
	}
	.login-form-item{
		padding: 40rpx;
	}
	.login-input{
		display: block;
		height: 46px;
		line-height: 46px;
		text-align: left;
		padding: 0 15rpx;
		border-bottom: 1px solid #f5f5f5;
		margin-bottom: 20px;
		
	}
	.login-btns,
	.login-btn{
		background-color: #02a3fe;
		color: #fff;
		border: none !important;
	}
	.login-btns{
		background-image: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);
		width: 80px;
		margin-bottom: 20px;
		font-size: 14px;
	}
</style>