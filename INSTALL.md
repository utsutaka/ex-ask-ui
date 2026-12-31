# ask-ui インストール手順

ask-ui を、Claude Code に入れる手順です。プラグインとして入れる方法(推奨)と、リポジトリを取得してフォルダをコピーする方法があります。どちらか一方を使ってください。ask-ui の使い方は [README.md](./README.md) を参照してください。

手順の流れは、次のとおりです。

1. 前提のソフト(Node.js、Chrome、chrome-devtools-mcp など)を入れる
2. インストール先を決める
3. ask-ui を入れる(プラグインとして入れると、フックの設定も一緒に入ります)
4. 動作を確認する

コピーで入れていた方が、プラグインに切り替える場合は、「3.3 コピーからプラグインに切り替える」も実施してください。

## 1. 前提のソフトを入れる

### 1.1 必要なもの

| 名前 | 区分 | 提供元 | 条件 |
| --- | --- | --- | --- |
| Node.js(LTS)と npm | 必須 | Node.js | ask-ui のスクリプトと chrome-devtools-mcp の実行に必要。動作を検証したバージョンは v26.12.1 |
| Chrome | 必須 | Google | 現行の安定版以降 |
| chrome-devtools-mcp | 必須 | claude-plugins-official | 窓を表示する設定(既定)で動かすこと |
| yomiyasu | 任意 | nanaism/yomiyasu | 質問文の推敲に使う。Python が必要。なくても質問は表示される。検証したバージョンは 2.4.0 |
| Python | 任意 | python.org | yomiyasu の同梱スクリプトの実行に必要。検証したバージョンは 3.14.7(必要なバージョンは未確認) |
| frontend-design | 任意 | claude-plugins-official | 画面デザインの指針。実行時には使わない |


### 1.2 依存するプラグインを入れる

プラグインはすべて「マーケットプレイスを導入してから、`/plugin` のパネルでインストールする」方法で入れます。

| プラグイン | マーケットプレイス | マーケットプレイスの導入 |
| --- | --- | --- |
| chrome-devtools-mcp | `claude-plugins-official` | 不要(最初から使えます) |
| frontend-design(任意) | `claude-plugins-official` | 不要(最初から使えます) |
| yomiyasu(任意) | `yomiyasu` | 必要 |

`claude-plugins-official` は最初から使えますが、その中のプラグインは、最初は導入されていません。手順 2〜3 で導入してください。

1. マーケットプレイスの導入が必要なプラグインだけ、次のコマンドを実行します

    ```text
    /plugin marketplace add nanaism/yomiyasu
    ```

2. `/plugin` を実行して、パネルを開きます。上部に Discover、Installed、Marketplaces、Errors、Stats のタブが並びます
3. Discover のタブで、プラグインの名前を入力して検索し、`Enter` で詳細を開いて、インストールします(`Ctrl+S` で、マーケットプレイスによる絞り込みができます)
4. chrome-devtools-mcp を入れた場合は、Claude Code を再起動します

パネルの表示や、インストールのボタンの名前は、バージョンによって異なる場合があります。

出典: code.claude.com の「Create a marketplace」と「Install and manage plugins」


### 1.3 Node.js、Chrome、Python を入れる

この 3 つは、マーケットプレイスの対象外です。Windows では、Node.js と Python を winget で入れる方法を推奨します。macOS と Linux では、各公式サイトの案内に従ってください。

Node.js は必須です。Python は yomiyasu を使う場合に必要です。

#### Node.js(必須)

次のコマンドで、LTS を入れます。

```text
winget install OpenJS.NodeJS.LTS
```

Node.js のバージョンを切り替えて使う場合は、nvm-windows を使います。

```text
winget install CoreyButler.NVMforWindows
nvm install lts
nvm use lts
```

- nvm-windows は、Node.js が別に入っていると、バージョンが切り替わらない場合があります。先に、元の Node.js を削除してください
- `nvm install` と `nvm use` は、管理者権限が必要な場合があります

確認するには、新しいターミナルで `node --version` を実行します。

#### Python(yomiyasu を使う場合のみ)

```text
winget install Python.Python.3.14
```

