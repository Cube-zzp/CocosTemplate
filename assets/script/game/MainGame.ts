import { _decorator, Component, Node, v3 } from 'cc';
import { PoolManager } from '../manager/PoolManager';
const { ccclass, property } = _decorator;

@ccclass('MainGame')
export class MainGame extends Component {
    start() {
        let a = PoolManager.Spawn("红按钮", this.node, v3(0, 0))
        let b = PoolManager.Spawn("冬瓜", this.node, v3(0, 0))
        console.log(a, b);
    }

    update(deltaTime: number) {

    }
}


