
import { releaseType } from "../Enum/Enum";
import { GameModel } from "../model/GameModel";
import { AdManager_WX } from "./AdManager_WX";
import { AdManager_ZJ } from "./AdManager_ZJ";

export class AdManager {
    private static isLoadAd: boolean = false;   //是否加载过广告了
    /** 初始化所有广告 */
    public static initAds() {

    }
    /** 加载所有广告 */
    public static loadAds() {
        if (this.isLoadAd) { return; }
        if (GameModel.instance.releaseType == releaseType.applet_ziJie) {
            AdManager_ZJ._ins.loadAllAd();
        } else if (GameModel.instance.releaseType == releaseType.applet_wechat) {
            AdManager_WX._ins.loadAllAd();
        }

        this.isLoadAd = true;
    }
    /** Banner 广告 */
    public static showBanner() {
        if (GameModel.instance.releaseType == releaseType.applet_ziJie) {
            AdManager_ZJ._ins.showBanner();
        } else if (GameModel.instance.releaseType == releaseType.applet_wechat) {
            AdManager_WX._ins.showBanner();
        }
    }
    /** 隐藏 Banner 广告 */
    public static hideBanner() {
        if (GameModel.instance.releaseType == releaseType.applet_ziJie) {
            AdManager_ZJ._ins.hideBanner();
        } else if (GameModel.instance.releaseType == releaseType.applet_wechat) {
            AdManager_WX._ins.hideBanner();
        }
    }
    /** 插屏广告 */
    public static showIntersAd() {
        let rType = GameModel.instance.releaseType;
        if (rType == releaseType.test_TEST) { return; }

        if (rType == releaseType.applet_ziJie) {
            AdManager_ZJ._ins.showIntersAd();
        } else if (GameModel.instance.releaseType == releaseType.applet_wechat) {
            AdManager_WX._ins.showIntersAd();
        }
    }
    /**
     * 播放视频激励广告
     * @param finishBack 视频完成回调
     * @param errorBack  视频失败回调
     */
    public static showVideoAd(finishBack?: () => void, errorBack?: () => void) {
        let rType = GameModel.instance.releaseType
        if (rType == releaseType.test_TEST) {  //测试直接成功
            if (finishBack) { finishBack(); };
            return;
        }
        if (rType == releaseType.applet_ziJie) {
            AdManager_ZJ._ins.showVideoAd(finishBack, errorBack);
        } else if (GameModel.instance.releaseType == releaseType.applet_wechat) {
            AdManager_WX._ins.showVideoAd(finishBack, errorBack);
        }
    }
    public static ShareGame(title?: string) {
        let rType = GameModel.instance.releaseType
        if (rType == releaseType.test_TEST) {  //测试直接成功
            return;
        }
        if (rType == releaseType.applet_ziJie) {
            AdManager_ZJ._ins.shareGame(title);
        } else if (GameModel.instance.releaseType == releaseType.applet_wechat) {
            // AdManager_WX._ins.showShareGame();
        }
    }
    public static login() {
        let rType = GameModel.instance.releaseType
        if (rType == releaseType.test_TEST) {  //测试直接成功
            return;
        }
        if (rType == releaseType.applet_ziJie) {
            AdManager_ZJ._ins.LoginZJ();
        } else if (GameModel.instance.releaseType == releaseType.applet_wechat) {
            // AdManager_WX._ins.login();
        }
    }
}