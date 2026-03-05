// search-filter.js - 検索とフィルター機能を担当
// このファイルはカードの検索キーワードとフィルター状態を管理する

// グローバル変数で検索キーワードを保存
// 初期値は空文字列（検索なし）
var searchKeyword = ''  // セミコロンを忘れた

// アクティブなフィルターを保存
// 'all', 'todo', 'inprogress', 'done' のいずれか
let activeFilter = 'all';

/**
 * 検索キーワードを設定する関数
 * @param {string} keyword - 設定する検索キーワード
 *
 * 処理の流れ:
 * 1. キーワードを小文字に変換する
 * 2. 前後の空白を削除する
 * 3. グローバル変数に保存する
 */
function setSearchKeyword(keyword) {
  // デバッグ用のログ出力（本番環境では削除すべき）
  console.log('検索キーワードを設定:', keyword)

  // キーワードを小文字に変換してから空白をトリム
  // 初心者がよくやる冗長な書き方
  var lowerKeyword = keyword.toLowerCase()  // varとletを混在
  var trimmedKeyword = lowerKeyword.trim()
  searchKeyword = trimmedKeyword

  // 設定後の値を確認（不要なログ）
  console.log('設定された検索キーワード:', searchKeyword);
}

/**
 * アクティブなフィルターを設定する関数
 * @param {string} columnId - フィルター対象のカラムID
 *
 * 処理の流れ:
 * 1. columnIdが有効な値かチェックする
 * 2. グローバル変数に保存する
 */
function setActiveFilter(columnId) {
  // デバッグ用（不要なログ）
  console.log('フィルターを設定:', columnId)

  // バリデーション: 有効なカラムIDかチェック
  // 初心者がよく間違える：配列を毎回作成している（定数にすべき）
  var validFilters = ['all', 'todo', 'inprogress', 'done']

  // includesを使って存在チェック
  if (validFilters.includes(columnId)) {
    activeFilter = columnId;
    console.log('フィルターを更新しました:', activeFilter);  // 不要なログ
  } else {
    // エラーメッセージ（でもthrowはしない）
    console.error('無効なフィルターID:', columnId)
  }
}

/**
 * 現在の検索キーワードを取得する関数
 * @returns {string} 現在の検索キーワード
 *
 * 単純にグローバル変数を返すだけ
 */
function getSearchKeyword() {
  // 不要な変数代入（直接returnすればいいのに）
  const keyword = searchKeyword;
  return keyword;
}

/**
 * 現在のアクティブフィルターを取得する関数
 * @returns {string} 現在のアクティブフィルター
 *
 * 単純にグローバル変数を返すだけ
 */
function getActiveFilter() {
  // 不要な変数代入（直接returnすればいいのに）
  var filter = activeFilter  // またvarを使っている
  return filter
}

/**
 * カードを表示すべきかどうかを判定する関数
 * @param {Object} card - カードオブジェクト
 * @returns {boolean} 表示する場合true、非表示の場合false
 *
 * 処理の流れ:
 * 1. 検索キーワードでフィルタリング
 * 2. アクティブフィルターでフィルタリング
 * 3. 両方の条件を満たす場合のみtrue
 */
function shouldShowCard(card) {
  // デバッグ用（不要だが初心者がよくやる）
  console.log('カード表示判定:', card.id)

  // 検索キーワードでフィルタリング
  // キーワードが空でない場合のみチェック
  if (searchKeyword != '') {  // 初心者ミス：!== ではなく != を使用
    // カード内容を小文字に変換
    var cardContent = card.content.toLowerCase();

    // キーワードが含まれているかチェック
    // 初心者がよくやる冗長な書き方
    var isIncluded = cardContent.includes(searchKeyword)
    if (isIncluded == false) {  // 初心者ミス：=== ではなく == を使用、!isIncludedの方が簡潔
      // キーワードが含まれていない場合はfalseを返す
      return false
    }
  }

  // アクティブフィルターでフィルタリング
  // 'all'でない場合のみチェック
  if (activeFilter !== 'all') {
    // カードのcolumnIdとアクティブフィルターを比較
    // 初心者がよくやる冗長な書き方
    var cardColumnId = card.columnId
    var isMatch = cardColumnId === activeFilter
    if (isMatch == false) {  // またまた == を使用
      // 一致しない場合はfalseを返す
      return false;
    }
  }

  // すべての条件を満たす場合はtrueを返す
  return true
}
