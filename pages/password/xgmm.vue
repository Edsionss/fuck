<template>
	<view class="content">
		<view class="login-cont">
			<view class="login-form-item">
				<form @submit="formSubmit">
					<input type="text" placeholder="请输入用户名" v-model="baseFormData.username" class="login-input"/>
					<input type="password" placeholder="请输入旧密码" v-model="baseFormData.password" class="login-input"/>
					<input type="password" placeholder="请输入新密码" v-model="baseFormData.newpassword" class="login-input"/>
					<button class="login-btn" form-type="submit">修改密码</button>
				</form>
			</view>
			
		</view>
	</view>
</template>

<script>
	export default {
			data() {
				return {
					isShowTaxCalculator: false,
					// 基础表单数据
					baseFormData: {
						username: '',
						password: '',
						newpassword:''
					}
				}
			},
			computed: {
			},
			onLoad() {
			},
			onReady() {
				plus.navigator.closeSplashscreen();
			},
			methods: {
				formSubmit(e){
					uni.showLoading({
						title: '正在修改密码中..'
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
							title: '密码格式不对，请检查后重新提交',
							icon:'none',
							duration: 2000
						});
						return false;
					}
					if(formdata.newpassword == "" ||formdata.newpassword.length < 5){
						uni.showToast({
							title: '密码格式不对，请检查后重新提交',
							icon:'none',
							duration: 2000
						});
						return false;
					}
					that.baseAjax({
						url:this.api+"user_updatePassword",
						data:JSON.stringify({
							'username':formdata.username,
							'oldpassword':formdata.password,
							'newpassword':formdata.newpassword
						}),
						method:"post"
						},function(obj){
							uni.hideLoading()
							if(obj&&obj.code){
							if(obj.code==-1||obj.code==-2){
									that.javaScriptFn.outLogin();
								}
							}
							if("notMatch"==obj){
								uni.showToast({
									title:"您没有权限修改其他用户密码",
									icon:"error"
								})
							}else if("UserNameIsEmpty"==obj){
								uni.showToast({
									title:"用户名不能为空",
									icon:"error"
								})
							}else if("OldPswIsEmpty"==obj){
								uni.showToast({
									title:"密码不能为空",
									icon:"error"
								})
							}else if("NewPswIsEmpty"==obj){
								uni.showToast({
									title:"新密码不能为空",
									icon:"error"
								})
							}else if("oldPswError"==obj){
								uni.showToast({
									title:"旧密码不正确！",
									icon:"error"
								})
							}else if("ok"==obj){
								uni.showToast({
									title:"密码修改成功！"
								})
								that.javaScriptFn.outLogin();
							}else if("error"==obj){
								uni.showToast({
									title:"密码修改失败！",
									icon:"error"
								})
							}
							/* if(res.data.msg == "ok" ||(res.data.code && res.data.code != "-1")){
								uni.setStorageSync(that.fxmmc+'_userId',res.data.userID);
								uni.setStorageSync(that.fxmmc+'_token', res.data.token);
								uni.setStorageSync(that.fxmmc+'_loginTime', new Date());
								uni.reLaunch({
									url: '../index/index'
								});
							}else{
								uni.showToast({
									title: "账号或密码错误，请重新输入！",
									icon:'none',
									duration: 2000
								});
							} */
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