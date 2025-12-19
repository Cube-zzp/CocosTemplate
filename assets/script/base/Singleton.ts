// 单例类
export default class Singleton {
    private static _instance: any = null;

    constructor() {
       
    }
    // 获取单例实例的方法
    protected static getInstance<T>(): T {
        if (this._instance === null) {
            this._instance = new this();
        }
        return this._instance;
    }
}


