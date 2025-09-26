
<template>
  <view class="container">
    <view class="box">
		<view class="form-group">
		  <input
		    class="login-input"
		    type="text"
		    v-model="mUserName"
		    placeholder="请输入用户名"
		  />
		  <span class="iconfont icon-yonghuming"></span>
		</view>
		<view class="form-group">
		  <input
		    class="login-input"
		    type="password"
		    v-model="mUserPassword"
		    placeholder="请输入密码"
		  />
		  <span class="iconfont icon-mima"></span>
		</view>
		<view class="btn-group">
		  <button class="btn" type="primary" @click="loginVPN">登录</button>
		  <button class="btn" type="default" @click="reset">重置</button>
		</view>
		
	</view>
	<view>
	</view>
	<span class="mVpnAddress">vpn地址：https://110.88.129.62:8443</span>
  </view>
</template>

<script>
	
	const aTrustVPN = uni.requireNativePlugin('VPN-aTrust-aTrustVPN');
 export default {
        data() {
            return {
                mVpnAddress: "https://110.88.129.62:8443", //VPN地址
                mUserName: "", //用户名
                mUserPassword: "", //密码
				token: '' ,
				randCodeBase64:""
                
            }
        },
  onReady() {
  	plus.navigator.closeSplashscreen();
	this.mUserName = uni.getStorageSync('mUserName')||"emm15377322330";
	this.mUserPassword = uni.getStorageSync('mUserPassword')||"xiaozhi@20243";
	},
  created() {
	  // 等待初始化之后再获取状态
              this.initSDK(result=>{
				  // 判断vpn是否登录
				  if(this.getAuthStatus() =="SFAuthStatusAuthOk"){
					   const token = this.getTokenFromLocalStorage()
					   // 判断是否登陆系统
				  		  if (token) {
				  		    uni.reLaunch({
				  		      url: '../index/index',
				  		      success() {
				  		      },
				  		      fail(e) {
				  		      }
				  		    });
				  		  } else {
				  		    uni.reLaunch({
				  		      url: '../login/login',
				  		      success() {
				  		      },
				  		      fail(e) {
				  		      }
				  		    });
				  		  }
				  }
			  });
  },
  methods: {
	  // SDK初始化，并设置监听
	   initSDK(call){
	                  aTrustVPN.initSDK({},result => {
						   call&&call()
	                  })
	              },
				  
				  getRandCode(){
				      const that=this;
				      aTrustVPN.reGetRandCode({},function(result){
				  		if(result.result){
				          that.randCodeBase64="data:image/png;base64," + result.codeBase64;
				  		}else{
				  			 uni.showModal({title:"getRandCode-fail",content:'获取图形验证码失败',showCancel:false});
				  		}
				      });
				  },
	  getTokenFromLocalStorage() {
	      // 从本地存储中获取token的值并返回
	      return uni.getStorageSync('token') || '';
	    },
		
		secondLogin() {
			if(this.getAuthStatus()=="SFAuthStatusPrimaryAuthOK"){
				//图形校验
				aTrustVPN.doSecondaryAuth({
					u: this.mUserName,
					p: this.mUserPassword,
					randCode: this.randCode
				}, result => {
					uni.hideLoading();
					uni.showModal({
						title: '提示',
						content: result,
						showCancel:false
					});
				})
				
			}else{
				uni.showToast({
					title: '请先进行VPN账号密码验证！',
					duration: 2000
				});
			}
		},
		// 登录
       	loginVPN() {	
   			if(this.mUserName == ""){
   				uni.showToast({
   					title: '请输入用户名',
   					icon:'none',
   					duration: 2000
   				});
   				return false;
   			}
   			if(this.mUserPassword == "" ){
   				uni.showToast({
   					title: '密码不能为空',
   					icon:'none',
   					duration: 2000
   				});
   				return false;
   			}
   			uni.showLoading({
   				title:'VPN正在认证，请稍候...'
   			})
   			// 如果不是登录状态,就登录vpn 
   			if(this.getAuthStatus()!="SFAuthStatusAuthOk"){
   				aTrustVPN.startPasswordAuth({
   					h: this.mVpnAddress,
   					u: this.mUserName,
   					p: this.mUserPassword
   				}, result => {
					console.log(result);
   					uni.hideLoading();
   					if(result!=='VPN认证成功!'){
						if(this.getAuthStatus()=="SFAuthStatusPrimaryAuthOK"){
							
						}else{
							uni.showToast({
								icon:'error',
								title: result,
								duration: 1000
							});
						}
   					}else{	
						uni.setStorageSync('mUserPassword',this.mUserPassword)
						uni.setStorageSync('mUserName',this.mUserName)
   						// 登录vpn后判断是否登陆系统
   						const token = this.getTokenFromLocalStorage()
   						if (token) {
   						uni.navigateTo({
   							url: '../index/index',
   							success() {
   							},
   							fail(e) {
   							}
   						});
   						} else {
   						uni.navigateTo({
   							url: '../login/login',
   							success() {
   							},
   							fail(e) {
   							}
   						});
   						}
   					}
   					
   				})
   			}
       
       },
	getAuthStatus() {
		let res = "SFAuthStatusNone";
		res = aTrustVPN.getAuthStatus()
		return res;
	},
    reset() {
      // 重置输入框
      this.mUserName = "";
      this.mUserPassword = "";
    }
	
  }
};
</script>

<style>
	@import "@/static/fonts/vaplogin/iconfont.css"; 
.container {
  padding:40px;
  padding-bottom: 0;
  height: 100%;
  background: url(../../static/vpnLogin.png) no-repeat;
  background-size: 100%;
}

.login-input{
	padding-left: 40px !important;
		display: block;
		height: 46px;
		line-height: 46px;
		text-align: left;
		padding: 0 7px;
		border-bottom: 1px solid #ececec;
		margin-bottom: 20px;
		
	}



.btn-group {
  display: flex;
  justify-content: space-between;
}
.box{
	margin-top: 250px;
	margin-bottom: 180px;
}
.btn {
  flex: 1;
 /* height: 40px;
  line-height: 40px; */
  text-align: center;
  border: none;
  border-radius: 25px;
  overflow: hidden;
  margin-right: 10px;
  color: #fff;
  background-color: #007aff;
  overflow: auto;
}
.iconfont {
  position: relative;
  left: 10px;
  top: -55px;
  transform: translateY(-50%);
  color: #999;
  font-size: 20px;
}
.mVpnAddress{
	color: #ccc;
}
.uni-toast-content {
  color: red; /* 修改为你希望的颜色 */
  font-size: 16px; /* 修改为你希望的大小 */
}

</style>