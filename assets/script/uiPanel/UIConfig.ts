type UIConfig = {
    /**ui预制体名称 */
    name: string,
    /**ui所在的bundle包名称 */
    bundleName: string,
    /**ui在bundle下的路径 */
    bundlePath: string,
    /**是否自动释放资源 */
    isAutoRelease: boolean,
}

export const UIConfigTable: { [k: string]: UIConfig } = {
    overUI: { name: "OverUI", bundleName: "uiBundle", bundlePath: "prefab/OverUI", isAutoRelease: true },
}


