import { _decorator, Asset, assetManager, AssetManager, Button, Component, director, error, Node, Pool, Sprite, utils } from 'cc';
import { Util } from '../common/Util';
import { ResManager } from '../manager/ResManager';
import { GameModel } from '../model/GameModel';
import { AudioManager } from '../manager/AudioManager';
import { UIManager } from '../manager/UIManager';
import { PoolManager } from '../manager/PoolManager';
import { Tools } from '../common/Tools';
import { LoadTools } from '../common/LoadTools';
const { ccclass, property } = _decorator;

@ccclass('HomeScene')
export class HomeScene extends Component {

    protected onLoad(): void {

        // assetManager.loadBundle('mainGameBundle', (err: Error, bundle: AssetManager.Bundle) => {
        //     if (err) {
        //         console.error('[HomeScene] 加载mainGameBundle失败:', err);
        //         return;
        //     }
        //     else {
        //         console.log('[HomeScene] 加载mainGameBundle成功');
        //     }
        //     + bundle.preloadDir("")
        // });

        ResManager.instance.loadBundle("mainGameBundle").then(bundle => {
            console.log("Bundle", bundle)
            ResManager.instance.bundleLoadDir("mainGameBundle", "", this.onProgress.bind(this), this.onComplete.bind(this))
        }).catch(err => {
            console.error('[LoadScene] mainGameBundle:', err);
        });
    }
    protected start(): void {
        GameModel.instance.MainGameSceneName
        AudioManager.playMusic("bgm", 1);
        // UIManager.instance.showUI("overUI")
        let a: Promise<Node[]> = LoadTools._ins.loadPrefabByFrame("菜谱", 1, 200, true)
        a.then(nodes => {
            console.log(nodes)
        })
        this.testFrameNode()
    }

    async testFrameNode() {
        let nodes = await LoadTools._ins.loadPrefabByFrame("菜谱", 1, 200, true)
        console.log(nodes)
    }

    play(): void {
        console.log("play");
        // AudioManager.playSound("gz", 0.5);
        //AudioManager.playLongSound("homeBobao",0.5);
        ResManager.instance.clearBundleAssets("homeBundle")
        director.loadScene("MainGameScene");
    }
    protected onEnable(): void {

    }
    protected onDisable(): void {

    }

    private onProgress(finished: number, total: number): void {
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
            console.log('资源加载完成:', ResManager.instance.assetsCache);
        }
    }
}