確認するには、新しいターミナルで `python --version` を実行します。必要なバージョンは未確認です。検証したバージョンは 3.14.7 です。

#### Chrome

Google の公式サイトの案内に従って入れます。

出典: winget-pkgs のマニフェスト(OpenJS.NodeJS.LTS、Python.Python.3.14、CoreyButler.NVMforWindows)、nvm-windows の README


## 2. インストール先を決める

入れるときに、効く範囲(スコープ)を決めます。

| スコープ | 効く範囲 |
| --- | --- |
| ユーザー | すべてのプロジェクト(自分の端末だけ) |
| プロジェクト | そのプロジェクトだけ(設定を、リポジトリに入れて共有できる) |

出典: code.claude.com の「Choose an install scope」

## 3. ask-ui を入れる

### 3.1 プラグインとして入れる(推奨)

Claude Code で、次の 2 つを実行します。

```text
/plugin marketplace add utsutaka/ex-ask-ui
/plugin install ask-ui@ex-ask-ui
```

画面で、インストール先(スコープ)を選びます。表示に従い、`/reload-plugins` を実行するか、Claude Code を再起動します。

ターミナルから入れる場合は、次のように実行します。スコープは、指定しなければユーザーです。

```text
claude plugin marketplace add utsutaka/ex-ask-ui
claude plugin install ask-ui@ex-ask-ui --scope project
```

入れると、スキルの名前は `ask-ui:ask-ui` になります。ふだんの頼み方(「どれにするか聞いて」など)は、そのまま使えます。

### 3.2 リポジトリを取得してコピーする

プラグインの仕組みを使わない場合や、中身を手元で直して使う場合の方法です。

