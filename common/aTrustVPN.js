import base from './base.js'

const aTrustVPN = uni.requireNativePlugin('VPN-aTrust-aTrustVPN');
const pageRoute = getCurrentPages().length!=0 ? getCurrentPages()[0].route:"pages/start/startupPage";
// console.log(pageRoute)
if(aTrustVPN.getAuthStatus() === "SFAuthStatusNone"){
	//没有初始化，需要初始化
	initSDK()
}else{
	islogin()
}
/*VPN初始化*/
export function initSDK(){
	aTrustVPN.initSDK({},result => {
		islogin()
	})
}

/*判断他的状态需要做什么操作*/
export function islogin(){
	let fstatus = getAuthStatus();
	if(fstatus === "SFAuthStatusAuthOk"){
		if(pageRoute === "pages/start/startupPage"){
			if(getToken()){
				uni.reLaunch({
					url: '/pages/index/index'
				});
			} else {
				uni.reLaunch({
					url: '/pages/login/login'
				});
			}
		}
	} else if(fstatus === "SFAuthStatusLogouted"){
		if(pageRoute !== "pages/start/startupPage"){
			uni.reLaunch({
				url: 'pages/start/startupPage'
			});
		}
	}
	
}
// 从本地存储中获取token的值并返回
function getToken() {
	return uni.getStorageSync(base.fxmmc+'token') || '';
}

export function login(d,C){
	uni.showLoading({
		title:'VPN正在认证，请稍候...'
	})
	aTrustVPN.startPasswordAuth({
		h: d.D,
		u: d.U,
		p: d.P
	}, result => {
		uni.hideLoading();
		if(result === "认证成功"){
			// 登录时记录当前时间
			 const currentTime = new Date().getTime();
			 uni.setStorageSync('VPNLoginTime', currentTime);
			C&&C(result)
			islogin();
		 }else{
			 	uni.showToast({
			 		title: result,
			 		icon:'none',
			 		duration: 2000
			 	});
		 }
	})
}
export function getAuthStatus(call){
	let res = "SFAuthStatusNone";
	res = aTrustVPN.getAuthStatus()
	return res;
}

export function loginAutoTicket(call){
	uni.showModal({
		content: '是否要注销VPN',
		confirmColor:'red',
		success: function (res) {
			if (res.confirm) {
				uni.hideLoading();
				uni.showLoading({
					title:'正在注销，请稍候...'
				})
				logout();
			}
		}
	
	})
}
export function logout(){
	aTrustVPN.logout({},result => {
		uni.hideLoading();
		uni.reLaunch({
			url: '../start/startupPage'
		});
		 
	})
}