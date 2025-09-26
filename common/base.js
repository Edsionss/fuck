const appBaseInfo = {
	fxmmc:'CSSAPP',
	ftitle:'长沙市财税综合信息平台',
	//api:'http://192.168.2.250:8089/CHANGSHASHI_APP/page/',
	api:'http://61.187.135.173:8095/APP/page/',
	//是否为互联网
	isInternet:true,
	//是否需要设备码
	isDeviceId:true,
	//判断设备id是否有效，互联网app有效
	authUrl:'http://serve.bpsip.com/FRQSERVE/ZHZSLoginCheck',
	deviceId:""
}
appBaseInfo.deviceId = uni.getStorageSync(appBaseInfo.fxmmc+'_deviceId')
function uuid(){
	return 'xxxxxxxxxxxxxx'.replace(/[xy]/g, c => {
		return (c === 'x' ? (Math.random() * 16 | 0) : ('r&0x3' | '0x8')).toString(16)
	})
}
if(!appBaseInfo.deviceId){
	getDeviceId()
}

/*获取*/
function getDeviceId(){
	let fid = '';
	plus.device.getInfo({
		success: function(e) {
			fid= e.uuid || uuid();
			uni.setStorageSync(appBaseInfo.fxmmc+'_deviceId',fid)
			appBaseInfo.deviceId = uni.getStorageSync(appBaseInfo.fxmmc+'_deviceId')
		},
		fail: function(e) {
			fid= e.uuid || uuid();
			uni.setStorageSync(appBaseInfo.fxmmc+'_deviceId',fid)
			appBaseInfo.deviceId = uni.getStorageSync(appBaseInfo.fxmmc+'_deviceId')
		}
	});
}
//检查更新，互联网app有效
const appUpdateInfo = {
	fxmmc:'CSS20230323ZS',
	furl: 'http://serve.bpsip.com/FRQSERVE/ZHZSCheckVersion',
	fversion:'1.1.6'
}

//一些基础方法暴露出去
const base = {
	appBaseInfo:appBaseInfo,
	api:appBaseInfo.api,
	authUrl:appBaseInfo.authUrl,
	ftitle:appBaseInfo.ftitle,
	isInternet:appBaseInfo.isInternet,
	isDeviceId:appBaseInfo.isDeviceId,
	deviceId:appBaseInfo.deviceId,
	appUpdateInfo:appUpdateInfo,
	fxmmc:appBaseInfo.fxmmc,
	//获取用户信息
	getUserInfo:()=>{
		return {
			token: uni.getStorageSync(appBaseInfo.fxmmc+'_token'),
			userId: uni.getStorageSync(appBaseInfo.fxmmc+'_userId'),
			timeOut: uni.getStorageSync(appBaseInfo.fxmmc+'_loginTime')
		}
	},
	checkDeviceCode:call =>{
		const that =  base;
		if(!appBaseInfo.isInternet&&!appBaseInfo.isDeviceId){
			that.islogin(function(){
				uni.reLaunch({
					url: '../index/index'
				});
			})
			return false;
		}
		uni.request({
			url:appBaseInfo.authUrl+'?area='+appBaseInfo.ftitle+'&deviceId='+appBaseInfo.deviceId,
			dataType:'json',
			method:'GET',
			sslVerify: false,
			success: res => {
				call&&call(appBaseInfo.deviceId);
				if(res.data.checkResult == "success"){
					that.islogin(function(){
						uni.reLaunch({
							url: '../index/index'
						});
					})
				}else{
					uni.showToast({
						title: "暂无访问权限",
						icon:'none',
						duration: 2000
					});
				}
				
			},
			fail: (res) => {
				call&&call();
			}
		})
	},
	/*
	删除登录信息
	退回登录页
	*/
	removeLogin:()=>{
		uni.removeStorageSync(appBaseInfo.fxmmc+'_token');
		uni.removeStorageSync(appBaseInfo.fxmmc+'_userId');
		uni.removeStorageSync(appBaseInfo.fxmmc+'_loginTime');
		uni.reLaunch({
			url: '../login/login'
		});
	},
	baseAjax:(param,call) =>{
		const _this = base;
		const userLoginInfo = _this.getUserInfo();
		uni.showLoading({
			title: '请求中..'
		});
		uni.request({
			url:appBaseInfo.api+param.url,
			data:param.data || {},
			header:{
				token:userLoginInfo.token,
				uid:userLoginInfo.userId
			},
			dataType:'json',
			method:param.method||'GET',
			contentType:"application/x-www-form-urlencoded",
			sslVerify: false,
			success: (res) => {
				uni.hideLoading() 
				if(res.data.code != -1){
					call(res.data)
				}else{
					_this.removeLogin()
				}
			},
			fail: (res) => {
				uni.hideLoading() 
			}
		})
	},
	getdata:(url,call,data)=>{
		const _this = base;
		const userLoginInfo = _this.getUserInfo();
		uni.showLoading({
			title: '请求中..'
		});
		uni.request({
			url:appBaseInfo.api+url,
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
					_this.removeLogin()
				}
			},
			fail: (res) => {
			console.log(res)
				uni.hideLoading() 
			}
		})
	},
	islogin:call => {
		const _this = base;
		uni.hideLoading()
		if(_this.getUserInfo().userId){
			_this.getdata("isLogin",function(){
				call(true)
			})
		}else{
			uni.reLaunch({
				url: '../login/login'
			});
		}
	}
}
  // 暴露出这些属性
  export default base;