1. このリポジトリを取得します(`git clone https://github.com/utsutaka/ex-ask-ui.git`。ZIP でダウンロードしてもかまいません)
2. 取得した中の `plugins/ask-ui/skills/ask-ui/` フォルダを、次のどちらかの `skills` フォルダに、フォルダごとコピーします(`skills` フォルダがなければ、先に作ります)
    - プロジェクトスコープ: `<プロジェクト>/.claude/skills/`
    - ユーザースコープ: `~/.claude/skills/`(Windows では `C:\Users\<名前>\.claude\skills\`)
3. `.claude/skills/ask-ui/SKILL.md` の形になっていることを確認します
4. 「4. フックについて」の「コピーで入れた場合の設定」を実施します
5. Claude Code を再起動します

この方法では、スキルの名前は `ask-ui` です。

### 3.3 コピーからプラグインに切り替える

コピーしたスキルとフックが残っていると、二重に動きます。次の 2 つを行ってから、「3.1 プラグインとして入れる(推奨)」を実施してください。

1. `.claude/skills/ask-ui/` フォルダ(プロジェクトと、ホームフォルダの両方)を削除します
2. `settings.json` から、フックの項目(`remind-report.mjs` を呼ぶもの)を削除します

## 4. フックについて

次のフックを使います。プラグインとして入れた場合は含まれているため、設定を書く必要はありません。

| フック | 動くとき | 役割 | スクリプト |
| --- | --- | --- | --- |
| `UserPromptSubmit` | 依頼を送信したとき | 返答を書き始める前に、これから書くものが質問、議論、報告、説明のどれかを判断し、ask-ui の書式で出す(図表がブラウザを要するときは画面、そうでなければ文章版かふつうの返答)よう、短い注意を毎回差し込みます。注意には、質問は 1 回に 1 問ずつ出すこと(まとめて聞くよう頼んだときは、1〜4 問まで)と、1 件目に全体の件数(「質問は全 N 件」)を示すことも含まれます。極端に短い入力(10 文字未満)は除きます。入力に「報告」「レポート」「調査結果」「説明」「解説」の語があるときは、図表がつくなら画面で出すことを名指しした 1 文を足します。送信は止めません | `remind-report.mjs` |

- プラグインとして入れた場合、フックだけを止めることはできません。止める場合は、`/plugin` で、プラグインごと無効にします
- フックを使わず、CLAUDE.md の 1 行で案内する形にしたい場合の文は、次のとおりです。起動は確率的です

    ```text
    質問、議論、調査の報告、説明を書く前に、図表がブラウザでないと表示できないもの(SVG、mermaid の図、画面のモック)かを考える。つくときは ask-ui の画面で、つかないときは ask-ui の書式の文章版(報告・説明はふつうの返答)で出す。
    ```

- 起動率の目安(許可モード default、各例文 3〜5 回の測定): 質問は 100%(39 / 39)、説明は、フックなしで 95%、ありで 100%、報告は、フックなしで 44%、ありで 72% でした。この測定値は、報告・説明の合図の語で絞っていた旧方式のものです(2026-11-08 に、毎回の注意に改めました)。新方式(2026-11-08 の測定、各例文 3〜5 回)は、報告が、フックなしで 56%(14 / 25)、ありで 40%(10 / 25)、説明が、フックなしで 95%、ありで 85%、質問が、フックなしで 100%(39 / 39)、ありで 92%(36 / 39)でした。差は測定のばらつきの範囲で、フックによる改善は測れていません。名指しの 1 文を足した混成案(同日の再測定)は、報告が 60%(15 / 25)、説明が 80%(16 / 20)、質問が 87%(34 / 39)で、フックなしとの差は、やはりばらつきの範囲でした。フックを入れても、報告・説明が ask-ui の書式で出ないことがあります。これらの測定は、注意に、質問を 1 問ずつ出す指示と、1 件目に全体の件数を示す指示を足す前(機能 009)のもので、変更後は測っていません。測定値は、書き換えていません

### コピーで入れた場合の設定

スキルを置いたのと同じスコープの `settings.json` に、次の内容を書きます。すでに `hooks` がある場合は、`UserPromptSubmit` の配列に項目を足します。同じフックを、両方のスコープに書かないでください。

プロジェクトスコープ(`<プロジェクト>/.claude/settings.json`):

```json
{
    "hooks": {
        "UserPromptSubmit": [
            {
                "hooks": [
                    {
                        "type": "command",
                        "command": "node \"$CLAUDE_PROJECT_DIR/.claude/skills/ask-ui/scripts/remind-report.mjs\"",
                        "timeout": 10
                    }
                ]
            }
        ]
    }
}
```

ユーザースコープ(`~/.claude/settings.json`):

```json
{
    "hooks": {
        "UserPromptSubmit": [
            {
                "hooks": [
                    {
                        "type": "command",
                        "command": "node \"$HOME/.claude/skills/ask-ui/scripts/remind-report.mjs\"",
                        "timeout": 10
                    }
                ]
            }
        ]
    }
}
```

Git Bash を入れていない Windows では、`$HOME` が展開されるかを確認していません。動かない場合は、ホームフォルダの絶対のパスを書いてください。

## 5. そのほかの準備

- 作業用のフォルダは、プロジェクトの規則の指定、Claude Code の scratchpad、OS の temp の順で、最初に使えるものに作られ、使い終わると削除されます。プロジェクトの中に決め打ちの場所はないため、`.gitignore` の追加は要りません(プロジェクトの規則で、プロジェクト内のフォルダを指定した場合は、そのフォルダを `.gitignore` に追加してください)
- chrome-devtools-mcp を、まだ入れていない場合は、本書の「1.2 依存するプラグインを入れる」で入れます

### cockpit(受信箱)と一緒に使う場合(任意)

ask-ui だけで使う場合は、この節の作業は要りません。cockpit プラグインは ask-ui には含まれないため、別に入れます(Node.js 24 以上が必要です)。入れると、次に AskUI が質問を出すときから、受信箱を使います。追加の設定は要りません

## 6. 動作を確認する

1. プラグインとして入れた場合は、Claude Code で `/plugin` を開き、Installed のタブに `ask-ui` が出ることを確認します
2. `/skills` を実行し、一覧に `ask-ui` が出ることを確認します
3. Claude Code で、「どちらの色がいいか、画面で見せて選ばせて」のように頼み、ブラウザの窓に質問が表示されることを確認します

窓が開かない場合は、chrome-devtools-mcp が、窓を表示する設定(`--headless` なし)で動いているかを確認してください。

## 7. 更新と削除

### 更新

コピーで入れた場合は、新しい版を取得し、`.claude/skills/ask-ui/` を削除してから、コピーし直します。

プラグインとして入れた場合は、次を実行します。

```text
claude plugin marketplace update ex-ask-ui
claude plugin update ask-ui@ex-ask-ui
```

自動で更新したい場合は、`/plugin` の Marketplaces のタブで、`ex-ask-ui` の自動更新を有効にします。

### 削除

コピーで入れた場合は、`.claude/skills/ask-ui/` フォルダと、`settings.json` のフックの項目を削除して、Claude Code を再起動します。

プラグインとして入れた場合は、次を実行します。

```text
/plugin uninstall ask-ui@ex-ask-ui
```

### winget で入れたソフトの更新と削除

「1.3」で winget を使って入れた Node.js、nvm-windows、Python の更新と削除の方法です。

#### 入れたものを確認する

```text
winget list OpenJS.NodeJS.LTS
winget list Python.Python
winget list CoreyButler.NVMforWindows
```

#### 更新する

更新できるものの一覧を表示します。

```text
winget upgrade
```

パッケージ ID を指定して、更新します。

```text
winget upgrade --id OpenJS.NodeJS.LTS
winget upgrade --id CoreyButler.NVMforWindows
winget upgrade --id Python.Python.3.14
```

- `winget upgrade --all` で、更新できるものを一度にすべて更新できます。ask-ui と関係のないソフトも更新されるため、使う場合は一覧を確認してください
- `OpenJS.NodeJS.LTS` の更新は LTS の範囲で行われます
- Python は、パッケージ ID がマイナーバージョンごとに分かれています(例: `Python.Python.3.14`、`Python.Python.3.15`)。`winget upgrade` で更新されるのは、同じマイナーバージョンの新しいバージョンです。次のマイナーバージョンを使う場合は、そのパッケージ ID を `winget install` で入れてください
- nvm-windows で入れた Node.js の更新は `nvm install lts` で新しいバージョンを入れ、`nvm use lts` で切り替えます

#### 削除する

```text
winget uninstall --id OpenJS.NodeJS.LTS --source winget
winget uninstall --id Python.Python.3.14 --source winget
winget uninstall --id CoreyButler.NVMforWindows --source winget
```

- `--source winget` は、Microsoft Store の契約の確認が表示されるのを避けるための指定です
- winget で削除できない場合は、Windows の「設定」の「アプリ」から削除できます
- nvm-windows で入れた Node.js は、`nvm uninstall <バージョン>` で個別に削除します。`nvm list` で、入っているバージョンを確認できます
- Node.js を削除すると、ask-ui のスクリプトと chrome-devtools-mcp が動かなくなります。Python を削除すると、yomiyasu による推敲が使えなくなります(質問の表示は続けられます)

出典: Microsoft Learn の winget の `upgrade` と `uninstall` コマンド、winget-pkgs のマニフェスト、nvm-windows の README

## 8. うまくいかない場合

| 症状 | 確認すること |
| --- | --- |
| `/skills` に `ask-ui` が出ない | `/plugin` の Installed と Errors のタブ。`/reload-plugins` か、Claude Code の再起動 |
| 質問が文章で出る(画面が出ない) | プラグインが有効か。図表がついていない質問と、ask-ui が使えないとき(chrome-devtools の MCP サーバーが動いていない、など)は、文章版で出るのが正しい動作です |
| フックが 2 回動く | 以前の方法で `settings.json` に書いたフックが残っていないか(「3.3 コピーからプラグインに切り替える」) |
| ブラウザの窓が開かない | chrome-devtools-mcp が入っているか。窓を表示する設定か(`--headless` なし)。ポップアップのブロック |
| `node` が見つからない | Node.js が入っているか。新しいターミナルで `node --version` を実行して確認する |
| 報告の依頼で、画面が使われない | 図表(SVG、mermaid の図、画面のモック)がついていない報告は、ふつうの返答で出るのが正しい動作です。フックがあっても、画面が使われないことがあります(起動率の目安は、「4. フックについて」を参照) |

出典: code.claude.com の「Install and manage plugins」
