<template>
    <view class="content">
     
        <view class="btns">
            <button type="primary" @click="loginVPN">登录vpn</button>
            <button type="primary" @click="logoutVPN">注销vpn</button>
        </view>
        <view class="title">----状态----</view>
        <view class="btns">
            <button type="primary" @click="getAuthStatusMsg">获取认证状态信息</button>
        </view>
    </view>
</template>

<script>
    const aTrustVPN = uni.requireNativePlugin('VPN-aTrust-aTrustVPN');
    export default {
        data() {
            return {
                mVpnAddress: "https://110.88.129.62:8443", //VPN地址
                mUserName: "emm15377322330", //用户名
                mUserPassword: "xiaozhi@2023", //密码
                filePath: null
            }
        },
        created() {
            this.initSDK();//SDK初始化，并设置监听
        },
		onLoad() {
					uni.navigateTo({
						url: 'test/test',
						success(){
							console.log("成功")
						},
						fail(e){
							console.log(JSON.stringify(e))
						}
					});
			if(this.getAuthStatus() ==="SFAuthStatusAuthOk"){
					uni.navigateTo({
						url: 'test/test',
						success(){
							console.log("成功")
						},
						fail(e){
							console.log(JSON.stringify(e))
						}
					});
			}
		},
        methods: {
            initSDK(){
			   aTrustVPN.initSDK({},result => {
					console.log(result)
			   })
			},
            loginVPN() {
                uni.showLoading({
					title:'VPN正在认证，请稍候...'
				})
				if(this.getAuthStatus()!="SFAuthStatusAuthOk"){
					aTrustVPN.startPasswordAuth({
						h: this.mVpnAddress,
						u: this.mUserName,
						p: this.mUserPassword
					}, result => {
						uni.hideLoading();
						console.log(result)
					})
				}else{
					//已经登陆
					uni.showToast({
						title: 'VPN已认证！',
						duration: 2000
					});
					
						uni.navigateTo({
							url: 'test/test',
							success(){
								console.log("成功")
							},
							fail(e){
								console.log(JSON.stringify(e))
							}
						});
				}
            },
			getAuthStatusMsg(){
						console.log(this.getAuthStatus())
				uni.showToast({
					title: this.getAuthStatus(),
					duration: 2000
				});
			},
            getAuthStatus() {
				let res = "SFAuthStatusNone";
				// case 0:
				//     return SFAuthStatusNone;
				// case 1:
				//     return SFAuthStatusLogining;
				// case 2:
				//     return SFAuthStatusPrimaryAuthOK;
				// case 3:
				//     return SFAuthStatusAuthOk;//已登陆
				// case 4:
				//     return SFAuthStatusLogouting;
				// case 5:
				//     return SFAuthStatusLogouted;//已经注销（登出）
				res = aTrustVPN.getAuthStatus()
				return res;
			},
           logoutVPN() {
			   if(this.getAuthStatus()=="SFAuthStatusAuthOk"){
				   uni.showLoading({
					   title:'正在注销，请稍候...'
				   })
				  aTrustVPN.logout({},result => {
					   uni.hideLoading();
						console.log(result)
				   })
			   }else{
				   //已经登陆
				   uni.showToast({
					   title: 'VPN未登陆！',
					   duration: 2000
				   });
			   }

		   }
        }
    }
</script>

<style>
    .title {
        text-align: center;
        margin-top: 4px;
        margin-bottom: 4px;
        color: red;
    }

    button {
        font-size: 12px;
        margin-top: 4px;
    }

    .btns {
        display: flex;
        flex-wrap: wrap;
        flex-direction: row;
        align-items: center;
        justify-content: start;
    }
</style>
