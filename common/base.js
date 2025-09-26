const appBaseInfo = {
	fxmmc:'JJSAPP',
	ftitle:'晋江产业信息综合管理',
	api:'http://192.168.130.65:8093/APP/page/',
	//是否为互联网
	isInternet:true,
	//是否需要设备码
	isDeviceId:true,
	//判断设备id是否有效，互联网app有效
	authUrl:'http://www.bpsip.com/FRQSERVE/ZHZSLoginCheck',
	deviceId:""
}
appBaseInfo.deviceId = uni.getStorageSync(appBaseInfo.fxmmc+'_deviceId')
function uuid(){
	//根据年月日生成uuid，减少重复率
	var mydate = new Date();
	let tid = ""+mydate.getFullYear()+(mydate.getMonth()+1)+mydate.getDate()
	var uuid = tid+'xxxxxxxx'.replace(/[x]/g, c => {
		return (c === 'x' ? (Math.random() * 16 | 0) : ('r&0x3' | '0x8')).toString(16)
	})
	return uuid;
}
			
/*获取*/
function getDeviceId(fn){
	let fid = uuid();
	uni.setStorageSync(appBaseInfo.fxmmc+'_deviceId',fid)
	appBaseInfo.deviceId = uni.getStorageSync(appBaseInfo.fxmmc+'_deviceId')
	fn&&fn()
}
//检查更新，互联网app有效
const appUpdateInfo = {
	fxmmc:'JJS20230803ZS',
	furl: 'http://www.bpsip.com/FRQSERVE/ZHZSCheckVersion',
	fversion:'1.1.1'
}
 const aTrustVPN = uni.requireNativePlugin('VPN-aTrust-aTrustVPN');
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
		if(!appBaseInfo.deviceId){
			getDeviceId(()=>{
				base.yzsbm(call)
			})
		}else{
			base.yzsbm(call)
		}
		
	},
	yzsbm:call=>{
		const that =  base;
		uni.request({
			url:appBaseInfo.authUrl+'?area='+appBaseInfo.ftitle+'&deviceId='+appBaseInfo.deviceId,
			dataType:'json',
			method:'GET',
			sslVerify: false,
			success: res => {
				call&&call(appBaseInfo.deviceId);
				if(res.data.checkResult == "success"){
					uni.reLaunch({
						url: '/pages/start/startupPage'
					});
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