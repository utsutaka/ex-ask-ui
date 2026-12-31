// cockpit へ送る 2 つのファイル(item.json と view.html)を、質問・議論の票、または報告から作るスクリプト
// 使い方: node build-cockpit.mjs <入力.json> <出力フォルダ> [--kind report|explain]
// 終了コード: 0 = 成功、1 = 入力の検証に失敗、2 = 入出力の失敗(引数の誤りを含む)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildFormHtml, buildReportHtml, KIND_SETTINGS } from './build-pages.mjs';
import { validateQuestionSet, validateReport } from './validate-input.mjs';
import { isMain } from './is-main.mjs';

const USAGE = '使い方: node build-cockpit.mjs <入力.json> <出力フォルダ> [--kind report|explain]';
// cockpit が受け付ける上限
const MAX_LABEL = 200;
const MAX_VIEW_BYTES = 10 * 1024 * 1024;
// 報告の画面の案内。cockpit では、閉じる操作がないため、後ろの文を外す
const CLOSE_GUIDE = '回答は求めていません。読み終えたら「閉じる」を押してください';

const shorten = (text) => (text.length <= MAX_LABEL ? text : `${text.slice(0, MAX_LABEL - 1)}…`);

function fail(errors) {
    const error = new Error('入力の検証に失敗しました');
    error.validationErrors = errors;
    throw error;
}

/** 票(質問・議論)、または報告(kind を指定)から、item と view.html の内容を作る */
export function buildCockpit(data, kind) {
    if (kind === undefined) {
        const validation = validateQuestionSet(data, { withWarnings: false });
        if (!validation.ok) fail(validation.errors);
        const entries = data.items.map((item) => (data.kind === 'question'
            ? {
                id: item.id,
                title: shorten(item.title),
                multiple: item.multiple === true,
                options: item.options.map((option) => ({ id: option.id, label: shorten(option.label) })),
            }
            : { id: item.id, title: shorten(item.title) }));
        return { item: { version: 1, kind: data.kind, entries }, viewHtml: buildFormHtml(data) };
    }
    if (!Object.hasOwn(KIND_SETTINGS, kind)) {
        throw new Error(`--kind は report または explain にしてください: ${kind}`);
    }
    const validation = validateReport(data, { withWarnings: false });
    if (!validation.ok) fail(validation.errors);
    const html = buildReportHtml(data, kind);
    if (!html.includes(CLOSE_GUIDE)) throw new Error('報告の画面に、案内の文がありません');
    return {
        item: { version: 1, kind, entries: [{ id: 'report', title: shorten(data.title) }] },
        viewHtml: html.replace(CLOSE_GUIDE, () => '回答は求めていません'),
    };
}

export function main(argv) {
    const args = argv.slice(2);
    const kindAt = args.indexOf('--kind');
    const kind = kindAt >= 0 ? args[kindAt + 1] : undefined;
    const positional = args.filter((_, index) => kindAt < 0 || (index !== kindAt && index !== kindAt + 1));
    if (positional.length !== 2 || (kindAt >= 0 && kind === undefined)) {
        console.error(USAGE);
        return 2;
    }
    const [input, outDir] = positional;
    try {
        const { item, viewHtml } = buildCockpit(JSON.parse(readFileSync(input, 'utf8')), kind);
        if (Buffer.byteLength(viewHtml) > MAX_VIEW_BYTES) throw new Error('画面が大きすぎます(10 MiB まで)');
        mkdirSync(outDir, { recursive: true });
        writeFileSync(join(outDir, 'item.json'), JSON.stringify(item));
        writeFileSync(join(outDir, 'view.html'), viewHtml);
        console.log(outDir);
        return 0;
    } catch (error) {
        if (error.validationErrors !== undefined) {
            console.error(`${error.message}: ${JSON.stringify(error.validationErrors)}`);
            return 1;
        }
        console.error(`cockpit へ送るファイルを作れません: ${error.message}`);
        return 2;
    }
}

if (isMain(import.meta.url)) {
    process.exitCode = main(process.argv);
}
