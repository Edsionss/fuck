const fxmmc = 'WLYQAPP'
const ftitle = "武陵源区财税综合信息平台"
const api = 'http://220.168.204.245:8090/WULINGYUAN-APP/page/'
// const api = 'https://222.243.158.63:8094/XTX-APP/page/'
//判断设备id是否有效，互联网app有效
const authUrl = 'http://serve.bpsip.com/FRQSERVE/ZHZSLoginCheck'
//检查更新，互联网app有效
const appUpdateInfo = {
	fxmmc:'wylq20230328ZS',
	furl: 'http://serve.bpsip.com/FRQSERVE/ZHZSCheckVersion',
	fversion:'1.1.0'
}
//const api = 'https://172.27.27.235:8094/APP/page/';
//const api = 'http://192.168.3.241:8094/LIUYANG_APP/page/'
//const api = 'http://192.168.2.250:8094/LIUYANG_APP/page/'
//设备号
var deviceId= uni.getStorageSync(fxmmc+'_deviceId');
function getUserInfo(){
	return { 
		token: uni.getStorageSync(fxmmc+'_token'),
		userId: uni.getStorageSync(fxmmc+'_userId'),
		timeOut: uni.getStorageSync(fxmmc+'_loginTime')
	}
}
/*
删除登录信息
退回登录页
*/
var removeLogin = function (){
	uni.removeStorageSync(fxmmc+'_token');
	uni.removeStorageSync(fxmmc+'_userId');
	uni.removeStorageSync(fxmmc+'_loginTime');
	uni.reLaunch({
		url: '../login/login'
	});
}

var getdata = function(url,call,data){
	let userLoginInfo = getUserInfo();
	if(userLoginInfo.timeOut && (new Date()-userLoginInfo.timeOut)/(1000*60*60) <= 8){
		uni.showLoading({
			title: '请求中..'
		});
		uni.request({
			url:api+url,
			data:data || {},
			header:{
				token:userLoginInfo.token,
				uid:userLoginInfo.userId
			},
			dataType:'json',
			method:'GET',
			sslVerify: false,
			success: (res) => {
				uni.hideLoading() 
				if(res.data.code != -1){
					call(res.data)
				}else{
					removeLogin()
				}
			},
			fail: (res) => {
				uni.hideLoading() 
			}
		})
	}else{
		removeLogin()
	}
}
var islogin = function(call){
	uni.hideLoading() 
	if(getUserInfo().userId){
		getdata("isLogin",function(){
			call(true)
		})
	}else{
		uni.reLaunch({
			url: '../login/login'
		});
	}
}	
  // 暴露出这些属性
  export default {
    api,
	removeLogin,
	authUrl,
	ftitle,
	getdata,
	islogin,
	fxmmc,
	appUpdateInfo,
	getUserInfo
  }