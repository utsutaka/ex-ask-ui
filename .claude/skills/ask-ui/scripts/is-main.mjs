// スクリプトが直接実行されたか(ほかのモジュールから import されたのではないか)を判定する
// 使い方: if (isMain(import.meta.url)) { process.exitCode = main(process.argv); }

import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Node.js は起動したファイルをリンクをたどった実体のパスで読み込むが、process.argv[1] はコマンドに書いたパスのままになる。
// シンボリックリンクやジャンクション経由で起動しても判定できるよう、両方を実体のパスにそろえて比べる
export function isMain(metaUrl) {
    if (!process.argv[1]) {
        return false;
    }
    try {
        return realpathSync.native(fileURLToPath(metaUrl)) === realpathSync.native(process.argv[1]);
    } catch {
        // 実体のパスが求められない(起動したファイルが見つからない)ときは、直接実行とみなさない
        return false;
    }
}
