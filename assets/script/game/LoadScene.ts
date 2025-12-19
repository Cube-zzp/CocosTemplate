import { _decorator, Asset, AssetManager, assetManager, Component, director, Enum, error, Node, ProgressBar, tween, Tween } from 'cc';
import { GameCtrl } from '../ctrl/GameCtrl';
import { GameModel } from '../model/GameModel';
import { ResManager } from '../manager/ResManager';
import { Util } from '../common/Util';
import { releaseType } from '../Enum/Enum';
import { AudioManager } from '../manager/AudioManager';
import { UIManager } from '../manager/UIManager';
import { Tools } from '../common/Tools';
const { ccclass, property } = _decorator;

@ccclass('LoadScene')
export class LoadScene extends Component {
    @property(ProgressBar)
    private progressBar: ProgressBar = null;
    @property({
        type: Enum(releaseType),
        displayName: "发布类型"
    })
    public releaseType: releaseType = releaseType.test_TEST;

    protected onLoad(): void {
        let a = [[0], [0]]
        console.log(a[1][2])
        GameModel.instance.initGameModel(this.releaseType);
        AudioManager.init();
        UIManager.instance.init();
        ResManager.instance.loadBundle("homeBundle").then(bundle => {
            ResManager.instance.bundleLoadDir("homeBundle", "", this.onProgress.bind(this), this.onComplete.bind(this))
        }).catch(err => {
            console.error('[LoadScene] 加载homeBundle失败:', err);
        });
        Tools.setLocalStorage
    }



    private onProgress(finished: number, total: number): void {
        this.progressBar.progress = finished / total;
    }

    private onComplete(err: Error, assets: Asset[]): void {
        if (err) {
            error('[LoadScene] 加载bundle资源失败:', err);
            return;
        }

        if (assets?.length > 0) {
            console.log('资源加载完成');
            assets.forEach(asset => {
                if (asset?.name) {
                    ResManager.instance.setAsset(asset.name, asset);
                }
            });
        }
        tween(this.progressBar)
            .to(0.5, { progress: 1 })
            .call(() => {
                director.loadScene(GameModel.instance.HomeSceneName);
            })
            .start();
    }

}


