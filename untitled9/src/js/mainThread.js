//开启任务主线程 执行服务端发来的
function mainTaskThread(){
    let node1 =null;
    let roomAddress    = ui.getConfig("roomAddress")+''
    let time       = ui.getConfig("time")+''
    let type   =  ui.getConfig("openType")+''
    let personName = ui.getConfig("personName")+''
    let videoName = ui.getConfig("videoName")+''
    logi(videoName);
    return  thread.execAsync(function () {
        sleep(1000);
        ui.closeLogWindow();
        utils.openApp(projectAppInfo.xiaohonshu.pkgName)
        sleep(10000);
        thread.execAsync(function () {
            myCome = textMatch(".*" + changeSpecialChar(personName) + " 来了").getOneNodeInfo(40000)
        })
        openApp(null,projectAppInfo.xiaohonshu.pkgName)
        if(waitExistNode(text(videoName),5000)) {
            sleep(6000);
            if ( getRunningActivity() === projectAppInfo.xiaohonshu.activity) {
                xiaohonshu(personName, videoName, time)
            }
            else {
                logd("sss" + getRunningPkg(), getRunningActivity())
                console.log("打开app错误")
            }
        }
        else {
            logd("sss" + getRunningPkg(), getRunningActivity())
            console.log("打开app错误")
        }
    })
}



function  clickAllow(){
    let checkOpen = text("允许").getOneNodeInfo(5000);
    if (checkOpen) {
        console.log("点击允许");
        checkOpen.clickCenter()
        sleep(1000);
        checkOpen = text("允许").getOneNodeInfo(1000);
        if (checkOpen) {
            checkOpen.click();
            console.log("点击允许2");
        }
    }
}

function stop(){

}