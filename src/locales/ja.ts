/** Japanese locale (in progress; untranslated entries retain English). */
import type { Translations } from "./index";

export const ja: Translations = {
	// ---- Commands (command palette) & ribbon ---------------------------
	commands: {
		openHome: "ホームダッシュボードを開く",
		focusSearch: "ダッシュボードの検索欄にフォーカス",
		newNote: "新規ノートを作成（既定の場所）",
		newDrawing: "新規Excalidraw図面を作成",
		recordVoice: "音声録音を開始・停止",
		openDailyNote: "今日のデイリーノートを開く",
		runSetup: "Hearthの初期設定を行う",
		searchTips: "検索のヒントを表示",
		switchDashboard: (n: number) => `ダッシュボード ${n} に切り替え`,
		openDashboard: (n: number) => `ダッシュボード ${n} を開く`,
		nextDashboard: "次のダッシュボード",
		previousDashboard: "前のダッシュボード",
	},
	ribbon: {
		openHome: "Hearthのホームを開く",
	},

	// ---- Notices (transient toasts) ------------------------------------
	notices: {
		couldNotCreateNote: "Hearth：新規ノートを作成できませんでした。",
		operonTaskMissing:
			"Hearth: that Operon task's note is no longer in the vault.",
		operonRechecked: "Hearth: rechecked the Operon connection.",
		operonWriteFailed: (reason: string) => `Hearth: Operon refused the change — ${reason}`,
		/** A refused create, with the Operon setting that decided the target —
		 * the error alone names a configured target without saying which one. */
		operonCreateFailed: (reason: string, where: string) =>
			`Hearth: Operon refused to create the task — ${reason} ${where} ` +
			"Change it in Operon's settings, or pick a different target under “New tasks” " +
			"in this card's settings.",
		/** The mutation may have landed. Hearth has already spent its one legal
		 * recovery attempt, so the honest report is "unknown", not "failed" —
		 * and never an offer to retry, which could apply the change twice. */
		operonWriteUnknown: (reason: string) =>
			`Hearth: Operon couldn't confirm whether the change was applied (${reason}). ` +
			"The card has been re-read — check the task before trying again.",
		enableExcalidraw:
			"Hearth: enable the Excalidraw plugin to create drawings.",
		excalidrawCommandMissing:
			"Hearth: couldn't find Excalidraw's \"new drawing\" command.",
		enableAudioRecorder: "Hearth：コアプラグインのオーディオレコーダーを有効にしてください。",
		couldNotRecordVoice: "Hearth：音声録音を開始できませんでした。",
		enableDailyNotes: "Hearth：コアプラグインのデイリーノートを有効にしてください。",
		couldNotOpenDaily: "Hearth：今日のデイリーノートを開けませんでした。",
		couldNotOpenPeriodic: "Hearth: Periodic Notes couldn't make that note.",
		couldNotCreateJournalNote: "Hearth: Journals couldn't make that note.",
		commandNotFound: (id: string) => `Hearth：コマンドが見つかりません：${id}`,
		couldNotCreateNoteForDay: (day: string) =>
			`Hearth：${day} のノートを作成できませんでした。`,
		couldNotCreateEventNote: "Hearth：その予定のノートを作成できませんでした。",
		taskNotesCreateFailed: "Hearth: couldn't run TaskNotes: Create new task.",
		tasksPluginCreateFailed: "Hearth: couldn't run the Tasks plugin's create-task dialog.",
		tasksPluginNoTarget: "Hearth: pick where new tasks go in this card's settings.",
		tasksPluginNoDailyNotes:
			"Hearth: enable the core Daily notes plugin, or pick a note for new tasks in this card's settings.",
		tasksPluginNoteMissing: (path: string) =>
			`Hearth: no note at "${path}" for new tasks — pick another in this card's settings.`,
		taskChangedOnDisk: "Hearth：タスクが変更されたため、再読み込みしました。",
		couldNotOpenTaskNote: "Hearth：タスクのノートを開けませんでした。",
		couldNotUpdateTaskStatus: "Hearth：タスクのステータスを更新できませんでした。",
		couldNotCompleteRecurring:
			"Hearth: couldn't mark the recurring task instance complete.",
		couldNotUndoRecurring:
			"Hearth: couldn't undo the recurring task completion.",
		couldNotAddKanbanCard: "Hearth：カンバンボードにカードを追加できませんでした。",
		couldNotConvertCard: "Hearth：カードをノートに変換できませんでした。",
		templaterNoTemplate: (path: string) =>
			`Hearth：テンプレートが見つかりません：${path}`,
		templaterFailed: (name: string) =>
			`Hearth: Templater didn't create a note from ${name}.`,
		templaterCreated: (path: string) => `Hearth：${path} を作成しました。`,
		newNoteTemplaterMissing:
			"Hearth: the “New note” button is set to a Templater template, but " +
			"Templater isn’t enabled — making a blank note instead.",
		exported: "Hearth：エクスポートしました。",
		layoutExported: "Hearth：レイアウトをエクスポートしました。",
		layoutImported: "Hearth：レイアウトをインポートしました。",
		layoutImportError: (error: string) => `Hearth: ${error}`,
		exportedToVault: (file: string) =>
			`Hearth: saved ${file} to your vault's root folder.`,
		exportFailed: "Hearth：エクスポートファイルを保存できませんでした。",
		cardCopied: "カードをダッシュボードにコピーしました。",
	},

	// ---- The home view -------------------------------------------------
	view: {
		displayName: "ホーム",
	},

	// ---- Header / search bar -------------------------------------------
	header: {
		newNote: "新規ノート",
		newNoteAria: "新規ノートを作成",
		searchOnline: "ウェブ検索",
		searchOnlineAria: "現在の検索語でウェブ検索",
		searchOnlinePickAria: "検索エンジンを選択",
		searchEngineDefault: (name: string) => `${name}（既定）`,
	},
	search: {
		placeholder: "保管庫内を検索",
		noMatches: "一致する項目がありません",
		noMatchingCommands: "一致するコマンドがありません",
		tips: {
			title: "検索バーでできること",
			intro: "Hearthの検索バーに以下の例を入力してください。",
			introTry: "例をクリックすると試すことができます。",
			findHeading: "ノートを探す",
			answersHeading: "即時回答",
			off: "オフ",
			settingsHint:
				"Switch answers on or off in Settings → Search, per board in the board's settings, or per search-bar card.",
			tryAria: (example: string) => `「${example}」を試す`,
			openRow: "検索のヒント",
			openRowDesc: "検索バーの機能一覧",
			newHint: "新機能：検索バーで質問に回答",
			newHintDesc: "計算・為替・株価・天気・Wikipediaなどの検索機能",
			dismiss: "閉じる",
			find: {
				name: {
					title: "名前とパス",
					desc: "入力した文字でノート・ファイル・フォルダを名前から検索します。文字の一部を省略しても検索できます。",
					examples: ["meeting", "proj/notes"],
				},
				tag: { title: "Tags", desc: "Start with # to find notes by tag.", examples: ["#project"] },
				property: {
					title: "プロパティ",
					desc: "key:value でfrontmatterのプロパティを検索します。",
					examples: ["status:done", "author:ada"],
				},
				command: {
					title: "コマンド",
					desc: "> で始めるとコマンドを実行できます。",
					examples: [">daily note", ">toggle"],
				},
			},
			features: {
				calc: {
					title: "計算機",
					desc: "四則演算・百分率・単位・基数変換。= で始めると計算として処理します。",
					examples: ["1+1", "20% of 150", "10 km to mi", "FF hex to decimal"],
				},
				currency: {
					title: "通貨",
					desc: "当日の為替レートで換算し、通貨ペアのチャートを表示します。",
					examples: ["20 CZK to EUR", "100 euros in dollars", "eur/usd"],
				},
				market: {
					title: "株式・投資信託・暗号資産",
					desc: "最新の価格とチャートを表示します。$ や stock、price などを使用します。",
					examples: ["$AAPL", "apple stock", "bitcoin price"],
				},
				weather: {
					title: "天気",
					desc: "任意の場所の現在の天気と今後の予報を表示します。",
					examples: ["weather Prague", "london forecast"],
				},
				wiki: {
					title: "Wikipedia",
					desc: "記事の概要を表示します。:de や :ja などでWikipediaの言語を指定します。",
					examples: ["wiki Alan Turing", "wiki:de Prag"],
				},
				chance: {
					title: "コイン・サイコロ・乱数",
					desc: "Enterキーでもう一度抽選します。",
					examples: ["coin flip", "roll 2d6", "random 1-10"],
				},
				date: {
					title: "日付",
					desc: "日数や日付を計算します。",
					examples: ["days until 2026-12-24", "today + 45 days", "next friday"],
				},
				time: {
					title: "世界時計",
					desc: "指定した都市の時刻と現在地との時差を表示します。",
					examples: ["time in Tokyo", "new york time"],
				},
			},
		},
		instant: {
			copyHint: "Enterでコピー",
			openHint: "Enterで詳細を表示",
			copied: (value: string) => `${value} をコピーしました`,
			copyFailed: "クリップボードにコピーできませんでした",
			loading: "読み込み中…",
			invalid: "有効な式ではありません",
			noQuote: (query: string) => `「${query}」の市場データがありません`,
			externalOff: "Hearthの設定で外部通信が無効になっています",
			rate: (from: string, rate: string, to: string) => `1 ${from} = ${rate} ${to}`,
			days: (n: number) => `${n} 日`,
			today: "今日",
			inDays: (n: number) => (n === 1 ? "明日" : `${n} 日後`),
			daysAgo: (n: number) => (n === 1 ? "昨日" : `${n} 日前`),
			week: (n: number) => `第${n}週`,
			sameTime: "現在地と同じ時刻",
			offset: (hours: string) => `現在地との時差：${hours}時間`,
			noPlace: (place: string) => `「${place}」という場所は見つかりませんでした`,
			noArticle: (query: string) => `「${query}」のWikipedia記事が見つかりませんでした`,
			heads: "表",
			tails: "裏",
			coin: "コイントス",
			between: (min: string, max: string) => `${min}〜${max} の乱数`,
			againHint: "Enterでもう一度実行",
		},
	},

	// ---- Shared confirm dialog -----------------------------------------
	confirm: {
		confirm: "確認",
		cancel: "キャンセル",
		ok: "OK",
	},

	// ---- "What's new" release-notes dialog -----------------------------
	whatsNew: {
		title: "Hearthの新機能",
		intro: "更新ありがとうございます。前回の確認以降の変更内容です。",
		/** Shown instead of {@link intro} when there are headlines to click. */
		introHint:
			"Thanks for updating! Here's what's changed since you last checked — " +
			"click any line to read the details.",
		close: "確認しました",
		footer: "詳細はプラグインのREADMEをご覧ください。",
		/** The Added / Changed / Fixed group labels. */
		kinds: {
			added: "新機能",
			changed: "変更",
			fixed: "修正",
			removed: "削除",
			deprecated: "非推奨",
			security: "セキュリティ",
			other: "その他",
		},
		filterPlaceholder: "変更内容を絞り込み…",
		expandAll: "すべて展開",
		collapseAll: "すべて折りたたむ",
		noMatches: (query: string) => `Nothing here mentions "${query}".`,
		/** Tooltip on a version's compare/release link. */
		releaseNotes: (version: string) => `Release notes for ${version} on GitHub`,
		/** Label for the header row that folds a release away. */
		releaseToggle: (version: string) => `Show or hide what changed in ${version}`,
		/** Tooltip on the `#123` link beside a change. */
		issue: (n: string) => `Issue #${n} on GitHub`,
	},

	// ---- First-run setup wizard ----------------------------------------
	setup: {
		/** Short labels on the progress rail. */
		stepNames: {
			purpose: "What for",
			look: "Look",
			finish: "Your board",
		},
		/** The heading at the top of each step. */
		stepTitles: {
			purpose: "What's your vault for?",
			look: "Pick a look",
			finish: "Here's your home screen",
		},
		/** The line under each heading. */
		stepDescs: {
			purpose:
				"Pick as many as you like and Hearth picks the cards. Three quick steps, " +
				"and all of it can be changed later.",
			look: "For the board being built. Every other board keeps its own look.",
			finish: "Nothing has been changed yet. This is what will be built.",
		},
		nav: {
			back: "戻る",
			next: "次へ",
			finish: "Build my dashboard",
			skip: "Skip setup",
		},
		vault: {
			title: "タイトル",
			titleDesc: "Shown large across the top of the dashboard.",
			showTitle: "Show the title",
			showTitleDesc: "Turn off for a board with no heading at all.",
			titleIcon: "タイトルアイコン",
			titleIconDesc:
				"An emoji, a couple of characters, a Lucide icon id, a vault image path or " +
				"an image URL, shown beside the title. Leave empty for the Hearth crystal.",
			themeColor: "Follow the theme's accent colour",
			themeColorDesc: "Which parts of the brand mark take your theme's colour.",
			themeColorOptions: {
				none: "どちらでもない",
				icon: "アイコン",
				title: "タイトル",
				both: "両方",
			},
			showSearch: "Show the search bar",
			showSearchDesc: "The search and command field under the title.",
		},
		look: {
			designHeading: "デザイン",
			designNote: "This one applies to all of Hearth, not just this board. Change it any time in Settings → Hearth → Appearance.",
			terminalNote: "Terminal mode applies to all of Hearth and every board. It draws no wallpaper or card surfaces, so there is nothing more to pick here. It is experimental: switch it off any time in Settings → Hearth → Appearance, and the boards come back in the design underneath.",
			surfaceHeading: "カード",
			backgroundHeading: "背景",
			color: "色",
			colorDesc: "The flat colour painted behind the board.",
			weatherDesc:
				"A live sky for a place, or one condition pinned and kept. Pick where it " +
				"comes from below.",
			layout: "Where the background goes",
			layoutDesc:
				"Behind the whole board, or as a banner strip across the top with your " +
				"cards on the theme's own surface below it.",
			layoutFull: "Behind everything",
			layoutBanner: "A banner at the top",
			spacing: "間隔",
			spacingDesc:
				"How much padding the board leaves around its cards and along the " +
				"page edges.",
		},
		surfaces: {
			glass: {
				icon: "layers",
				name: "Frosted",
				desc: "Translucent cards with a soft blur of the background behind them.",
			},
			solid: {
				icon: "square",
				name: "Solid",
				desc: "Opaque panels. Easiest to read over a busy photograph.",
			},
			minimal: {
				icon: "minus",
				name: "ミニマル",
				desc: "No card surface at all — content floating on the background.",
			},
		},
		designs: {
			classic: {
				icon: "square",
				name: "クラシック",
				desc: "Hearth as it has always looked: quiet surfaces, fine borders.",
			},
			expressive: {
				icon: "shapes",
				name: "表現豊か",
				desc: "Material 3 Expressive across all of Hearth — cards, buttons, menus, dialogs and settings — in tones of your accent colour.",
			},
			terminal: {
				icon: "terminal",
				name: "ターミナル",
				desc: "Every board as text, in a character grid with box-drawn cards and keys for everything. Experimental: some cards are still drawn as pictures.",
			},
		},
		backgrounds: {
			default: {
				icon: "image",
				name: "Hearth's wallpaper",
				desc: "Hills drawn by Hearth, by day or by night with your theme.",
			},
			harbour: {
				icon: "anchor",
				name: "A harbour town",
				desc: "A lighthouse, boats and houses on the hill, drawn in flat Expressive shapes in your accent colour.",
			},
			weather: {
				icon: "cloud-sun",
				name: "Live sky",
				desc: "A sky drawn from the weather where you are — or one you pin.",
			},
			color: {
				icon: "paintbrush",
				name: "A flat colour",
				desc: "One colour, no image. The lightest option there is.",
			},
			none: {
				icon: "ban",
				name: "なし",
				desc: "Your theme's own background, untouched.",
			},
		},
		purposes: {
			daily: {
				name: "デイリーノートと日記",
				desc: "Today's note front and centre, with a calendar to move between days.",
			},
			tasks: {
				name: "タスクとToDo",
				desc: "A task list, read from your checkboxes or from a task plugin.",
			},
			planning: {
				name: "計画とカレンダー",
				desc: "A full month/week/day calendar, including any subscribed feeds.",
			},
			browsing: {
				name: "ノートを探す",
				desc: "What you touched recently, plus a shelf of favourites.",
			},
			capture: {
				name: "クイック記録と起動",
				desc: "A row of quick actions: new note, search, the command palette.",
			},
			insights: {
				name: "保管庫の統計",
				desc: "How big the vault is and how active you've been.",
			},
			reading: {
				name: "読書とフィード",
				desc: "An RSS card for a site you follow.",
			},
			ambience: {
				name: "ちょっとした楽しみ",
				desc: "Weather where you are, and a small pet that lives on your board.",
			},
		},
		purpose: {
			count: (n: number) =>
				n === 1 ? "That's 1 card so far." : `That's ${n} cards so far.`,
			integrationsHeading: "Found in your vault",
			feed: "Feed to follow",
			feedDesc: "The RSS or Atom address of a site you read. More can be added on the card.",
			feedMissing: "Add a feed address and the Reading card joins the board.",
			weatherPlace: "Weather for",
			weatherMissing: "Pick a place and the Weather card joins the board.",
		},
		integrations: {
			lead:
				"Each one Hearth turns on here adds a card to this board, configured for " +
				"you — nothing is installed or changed in the other plugin, and nothing " +
				"outside this dashboard is touched.",
			recommended: "Recommended",
			effects: {
				tasknotes:
					"Add a Tasks card reading your TaskNotes tasks, with the field names and " +
					"completed statuses TaskNotes is set to stored on the card itself.",
				kanban: "Add a Tasks card showing your Kanban board as columns you can drag between.",
				dataview: "Add a Dataview card, seeded with a query you can edit.",
				datacore: "Add a Datacore card ready for a query.",
				templater:
					"Add a card of buttons — one per template you already have — that make a " +
					"note from it in one click.",
				git: "Add a Git card showing your repository's status, with commit and sync buttons.",
				operon:
					"Add an Operon tasks card, reading through Operon's Developer API. " +
					"You'll be asked to approve Hearth in Operon's own settings the first " +
					"time the card loads; until then it says what it's waiting for.",
				bases: "Add a card embedding a base from your vault.",
				dailyNotes: "Add a card showing today's daily note, editable in place.",
				bookmarks: "Add a card listing your bookmarks.",
			},
			taskNotesTitle: "Read from your TaskNotes settings, onto this card",
			taskNotesStatus: "ステータスのプロパティ",
			taskNotesDue: "Due field",
			taskNotesPriority: "優先度のプロパティ",
			taskNotesDone: "Counts as done",
			taskNotesDoneNone: "none defined — Hearth will use \"done\"",
		},
		finish: {
			empty:
				"No cards were selected. You can still finish — the board will be empty and " +
				"you can add cards from the dashboard's Arrange button.",
			target: "Where this board goes",
			targetDesc:
				"Replace the dashboard you're on, or add this as a new one you can switch to.",
			targetReplace: "Replace my current dashboard",
			targetNew: "Add it as a new dashboard",
			targetForcedNew:
				"This will be added as a new dashboard. Every board you already have is " +
				"left exactly as it is — nothing is replaced or removed.",
			name: "Dashboard name",
			nameDesc: "Shown in the dashboard switcher.",
			/** Seed for the new dashboard's name; numbered if already taken. */
			defaultName: "ホーム",
			calloutTitle: "A starting point, not a preset",
			calloutHint:
				"Every card can be moved, resized, reconfigured or removed with Arrange " +
				"(top-right of the board); Settings → Hearth has the rest. You can run this " +
				"wizard again any time from Settings → About.",
			clock: "時計",
			clockDesc: "A small clock and greeting at the top of the side column.",
			more: "Title and header",
			why: "Why these cards",
		},
		plan: {
			/** Fallback names for planned cards that carry no title of their own. */
			names: {
				clock: "時計と挨拶",
				daily: "今日のノート",
				tasks: "タスク",
				schedule: "カレンダー",
				calendar: "ミニカレンダー",
				recent: "最近のファイル",
				favorites: "お気に入り",
				bookmarks: "ブックマーク",
				links: "リンク",
				stats: "保管庫の統計",
				heatmap: "アクティビティ",
				rss: "読書",
				weather: "天気",
				pet: "ペット",
				dataview: "Dataview",
				datacore: "Datacore",
				git: "Git",
				base: "Base",
			},
			/** The Quick actions card's seeded buttons. */
			actions: {
				newNote: "新規ノート",
				today: "今日のノート",
				switcher: "クイックスイッチャー",
				search: "検索",
				palette: "コマンド",
			},
			/** Why each card is on the board, shown beside it in the review list. */
			reasons: {
				clock: "You asked for a clock",
				daily: "デイリーノートと日記",
				dailyNotes: "Daily notes is enabled",
				tasks: "タスクとToDo",
				tasknotes: "Set up for TaskNotes",
				kanban: "Reading your Kanban board",
				planning: "計画とカレンダー",
				browsing: "ノートを探す",
				bookmarks: "Bookmarks is enabled",
				capture: "クイック記録と起動",
				insights: "保管庫の統計",
				reading: "読書とフィード",
				ambience: "ちょっとした楽しみ",
				dataview: "Dataview is installed",
				datacore: "Datacore is installed",
				templater: "Templater templates were found",
				git: "Git is installed",
				operon: "Operon's developer API is available",
				bases: "A base was found in your vault",
			},
		},
		notice: {
			done: (n: number) =>
				n === 1
					? "Hearth: your dashboard is ready — 1 card added."
					: `Hearth: your dashboard is ready — ${n} cards added.`,
		},
	},

	// ---- File pickers --------------------------------------------------
	pickers: {
		fileToEmbed: "埋め込むファイルを選択…",
		command: "コマンドを選択…",
		noteToFavorite: "お気に入りに追加するノートを選択…",
		folder: "フォルダを選択…",
		image: "画像を選択…",
		icon: "Lucideアイコンを検索…",
		iconPlaceholder: "LucideアイコンID",
		iconBrowse: "Lucideアイコンを参照",
		iconClear: "アイコンを消去",
		titleIconPlaceholder: "アイコンID、絵文字、画像パスまたはURL",
		titleIconBrowseImage: "保管庫から画像を選択",
	},

	// ---- Dashboard toolbar & card controls -----------------------------
	cardPane: {
		missing: "このカードは存在しません。",
		choose: "別のカードを選択",
		choosePlaceholder: "カードを選択…",
		settings: "カード設定",
		close: "このペインを閉じる",
	},
	dashboard: {
		addCard: "カードを追加",
		addCardAria: "ダッシュボードにカードを追加",
		dashboardSettings: "ダッシュボード設定",
		dashboardSettingsAria: "このダッシュボードの設定を開く",
		showTitles: "タイトルを表示",
		hideTitles: "タイトルを非表示",
		showCardHeaders: "カードヘッダーを表示",
		hideCardHeaders: "カードヘッダーを非表示",
		doneArranging: "配置を完了",
		finishArranging: "カードの配置を完了",
		moveResize: "カードの移動・サイズ変更",
		cardSettings: "カード設定",
		removeCard: "カードを削除",
		removeCardTitle: "カードを削除しますか？",
		removeCardMessage: (name: string) => `「${name}」をダッシュボードから削除しますか？`,
		removeCardConfirm: "削除",
		thisCard: "このカード",
		expandCard: "カードを展開",
		collapseCard: "カードを折りたたむ",
		phonePreview: "スマートフォン幅でプレビュー",
		phonePreviewOff: "スマートフォンのプレビューを終了",
		moveCardUp: "カードを上へ移動",
		moveCardDown: "カードを下へ移動",
		hideOnNarrow: "狭いダッシュボードで非表示",
		showOnNarrow: "狭いダッシュボードで表示",
	},

	// ---- Dashboard switcher & per-dashboard settings -------------------
	dashboards: {
		newDashboard: "新規ダッシュボード",
		defaultName: (n: number) => `ダッシュボード ${n}`,
		copySuffix: (name: string) => `${name} のコピー`,
		fallbackName: "ダッシュボード",
		menu: {
			settings: "ダッシュボード設定…",
			duplicate: "複製",
			exportBoard: "ダッシュボードをエクスポート…",
			importBoard: "ダッシュボードをインポート…",
			delete: "削除",
		},
		deleteTitle: "ダッシュボードを削除しますか？",
		deleteMessage: (name: string, count: number) =>
			`「${name}」とその ${count} 枚のカードを削除しますか？ この操作は取り消せません。`,
		deleteConfirm: "削除",
		modal: {
			title: "ダッシュボード設定",
			deleteDashboard: "ダッシュボードを削除",
			/** Tabs across the top of the dashboard settings modal. */
			tabs: {
				general: "一般",
				plugin: "プラグインビュー",
				single: "カード",
				header: "ヘッダー",
				layout: "レイアウト",
				style: "スタイル",
				background: "背景",
			},
			name: "名前",
			mode: "ダッシュボードの種類",
			modeDesc:
				"A board of Hearth cards, a single Hearth card filling the whole board, or the whole board given over to one plugin's view. Switching type keeps this board's cards — switch back and they return.",
			modeOptions: {
				cards: "カード",
				single: "単一カード",
				plugin: "プラグインビュー",
			},
			modePickViewHint:
				"This board has no view yet — choose one on the Plugin view tab.",
			modePickCardHint: "This board has no card yet — add one on the Card tab.",
			singleCard: "カード",
			singleCardDesc:
				"Which of this board's cards fills it. The others stay on the board and come back if it is switched back to cards.",
			singleCardEdit: "カードを編集",
			singleCardAdd: "新規カードを追加",
			pluginViewType: "ビュー",
			pluginViewTypeDesc:
				"Which registered view fills this board. The list is every view the app has right now, so it follows which plugins are enabled.",
			pluginViewTypeNone: "ビューを選択…",
			pluginViewFile: "ファイル",
			pluginViewFileDesc:
				"Open the view on a specific file — a Canvas, an Excalidraw drawing. Leave empty to host the view on its own.",
			pluginViewFileRequiredDesc:
				"This view needs a file to show. Pick the note, PDF or image this board opens.",
			pluginViewHideHeader: "ビュー固有のヘッダーを非表示",
			pluginViewHideHeaderDesc:
				"Drop the hosted view's breadcrumbs, back/forward arrows and kebab menu. Its own toolbars and tabs are untouched.",
			pluginViewKeepMounted: "バックグラウンドで実行を継続",
			pluginViewKeepMountedDesc:
				"Stay loaded while another dashboard is showing, so coming back is instant instead of a reload. Turn off for a heavy plugin you'd rather not leave running. Only a few boards are ever kept loaded at once.",
			pluginViewFocusable: "ビューへのフォーカスを許可（実験的機能）",
			pluginViewFocusableDesc:
				"Make this the active pane while you're working in it, so the plugin's own commands and hotkeys find it. Obsidian also opens notes into the active pane, so a link you click may replace the view until you switch boards.",
			pluginViewPerfNote:
				"A hosted view is the plugin doing its full job, not a preview of it — it costs what opening that plugin costs. Views that are slow in their own tab are slow here too.",
			switcherIcon: "切り替えアイコン",
			switcherIconDesc:
				"An emoji or short text shown on the switcher button. Empty = number.",
			switcherLucide: "切り替え用Lucideアイコン",
			switcherLucideDesc:
				"A Lucide icon (e.g. “home”, “star”, “layout-dashboard”) — browse the set, or type an id. Takes precedence over the emoji above.",
			linkedWorkspace: "連携ワークスペース",
			linkedWorkspaceDesc:
				"Auto-switch to this dashboard when this workspace loads. Requires the core Workspaces plugin.",
			linkedWorkspaceNone: "なし",
			mobileDefault: "モバイルでの既定値",
			mobileDefaultDesc:
				"Open this dashboard when Hearth loads on a phone or tablet. Only one board can be the mobile default; enabling this clears it on the others.",
			titleVisibility: "タイトルの表示",
			titleVisibilityDesc:
				"Show or hide only the title block for this dashboard. Overrides the global setting.",
			titleVisibilityDefault: (state: string) => `全体の既定値を使用（${state}）`,
			searchVisibility: "検索バーの表示",
			searchVisibilityDesc:
				"Show or hide the search and command bar with its results and filter buttons on this dashboard. Overrides the global setting.",
			searchVisibilityShow: "検索バーを表示",
			searchVisibilityHide: "検索バーを非表示",
			searchPlaceholder: "検索欄のプレースホルダー",
			searchPlaceholderDesc:
				"The greyed-out text in this board's search field. Leave the field empty for the built-in wording.",
			newNoteButton: "検索欄の横のボタン",
			newNoteButtonDesc:
				"Show or hide the button next to this board's search field.",
			newNoteButtonStateOn: "表示",
			newNoteButtonStateOff: "非表示",
			newNoteButtonMode: "ボタンの動作",
			newNoteButtonModeDesc:
				"Make a new note, or web-search whatever is typed in the search field.",
			newNoteButtonModeOptions: {
				newNote: "新規ノート",
				searchOnline: "ウェブ検索",
			},
			newNoteButtonLabel: "ボタンのラベル",
			newNoteButtonLabelDesc:
				"The text on that button on this board. Leave it empty for the built-in wording.",
			hiddenFilters: "フィルターボタン",
			hiddenFiltersDesc:
				"Choose which file-type chips this board shows under the search bar, instead of following the vault-wide choice.",
			hiddenFiltersFollowing: (count: number) =>
				count === 0
					? "Following the vault, which hides none."
					: `Following the vault, which hides ${count}.`,
			strictFilters: "指定した種類のみ",
			strictFiltersDesc:
				"Search only the file types whose chips this board shows. Following the " +
				"vault keeps this board in step with Settings → Search.",
			strictFiltersOptionOn: "フィルターに表示された種類のみ",
			strictFiltersOptionOff: "すべての種類",
			strictFiltersStateOn: "only the chip types",
			strictFiltersStateOff: "every type",
			hiddenInstant: "即時回答",
			hiddenInstantDesc: "Switch answers off for this board's search bars. Answers off vault-wide stay off.",
			hiddenInstantOffVault: "Switched off vault-wide in Settings → Search.",
			hiddenInstantVaultOff: "Instant answers are switched off vault-wide in Settings → Search.",
			stackOnNarrow: "狭い画面では縦に並べる",
			stackOnNarrowDesc:
				"Reflow this board into one full-width column once the pane is too narrow for the free-form layout — a phone, or a narrow split.",
			stackOnNarrowStateOn: "stack",
			stackOnNarrowStateOff: "keep the layout",
			stackOnNarrowOptionOn: "1列に並べる",
			stackOnNarrowOptionOff: "縮小したレイアウトを維持",
			narrowWidth: "狭い画面と判定する幅",
			arrangeVisibility: "配置変更ボタン",
			arrangeVisibilityDesc:
				"Whether the Arrange button stays visible on this board or fades in on hover.",
			switcherVisibility: "ダッシュボード切り替え",
			switcherVisibilityDesc:
				"Whether the dashboard switcher stays visible while this board is showing, or fades in on hover.",
			chromeOptions: {
				always: "常に表示",
				hover: "ホバー時に表示",
			},
			chromeStates: {
				always: "常に表示",
				hover: "ホバー時",
			},
			skyAnimate: "空のアニメーション",
			skyAnimateDesc:
				"Let this board's painted weather drift, fall and twinkle. The performance tier and the reader's reduced-motion setting can still hold it still.",
			skyAnimateStateOn: "animated",
			skyAnimateStateOff: "still",
			skyAnimateOptionOn: "アニメーション",
			skyAnimateOptionOff: "Hold still",
			cardDesign: "デザイン",
			cardDesignDesc:
				"How this board is drawn — its cards, its buttons and the dialogs and menus opened from it — unless a card chooses for itself: Classic, or Material 3 Expressive.",
			skyDesign: "Background design",
			skyDesignDesc:
				"The classic painted sky, or the flat Material 3 Expressive one, on this board.",
			wallpaperDesignDesc:
				"Hearth's wallpaper on this board: classic hills, or flat Material 3 Expressive shapes in your accent colour.",
			visibilityDefaultPlugin: (state: string) =>
				`Default on a plugin board (${state})`,
			visibilityDefaultSingle: (state: string) =>
				`Default on a single-card board (${state})`,
			visibilityShown: "表示",
			visibilityHidden: "非表示",
			visibilityShow: "タイトルを表示",
			visibilityHide: "Hide title",
			titleText: "Title text",
			titleTextDesc: "Override the global title text for this dashboard.",
			titleIcon: "タイトルアイコン",
			titleIconDesc:
				"The mark beside this dashboard's title: a Lucide icon id, an emoji or short text, a vault image path, or an image URL. Clear it to wear the Hearth crystal on this board alone.",
			titleAlign: "Title alignment",
			titleAlignDesc:
				"Align only the title block. The search bar keeps its own layout.",
			alignDefault: "Default (center)",
			alignLeft: "左",
			alignCenter: "中央",
			alignRight: "右",
			titleSize: "Title size",
			titleIconSize: "Title icon size",
			titleTopMargin: "Title top margin",
			headerSpacingBelow: "Spacing below title/header",
			contentWidth: "コンテンツ幅",
			fullWidth: "全幅",
			fullWidthDesc: "Override the width limit for this board.",
			fullWidthDefault: (state: string) => `全体の既定値を使用（${state}）`,
			fullWidthOptionOn: "Fill the pane",
			fullWidthOptionOff: "Limit the width",
			fullWidthStateOn: "fill the pane",
			fullWidthStateOff: "limited",
			fitToPage: "ページに合わせる",
			fitToPageDesc: "Override scrolling for this board.",
			fitDefault: (state: string) => `全体の既定値を使用（${state}）`,
			fitStateFit: "fit",
			fitStateScroll: "scroll",
			fitOptionFit: "Fit to one page",
			fitOptionScroll: "Allow scrolling",
			fitToPagePluginNote:
				"A plugin board always fits the pane — the hosted view fills it and scrolls itself.",
			fitToPageSingleNote:
				"A single-card board always fits the pane — the card fills it and scrolls itself.",
			themeColorTarget: "Accent colour on the title",
			themeColorTargetDesc:
				"Which parts of this board's brand mark follow the theme's icon colour. Overrides the global setting for this board; Hearth's tab and ribbon icons keep following the global one.",
			themeColorTargetDefault: (state: string) => `全体の既定値を使用（${state}）`,
			themeColorTargetOptions: {
				none: "どちらでもない",
				icon: "アイコン",
				title: "タイトル",
				both: "両方",
			},
			spacing: "間隔",
			spacingDesc: "Override the global spacing for this board.",
			spacingDefault: (state: string) => `全体の既定値を使用（${state}）`,
			cardOpacity: "カードの不透明度",
			cardBlur: "カードのぼかし",
			cardRadius: "カードの角丸",
			cardBorderWidth: "カードの枠線",
			done: "完了",
			overriding: "Overriding the global default.",
			usingGlobal: (value: number | string) =>
				`Using global default (${value}).`,
			usingDefault: (value: number | string) =>
				`Using default (${value}).`,
			usingDefaultText: (value: string) =>
				`Using default (${value}).`,
			background: "背景",
			backgroundDesc: "Override the global background for this dashboard.",
			backgroundValue: "背景の値",
			opacity: "不透明度",
			blur: "ぼかし",
			backgroundLayout: "背景のレイアウト",
			bannerHeight: "バナーの高さ",
			bannerFade: "下端をフェード",
			bannerFullWidth: "全幅",
			clearOverride: "Follow the global setting",
		},
		useGlobal: "全体の既定値を使用",
		on: "on",
		off: "off",
		backgroundLayoutOptions: {
			full: "背景全体",
			banner: "バナー",
		},
		backgroundOptions: {
			default: "全体の既定値を使用",
			none: "なし",
			hdefault: "Hearthの既定値",
			harbour: "港町",
			color: "単色",
			image: "保管庫内の画像",
			url: "画像URL",
			video: "保管庫内の動画",
			weather: "リアルタイム天気の空",
		},
		backgroundValueDesc: {
			color: "A CSS color, e.g. #1e1e2e.",
			image: "A vault image path, e.g. Attachments/bg.png.",
			url: "A direct image URL.",
			video: "A vault video path, e.g. Attachments/loop.mp4.",
		},
	},

	// ---- Plugin settings tab -------------------------------------------
	settings: {
		/** Shared across every slider/section control. */
		resetSlider: "既定値に戻す",
		/** Reset button next to text fields whose factory default is meaningful. */
		resetField: "既定値に戻す",
		/** Strapline under the plugin name on the settings index. */
		indexSub: "検索・ダッシュボード・ランチャーを統合した保管庫のホーム画面です。",
		/** Accessible name of the back link on a category page; the visible label is
		 * the plugin's own name. */
		backToIndex: "設定一覧に戻る",
		/** Headings that group the categories on the index. */
		indexGroups: {
			lookFeel: "外観と操作感",
			howItWorks: "動作",
			data: "データとプラグイン",
			etc: "その他",
		},
		/** One line per category, shown on its index row and again at the top of
		 * its page: what a reader will find if they open it. */
		tabDescs: {
			appearance: "Design, title, title icon, background, and low power mode.",
			search: "The search bar and which results it offers.",
			dashboard: "Grid, card surface, and the controls around the board.",
			behaviour: "Startup, how notes open, and privacy.",
			mobile: "The stacked layout on a phone, and the action bar.",
			integrations: "TaskNotes, file icons, and every plugin Hearth reads.",
			backup: "Export and import your layout and settings.",
			about: "Version, what's new, and where to report things.",
		},
		/** Shown in place of a settings section (or tab) whose render threw, so a
		 * single failing section can no longer blank the whole settings pane. */
		sectionError: (name: string) => `The "${name}" section couldn't be shown.`,
		sectionErrorHint:
			"Open the developer console (Cmd/Ctrl+Option+I) to see the error, then please report it on GitHub. The other settings are unaffected.",
		/** Category ribbon at the top of the settings tab. */
		tabs: {
			appearance: "外観",
			search: "検索",
			dashboard: "ダッシュボード",
			behaviour: "動作",
			mobile: "モバイル",
			integrations: "連携",
			backup: "バックアップ",
			about: "情報",
		},
		/** Sub-section headings used to group settings within a tab. */
		sections: {
			performance: "パフォーマンス",
			performanceDesc:
				"How much of the decoration to pay for. Trade visual effects for battery life and smoothness on slower hardware.",
			home: "ホーム",
			homeDesc:
				"Title, title and tab icons, search visibility and overall content width.",
			searchBar: "検索バー",
			searchBarDesc: "How the search field looks and what it does.",
			grid: "グリッドと間隔",
			gridDesc: "How the card grid is sized and spaced.",
			dashboardControls: "ダッシュボードの操作項目",
			dashboardControlsDesc: "Visibility for controls around the dashboard.",
			cardSurface: "カードの外観",
			cardSurfaceDesc:
				"Transparency and frosted-glass blur applied to every card.",
			startup: "起動とタブ",
			startupDesc: "When and where the home view opens.",
			opening: "ノートを開く動作",
			openingDesc: "Where a note opens when you click it in Hearth.",
			mobileMode: "レイアウト",
			mobileModeDesc:
				"How the board is laid out when the screen is too narrow for its own layout.",
			privacy: "プライバシーとネットワーク",
			privacyDesc: "Control the outbound requests Hearth is allowed to make.",
		},
		about: {
			heading: "Hearthについて",
			headingDesc: "プロジェクトのリンク、サポート、バージョン情報。",
			setup: "Hearthを設定",
			setupDesc:
				"Answer a few questions about how you work and what's installed, and Hearth " +
				"builds a dashboard to match. It's added as a new board — nothing you " +
				"already have is changed.",
			setupAgain: "ダッシュボードを作成",
			setupAgainDesc:
				"Run the setup wizard again to generate another dashboard. It's always " +
				"added as a new board, so your existing dashboards are never touched — " +
				"and everything it sets lands on that one board, not on your vault-wide " +
				"settings.",
			setupButton: "設定を開始",
			whatsNew: "新機能",
			whatsNewDesc: "Read the release notes for this and every past version.",
			whatsNewButton: "変更履歴を表示",
			github: "GitHubリポジトリ",
			githubDesc: "Browse the source, star the project, or read the changelog.",
			githubButton: "GitHubを開く",
			reportIssue: "問題を報告",
			reportIssueDesc:
				"Hit a bug or have a feature idea? Open an issue on GitHub.",
			reportIssueButton: "問題を報告",
			kofi: "Hearthを支援",
			kofiDesc:
				"Hearth is free and always will be. If it's earned a spot on your home " +
				"screen, you can leave a tip — completely optional, no features are locked.",
			/** Shared by every surface that shows the tip button: this row, the
			 * "What's new" dialog and the card picker's request page. */
			kofiButton: "Ko-fiで支援",
			version: (v: string) => `バージョン ${v}`,
			versionDesc: "現在使用しているHearthのバージョン。",
		},
		appearance: {
			heading: "外観",
			headingDesc: "Title, title icon, search bar and overall content width.",
			showTitle: "タイトルを表示",
			showTitleDesc: "Display the big title and its icon at the top.",
			showSearch: "検索セクションを表示",
			showSearchDesc:
				"Display the search and command bar with its results and filter buttons. " +
				"Individual dashboards can override this in their settings.",
			title: "タイトル",
			titleDesc: "The heading text shown at the top of the home view.",
			titleIcon: "タイトルアイコン",
			titleIconDesc:
				"The mark drawn next to the title. It takes any of: a Lucide icon id " +
				"(browse the set with the 🔍 button), an emoji or a couple of " +
				"characters, the vault path of an image (📷 button), or the URL of an " +
				"image on the web. Leave it empty for the Hearth crystal. Each " +
				"dashboard can override it in its own settings.",
			tabIcon: "タブアイコン",
			tabIconDesc:
				"A Lucide icon for Hearth's tab header and ribbon button, in place of " +
				"the Hearth crystal. Browse the set or type an id; leave empty for the crystal.",
			themeColorTarget: "テーマのアイコン色を使用",
			themeColorTargetDesc:
				"Draw the crystal icon and/or the title text in your theme's icon " +
				"color instead of the default purple crystal and normal text.",
			themeColorNone: "オフ",
			themeColorIcon: "アイコン",
			themeColorTitle: "タイトル",
			themeColorBoth: "アイコンとタイトル",
			searchPlaceholder: "検索欄のプレースホルダー",
			searchInstantAnswers: "即時回答",
			searchInstantAnswersDesc:
				"Answer the query itself above the notes — a sum, a currency, a stock, " +
				"the weather, a Wikipedia summary and more. Choose which answers below. " +
				"Online answers are fetched only for queries that ask for them.",
			searchTips: "検索のヒント",
			searchTipsDesc: "Everything the search bar understands, with examples.",
			searchTipsButton: "表示",
			searchContents: "ノート本文を検索",
			searchContentsDesc:
				"Also match text inside note bodies, not just names, tags and " +
				"properties. Body matches appear after name matches with a snippet.",
			searchScrollToMatch: "検索結果の一致箇所へ移動",
			searchScrollToMatchDesc:
				"When opening a note from search results, jump to the first match " +
				"in the note body and highlight it.",
			searchEngine: "検索エンジン",
			searchEngineDesc:
				"Which engine powers the search bar. Quick switcher matches the way " +
				"Obsidian’s Quick switcher does: files only, aliases included. " +
				"Omnisearch requires the Omnisearch community plugin to be installed " +
				"and enabled.",
			searchEngineBuiltin: "Hearth（内蔵）",
			searchEngineOmnisearch: "Omnisearch",
			searchEngineQuickSwitcher: "クイックスイッチャー",
			numberFormat: "数値の表示形式",
			numberFormatDesc: "How numbers are written in the calculator card and in the search bars' answers: 1,234.5 keeps a dot decimal, 1 234,5 a comma. A calculator card can choose its own.",
			numberFormatDot: "1,234.5（小数点）",
			numberFormatComma: "1 234,5（小数コンマ）",
			omnisearchMissing:
				"Omnisearch isn’t installed or enabled. Install and enable it, " +
				"then select it again.",
			omnisearchInstallLink: "コミュニティプラグインでOmnisearchを開く",
			showNewNoteButton: "「新規ノート」ボタンを表示",
			showNewNoteButtonDesc: "Show the action button beside the search field.",
			newNoteButtonMode: "検索バーのボタン",
			newNoteButtonModeDesc:
				"What the button beside the search bar does: create a new note, or " +
				"search the web for the current search-field contents.",
			newNoteButtonModeNewNote: "新規ノート",
			newNoteButtonModeSearchOnline: "ウェブ検索",
			webSearchEngine: "ウェブ検索エンジン",
			webSearchEngineDesc:
				"Which engine the “Search online” button opens. The arrow beside " +
				"the button searches with any of the others for one query, without " +
				"changing this choice.",
			newNoteHeading: "「新規ノート」ボタン",
			newNoteHeadingDesc:
				"What the button makes, and where. The same settings drive the " +
				"button beside the search bar, the one on a search-bar card, and " +
				"Hearth’s “Create new note” command.",
			newNoteButtonLabel: "ボタンのテキスト",
			newNoteButtonLabelDesc:
				"Text on the button. Leave empty for “New note”.",
			newNoteTemplate: "テンプレート",
			newNoteTemplateDesc:
				"Make the note from a Templater template instead of a blank one. " +
				"Templater does the templating — your user scripts, " +
				"tp.system.prompt() dialogs and cursor placement all behave as they " +
				"do from its own command.",
			newNoteTemplateNone: "空のノート",
			newNoteTemplatePick: "テンプレートを選択…",
			newNoteTemplateClear: "空のノートを使用",
			newNoteTemplaterMissing:
				"Templater isn’t enabled. Install and enable it to use a template " +
				"here; until then the button makes a blank note.",
			newNoteFolder: "保存場所",
			newNoteFolderDesc:
				"Folder the new note goes in, created if it doesn’t exist yet. " +
				"“Default location” means wherever Obsidian puts new notes.",
			newNoteFolderClear: "既定の場所を使用",
			newNoteFilename: "ファイル名",
			newNoteFilenameDesc:
				"Name for the new note, without the extension. {{date}}, " +
				"{{date:FMT}}, {{time}}, {{time:FMT}} and {{prompt}} are " +
				"substituted — {{prompt}} asks you for the name on each click. " +
				"Leave empty for “Untitled”.",
			newNoteFilenamePlaceholder: "無題",
			newNoteDestination: (destination: string) => `${destination} を作成`,
			contentWidth: "コンテンツ幅",
			contentWidthDesc:
				"The widest the home content may grow, in pixels. It is a ceiling, " +
				"not a width — the content still shrinks to fit a narrower pane.",
			fullWidth: "全幅",
			fullWidthDesc:
				"Let the content fill the pane instead of stopping at the width " +
				"below. Cards keep their proportions as the pane widens, but text " +
				"does not grow with them, so a very wide board reads sparser.",
		},
		performance: {
			tier: "パフォーマンス設定",
			tierDesc:
				"Each step down drops the next most expensive thing the board does. " +
				"Nothing below is overwritten — your settings come back exactly as " +
				"they were when you move back up.",
			tierFull: "最大品質 — すべて有効",
			tierBalanced: "バランス — 空の描画を軽量化",
			tierReduced: "軽量 — アニメーションなし",
			tierMinimal: "最小 — シンプルな静止画面",
			/** One line per tier, shown under the dropdown for the selected one. */
			tierFullDesc:
				"Every effect at full strength. The painted weather sky is the most " +
				"expensive thing here: if the board is warming up your machine, this " +
				"is the setting to step down.",
			tierBalancedDesc:
				"The painted sky is drawn at half density — fewer raindrops, stars, " +
				"clouds and wisps of fog. Nothing is switched off and nothing stops " +
				"moving; there is simply less of it, for about a third less work.",
			tierReducedDesc:
				"Nothing on the board moves, and the frosted glass behind cards is " +
				"off. Your wallpaper stays, cards stay translucent, and every card " +
				"still refreshes on its timer — the board just holds still.",
			tierMinimalDesc:
				"The frugal end: a flat colour instead of the wallpaper, opaque " +
				"cards, no motion, and no card refreshing itself on a timer.",
			pauseWhenUnfocused: "Obsidianが前面にないときはアニメーションを停止",
			pauseWhenUnfocusedDesc:
				"Hold every animation while you are working in another app or " +
				"another window. A Hearth tab hidden behind another tab already " +
				"costs nothing; this covers a visible board in a window you are not " +
				"using — beside a browser, or on a second screen. Turn it off if you " +
				"keep the dashboard running on a second display.",
			color: "最小モードの背景",
			colorDesc:
				"The flat colour shown behind the home view on the minimal tier. " +
				"Any CSS colour, e.g. #4a4459.",
			/** Bullet list of what the selected tier changes, shown under the dropdown. */
			effects: "この設定では：",
			effectSkyHalf: "the painted weather sky is drawn at half density",
			effectBackground: "the background is a flat colour — no image, GIF, opacity layer or blur",
			effectOpaque: "cards are opaque rather than translucent",
			effectFrost: "no frosted-glass blur behind cards",
			effectMotion: "transitions, hover lifts, shadows and animations are off",
			effectRefresh:
				"web, RSS, calendar-subscription and Jira cards stop refreshing on a timer (manual refresh still works)",
			effectLiveRefresh: "the dashboard stops rebuilding itself on vault changes",
			effectClock: "clock cards drop seconds and the sweeping second hand",
			effectSlideshow: "slideshow cards hold one picture instead of rotating",
			/** Shown beside the card blur when Obsidian's translucent window is on
			 * and the blur is therefore being withheld (#272). */
			vibrancyFrost:
				"Frosted glass is off while Obsidian's Translucent window is on: a " +
				"blur and macOS vibrancy re-blend the whole window against each " +
				"other, which flickers the tab bar. Your blur setting is kept and " +
				"comes back as soon as you turn the translucent window off.",
			/** Shown in the sections whose settings the tier currently overrides. */
			overridden:
				"The performance tier overrides these right now. They are kept as " +
				"they are and take effect again when you move back up.",
		},
		background: {
			heading: "背景",
			headingDesc:
				"The backdrop behind the home view, and how much it shows through.",
			type: "Background type",
			typeDesc: "What to show behind the home view.",
			value: "背景の値",
			valueColorDesc: "A CSS color, e.g. #1e1e2e or rgb(30,30,46).",
			valueImageDesc: "A vault image path, e.g. Attachments/bg.png.",
			valueUrlDesc: "A direct image URL.",
			valueVideoDesc: "A video path in your vault, e.g. Attachments/loop.mp4. It plays muted on a loop.",
			videoNote:
				"A video backdrop is the heaviest thing Hearth can paint — it decodes a frame for as long as the board is open. It plays on the Full performance tier only; from Balanced down it stays frozen on its first frame.",
			externalCallsDisabled:
				"Not shown while \u201cDisable external calls\u201d is on in Behaviour: " +
				"this background is fetched from the web. Pick a vault image instead, " +
				"or turn the setting off.",
			opacity: "不透明度",
			opacityDesc:
				"How much the background shows through. Lower is more subtle.",
			blur: "ぼかし",
			blurDesc: "Background blur in pixels.",
			layout: "背景のレイアウト",
			layoutDesc:
				"Fill the whole view with the background, or wear it as a banner — " +
				"a strip across the top of the board, the way a cover image sits " +
				"above a note — with the cards below it on the theme's own surface. " +
				"Each board can override this in its own settings.",
			layoutLabels: {
				full: "背景全体",
				banner: "バナー",
			},
			bannerHeight: "バナーの高さ",
			bannerHeightDesc: "How tall the banner strip is, in pixels.",
			bannerFade: "下端をフェード",
			bannerFadeDesc:
				"Let the banner dissolve into the page instead of ending on a hard line.",
			bannerFullWidth: "全幅",
			bannerFullWidthDesc:
				"Run the banner edge to edge instead of lining it up with the content below.",
			labels: {
				default: "Hearthの既定値",
				harbour: "港町",
				none: "なし",
				color: "単色",
				image: "保管庫内の画像",
				url: "画像URL",
				video: "保管庫内の動画",
				weather: "リアルタイム天気の空",
			},
			weatherHeading: "Weather sky",
			weatherDesc:
				"The board's backdrop becomes a painted sky — the same one the weather " +
				"card's artistic style uses, spread across the whole window. Follow the " +
				"real conditions over a place (from Open-Meteo; only the coordinates are " +
				"sent, and nothing is fetched while external calls are off), or pin one " +
				"sky and keep it, which needs no location and never goes online.",
			weatherNoPlace: "Pick a location below to paint the sky.",
			skySource: "Sky",
			skySourceDesc:
				"Follow the real weather somewhere, or keep one sky whatever it's doing outside.",
			skySourceLive: "Live weather",
			skySourceFixed: "A fixed sky",
			skyCondition: "条件",
			skyConditionDesc: "The weather this sky always shows.",
			skyDaylight: "Time of day",
			skyDaylightDesc: "Whether the sky follows your clock or stays day or night.",
			skyDaylightAuto: "Follow the clock",
			skyDaylightDay: "Always day",
			skyDaylightNight: "Always night",
			skyAnimate: "空のアニメーション",
			skyAnimateDesc:
				"Drifting clouds, falling rain and twinkling stars behind the board. Always " +
				"off in low power mode, and for readers whose system asks for reduced motion.",
			skyDesign: "デザイン",
			skyDesignDesc:
				"The classic painted sky, or a flat Material 3 Expressive one with hills, bubbly clouds and a turning sun.",
			wallpaperDesignDesc:
				"Classic hills with a cabin — a morning in a light theme, a moonlit night in a dark one — " +
				"or flat Material 3 Expressive shapes in tones of your accent colour. Drawn by Hearth, " +
				"so nothing is downloaded.",
			skyDesignClassic: "Classic (painted)",
			skyDesignExpressive: "Expressive (flat)",
		},
		behaviour: {
			heading: "動作",
			headingDesc:
				"When and where Hearth opens, and the phone/tablet search-only mode.",
			openOnStartup: "Open on startup",
			openOnStartupDesc: "Open the home view when the vault loads.",
			replaceNewTabs: "Replace new tabs",
			replaceNewTabsDesc: "Show the home view instead of an empty new tab.",
			focusSearchOnOpen: "Focus search on open",
			focusSearchOnOpenDesc:
				"Place the cursor in the search field whenever a home view opens, so " +
				"you can start typing right away. Desktop only.",
			liveRefresh: "Live refresh on vault changes",
			liveRefreshDesc:
				"Keep an open home view current as the vault changes — Recent, Bookmarks " +
				"and saved-query cards update without reopening the tab. Switching back to " +
				"the Hearth tab always refreshes it regardless of this setting.",
			liveSettingsSync: "Pick up synced changes",
			liveSettingsSyncDesc:
				"Apply dashboard changes made on another device as soon as sync brings " +
				"them in, instead of at the next Obsidian restart. Leave this on unless " +
				"a board reloading mid-session gets in your way.",
			deviceLocalState: "Keep view state on this device",
			deviceLocalStateDesc:
				"Remember the active dashboard and scroll position on this device only, " +
				"so switching boards doesn't change data.json and scrolling doesn't " +
				"rewrite workspace.json. Useful when the vault is synced with Git. " +
				"Scroll positions are then forgotten when Obsidian restarts.",
			legacyTag: "Legacy",
			mobileSearchOnly: "Mobile mode (search only)",
			mobileSearchOnlyDesc:
				"On phones and tablets, hide the dashboard and show only the search " +
				"field. No effect on desktop.",
			stackOnNarrow: "Stack cards on narrow screens",
			stackOnNarrowDesc:
				"When the board is too narrow for its layout — a phone, or a narrow " +
				"pane on the desktop — show the cards as one full-width column " +
				"instead. Your layout is untouched and comes back at full width. " +
				"Each card can be hidden, reordered, resized or collapsed for this " +
				"column from its own settings.",
			narrowWidth: "狭い画面と判定する幅",
			narrowWidthDesc:
				"The width, in pixels, at which the board counts as narrow. Raise it " +
				"to have a half-screen window switch to the narrow layout; lower it " +
				"to keep the free-form layout in tighter panes. Individual " +
				"dashboards can override this.",
			mobilePerformanceTier: "Performance tier on mobile",
			mobilePerformanceTierDesc:
				"The tier to use on phones and tablets, where the animated sky and " +
				"frosted glass are drawn on the smallest screen and paid for out of a " +
				"battery. Your desktop tier is kept separately and is not changed.",
			mobileTierMatch: "Match desktop",
			disableExternalCalls: "Disable external calls",
			disableExternalCallsDesc:
				"Block all outbound network requests Hearth makes, including Jira, " +
				"external calendars, RSS feeds, the calculator's currency-rate lookup, " +
				"and background images and title icons given as a web address — those " +
				"fall back to no picture and the Hearth crystal.",
			openIn: "Open notes in",
			openInDesc:
				"Where a note goes when you open one from Hearth. \"Current tab\" replaces " +
				"the home view, so Hearth behaves like any other tab. Ctrl/Cmd-click always " +
				"opens a new tab regardless.",
			openInModes: {
				tab: "A new tab",
				same: "The current tab (replace Hearth)",
				split: "A split pane",
				window: "A new window",
			},
			/** The extra choice each per-source dropdown offers on top of the four
			 * destinations: follow whatever "Open notes in" is set to. */
			openInFollow: "Same as above",
			openInSources: {
				link: "リンク",
				linkDesc: "Links inside notes, tasks and the Links card.",
				search: "Search results",
				searchDesc: "Hits from the search bar and the Search card.",
				card: "Notes in cards",
				cardDesc:
					"Notes listed by Recent, Bookmarks, Favourites, Calendar, Heatmap and " +
					"Tasks cards, and by mobile action buttons.",
				newNote: "Notes Hearth creates",
				newNoteDesc: "New notes, daily notes and event notes, opened as they're made.",
			},
			openFromOutside: "Notes opened from outside Hearth",
			openFromOutsideDesc:
				"The file explorer, the quick switcher, the graph — and anything a card " +
				"embeds that opens links itself. Obsidian hands those to whichever tab " +
				"is focused, so a Hearth tab gets taken over. Choose \"a new tab\" to keep " +
				"the Hearth tab; the file explorer then stops following what you open.",
			openFromOutsideModes: {
				same: "The current tab (replace Hearth)",
				tab: "A new tab (keep Hearth open)",
			},
		},
		mobileActions: {
			heading: "Mobile action bar",
			headingDesc:
				"In Mobile mode (search only), this row of buttons replaces the " +
				"“New note” button beside the search bar, appearing under the " +
				"search field and filters instead. Each button can run a command, " +
				"open a note or file, or open a URL — just like a launchpad tile.",
			showActionBar: "Show action bar",
			showActionBarDesc:
				"Show the row of action buttons beneath the search field in Mobile mode.",
			labelPlaceholder: "ラベル",
			iconPlaceholder: "アイコン",
			commandTooltip: (id: string) => `Command: ${id}`,
			pickCommand: "Pick a command",
			moveUp: "上へ移動",
			moveDown: "下へ移動",
			removeButton: "Remove button",
			addButton: "Add button",
			resetDefaults: "Reset to defaults",
		},
		/** The full catalogue shown at the top of the Integrations tab. Every
		 * integration is listed here whether or not it has a setting and whether
		 * or not the plugin is installed — see `src/integrations.ts`. */
		integrations: {
			heading: "All integrations",
			headingDesc:
				"Everything Hearth can work with, listed whether or not it's installed. " +
				"Most integrations need no setup — the ones that do say where their " +
				"settings live.",
			groups: {
				plugin: "Community plugins",
				pluginDesc: "Hearth picks these up automatically once they're enabled.",
				core: "Obsidian core plugins",
				coreDesc:
					"Built into Obsidian. Enable them in Settings → Core plugins if a " +
					"card says one is missing.",
				service: "External services",
				serviceDesc:
					"Cards that fetch over the network. All of them are silenced at once " +
					"by “Disable external calls” under Behaviour → Privacy & network.",
			},
			status: {
				enabled: "Enabled",
				disabled: "Disabled",
				missing: "Not installed",
				external: "Network",
				always: "Always available",
			},
			/** Tooltip on the status pill, spelling out what it means for Hearth. */
			statusTooltip: {
				enabled: "Installed and enabled — Hearth is using it.",
				disabled: "Installed but turned off, so Hearth can't use it right now.",
				missing: "Not installed. Everything else in Hearth works without it.",
				external: "An outbound request, not a plugin.",
				always: "Nothing to install.",
			},
			/** Where this integration's settings live, shown under the description. */
			where: {
				section: "Settings below on this tab.",
				tab: (tab: string) => `Settings under ${tab}.`,
				card: "Configured on the card itself, on your dashboard.",
				pluginSettings: "Uses that plugin's own settings — nothing to set in Hearth.",
				none: "Nothing to configure.",
			},
			/** Row buttons. */
			install: "Install",
			installTooltip: "Open this plugin in Obsidian's community plugin browser.",
			goToSection: "表示",
			goToTab: "開く",
			/** One entry per id in `INTEGRATIONS`. */
			items: {
				tasksPlugin: {
					name: "タスク",
					desc:
						"A Tasks card can read the Tasks plugin's own tasks — its " +
						"statuses (including custom ones) and task format — drawn by " +
						"Hearth with its filter, sort and fields, and tick, edit and " +
						"create through the plugin into the daily note or a note of " +
						"your choice.",
				},
				taskchute: {
					name: "TaskChute Plus",
					desc:
						"The TaskChute cards read the plugin's own tasks and records — " +
						"today's list with start and stop, a week's overview and its " +
						"activity heatmap. Tasks, routines and the log stay TaskChute's.",
				},
				stereo: {
					name: "Stereo",
					desc:
						"Lets a Music card control the Stereo plugin's Navidrome/Subsonic " +
						"player — the track it is playing, the queue and the transport.",
				},
				omnisearch: {
					name: "Omnisearch",
					desc:
						"Swaps the search bar over to Omnisearch's fuzzy, full-text index " +
						"instead of Hearth's built-in engine. Pick the engine under " +
						"Search → Search bar; the choice only sticks while Omnisearch is enabled.",
				},
				tasknotes: {
					name: "TaskNotes",
					desc:
						"Lets Tasks cards read TaskNotes' one-note-per-task vaults — status, " +
						"due date and priority straight from frontmatter.",
				},
				dataview: {
					name: "Dataview",
					desc:
						"The Dataview card runs DQL queries and DataviewJS blocks and renders " +
						"them with Dataview's own renderers, refreshing as its index changes.",
				},
				datacore: {
					name: "Datacore",
					desc:
						"Dataview's successor. The Datacore card runs a Datacore query — or a " +
						"JS/JSX/TS/TSX script — and renders it with Datacore's own live views.",
				},
				templater: {
					name: "Templater",
					desc:
						"The “New note from template” card turns your Templater templates into " +
						"buttons: each tile carries its own template, destination folder and " +
						"filename pattern, and one click makes the note. Templater does the " +
						"templating — your user scripts, tp.system.prompt() dialogs and cursor " +
						"placement all behave as they do from its own command.",
				},
				periodicNotes: {
					name: "Periodic Notes",
					desc:
						"The Periodic note card shows this week's, month's, quarter's or " +
						"year's note, resolved — and created, from your own template — by " +
						"Periodic Notes itself.",
				},
				journals: {
					name: "Journals",
					desc:
						"The same card reads from Journals too: pick one of your journals " +
						"and it shows that journal's current note, resolved — and created, " +
						"with its own template and prompts — through the Journals plugin's " +
						"own API.",
				},
				git: {
					name: "Git",
					desc:
						"The Git card shows your repository's branch, changes and recent " +
						"commits, and commits, syncs, pushes and pulls through the Git " +
						"plugin itself — its remote, credentials and commit-message " +
						"template all apply unchanged.",
				},
				operon: {
					name: "Operon",
					desc:
						"The Operon cards — tasks, board, agenda and timer — read through " +
						"Operon's own Developer API, so its statuses, priorities and " +
						"recurrence stay its to define. Desktop only, needs Obsidian 1.12.2 " +
						"or newer, and Operon must approve Hearth's read request.",
				},
				iconic: {
					name: "Iconic",
					desc:
						"Per-file icons set with Iconic show up wherever Hearth lists a file — " +
						"Recent, Favorites, saved searches and search results.",
				},
				iconize: {
					name: "Iconize",
					desc:
						"The same for Iconize (formerly Obsidian Icon Folder), including icons " +
						"set through a frontmatter property.",
				},
				frontMatterTitle: {
					name: "Front Matter Title",
					desc:
						"Folder cards and the folder browser list notes by the titles Front " +
						"Matter Title shows for them in the file explorer, instead of their " +
						"file names.",
				},
				vaultPet: {
					name: "Vault Pet",
					desc:
						"The Vault Pet card houses the plugin on your board — either its " +
						"own pet card, live and clickable, or its whole pet house with " +
						"quests, dex, badges and stats. The pet, its XP and everything " +
						"it unlocks stay Vault Pet's; Hearth only gives it the space.",
				},
				excalidraw: {
					name: "Excalidraw",
					desc:
						"Embed cards render Excalidraw drawings live, and the “New drawing” " +
						"action creates one through Excalidraw's own command.",
				},
				bases: {
					name: "Bases",
					desc: "Embed cards can show a Bases (.base) view on the dashboard.",
				},
				canvas: {
					name: "Canvas",
					desc: "Embed cards can show a canvas, interactive and edge to edge.",
				},
				dailyNotes: {
					name: "デイリーノート",
					desc:
						"The Daily note, Mini calendar and Vault statistics cards resolve today's " +
						"note from Daily notes' own folder, date format and template.",
				},
				bookmarks: {
					name: "ブックマーク",
					desc: "The Bookmarks card lists your Obsidian bookmarks, groups and all.",
				},
				globalSearch: {
					name: "検索",
					desc:
						"Hands a query over to Obsidian's own search pane when you ask for the " +
						"full results.",
				},
				fileExplorer: {
					name: "File explorer",
					desc: "Powers “Reveal in file explorer” on Hearth's search results.",
				},
				workspaces: {
					name: "Workspaces",
					desc: "A dashboard can switch to a saved workspace when you open it.",
				},
				audioRecorder: {
					name: "Audio recorder",
					desc:
						"The “Record voice” mobile action button starts and stops Obsidian's " +
						"own recorder.",
				},
				leafViews: {
					name: "Any plugin with a side panel",
					desc:
						"The Plugin view card hosts another plugin's registered view — " +
						"calendars, kanban boards, outlines, tag panes — right inside a card. " +
						"Whatever is installed shows up in the card's view picker.",
				},
				jira: {
					name: "Jira",
					desc:
						"Jira cards fetch issues from your Jira Cloud or Server instance over " +
						"its REST API, using credentials you enter on the card.",
				},
				rss: {
					name: "RSS & Atom feeds",
					desc: "RSS cards fetch and parse any RSS 2.0 or Atom feed you point them at.",
				},
				ics: {
					name: "iCalendar feeds",
					desc:
						"Mini calendar cards can subscribe to external ICS/webcal calendars — " +
						"Google, iCloud, Fastmail, Nextcloud and friends.",
				},
				currency: {
					name: "Exchange rates",
					desc:
						"The Calculator card and the search bar convert currencies using the " +
						"ECB's own daily reference rates, fetched straight from the European " +
						"Central Bank; the Frankfurter mirror is asked only if that fails.",
				},
				markets: {
					name: "Market quotes",
					desc: "Markets cards read quotes from free, key-less sources: Yahoo Finance for most of the world's exchanges, forex and crypto; Tencent for Shanghai, Shenzhen, Beijing and Hong Kong listings; Eastmoney for Chinese off-exchange funds; CoinGecko for coins; and the ECB via Frankfurter for currency pairs. None is an official API, so a card falls back to another source when one fails. Only the symbols on your cards are sent.",
				},
				weather: {
					name: "Weather forecasts",
					desc:
						"Weather cards — and the live weather sky background — fetch conditions " +
						"from Open-Meteo: free, key-less, no account. Only the coordinates you " +
						"pick are ever sent, and a sky pinned to one condition needs no " +
						"location at all.",
				},
				tension: {
					name: "世界情勢",
					desc:
						"World tension cards read Kagi News' World Tension index — a language " +
						"model's 0–100 reading of the day's world news — from kite.kagi.com: " +
						"free, key-less, no account. Nothing about you or your vault is sent.",
				},
				webSearch: {
					name: "Web search",
					desc:
						"The search bar's button can send your query to DuckDuckGo instead of " +
						"creating a note. Switch it under Search → Search bar.",
				},
			},
		},
		tasks: {
			heading: "Tasks / TaskNotes",
			headingDesc:
				"Field names read by Tasks cards in TaskNotes mode. TaskNotes has no " +
				"stable API for other plugins, so this reads its frontmatter directly " +
				"— match these to whatever TaskNotes' own settings have them mapped to " +
				"(the defaults below are TaskNotes' own defaults).",
			statusField: "ステータスのプロパティ",
			statusFieldDesc: "Frontmatter field read for a task's status.",
			dueField: "Due date field",
			dueFieldDesc: "Frontmatter field read for a task's due date.",
			priorityField: "優先度のプロパティ",
			priorityFieldDesc:
				"Frontmatter field read for a task's priority indicator.",
			doneValue: "“Done” status value",
			doneValueDesc: "The status value that marks a TaskNotes task complete.",
			fieldsEnable: "Customize task fields",
			fieldsEnableDesc:
				"Replace the fixed metadata Tasks cards show with fields you define " +
				"yourself — any frontmatter property or anything Hearth reads, named, " +
				"colored and ordered how you like. Off by default, and tasks keep " +
				"their usual look until you turn it on. Turning it on starts from a " +
				"blank slate: tasks show only the fields you add.",
			fields: "Fields shown on a task",
			fieldsDesc:
				"The fields every Tasks card shows. A single card can define its own " +
				"instead, from that card's settings.",
		},
		fileIcons: {
			heading: "File icons / Iconic / Iconize",
			headingDesc:
				"Use the per-file icons you've set with the Iconic or Iconize " +
				"plugins wherever Hearth shows a file — Recent, Favorites, saved " +
				"searches and the search bar. Lucide icons and emoji are shown; " +
				"files using an icon from a downloaded icon pack keep Hearth's own " +
				"file-type icon.",
			enable: "Use icons from Iconic / Iconize",
			enableDesc:
				"Off shows Hearth's file-type icon for every file, ignoring both plugins.",
			enableDescNoPlugin:
				"Neither Iconic nor Iconize is enabled right now, so every file " +
				"shows Hearth's file-type icon unless the frontmatter option " +
				"below is on. This can stay on — it takes effect as soon as one " +
				"of them is installed.",
			property: "Iconize frontmatter property",
			propertyDesc:
				"Property Iconize stores a note's icon in, for icons set through " +
				"frontmatter rather than its menu. A comma separated list is " +
				"accepted, so a property written by another plugin can be added " +
				"after it. Match this to Iconize's own setting if you renamed it " +
				"(its default is “icon”).",
			frontmatterWithoutPlugin: "Read frontmatter icons without an icon plugin",
			frontmatterWithoutPluginDesc:
				"Show the icon a note's frontmatter names even with neither Iconic " +
				"nor Iconize installed — useful when another plugin (Notebook " +
				"Navigator, Pretty Properties, AutoIcon) or you yourself write it. " +
				"Off by default: “icon” is a common property name, and a vault " +
				"using it for something else would see those values drawn as " +
				"icons. Only emoji and icon ids Obsidian knows are shown; anything " +
				"else keeps Hearth's file-type icon.",
		},
		frontMatterTitle: {
			heading: "Front Matter Title",
			headingDesc:
				"Show notes the way the file explorer does when the Front Matter Title " +
				"plugin gives them a title: folder cards and the folder browser list " +
				"each note by that title instead of its file name. Follows the " +
				"plugin's own explorer setting — while its explorer feature is off, " +
				"file names are shown.",
			enable: "Use titles from Front Matter Title",
			enableDesc: "Off lists every note by its file name, ignoring the plugin.",
			enableDescNoPlugin:
				"Front Matter Title isn't enabled right now, so notes are listed by " +
				"their file names. This can stay on — it takes effect as soon as the " +
				"plugin is installed.",
		},
		operon: {
			heading: "Operon",
			headingDesc:
				"Read tasks, boards, agendas and the running timer from the Operon " +
				"plugin through its own developer API — Operon stays the source of " +
				"truth for what a task is, and Hearth only displays what it returns.",
			enable: "Connect to Operon",
			enableDesc:
				"Off is a kill switch: Operon cards stop reading and Hearth never " +
				"asks Operon for access. Nothing is requested until an Operon card " +
				"is on a dashboard.",
			status: "Connection",
			statusAbsent: "Operon isn't installed or enabled.",
			statusUnsupported:
				"Operon's developer API is desktop-only and needs Obsidian 1.12.2 or newer.",
			statusBooting: "Operon is running but still starting up.",
			statusPending:
				"Waiting for approval. Open Settings → Operon → Core → General → " +
				"Developer API Integrations and approve Hearth.",
			statusSuspended:
				"Access is suspended. Review Hearth's pending scope in Operon's " +
				"Developer API Integrations.",
			statusRevoked:
				"Access was revoked. Grant it again in Operon's Developer API Integrations.",
			statusReady: "Connected — Operon cards can read tasks.",
			statusIdle: "Not connected yet. Add an Operon card to open a session.",
			statusOff: "The integration is switched off, so Hearth isn't reading anything from Operon.",
			statusError: "Operon refused the connection.",
			detail: "Operon reported",
			install: "Open Operon in Community plugins",
			writes: "Allow changes",
			writesDesc:
				"Lets the board card move a task to another status by dragging it, and " +
				"adds a “+” for creating one. Operon decides where a new task goes and " +
				"whether a move is legal; Hearth only asks. Turning this on widens what " +
				"Hearth requests, so you'll need to approve it again in Operon's " +
				"Developer API Integrations. Off means Hearth can only read.",
			writesPending:
				"Reading works, but the change permissions haven't been granted yet — " +
				"approve Hearth again in Operon's Developer API Integrations. Until then " +
				"the cards stay read-only.",
			capabilities: "Requested access",
			capabilitiesDesc:
				"Hearth asks for all of these at once because Operon does not open a " +
				"partly approved session. Read-only unless “Allow changes” is on, which " +
				"adds the task-transition and task-creation permissions.",
			missing: (names: string) => `Not yet granted: ${names}`,
			recheck: "Recheck",
			recheckDesc:
				"Reopen the connection after approving, revoking or reloading Operon.",
			recheckAction: "Recheck now",
		},
		filters: {
			heading: "フィルターボタン",
			headingDesc:
				"Chips are auto-detected from the file types in your vault. Hide any you " +
				"don't want, and choose whether hiding also takes that type out of the results.",
			strict: "Search only the shown types",
			strictDesc:
				"Off: hiding a chip only takes it off the row, and search still finds every " +
				"type. On: results are limited to the types whose chips are shown — every chip " +
				"counts as picked, so switching one off narrows the search further.",
		},
		dashboard: {
			heading: "ダッシュボード",
			headingDesc:
				"Sizing and transparency of the card grid. Cards themselves are added and configured on the board.",
			fitToPage: "ページに合わせる",
			fitToPageDesc:
				"Keep the dashboard to one screen instead of allowing scroll.",
			spacing: "間隔",
			spacingDesc:
				"How much padding the board leaves around cards and along the page " +
				"edges.",
			spacingOptions: {
				roomy: "Roomy",
				compact: "Compact",
				flush: "Flush",
			},
			arrangeButtonVisibility: "Arrange button visibility",
			arrangeButtonVisibilityDesc:
				"Choose whether the arrange/edit button is always visible or revealed when hovering its area.",
			dashboardSwitcherVisibility: "Dashboard switcher visibility",
			dashboardSwitcherVisibilityDesc:
				"Choose whether the top-left dashboard buttons are always visible or revealed when hovering their area.",
			visibilityOptions: {
				always: "常に表示",
				hover: "ホバー時に表示",
			},
			cardOpacity: "カードの不透明度",
			cardOpacityDesc:
				"Transparent card backgrounds so the dashboard background shows through.",
			cardBlur: "カードのぼかし",
			cardBlurDesc:
				"Frosted-glass blur behind translucent cards. Needs card opacity below 100% to show. 0 = off.",
			cardRadius: "カードの角丸",
			cardRadiusDesc:
				"How rounded card corners are, in pixels. 14 is the default; lower makes corners sharper.",
			cardBorderWidth: "カードの枠線",
			cardBorderWidthDesc:
				"Thickness of the card border and header divider, in pixels. 0 hides the border.",
			cardSurfaceExpressive:
				"Expressive cards sit on an opaque tonal surface with large, rounded corners, so opacity, blur, corner radius and border apply only to Classic cards.",
			cardDesign: "デザイン",
			cardDesignDesc:
				"How Hearth is drawn: Classic, or Material 3 Expressive — tonal containers in your accent colour, pills and soft shapes, heavier type. Expressive reaches all of Hearth's interface: the cards, the board's buttons, every dialog and menu, and this settings pane. A dashboard or a card can still choose for itself; cards whose content is your own (notes, embeds, web pages) keep that content as it is and take only the Expressive frame.",
			designClassicDesc: "Quiet surfaces and fine borders — Hearth as it has always looked.",
			designExpressiveDesc: "Material 3 Expressive everywhere: tonal colour from your accent, pills and soft shapes, bold type.",
			designInUse: "In use",
			cards: "カード",
			cardsDesc:
				"Add and configure cards on the dashboard itself: open the home view, " +
				"hit Arrange, then use Add card, Dashboard settings and each card's " +
				"settings button.",
		},
		layout: {
			heading: "Import / export",
			headingDesc:
				"Share one dashboard, or back up your whole setup, as a JSON file.",
			exportDashboard: "Export this dashboard",
			exportDashboardDesc:
				"Save the dashboard you're on as a file others can import. Everything about how it looks travels with it, and you can choose whether to include its wallpaper.",
			exportDashboardButton: "ダッシュボードをエクスポート…",
			importAny: "インポート",
			importAnyDesc:
				"Open a Hearth file — one dashboard, a layout, or a full backup. It tells you what's in it before anything changes, and a single dashboard is added alongside your own rather than replacing anything.",
			export: "Export layout",
			exportDesc:
				"Download every dashboard plus the grid and layout settings as a JSON file.",
			exportButton: "Export file",
			exportMobileTooltip:
				"On mobile the file is saved to your vault's root folder.",
			importButton: "Import file",
			exportSettings: "Export settings",
			exportSettingsDesc:
				"Download every Hearth setting — the full layout plus header, background, " +
				"behaviour, appearance and TaskNotes options — as a JSON backup file.",
		},
	},

	// ---- Card settings editor ------------------------------------------
	editors: {
		music: {
			source: "参照元",
			sourceDesc: "Where the card takes its music from.",
			sources: {
				folder: "Vault folder",
				list: "Vault files (list)",
				stereo: "Stereo (Navidrome/Subsonic)",
			},
			folder: "フォルダ",
			folderDesc: "Every audio file in this folder becomes a track.",
			folderPlaceholder: "Music/Albums",
			pickFolder: "フォルダを選択",
			includeSubfolders: "Include subfolders",
			includeSubfoldersDesc: "Take tracks from folders inside this one too.",
			albums: "Show albums",
			albumsDesc:
				"List the subfolders as albums you can open, instead of one queue of " +
				"every track. Opening an album shows its tracks; picking one plays the album.",
			found: (count: number) => `${count} track(s) found`,
			noTracks: "No tracks yet — add one below.",
			addTrack: "Add a track",
			pickTrack: "Pick an audio file",
			missingTrack: "This file is no longer in the vault",
			remove: "削除",
			playbackHeading: "Playback",
			look: "Now-playing style",
			lookDesc: "How the card draws whatever is currently playing.",
			looks: { plain: "Classic", medium: "Medium", cover: "Full artwork", panel: "Large artwork" },
			showQueue: "Show the queue",
			showQueueDesc: "List the tracks under the transport.",
			stereoHeading: "Stereo plugin",
			stereoMissing:
				"Stereo is not installed. Add it from the community plugin browser, " +
				"then pick this source again.",
			stereoUnconfigured:
				"Stereo is installed but has no server yet — add your Navidrome or " +
				"Subsonic address in its settings.",
			stereoReady:
				"Connected to Stereo. Queue music in Stereo and this card controls " +
				"what it plays.",
			openStereo: "Open Stereo",
			browsePlugins: "Open settings",
		},
		title: "カード設定",
		/** Shown as the tooltip on tile icon fields (launchpad, templater). */
		iconHelp:
			"Enter a Lucide icon id (e.g. “home”, “star”, “calendar”) — browse them at " +
			"lucide.dev/icons. You can also enter a vault image path (e.g. " +
			"Attachments/icon.png) to use your own picture as the icon.",
		/** Tabs across the top of the card settings modal. */
		tabs: {
			content: "Content",
			style: "スタイル",
			layout: "レイアウト",
		},
		type: "Type",
		typeDesc: "What this card shows.",
		cardTitle: "タイトル",
		cardTitleDesc:
			"Shown in the card's header. Leave empty for a headerless card.",
		cardTitlePlaceholder: "タイトル",
		mobile: {
			heading: "On a narrow board",
			hidden: "Hide",
			hiddenDesc:
				"Leave this card out when the board stacks into one column. For cards that need width to make sense — a wide table, a board view — hiding beats squeezing.",
			collapsed: "Start collapsed",
			collapsedDesc:
				"Show only the card's title row, and build the card when it is tapped open. A card nobody opens costs one row and runs nothing.",
			height: "Height",
			heightDesc:
				"Height in pixels when stacked. Left empty, the card keeps its own height, capped so a tall card can't fill the screen on its own.",
			order: "Position",
			orderDesc:
				"Where this card comes in the stack, counting from 0. Left empty, it follows the order the board reads in — top to bottom, left to right.",
			autoPlaceholder: "Auto",
		},
		resetSize: "Reset to default size",
		removeCard: "カードを削除",
		removeCardTitle: "カードを削除しますか？",
		removeCardMessage: (name: string) => `「${name}」をダッシュボードから削除しますか？`,
		removeCardConfirm: "削除",
		thisCard: "このカード",
		done: "完了",
		kinds: {
			music: "音楽",
			embed: "Embed (note / image / base)",
			slideshow: "スライドショー",
			daily: "デイリーノート（今日）",
			periodic: "Periodic note / journal",
			web: "ウェブページ（iframe）",
			bookmarks: "ブックマーク",
			favorites: "お気に入り",
			text: "テキスト・クイックメモ",
			recent: "最近のファイル",
			folder: "Folder contents",
			links: "リンク・ランチャー",
			templater: "テンプレートから新規ノート",
			clock: "時計と挨拶",
			tasks: "タスク",
			calendar: "ミニカレンダー",
			schedule: "カレンダー",
			stats: "保管庫の統計",
			search: "クエリ",
			searchbar: "検索バー",
			heatmap: "アクティビティヒートマップ",
			calculator: "計算機",
			dataview: "Dataviewクエリ",
			datacore: "Datacoreクエリ",
			rss: "RSSフィード",
			jira: "Jiraフィルター",
			weather: "天気",
			market: "マーケット",
			tension: "世界情勢",
			git: "Git",
			operon: "Operon",
			leaf: "プラグインビュー（ベータ）",
			taskchute: "TaskChute",
			pet: "ペット",
			vaultpet: "Vault Pet",
		},
		linkTypes: {
			note: "Note",
			url: "URL",
			command: "Command",
			folder: "フォルダ",
		},
		embed: {
		section: "Section",
		sectionDesc:
			"Show only part of the note: a heading (with everything under it) or a single block. Leave empty for the whole note.",
		sectionPlaceholder: "#Heading or #^block-id",
		sectionPick: "Pick a heading or block",
		sectionPickerPlaceholder: "Pick a heading or block of this note",
		sectionMissing: (section: string) =>
			`This note has no “${section}” — pick another heading or block.`,
		sectionHeading: "Show section heading",
		sectionHeadingDesc:
			"Draw the section's own heading inside the card. Turn off when the card's title already says what it shows.",
		sectionReadOnly:
			"A section is drawn read-only — its checkboxes still tick in the note. Clear the section to edit the note in the card.",
			file: "File to embed",
			fileDesc: "A note, image, canvas or .base file in your vault.",
			filePlaceholder: "File path to embed",
			pickFile: "Pick a file",
			baseView: "Base view",
			baseViewDesc: "Choose a view from this .base file, or use the default view.",
			baseViewDefault: "Default view",
			baseViewFileMissing: "The selected .base file could not be found.",
			baseViewLoadError: "Could not read the .base file views. The default view will be used.",
			baseViewNoViews: "No named views were found in this .base file. The default view will be used.",
			baseViewUnsupported: (count: number) =>
				`${count} view${count === 1 ? "" : "s"} with unsupported wikilink characters were hidden.`,
			zoom: "拡大",
			zoomDesc:
				"Scale the embedded content. Applies when you close this dialog.",
			zoomImageDesc:
				"Scale the picture inside the frame it was fitted to — zooming a " +
				"cropped picture crops in further. Applies when you close this dialog.",
			imageFit: "Picture fit",
			imageFitDesc:
				"How the picture fills the card. Every mode but the first hands it " +
				"the whole card, edge to edge.",
			imageFits: {
				natural: "Original size",
				contain: "Fit the whole picture",
				cover: "Fill the card (crop)",
				stretch: "Stretch to the card",
				width: "Fit the width (scroll)",
			},
			imagePosition: "Picture position",
			imagePositionDesc: "Where the picture sits in the card.",
			imagePositionCropDesc: "Which part of the picture the crop keeps.",
			imagePositions: {
				"top-left": "Top left",
				top: "Top",
				"top-right": "Top right",
				left: "左",
				center: "中央",
				right: "右",
				"bottom-left": "Bottom left",
				bottom: "Bottom",
				"bottom-right": "Bottom right",
			},
			editable: "編集可能",
			editableDesc:
				"Edit the embedded note's text in place (Markdown notes only).",
			livePreview: "Live preview",
			livePreviewDesc:
				"Edit in Obsidian's own Live Preview editor instead of the plain " +
				"raw-Markdown box, so formatting renders as you type. Off shows the " +
				"raw Markdown source, edited on double-click.",
			hideBaseHeader: "Hide base header",
			hideBaseHeaderDesc:
				"For embedded .base files, hide the Bases view's own toolbar (view switcher and filter/property controls) so only the results show.",
			openButton: "開くボタン",
			openButtonDesc:
				"Show a button that opens the embedded file in its own tab. Off by default.",
		},
		slideshow: {
			source: "Slides from",
			sourceDesc:
				"A list you pick picture by picture, every image in a folder, or every note in a folder.",
			sourceList: "A list of pictures",
			sourceFolder: "A folder of pictures",
			sourceNotes: "The notes in a folder",
			picturesHeading: "Pictures",
			picturesEmpty: "No pictures yet — add one below.",
			picturePlaceholder: "Image path",
			captionPlaceholder: "Caption (optional)",
			pickPicture: "Pick an image",
			addPicture: "Add picture",
			addFolderPictures: "Add a folder's pictures",
			removePicture: "Remove picture",
			moveUp: "上へ移動",
			moveDown: "下へ移動",
			folder: "フォルダ",
			folderDesc: "Every image in this folder is shown. Leave empty for the vault root.",
			folderPlaceholder: "Attachments/Photos",
			pickFolder: "フォルダを選択",
			includeSubfolders: "Include subfolders",
			includeSubfoldersDesc: "Also show images inside this folder's subfolders.",
			folderCount: (count: number) =>
				count === 1 ? "1 image found here right now." : `${count} images found here right now.`,
			notesFolder: "Notes folder",
			notesFolderDesc:
				"Every note in this folder is shown, one page at a time. Leave empty for the vault root.",
			notesCount: (count: number) =>
				count === 1 ? "1 note found here right now." : `${count} notes found here right now.`,
			playbackHeading: "Playback",
			order: "Order",
			orderDesc: "The order the pictures are shown in.",
			orders: {
				manual: "List order",
				name: "Name (A → Z)",
				nameDesc: "Name (Z → A)",
				created: "Date created (oldest first)",
				createdDesc: "Date created (newest first)",
				modified: "Date modified (oldest first)",
				modifiedDesc: "Date modified (newest first)",
				random: "Random",
			},
			advance: "Change picture",
			advanceDesc:
				"What moves the card on: a timer, the calendar, or nothing but the " +
				"controls. A daily card works its picture out from today's date, so it " +
				"stays put all day however often the board is redrawn — and both it and " +
				"a manual card remember where they were left.",
			advances: {
				timer: "On a timer",
				daily: "Once a day",
				manual: "Only by hand",
			},
			interval: "Seconds per picture",
			intervalDesc:
				"How long each picture is shown. 0 holds the first picture and turns the " +
				"rotation off; low power mode pauses it too.",
			intervalAria: "Seconds each picture is shown",
			days: "Days per picture",
			daysDesc:
				"How many days each picture is kept before the next one takes over. " +
				"1 changes at midnight; 7 gives you a picture of the week.",
			daysAria: "Days each picture is shown",
			transition: "Transition",
			transitionDesc: "How one picture gives way to the next.",
			transitions: {
				none: "Cut (no animation)",
				fade: "Crossfade",
				slide: "Slide",
				zoom: "拡大",
			},
			transitionSpeed: "Transition length",
			transitionSpeedDesc: "How long the transition takes, in milliseconds.",
			kenBurns: "Slow zoom",
			kenBurnsDesc:
				"Drift slowly into each picture while it is shown (the “Ken Burns” effect).",
			displayHeading: "表示",
			fit: "Fit",
			fitDesc: "How each picture fills the card.",
			fits: {
				cover: "Fill the card (crop)",
				contain: "Fit the whole picture",
			},
			controls: "Controls",
			controlsDesc:
				"Show previous / pause / next buttons and the position, on hover. On by default.",
			caption: "Caption",
			captionDesc:
				"Show each picture's caption over it, falling back to its file name.",
			pauseOnHover: "Pause on hover",
			pauseOnHoverDesc: "Hold the current picture while the pointer is over the card.",
			openButton: "開くボタン",
			openButtonDesc:
				"Show a button that opens the picture on screen in its own tab. Off by default.",
		},
		daily: {
			editable: "編集可能",
			editableDesc:
				"Edit today's note in place instead of read-only. Saves to the vault.",
			openButton: "開くボタン",
			openButtonDesc: "Show a button to open today's note in the editor.",
			info: "デイリーノート",
			infoDesc:
				"Today's note is resolved from the core Daily notes plugin's date format and folder. The card updates live as you edit.",
		},
		periodic: {
			source: "参照元",
			sourceDesc: "Which plugin this card gets its note from.",
			sources: {
				periodicNotes: "Periodic Notes",
				journals: "Journals",
			},
			journal: "Journal",
			journalDesc:
				"Which journal this card follows. It always shows that journal's " +
				"current note, so the card moves on by itself when the period ends.",
			chooseJournal: "Choose a journal",
			noJournals: "No journals yet",
			granularity: "Period",
			granularityDesc:
				"Which periodic note this card shows. It is always the current one, so " +
				"the card moves on by itself when the period ends.",
			granularities: {
				day: "Daily",
				week: "Weekly",
				month: "Monthly",
				quarter: "Quarterly",
				year: "Yearly",
			},
			editable: "編集可能",
			editableDesc:
				"Edit the note in place instead of read-only. Saves to the vault.",
			openButton: "開くボタン",
			openButtonDesc: "Show a button to open the note in the editor.",
			info: "Periodic Notes",
			infoDesc:
				"The note is resolved from the Periodic Notes plugin's own folder, date " +
				"format and template, and a missing one is created by Periodic Notes " +
				"itself. The card updates live as you edit.",
			missingDesc:
				"This card needs the Periodic Notes community plugin. Install and enable " +
				"it, then turn on the note type you want here.",
			journalsInfo: "Journals",
			journalsInfoDesc:
				"The note is resolved from the journal's own folder, name template and " +
				"note template, and a missing one is created by Journals itself — " +
				"prompts and all. The card updates live as you edit.",
			journalsMissingDesc:
				"This card needs the Journals community plugin. Install and enable it, " +
				"then create a journal to follow here.",
		},
		web: {
			url: "URL",
			urlPlaceholder: "https://example.com",
			trusted: "Trusted site",
			trustedDesc:
				"Allow the page same-origin access (cookies, storage). Only enable " +
				"for sites you trust — it relaxes the iframe sandbox.",
			autoRefresh: "Auto-refresh",
			autoRefreshDesc:
				"Re-render this card every N seconds to pick up changes. 0 = off.",
			refreshIntervalAria: "Refresh interval in seconds",
		},
		recent: {
			display: "表示",
			displayDesc: "A compact list of rows, or a grid of tiles with the icon above the name.",
			displayList: "リスト",
			displayTiles: "タイル",
			titleAdvanced: "詳細設定",
			titleAdvancedDesc:
				"Name notes by a frontmatter property instead of the file name — aliases, " +
				"or a title your vault keeps for the purpose. Notes without it keep their " +
				"file name. Off shows file names.",
			titleProperty: "Title from a property",
			titlePropertyDesc:
				"A property whose first non-blank entry names the note. Names are matched " +
				"regardless of case; a note without it is listed under its file name.",
			titlePropertyPlaceholder: "aliases",
			fit: "Fit to card height",
			fitDesc:
				"List as many files as the card is tall enough to show, instead of a " +
				"fixed number. Resizing the card changes how many appear.",
			count: "Number of files",
			countDesc: (max: number) =>
				`How many recently-opened files to list — at most ${max}, which is as ` +
				`far back as Hearth's recent-file history goes.`,
			types: "File types",
			typesDesc: "Only list files of the selected types. Pick any combination; none selected shows every type.",
		},
		bookmarks: {
			heading: "Folder bookmarks",
			folderTarget: "Opening a folder bookmark",
			folderTargetDesc:
				"In Hearth's folder browser, or in Obsidian's own file explorer in " +
				"the sidebar.",
		},
		folder: {
			folder: "フォルダ",
			folderDesc: "The folder this card lists. Leave it empty for the vault root.",
			folderPlaceholder: "Projects/2026",
			pickFolder: "フォルダを選択",
			sort: "Order",
			sortDesc:
				"How the contents are ordered. Under Hearth's own orders folders lead " +
				"and sort by name, the way the file explorer does.",
			sorts: {
				explorer: "Same as the file explorer",
				name: "Name (A–Z)",
				nameDesc: "Name (Z–A)",
				modified: "Modified (newest first)",
				modifiedAsc: "Modified (oldest first)",
				created: "Created (newest first)",
				createdAsc: "Created (oldest first)",
			},
			show: "表示",
			showDesc: "Which of the folder's contents the card lists.",
			showAll: "Folders and files",
			showFolders: "Folders only",
			showFiles: "Files only",
			display: "表示",
			displayDesc: "A list of rows, or a grid of icon tiles.",
			displayList: "リスト",
			displayTiles: "タイル",
			count: "Number of items",
			countDesc:
				"How many the card lists before it says how many are left. The browser " +
				"it opens is never capped.",
			counts: "Item counts",
			countsDesc: "Show how many things each subfolder holds.",
			navigate: "Opening a subfolder",
			navigateDesc:
				"In a dialog, in the card itself — which then grows a path row " +
				"with a way back up, and stays where you left it — or in " +
				"Obsidian's own file explorer in the sidebar.",
			navigateModal: "In the folder browser",
			navigateCard: "In the card",
			navigateExplorer: "In the file explorer",
			browse: "Open the browser from the card",
			browseDesc:
				"Clicking the card's empty space — or its folder button — opens the " +
				"folder in a browser with a breadcrumb, where every folder can be " +
				"stepped into.",
			browseIn: "Open the browser",
			browseInDesc:
				"In a dialog over the board — with a button that moves it to a tab — " +
				"or straight in a tab of its own, where the folder has the whole page.",
			browseInModal: "In a dialog",
			browseInTab: "In a new tab",
			browserView: "Browser layout",
			browserViewDesc:
				"How the browser shows the folder, separately from the card: a list " +
				"of rows, or larger tiles with a preview of each note.",
			preview: "Note previews",
			previewDesc: "Show the first lines of each note's text on its tile, without its properties.",
			previewSize: "Preview text size",
			previewSizeDesc: "In pixels. Small by default — enough to recognise a note by.",
			images: "Image previews",
			imagesDesc:
				"Pictures show themselves on their tiles, and a note shows its first " +
				"embedded image as a cover. Only on the Full performance tier: a " +
				"picture is the whole file decoded, which a lighter tier is there to avoid.",
		},
		calendar: {
			view: "レイアウト",
			viewDesc: "Month shows a grid; agenda lists upcoming days.",
			viewMonth: "Month grid",
			viewAgenda: "Agenda",
			agendaDays: "今後の日数",
			agendaDaysDesc: "How many days the agenda lists, starting from today.",
			weekNumbers: "Week numbers",
			weekNumbersDesc: "Show an ISO week-number column down the left edge.",
			heatmap: "Heatmap",
			heatmapDesc: "Tint each day by note activity that day.",
			heatmapCounts: "Heatmap counts",
			externalCalendars: "External calendars",
			externalCalendarsDesc:
				"Subscribe to ICS/iCal feeds (Google, iCloud, Fastmail, Nextcloud…). Events appear as coloured dots on the grid and are listed in the agenda view.",
			operonTasks: "Show Operon tasks",
			operonTasksDesc:
				"Mark days that have an Operon task due, and list those tasks in the " +
				"agenda. Reads through Operon's developer API, so it needs Operon " +
				"approved in Settings → Hearth → Integrations. Tasks that are only " +
				"scheduled (no due date) aren't included.",
			operonTaskColor: "Operon task colour",
			operonTaskColorDesc: "Colour of the task markers. Defaults to the accent colour.",
			sourceNamePlaceholder: "名前",
			sourceUrlPlaceholder: "ICS/iCal URL (https:// or webcal://)",
			sourceShow: "Show this calendar",
			sourceHide: "Hide this calendar",
			sourceRemove: "Remove calendar",
			addCalendar: "Add calendar",
			refresh: "Refresh every",
			refreshDesc: "How often to re-fetch calendars, in minutes. 0 fetches only on open.",
			eventNoteHeading: "Event notes",
			eventNoteDesc:
				"The note “Create note” in the event popup makes. It works like an Obsidian Web Clipper template: a name, a folder, typed properties and a body, each taking {{variables}} and filters.",
			eventNoteEnabled: "Show “Create note”",
			eventNoteEnabledDesc: "Offer a create-note button in the event details popup.",
			chipsHeading: "Entry details",
			chipsDesc:
				"Choose what each agenda entry shows beside its title. Turn off what you don't need — on a narrow card the markers compete with the title itself.",
			chipTime: "Time",
			chipTimeDesc: "The start time, or “All day”.",
			chipSource: "Calendar name",
			chipSourceDesc: "Which calendar an entry came from. Only ever shown with more than one source.",
			chipStatus: "ステータス",
			chipStatusDesc: "A task's TaskNotes status, e.g. “In progress”. Off by default.",
			chipPriority: "優先度",
			chipPriorityDesc: "A task's TaskNotes priority, e.g. “High”.",
			chipDue: "Due marker",
			chipDueDesc: "The “Due” badge on a due-date entry.",
			chipRecurring: "Recurring marker",
			chipRecurringDesc: "The “Recurring” badge on a repeating task.",
			chipTimeblock: "Timeblock marker",
			chipTimeblockDesc: "The “Timeblock” badge on a timeblock.",
			checkboxHeading: "Checkbox tasks",
			checkboxDesc:
				"Draw Markdown checkbox tasks (- [ ] …) on the calendar by the dates written on them in the Tasks format: 📅 due and ⏳ scheduled. Tasks without a date aren't shown.",
			checkboxEnabled: "Use checkbox tasks",
			checkboxEnabledDesc: "Read dated checkbox tasks from your notes.",
			checkboxScheduled: "予定日",
			checkboxScheduledDesc: "Draw a task on its ⏳ scheduled date.",
			checkboxDue: "期限",
			checkboxDueDesc: "Draw a task on its 📅 due date.",
			checkboxCompletedDesc: "Keep ticked-off tasks on the calendar, struck through.",
			checkboxCompleteDesc: "Show a checkbox on each task that ticks it off in its note.",
			checkboxFolders: "フォルダ",
			checkboxFoldersDesc: "Only read notes in these folders (comma-separated). Empty reads the whole vault.",
			checkboxColor: "色",
			checkboxColorDesc: "Colour of checkbox-task entries.",
			taskNotesHeading: "TaskNotes",
			taskNotesDesc:
				"Use TaskNotes as an event source. The card mirrors what TaskNotes' own calendar shows — scheduled tasks, due dates, recurring occurrences, timeblocks and the calendars subscribed inside TaskNotes — using TaskNotes' own field names, statuses and colours.",
			taskNotesMissing:
				"TaskNotes isn't enabled in this vault. Install and enable it to use it as a calendar source.",
			taskNotesEnabled: "Use TaskNotes",
			taskNotesEnabledDesc: "Draw TaskNotes items on this calendar.",
			taskNotesScheduled: "Scheduled tasks",
			taskNotesScheduledDesc:
				"Tasks on their scheduled date, sized by their time estimate.",
			taskNotesDue: "Due dates",
			taskNotesDueDesc: "Tasks on their due date.",
			taskNotesRecurring: "Recurring tasks",
			taskNotesRecurringDesc:
				"Unroll a recurring task into one entry per occurrence. Off shows only its next date.",
			taskNotesTimeblocks: "Timeblocks",
			taskNotesTimeblocksDesc: "Timeblocks written into your daily notes.",
			taskNotesFollows: (on: boolean) =>
				`TaskNotes currently has this ${on ? "on" : "off"}.`,
			taskNotesFollowReset: "Follow TaskNotes",
			taskNotesCompleted: "Show completed",
			taskNotesCompletedDesc: "Keep finished tasks on the calendar, struck through.",
			taskNotesArchived: "Show archived",
			taskNotesArchivedDesc: "Include tasks carrying TaskNotes' archive tag.",
			taskNotesComplete: "Complete from the calendar",
			taskNotesCompleteDesc:
				"Offer a completion box on each task, writing back exactly what TaskNotes writes (per-occurrence for recurring tasks).",
			taskNotesSubscriptions: "TaskNotes calendars",
			taskNotesSubscriptionsDesc: (count: number) =>
				`Also show the ${count} calendar${count === 1 ? "" : "s"} subscribed inside TaskNotes.`,
			taskNotesSubscriptionsNone: "TaskNotes has no calendar subscriptions to show.",
			taskNotesSubLoaded: (count: number) =>
				`${count} event${count === 1 ? "" : "s"} loaded.`,
			taskNotesSubPending: "Not loaded yet — refresh below.",
			taskNotesSubDisabled: "Disabled in TaskNotes.",
			taskNotesSubBlocked: "Not fetched: external calls are disabled in Hearth's settings.",
			taskNotesSubFailed: (reason: string) => `Couldn't load: ${reason}`,
			taskNotesSubNotCalendar: "the response wasn't an iCalendar feed.",
			taskNotesSubMissingFile: "that file isn't in the vault.",
			taskNotesSubRefresh: "Refresh calendars",
			taskNotesColorBy: "Colour by",
			taskNotesColorByDesc: "Where each task's colour comes from.",
			taskNotesColorStatus: "TaskNotes status",
			taskNotesColorPriority: "TaskNotes priority",
			taskNotesColorFixed: "One fixed colour",
			taskNotesColor: "Task colour",
			taskNotesColorDesc: "Used for the fixed colour, and when TaskNotes defines none.",
			taskNotesDueColor: "Due colour",
			taskNotesDueColorDesc: "Optional separate colour for due-date entries.",
			taskNotesTimeblockColor: "Timeblock colour",
			taskNotesTimeblockColorDesc: "Used for timeblocks that carry no colour of their own.",
		},
		schedule: {
			view: "Opens in",
			viewDesc:
				"The view the card shows when the board is opened. You can switch views on the card itself at any time.",
			views: "Views offered",
			viewsDesc:
				"Which views the card's switcher lists. Leave all four on to keep every one a click away; a single view hides the switcher entirely.",
			toolbar: "Toolbar",
			toolbarDesc:
				"Show the navigation row: back, today, forward, the period being shown, and the view switcher. Off pins the card to the current period.",
			dailyNotes: "デイリーノート",
			dailyNotesDesc:
				"Mark days that already have a daily note, and open (or offer to create) it when a day is clicked. Off makes this purely an event calendar.",
			weekHeading: "The week",
			firstDay: "Week starts on",
			firstDayDesc: "Which day the month and week grids start from.",
			firstDayLocale: (day: string) => `Follow Obsidian's language (${day})`,
			hideWeekends: "Hide weekends",
			hideWeekendsDesc: "Leave Saturday and Sunday out of the month and week grids.",
			weekNumbers: "Week numbers",
			weekNumbersDesc: "Show a week-number column down the left edge.",
			clock: "時計",
			clockDesc: "How event times are written.",
			clockLocale: "Follow Obsidian's language",
			clock12: "12-hour (9:00 AM)",
			clock24: "24-hour (09:00)",
			monthHeading: "Month view",
			monthStyle: "Events shown as",
			monthStyleDesc:
				"Named chips read at a glance on a card with room; dots suit a small card, the way the mini calendar draws them.",
			monthStyleChips: "Named chips",
			monthStyleDots: "Dots",
			maxPerDay: "Events per day",
			maxPerDayDesc:
				"How many events a day cell lists before the rest collapse into a “+N more” link. 0 lists every one and lets the cell scroll.",
			gridHeading: "Week & day views",
			gridDesc:
				"The time grid draws the whole day by default, and opens scrolled to the first event — so nothing can sit outside the visible hours. Narrow the hours if you would rather see only part of the day.",
			hours: "Hours drawn",
			hoursDesc:
				"The first and last hour of the grid. Anything outside them moves to the all-day band above it rather than disappearing.",
			hoursMidnight: "Midnight",
			hourHeight: "Hour height",
			hourHeightDesc: "How tall one hour is, in pixels. Taller shows more detail; shorter fits more of the day.",
			nowLine: "Current time line",
			nowLineDesc: "Draw a line across today's column at the current time.",
			listHeading: "List view",
			listDays: "Days listed",
			listDaysDesc: "How far ahead the list reaches, starting from the day it is showing.",
		},
		heatmap: {
			metric: "Metric",
			weeks: "Weeks",
			weeksDesc: "How many weeks of history to show.",
			advanced: "詳細設定",
			advancedDesc:
				"Build your own metric: take the day from a frontmatter date, add up a " +
				"number instead of counting notes, and pick which notes count at all. " +
				"Off counts every note by its file date.",
			metricHeading: "What to count",
			rangeHeading: "Range",
			source: "Day comes from",
			sourceDesc: "Which date decides the square a note lands on.",
			sourceOptions: {
				modified: "Date modified",
				created: "作成日",
				property: "A frontmatter date",
			},
			dateProperty: "Date property",
			datePropertyDesc:
				"The frontmatter key holding the date — date, due, published. Accepts a " +
				"date, a date and time, or a [[daily note]] link; a list counts once per " +
				"entry. Notes without it are skipped.",
			datePropertyPlaceholder: "date",
			value: "Each note adds",
			valueDesc: "One per note, or the number in a property — minutes read, pages written, kilometres run.",
			valueOptions: {
				count: "1 (count the notes)",
				sum: "A number from a property",
			},
			valueProperty: "Value property",
			valuePropertyDesc:
				"The frontmatter key holding the number to add. Notes whose value isn't a " +
				"number are skipped rather than counted as one.",
			valuePropertyPlaceholder: "minutes",
			unit: "Unit",
			unitDesc: 'What one unit is called when a day is described — "5 workouts". Blank follows the metric.',
			unitPlaceholder: "notes edited",
			rules: "Which notes count",
			rulesDesc: "Conditions a note has to meet to be counted. With no rules, every note counts.",
			match: "Match",
			matchOptions: {
				all: "All rules (AND)",
				any: "Any rule (OR)",
			},
			fieldOptions: {
				property: "Property",
				tag: "Tag",
				folder: "フォルダ",
				path: "Path",
			},
			opOptions: {
				is: "is",
				isNot: "is not",
				contains: "contains",
				notContains: "does not contain",
				gt: "is more than",
				lt: "is less than",
				exists: "is set",
				missing: "is not set",
			},
			keyPlaceholder: "property",
			valuePlaceholder: "value",
			addRule: "Add rule",
			removeRule: "Remove rule",
			gridHeading: "Grid",
			gridColor: "色",
			gridColorDesc:
				"Tint the squares with a color of your own instead of the theme's accent — useful when the two are too close to tell apart, or when several grids track different things.",
			gridColorReset: "Follow the theme's accent color",
		},
		stats: {
			advanced: "詳細設定",
			advancedDesc:
				"Choose which stats to show, break attachments out by file type, and add " +
				"custom counts. Off shows the default set.",
			builtins: "Stats to show",
			builtinsDesc: "Pick which built-in stats appear. The day streak only shows when daily notes are set up.",
			attachmentTypes: "Attachment breakdown",
			attachmentTypesDesc: "Add a separate count tile for each selected file type (images, PDFs, …).",
			customCounts: "Custom counts",
			customCountsDesc:
				"Each row counts the files matching a query and shows the total as a tile. " +
				"Query syntax matches the search bar: #tag, key:value for a property, or plain text.",
			labelPlaceholder: "ラベル",
			iconPlaceholder: "アイコン",
			queryPlaceholder: "#project or status:active",
			addCount: "Add count",
			removeCount: "Remove count",
		},
		metricOptions: {
			modified: "Notes edited",
			created: "Notes created",
		},
		savedSearch: {
			query: "クエリ",
			queryDesc:
				"Same syntax as the search bar: plain text for names/bodies, #tag for " +
				"tags, or key:value for a frontmatter property.",
			queryPlaceholder: "#project or status:active or meeting notes",
			display: "表示",
			displayDesc: "Show matches as a compact list or as tiles.",
			displayList: "リスト",
			displayTiles: "タイル",
			maxResults: "Max results",
			maxResultsDesc: "The most matches to show at once.",
			variables: "Variables",
			variablesHint:
				"Click one to insert it where the cursor is. Add a date filter to change the format, e.g. {{today|date:\"YYYY-MM\"}}.",
			vars: {
				today: "Today's date (YYYY-MM-DD)",
				now: "The date and time now",
				yesterday: "Yesterday's date",
				tomorrow: "Tomorrow's date",
			},
		},
		searchBar: {
			placeholder: "Placeholder",
			placeholderDesc:
				"Text shown in the empty field. Leave blank to use the one from " +
				"Settings → Search.",
			filters: "Filter row",
			filtersDesc:
				"Show the file-type chips under the field, the same ones the header " +
				"search bar offers. They need a taller card to sit in.",
			filterTypes: "フィルターボタン",
			filterTypesDesc:
				"Which chips this card offers. A chip only appears when the vault " +
				"actually holds that kind of file.",
			strictFilters: "指定した種類のみ",
			strictFiltersDesc:
				"Search only the file types whose chips this bar shows — every chip counts " +
				"as picked, so switching one off narrows the search further.",
			strictFiltersAbove:
				"Already on for this board or vault-wide in Settings → Search, so it can't " +
				"be switched off here.",
			filterTypeGlobalOff: "Hidden for every search bar in Settings → Search → Filter chips.",
			instantAnswers: "即時回答",
			instantAnswersDesc:
				"Switch answers off for this search bar. Answers off on the board or vault-wide stay off here.",
			instantAnswerOff: "Switched off on this board or vault-wide.",
			instantAnswersVaultOff: "Instant answers are switched off vault-wide in Settings → Search.",
			button: "Button",
			buttonDesc:
				"An action button beside the field: create a new note, or search the " +
				"web for whatever is typed in the field.",
			buttonNone: "なし",
			buttonNewNote: "新規ノート",
			buttonSearchOnline: "ウェブ検索",
			seamless: "Seamless",
			seamlessDesc:
				"Drop the card frame — no border, background or title row — so this " +
				"reads as a standalone search bar on the board.",
			sizeNote:
				"The field is as thick as the card is tall — drag the card's edge in " +
				"Arrange to make the bar chunkier or slimmer.",
		},
		tiles: {
			heading: "ボタン",
			sizing: "Button sizing",
			sizingDesc:
				"Whether the buttons fill the card — every one of them visible however " +
				"big the card is, growing and shrinking with it — or keep a fixed pixel " +
				"size, so a card too small for them all scrolls. Filled buttons stop " +
				"shrinking once they'd be too small to use, in either direction, and a " +
				"card too small for them at that size scrolls too. Cards made before " +
				"this setting existed stay on the fixed style until you switch them; " +
				"each style keeps its own sizes, so switching back restores what you " +
				"had.",
			sizingScale: "Fill the card",
			sizingFixed: "Fixed size (legacy)",
			across: "Buttons across",
			acrossDesc:
				"How many buttons wide the card is, and so how wide one button is: a " +
				"fraction of the card, down to the minimum size a button keeps. Their " +
				"height works the same way — the rows share whatever height the card " +
				"has between them — so a shorter card means shorter buttons rather " +
				"than hidden ones. A button can still be made two or three cells wide " +
				"(or tall) by dragging its bottom-right corner in arrange mode — or " +
				"half a cell, since the grid takes half steps in both directions.",
			minSize: "Minimum button size",
			minSizeDesc:
				"How small a whole button may get, in pixels, before the card scrolls " +
				"instead of shrinking them any further — a half-cell button stops at " +
				"half of it. Low by default, so that buttons fit rather than a " +
				"scrollbar appearing; raise it to keep them comfortable on a card you " +
				"often make small, and the card scrolls when they no longer fit.",
		},
		links: {
			heading: "リンク",
			autoShift: "Auto-shift tiles (beta)",
			autoShiftDesc:
				"When on, tiles shove each other aside as one is dragged (like phone " +
				"widgets). Off by default — tiles are pure free-form and may overlap.",
			labelPlaceholder: "ラベル",
			iconPlaceholder: "アイコン",
			pickCommand: "Pick command…",
			targetUrl: "Target (URL)",
			targetNote: "Target (note path)",
			targetFolder: "Target (folder path)",
			folderTarget: "Opening a folder button",
			folderTargetDesc:
				"In Hearth's folder browser, or in Obsidian's own file explorer in " +
				"the sidebar.",
			moveUp: "上へ移動",
			moveDown: "下へ移動",
			removeLink: "Remove link",
			addLink: "Add link",
			addCommand: "Add command",
			buttonSize: "Button size",
			buttonSizeDesc:
				"Default size of the buttons. Resize one by dragging its bottom-right " +
				"corner in arrange mode.",
		},
		templater: {
			missing: "Templater isn't enabled",
			missingDesc:
				"This card creates notes by calling the Templater plugin — install and " +
				"enable it, and these tiles start working. Nothing else here needs " +
				"changing in the meantime.",
			autoShift: "Auto-shift tiles (beta)",
			autoShiftDesc:
				"When on, tiles shove each other aside as one is dragged (like phone " +
				"widgets). Off by default — tiles are pure free-form and may overlap.",
			buttonSize: "Button size",
			buttonSizeDesc:
				"Default size of the tiles. Resize an individual tile by dragging its " +
				"bottom-right corner.",
			heading: "Templates",
			labelPlaceholder: "ラベル",
			pickTemplate: "テンプレートを選択…",
			pickTemplateTooltip: "Choose the Templater template this tile runs",
			pickFolderTooltip:
				"Choose the folder the new note goes in. The vault root means “wherever " +
				"Obsidian puts new notes”.",
			filenamePlaceholder: "ファイル名",
			filenameTooltip:
				"Name for the new note, without the extension. {{date}}, {{date:FMT}}, " +
				"{{time}}, {{time:FMT}} and {{prompt}} are substituted. Leave empty to " +
				"let Templater name it.",
			openOn: "Opens the new note — click to file it away silently instead",
			openOff: "Files the new note away silently — click to open it instead",
			removeTile: "Remove tile",
			addTile: "Add a template",
			tokensHelp:
				"Filenames may use {{date}}, {{date:YYYY-MM}}, {{time}}, {{time:HH-mm}} " +
				"and {{prompt}}, which asks you for the rest of the name before the note " +
				"is made. Everything inside the template itself — <% tp.* %>, your user " +
				"scripts, tp.system.prompt() — is Templater's own, and runs exactly as it " +
				"does from Templater's command.",
			tokensHelpScoped: (folder: string) =>
				`The picker lists the templates in “${folder}”, Templater's own template ` +
				"folder. Filenames may use {{date}}, {{date:YYYY-MM}}, {{time}}, " +
				"{{time:HH-mm}} and {{prompt}}, which asks you for the rest of the name " +
				"before the note is made. Everything inside the template itself — " +
				"<% tp.* %>, your user scripts, tp.system.prompt() — is Templater's own, " +
				"and runs exactly as it does from Templater's command.",
		},
		tasks: {
			tabs: {
				heading: "Tab rows",
				headingDesc:
					"Rows of tabs above the tasks. Each row filters what the rows above it " +
					"left — pick a project in the first row, then a priority within that " +
					"project in the second. The choice is remembered for this session only; " +
					"switching a tab never rewrites your vault.",
				add: "Add a row",
				addDesc: (count: number) => `A card can hold up to ${count} rows.`,
				empty: "No tab rows. The card shows its tasks as it is.",
				untitled: (n: number) => `Row ${n}`,
				facet: "Tabs are made of",
				facetDesc:
					"What each tab in this row reads. In auto mode only values the card's tasks carry " +
					"get a tab; a fixed row shows exactly the values you list, even when none match.",
				mode: "Which tabs",
				modeDesc: "Every value the tasks carry, or only the ones you list — in your order.",
				modeAuto: "Every value found",
				modeFixed: "Only the values I list",
				values: "Values",
				valuesDesc: "Comma-separated, in tab order. For tags, a leading # is optional.",
				valuesPlaceholder: "work, home, side-project",
				label: "Row caption",
				labelDesc: "Shown before the tabs. Empty shows just the row's icon.",
				labelPlaceholder: "Project",
				other: "Add an “Other” tab",
				otherDesc: "A last tab holding the tasks none of this row's tabs match.",
				all: "Add an “All” tab",
				allDesc: "A first tab undoing this row's choice. Recommended.",
				remove: "Remove this row",
				moveUp: "上へ移動",
				moveDown: "下へ移動",
				unsupported: (facet: string) => `This source has no ${facet} to tab by.`,
				layoutNote:
					"Tab rows show in the list and board layouts. The matrix keeps its own " +
					"priorities and ignores them.",
				tuiHelp: "t  tab rows",
			},
			source: "参照元",
			sourceDesc:
				"Markdown checkboxes work anywhere. TaskNotes reads that plugin's " +
				"task notes via frontmatter (field names configurable in Settings → " +
				"Hearth, since TaskNotes has no API for other plugins to query it). " +
				"Kanban reads a single Kanban-plugin board note, one column per heading. " +
				"The Tasks plugin reads that plugin's own tasks — its statuses and " +
				"task format — drawn by Hearth, with the plugin's toggle, edit and " +
				"create experience.",
			sourceCheckbox: "Markdown checkboxes",
			sourceTaskNotes: "TaskNotes plugin",
			sourceKanban: "Kanban plugin",
			sourceObsidianTasks: "Tasks plugin",
			tasksQuery: "Tasks query",
			tasksQueryDesc:
				"Extra Tasks instructions, added after the scope, completion and " +
				"task-count lines above — in the Tasks plugin's own query language " +
				"(e.g. “sort by due”). Leave empty for the card's defaults.",
			tasksQueryPlaceholder: "e.g. sort by due",
			tasksDestination: "New tasks go to",
			tasksDestinationDesc:
				"Where the Tasks plugin's create dialog puts a new task: today's " +
				"daily note (created when missing), or one specific note.",
			tasksDestinationDaily: "Today's daily note",
			tasksDestinationNote: "A specific note",
			tasksDestinationNoteDesc: "The note new tasks are appended to.",
			tasksDestinationNotePlaceholder: "e.g. Notes/Tasks.md",
			pickNote: "Pick a note",
			kanbanBoard: "Board note",
			kanbanBoardDesc:
				"The Kanban-plugin board to read. Leave empty to auto-detect the first " +
				"note in scope with a “kanban-plugin” frontmatter key.",
			kanbanBoardPlaceholder: "Auto-detect",
			pickBoard: "Pick a Kanban board",
			kanbanExtended: "Dates & priorities",
			kanbanExtendedDesc:
				"Read the dates, priority and repeat marks written on each card " +
				"(compatible with the obsidian-tasks plugin) so they show as " +
				"indicators, sort the list, and can be edited from the card. Off " +
				"reads cards as plain text.",
			checkboxExtended: "Dates & priorities",
			checkboxExtendedDesc:
				"Read the dates, priority and repeat marks written inline on each " +
				"checkbox (compatible with the obsidian-tasks plugin) so they show as " +
				"indicators, sort the list, and can be edited from the item's " +
				"right-click menu. Off reads checkboxes as plain text.",
			checkboxStatuses: "Task states (board columns)",
			checkboxStatusesDesc:
				"The checkbox states shown as columns on a Kanban board, one per line " +
				"as “[symbol] Label” — the symbol is the character inside “- [ ]”. Add " +
				"“(done)” to mark a state complete. Dragging a card to a column writes " +
				"its symbol. Leave empty for the default set (To do, In progress, Done).",
			quickView: "Quick view on click",
			quickViewDesc:
				"Clicking a task opens a compact popover — its metadata and " +
				"description, editable in place, with buttons to open the full note " +
				"or delete the task — instead of opening the note straight away. Off " +
				"opens the note on click.",
			convertTemplate: "Note template",
			convertTemplateDesc:
				"The note starts from this template. A Templater template runs through " +
				"Templater when it is installed; otherwise {{title}}, {{date}} and " +
				"{{time}} are filled in. Leave empty for a blank note.",
			convertTemplatePlaceholder: "e.g. Templates/Task.md",
			pickTemplate: "Pick a template note",
			convertScrape: "Scrape metadata to frontmatter",
			convertScrapeDesc:
				"When converting a card to a note, move its dates, priority and " +
				"repeat marks into the new note's YAML frontmatter instead of leaving " +
				"the emoji markers on the board link.",
			newTaskAsNote: "New tasks as notes",
			newTaskAsNoteDesc:
				"Create each new card as its own note (a link on the board) straight " +
				"away, instead of an inline checkbox — applying the folder, template and " +
				"frontmatter options under “Notes from tasks”, just like Convert to note.",
			layout: "レイアウト",
			layoutDesc:
				"List, or a Kanban board grouped by status. On the board, drag cards " +
				"between columns, drag column headers to reorder, use a column's eye " +
				"icon to hide it, and its check icon to make it auto-complete cards. " +
				"Right-click a card to convert it into its own note. In the Eisenhower matrix, drag tasks between quadrants to change their priority.",
			layoutDescReadonly:
				"List, or a Kanban board grouped by the Tasks plugin's statuses, or " +
				"an Eisenhower matrix by priority. The board and matrix group the " +
				"plugin's tasks but stay read-only — dragging between statuses or " +
				"quadrants would rewrite the line outside the plugin — while the " +
				"list ticks, edits and creates through the plugin itself.",
			layoutList: "リスト",
			layoutKanban: "Kanban board",
			layoutMatrix: "Eisenhower matrix",
			matrixLayout: "Layout of the cross",
			matrixUrgency: "Urgency runs",
			matrixUrgencyDesc: "Which axis tells urgent from not urgent; importance takes the other.",
			matrixUrgencyColumns: "Across (columns)",
			matrixUrgencyRows: "Down (rows)",
			matrixUrgentSide: "Urgent side",
			matrixImportantSide: "Important side",
			matrixSideLeft: "左",
			matrixSideRight: "右",
			matrixSideTop: "Top",
			matrixSideBottom: "Bottom",
			matrixNames: "Axis names",
			matrixNamesDesc: "What the ends of the axes and the unsorted strip are called on the card. Empty uses the built-in name.",
			matrixAxisName: {
				urgent: "Urgent",
				notUrgent: "Not urgent",
				important: "Important",
				notImportant: "Not important",
				unsorted: "Unsorted strip",
			},
			matrixQuadrants: "Quadrants",
			matrixQuadrantsDesc:
				"Each quadrant's name and the priorities that put a task in it. A name " +
				"can also be changed on the card by double-clicking it.",
			matrixName: "名前",
			matrixHeading: "Eisenhower matrix",
			matrixDesc:
				"Tasks sit in the quadrant of their priority. Choose which priorities " +
				"each quadrant holds; dragging a task into a quadrant (or “Move to…” in " +
				"its right-click menu) gives it that quadrant's first — highest — priority.",
			matrixQuadrant: {
				do: "Do — urgent & important",
				schedule: "Schedule — important, not urgent",
				delegate: "Delegate — urgent, not important",
				eliminate: "Eliminate — neither",
			},
			matrixQuadrantWrites: (priority: string) => `A task dropped here gets: ${priority}.`,
			matrixQuadrantEmpty: "No priority chosen — this quadrant stays empty and takes no drops.",
			matrixChipElsewhere: (quadrant: string) => `Now in “${quadrant}” — click to move it here`,
			matrixShowUnsorted: "Show unsorted tasks",
			matrixShowUnsortedDesc:
				"A strip under the matrix with the tasks no quadrant holds. Dropping a " +
				"task on it clears its priority.",
			matrixReset: "Reset the matrix to its defaults",
			matrixQuadrantColour: "色",
			matrixQuadrantColourDesc: "This quadrant's colour on the card. Empty follows the theme.",
			matrixQuadrantColourReset: "Back to the theme colour",
			noteFromTask: "Notes from tasks",
			noteFromTaskDesc:
				"What the task's “Create note” button and the right-click “Convert to " +
				"note” make: a note named after the task, in this folder, from this " +
				"template. The task becomes a link to it.",
			convertFolder: "フォルダ",
			convertFolderDesc:
				"Where the note is created; a missing folder is made. Leave empty for " +
				"Obsidian's default location for new notes.",
			convertFolderPlaceholder: "e.g. Projects/Tasks",
			pickFolder: "フォルダを選択",
			display: "表示",
			kanbanColumns: "Kanban columns",
			kanbanHidden: (columns: string) => `Hidden: ${columns}`,
			kanbanDoneColumns: (columns: string) => `Auto-complete: ${columns}`,
			kanbanCustomOrder: "Custom column order is set.",
			showAll: "Show all",
			resetColumns: "Reset column order, visibility & done columns",
			doneStatuses: "Statuses counted as complete",
			doneStatusesDesc:
				"TaskNotes source: which status values are treated as complete (hidden " +
				"unless “Show completed” is on, and struck through when shown), one per " +
				"line. Leave empty to use just the done value from Settings → Hearth. " +
				"Add, e.g., “canceled” to count cancelled tasks as complete too.",
			doneStatusesPlaceholder: "done\ncanceled",
			fields: "Fields",
			fieldsFollowGlobal:
				"Following the fields from Settings → Hearth → Integrations. Turn on " +
				"to give this card its own.",
			fieldsOwnDesc:
				"This source doesn't follow the vault-wide TaskNotes list. Turn on " +
				"to give this card its own fields, starting from what the card has " +
				"always shown.",
			fieldsCustomize: "Customize…",
			fieldBroken: "This field couldn't be shown",
			fieldsTitle: "Task fields",
			fieldsHint:
				"Everything a task shows, in order. A field is yours to define: name " +
				"it, choose how it's drawn, and give it the keys it reads.",
			fieldsEmpty: "No fields yet — tasks show their text only.",
			fieldsNone: "None — tasks show their text only.",
			fieldsApplyClose: "Apply & close",
			fieldsApplyDesc: "Apply without closing, to keep adjusting.",
			fieldsReset: "Remove all fields",
			fieldUnnamed: "Untitled field",
			fieldDefaultName: (n: number) => `Field ${n}`,
			fieldAdd: "Add field",
			fieldEdit: "Edit field",
			fieldRemove: "Remove field",
			fieldMoveUp: "上へ移動",
			fieldMoveDown: "下へ移動",
			fieldExpand: "Expand",
			fieldCollapse: "Collapse",
			fieldName: "名前",
			fieldNameDesc: "What this field is called. Shown on tasks only if you ask below.",
			fieldNamePlaceholder: "e.g. Priority",
			fieldShowName: "Show the name on tasks",
			fieldShowNameDesc: "Prefix each value with the field name (“Priority: Urgent”).",
			fieldDisplay: "表示",
			fieldDisplayDesc:
				"How this field's values are drawn. The last two show nothing on the " +
				"task and color the whole row or card instead, and only one field can " +
				"use them. “Colored dot with label” is the priority's own form, offered " +
				"to fields that read one. A description is always its own block of " +
				"sub-bullets.",
			fieldAmbientTaken: (name: string) =>
				`Tint and glow are already used by “${name}”. A task has one background ` +
				`and one ring, so only one field can take them.`,
			fieldAmbientIgnored: (name: string) =>
				`This field colors nothing: “${name}” already tints or rings the task, ` +
				`and only one field can. Give one of them another display.`,
			fieldStyles: {
				pill: "Chip",
				dot: "Colored dot",
				dotlabel: "Colored dot with label",
				text: "Plain text",
				hue: "Tint the whole task",
				glow: "Glow around the task",
				hidden: "非表示",
			},
			fieldOpacity: "Strength",
			fieldOpacityDesc:
				"How strongly the color is laid on. Only the value's color is used — " +
				"a value with no color set leaves the task alone.",
			fieldKeys: "Keys",
			fieldKeysDesc:
				"Where this field reads from. Every key that has a value shows one, " +
				"so a field can gather several pieces of metadata under one name.",
			fieldKeysEmpty: "No keys yet — this field shows nothing.",
			fieldNoKeys: "No keys",
			fieldAddKey: "Add a key",
			fieldAddKeyDesc:
				"Hearth's own values reach a checkbox line's priority, a board column " +
				"and the parsed dates; a property reads anything in your frontmatter.",
			fieldAddBuiltin: "What Hearth reads",
			fieldAddProperty: "Frontmatter property",
			fieldAddKeyTyped: "Type a property name…",
			fieldAddKeyPlaceholder: "Property name",
			fieldRemoveKey: "Remove key",
			fieldPickProperty: "Properties found in your notes",
			fieldPickBuiltin: "Values Hearth parses itself",
			fieldKeyAlreadyAdded: (key: string) => `“${key}” is already a key on this field.`,
			fieldMapValues: "Values & colors",
			fieldMappedValues: (n: number) => `${n} value(s) mapped`,
			fieldNoMappings: "Values shown as they are",
			fieldMapHint:
				"Show a nicer label and a color for each value. Values you don't map " +
				"still show, as themselves.",
			fieldMapEmpty: "No values mapped yet.",
			fieldEmptyTitle: "When empty",
			fieldEmptyDesc:
				"Shown when the task has no value for this key — for example a “Normal” " +
				"chip on a priority nobody set. Only when the whole field drew nothing.",
			fieldEmptyPlaceholder: "Label to show, e.g. Normal",
			fieldDateKey: "Shown as a date",
			fieldIsDate: "Treat as a date",
			fieldIsDateDesc:
				"Show this property as a relative date (“Tomorrow”), color it by " +
				"whether it's past, today or upcoming, and edit it with a calendar.",
			fieldDateHint:
				"A date has no fixed values to map, so it's colored by where it " +
				"falls. A label is optional — leave it empty to keep the date itself.",
			fieldDateLabelPlaceholder: "Show as (optional)",
			dateRelations: {
				"<today": "Before today",
				today: "今日",
				">today": "After today",
			},
			fieldNotMappable:
				"This key has no discrete values to map — it keeps its own format.",
			fieldMatchPlaceholder: "e.g. high",
			fieldLabelPlaceholder: "Optional",
			fieldValueColumn: "Value in your notes",
			fieldWhenColumn: "When the date falls",
			fieldShownColumn: "Shown on the task as",
			fieldColorColumn: "色",
			fieldAddMapping: "Add a value",
			fieldValuesFound: (n: number) => `From your notes (${n})`,
			fieldRemoveMapping: "Remove value",
			fieldPickValue: "Values this key takes elsewhere in your vault",
			fieldLineValuesHint:
				"These values are read from task lines — type them to map a label or a color.",
			fieldColor: "色",
			fieldColorCustom: "Custom color",
			fieldColorClear: "No color",
			colorNames: {
				"--color-red": "Red",
				"--color-orange": "Orange",
				"--color-yellow": "Yellow",
				"--color-green": "Green",
				"--color-cyan": "Cyan",
				"--color-blue": "Blue",
				"--color-purple": "Purple",
				"--color-pink": "Pink",
			},
			sourceNames: {
				status: "Status (TaskNotes)",
				column: "Board column (Kanban)",
				priority: "優先度",
				start: "開始日",
				scheduled: "予定日",
				due: "期限",
				doneDate: "Done date",
				description: "説明",
				note: "Note",
				tags: "タグ",
				id: "Task ID",
				dependsOn: "Depends on",
				onCompletion: "On completion",
				createdDate: "Created",
				cancelledDate: "Cancelled",
				recurrence: "Recurrence",
			},
			showCompleted: "Show completed",
			showCompletedKanbanDesc:
				"Completed tasks always appear in the Done column on a Kanban board.",
			maxTasks: "Max tasks shown",
			maxTasksDesc: "Sorted by due date (overdue/soonest first), then by file.",
			folders: "フォルダ",
			scope: "Scope",
			scopeAll: "Whole vault",
			scopeWhitelist: "Only these folders",
			scopeBlacklist: "Everywhere except these folders",
			foldersDesc: "One folder path per line.",
		},
		favorites: {
			display: "表示",
			displayDesc: "A compact list of rows, or a grid of tiles with the icon above the name.",
			displayList: "リスト",
			displayTiles: "タイル",
			titleAdvanced: "詳細設定",
			titleAdvancedDesc:
				"Name notes by a frontmatter property instead of the file name — aliases, " +
				"or a title your vault keeps for the purpose. Notes without it keep their " +
				"file name. Off shows file names.",
			titleProperty: "Title from a property",
			titlePropertyDesc:
				"A property whose first non-blank entry names the note. Names are matched " +
				"regardless of case; a note without it is listed under its file name.",
			titlePropertyPlaceholder: "aliases",
			heading: "お気に入り",
			headingDesc: "Notes shown by every favorites card.",
			ownList: "Give this card its own list",
			ownListOn:
				"This card shows its own notes and ignores the vault-wide list. Turn it off to follow the vault's favorites again — the list below is dropped.",
			ownListOff:
				"This card follows the vault-wide favorites, like every other favorites card. Turn it on to give it a list of its own, starting from the one it shows now.",
			moveUp: "上へ移動",
			moveDown: "下へ移動",
			remove: "削除",
			addFavorite: "Add favorite",
		},
		clock: {
			style: "スタイル",
			styleDigital: "Digital",
			styleAnalog: "Analog",
			styleStacked: "Stacked",
			styleFlip: "Flip",
			styleRing: "Rings",
			styleShapes: "Shapes (Expressive)",
			styleOrbit: "Orbit (Expressive)",
			styleExpressiveDesc: "The Expressive design (Style tab) adds the Shapes and Orbit faces.",
			styleFallbackDesc: (face: string) =>
				`This face comes with the Expressive design (Style tab); a Classic card draws ${face} instead.`,
			hourFormat: "Time format",
			hourFormatAuto: "Automatic (locale)",
			hourFormat12: "12-hour",
			hourFormat24: "24-hour",
			showSeconds: "Show seconds",
			showGreeting: "Show greeting",
			playful: "Playful greetings",
			playfulDesc: "Cheeky, randomised greetings instead of the plain ones.",
			greetingOverride: "Greeting override",
			greetingOverrideDesc: "Leave empty for the automatic greeting.",
			date: "日付",
			dateFull: "Weekday, day month",
			dateLong: "Weekday, day month year",
			dateShort: "Short (locale)",
			dateIso: "ISO (2026-06-29)",
			dateWeekday: "Weekday only",
			dateCustom: "Custom format…",
			dateNone: "非表示",
			customFormat: "Custom date format",
			customFormatDesc: "A moment.js format, e.g. ddd D MMM or YYYY/MM/DD.",
			customFormatPlaceholder: "ddd D MMM",
		},
		calculator: {
			angleUnit: "Angle unit",
			angleUnitDesc: "Unit assumed by trig functions like sin and cos.",
			degrees: "Degrees",
			radians: "Radians",
			keypad: "Keypad",
			keypadDesc:
				"Show an on-screen keypad on the card: basic (digits and operations) or scientific (adds functions, powers and constants).",
			keypadNone: "非表示",
			keypadBasic: "Basic",
			keypadScientific: "Scientific",
			separator: "数値の表示形式",
			separatorDesc: "Decimal separator for this card's results and for what the keypad's decimal key types. Follows Settings → Search bar unless you pick one here.",
			separatorDot: "1,234.5（小数点）",
			separatorComma: "1 234,5（小数コンマ）",
		},
		dataview: {
			language: "Query type",
			languageDesc:
				"Dataview Query Language (TABLE / LIST / TASK) or DataviewJS code.",
			languageDql: "Dataview query (DQL)",
			languageJs: "DataviewJS",
			query: "クエリ",
			queryDqlDesc:
				"A Dataview query, written exactly as inside a ```dataview code block " +
				"(without the fences). Runs with no “current note”, so global queries " +
				"work fully but this.file-relative queries have no file to resolve to.",
			queryJsDesc:
				"DataviewJS code, as inside a ```dataviewjs block (without the fences). " +
				"The dv API is in scope. Runs arbitrary JavaScript — only use code you trust.",
			queryDqlPlaceholder:
				'TABLE file.mtime AS "Modified" FROM #project SORT file.mtime DESC',
			queryJsPlaceholder: "dv.list(dv.pages('#project').file.link)",
		},
		datacore: {
			language: "Query type",
			languageDesc:
				"A Datacore query rendered as a live list, or a Datacore script that draws its own view.",
			languageQuery: "Datacoreクエリ",
			languageJsx: "Script (JSX)",
			languageJs: "Script (JS)",
			languageTsx: "Script (TSX)",
			languageTs: "Script (TS)",
			query: "クエリ",
			queryDesc:
				"A Datacore query, e.g. @page and #project. Hearth renders the matches as a " +
				"live list of links. Runs with no “current note”, so global queries work " +
				"fully but file-relative ones have no file to resolve to.",
			queryPlaceholder: "@page and #project",
			script: "Script",
			scriptDesc:
				"A Datacore script, as inside a ```datacorejsx block (without the fences). " +
				"The dc API is in scope and the script returns the view to render. Runs " +
				"arbitrary code — only use code you trust.",
			scriptPlaceholder:
				"return function View() {\n\tconst pages = dc.useQuery(\"@page and #project\");\n\treturn <dc.List rows={pages} renderer={(p) => <dc.Link link={p.$link} />} />;\n}",
			pageSize: "Rows per page",
			pageSizeDesc: "Page the generated list at this many rows. 0 shows every match at once.",
		},
		git: {
			missing: "The Git plugin isn't enabled",
			missingDesc:
				"This card is a window onto the Git community plugin — install and enable " +
				"it, and point it at a repository, for the card to show anything.",
			sections: "Sections",
			actions: "ボタン",
			destructive: "Cannot be undone.",
			removeAction: "Remove this button",
			addAction: "Add a button",
			addActionPlaceholder: "Choose…",
			actionStyle: "Button style",
			actionStyleDesc: "Icons alone are compact; labels make a wide card readable.",
			actionStyles: {
				icon: "Icon only",
				labelled: "Icon and label",
			},
			committing: "Committing",
			commitScope: "What to commit",
			commitScopeDesc:
				"Which files the Commit and Commit-and-sync buttons include.",
			commitScopes: {
				smart: "Staged if anything is staged, otherwise everything",
				all: "Everything",
				staged: "Only staged files",
			},
			askForMessage: "Ask for a message",
			askForMessageDesc:
				"Have the Git plugin prompt for a commit message each time, exactly as its " +
				"“…with specific message” commands do.",
			commitMessage: "Commit message",
			commitMessageDesc:
				"Used by this card's commit buttons. Leave empty to use the Git plugin's " +
				"own commit-message template.",
			commitMessagePlaceholder: "vault backup: {{date}}",
			skipConfirm: "Skip confirmations",
			skipConfirmDesc:
				"Run discarding actions immediately instead of asking first. Discarded " +
				"changes cannot be recovered.",
			display: "表示",
			changeLimit: "Changed files shown",
			changeLimitDesc: "0 lists every changed file.",
			showPaths: "Show folders",
			showPathsDesc: "Print each changed file's folder under its name.",
			logLimit: "Commits shown",
			logLimitDesc: "How many recent commits the log section lists.",
			refresh: "Re-read every",
			refreshDesc:
				"Minutes between extra reads of the repository, on top of following the " +
				"Git plugin's own updates. 0 — the default — follows those updates only, " +
				"which already covers everything done inside Obsidian.",
		},
		operon: {
			view: "ビュー",
			viewDesc: "What this card draws from Operon.",
			viewList: "Task list",
			viewBoard: "Status board",
			viewAgenda: "Agenda",
			viewTimer: "Timer",
			scope: "Scope",
			scopeDesc:
				"Use one of Operon's own scoped views, or apply the filters below. " +
				"Operon decides what counts as overdue or happening today, so its " +
				"scopes stay correct as its rules evolve.",
			scopeQuery: "Custom filters",
			scopeNormal: "All tasks",
			scopeToday: "Happening today",
			scopeOverdue: "Overdue",
			scopeRecent: "Recently touched",
			createAs: "New tasks",
			createAsDesc:
				"What the card's “+” asks Operon to make. Operon's default follows its own " +
				"settings; the other two pick which of its configured targets to use — " +
				"useful when one of them can't be resolved. Where the task actually goes " +
				"is Operon's decision either way.",
			createAsDefault: "Operon's default",
			createAsInline: "Inline, in a note",
			createAsFile: "Its own note",
			agendaDays: "今後の日数",
			agendaDaysDesc: "How many days the agenda covers, including today.",
			count: "Tasks shown",
			countDesc: "Maximum tasks in the list, or per board column.",
			pipelines: "Pipelines",
			pipelinesDesc: "Limit to these Operon pipelines. None selected means all.",
			statuses: "Statuses",
			statusesDesc: "Limit to these Operon statuses. None selected means all.",
			priorities: "Priorities",
			prioritiesDesc: "Limit to these Operon priorities. None selected means all.",
			checkbox: "Completion",
			checkboxDesc: "Which completion states to include. Open tasks only by default.",
			checkboxOpen: "開く",
			checkboxDone: "完了",
			checkboxCancelled: "Cancelled",
			text: "Text match",
			textDesc: "Only tasks whose description contains this text.",
			sort: "並べ替え",
			sortDesc:
				"Order of the list and of each board column. Open tasks always come " +
				"before completed ones. The toggle reverses the direction.",
			sortSmart: "Smart (date, priority, age)",
			sortDue: "日付",
			sortPriority: "優先度",
			sortCreated: "Created",
			sortAlpha: "名前順",
			showDue: "Show dates",
			showPriority: "Show priority",
			showStatus: "Show status",
			showRecurrence: "Show recurring marker",
			showTracker: "Show running timer marker",
			showPinned: "Show pinned marker",
			showFile: "Show note name",
			noOptions: "Add an Operon card to the board first to load these options",
		},
		clip: {
			name: "Note name",
			nameDesc: "The new note's name. Every field here takes {{variables}}.",
			folder: "フォルダ",
			folderDesc: "Where new notes go. Variables work here too, e.g. Clippings/{{feed}}. Empty = vault root.",
			folderPlaceholder: "Vault root",
			pickFolder: "Pick folder",
			properties: "プロパティ",
			propertiesDesc: "Each value is a template. A property that comes out empty is left out of the note.",
			propertyName: "名前",
			propertyValue: "Value, e.g. {{title}}",
			addProperty: "Add property",
			removeProperty: "Remove property",
			resetProperties: "Back to the default properties",
			types: {
				text: "Text",
				list: "リスト",
				number: "Number",
				checkbox: "Checkbox",
				date: "日付",
				datetime: "Date & time",
			},
			body: "Note content",
			bodyDesc: "The body of the note.",
			resetBody: "Back to the default content",
			template: "Template note",
			templateDesc: "Optional. Its text opens the body, with the same variables filled in.",
			pickTemplate: "Pick template note",
			clearTemplate: "Clear template",
			linkKey: "Link property",
			linkKeyDesc:
				"Remembers what the note was made from, so the same item opens its note instead of making another. Empty: always make a new note.",
			variables: "Variables",
			variablesHint: "Click one to put it where the cursor is.",
			filters: "Filters",
			filtersHint:
				"Chain filters after a variable with |, e.g. {{published|date:\"D MMMM YYYY\"}} or {{title|lower|truncate:40}}.",
			vars: {
				title: "タイトル",
				date: "The day it takes place",
				start: "When it starts",
				end: "When it ends",
				location: "Where it takes place",
				description: "Its description",
				url: "Its link",
				calendar: "The calendar's name",
				uid: "The event's ID",
				link: "The entry's web address",
				content: "The full text, as Markdown",
				html: "The full text as the feed sent it (HTML)",
				excerpt: "A short plain-text summary",
				published: "When it was published",
				author: "Who wrote it",
				feed: "The feed's name",
				feedUrl: "The feed's address",
				categories: "Its categories, as a list",
				image: "Its picture's address",
				id: "The entry's ID in the feed",
				today: "Today's date",
				now: "The date and time now",
			},
			filterDocs: {
				date: { syntax: "date:\"YYYY-MM-DD\"", desc: "Format a date (moment.js tokens)" },
				lower: { syntax: "lower", desc: "lower case" },
				upper: { syntax: "upper", desc: "UPPER CASE" },
				title: { syntax: "title", desc: "Title Case" },
				capitalize: { syntax: "capitalize", desc: "Capital first letter" },
				trim: { syntax: "trim", desc: "Drop spaces at both ends" },
				truncate: { syntax: "truncate:80", desc: "Cut to a length, with …" },
				replace: { syntax: "replace:\"a\",\"b\"", desc: "Replace every a with b" },
				default: { syntax: "default:\"text\"", desc: "Use this when the value is empty" },
				split: { syntax: "split:\",\"", desc: "Turn text into a list" },
				join: { syntax: "join:\", \"", desc: "Turn a list into text" },
				first: { syntax: "first", desc: "A list's first item" },
				last: { syntax: "last", desc: "A list's last item" },
				list: { syntax: "list", desc: "A Markdown bullet list" },
				wikilink: { syntax: "wikilink", desc: "[[Link]] each item" },
				link: { syntax: "link:\"label\"", desc: "A Markdown link to the address" },
				blockquote: { syntax: "blockquote", desc: "Quote every line with >" },
				safe_name: { syntax: "safe_name", desc: "Drop characters a file name can't hold" },
			},
			preview: "Preview",
			previewOf: (name: string) => `Filled from “${name}”.`,
			previewSample: "Filled from a made-up example.",
			previewTemplate: (path: string) => `(text of ${path} first)`,
			copied: (text: string) => `Copied ${text}`,
			sampleEvent: {
				title: "Project kick-off",
				location: "Room 4",
				description: "Agenda: goals, owners, first milestone.",
				calendar: "Work",
			},
			sampleEntry: {
				title: "Weekly digest #42",
				feed: "Example newsletter",
				author: "Jane Doe",
				content: "This week: three things worth reading, and one worth skipping.",
			},
		},
		rss: {
			feeds: "Feeds",
			namePlaceholder: "Name (optional)",
			urlPlaceholder: "https://example.com/feed.xml",
			addFeed: "Add feed",
			removeFeed: "Remove feed",
			github: "Add from GitHub",
			githubDesc:
				"Enter a repository as owner/repo (or paste its URL) and pick what to follow — Hearth builds the Atom feed for you.",
			githubPlaceholder: "owner/repo",
			githubReleases: "Releases",
			githubCommits: "Commits",
			githubBoth: "Releases & commits",
			githubAdd: "Add repo",
			githubInvalid: "Enter a repository as owner/repo.",
			githubReleasesName: "{repo} releases",
			githubCommitsName: "{repo} commits",
			mergeAll: "Combined “All” tab",
			mergeAllDesc:
				"Add a leading tab that merges every feed into one stream, newest first.",
			display: "表示",
			layout: "レイアウト",
			layoutDesc: "How each item is shown.",
			layoutList: "List (title + date)",
			layoutCards: "Cards (excerpt + image)",
			layoutCompact: "Compact (headlines)",
			itemLimit: "Items per feed",
			itemLimitDesc: "How many recent items to show.",
			refresh: "自動更新間隔（分）",
			refreshDesc: "How often to refetch feeds. 0 = only when opened.",
			showImages: "Show images",
			showImagesDesc: "Show item thumbnails when the feed provides them.",
			showExcerpt: "Show excerpt",
			showExcerptDesc: "Show a short text snippet under each item.",
			showDate: "Show date",
			showDateDesc: "Show each item's publish time.",
			reading: "読書",
			openIn: "Open entries in",
			openInDesc:
				"Where a click on an entry takes you. An entry without a web page — a newsletter, say — always opens in Hearth's reader.",
			openInBrowser: "Browser",
			openInDialog: "Reader (dialog)",
			openInTab: "Reader (tab)",
			readerImages: "Pictures in the reader",
			readerImagesDesc:
				"A picture is fetched from the sender's server, which tells it you opened the entry — newsletters count on it. Ask shows a button to load them.",
			imagesAsk: "Ask",
			imagesAlways: "Always load",
			imagesNever: "Never load",
			unreadOnly: "Unread only",
			unreadOnlyDesc: "List only the entries you haven't opened. The filter button on the card switches it too.",
			noteHeading: "Save as note",
			noteDesc:
				"What “Save as note” in the reader makes of an entry — a template like the Obsidian Web Clipper's: every field takes {{variables}}, and filters shape them.",
			noteEnabled: "Offer “Save as note”",
			noteEnabledDesc: "Show the action in the reader and in an entry's menu.",
		},
		market: {
			symbols: "Symbols",
			symbolsDesc: "What the card follows, in the order it's drawn. One-instrument styles show the first.",
			noSymbols: "Nothing yet — search below, or type a symbol and add it as it is.",
			moveUp: "上へ移動",
			moveDown: "下へ移動",
			remove: "削除",
			holding: "Holding",
			quantity: "単位",
			cost: "Average cost",
			search: "追加",
			searchDesc:
				"Search by name or symbol, or type one and add it as typed: AAPL, 0700.HK, 510300, EUR/USD, BTC-USD, fund:161725, cg:bitcoin.",
			searchDisabled: "Search is off while external calls are disabled. A typed symbol can still be added.",
			searchPlaceholder: "Apple, 沪深300, EUR/USD…",
			searchEmpty: "Type a name or a symbol first",
			searchButton: "検索",
			addTyped: "Add as typed",
			noResults: "Nothing found. Try the symbol itself, or add it as typed.",
			add: "追加",
			added: "Added",
			appearance: "外観",
			style: "スタイル",
			styleDesc: "Minimal, spotlight and chart show one instrument; the others show them all.",
			styles: {
				minimal: "Minimal — the price and its move",
				spotlight: "Spotlight — price, chart and stats",
				chart: "Chart — edge to edge",
				list: "Watchlist",
				tiles: "タイル",
				ticker: "Ticker tape",
				portfolio: "Portfolio",
				lookup: "Lookup — search on the card",
			},
			design: "デザイン",
			designDesc: "Classic, or Material 3 Expressive: chips, tonal containers in your accent colour and soft shapes.",
			designClassic: "クラシック",
			designExpressive: "表現豊か",
			upColor: "Rising colour",
			upColorDesc: "Green for a rise in most of the world; red in China, Japan and Korea. Automatic follows Obsidian's language.",
			upColorAuto: "Automatic",
			upColorGreen: "Green up, red down",
			upColorRed: "Red up, green down",
			range: "Chart range",
			rangeDesc: "The span the sparklines cover.",
			rangeDescSingle: "The range the chart opens on. The chips on the card switch it.",
			change: "Show the move as",
			changePercent: "Percentage",
			changeAbsolute: "Amount",
			changeBoth: "両方",
			baseCurrency: "Portfolio currency",
			baseCurrencyDesc: "Totals are converted into it at the ECB's daily rates.",
			baseCurrencyAuto: "Automatic (most holdings)",
			animate: "Scroll the tape",
			animateDesc: "Off, the tape sits still and scrolls by hand. Always off on a reduced performance tier.",
			display: "表示する内容",
			showName: "Names",
			showSparkline: "Sparklines",
			showStats: "Stats",
			showMarketState: "Market open or closed",
			showUpdated: "最終更新",
			refresh: "Refresh every (minutes)",
			refreshDesc: "0 refreshes only when the board opens. Quotes are shared between cards, and a closed market is checked at most every half hour.",
		},
		tension: {
			about: "Kagi News · World Tension",
			aboutDesc:
				"Kagi News has a language model read the day's world headlines and score global tension from 0 (calm) to 100 (on fire). It is a model's assessment of the news, not a measurement. Clicking the card opens the index on Kagi News.",
			appearance: "外観",
			style: "スタイル",
			styleDesc: "Minimal is the score and where it sits on the scale; Artistic paints a village that goes from peace to war as the score climbs.",
			styleMinimal: "ミニマル",
			styleArtistic: "Artistic",
			animate: "アニメーション",
			animateDesc: "Let the diorama move: the windmill, the smoke, the planes. The performance tier and reduced motion can still hold it still.",
			display: "表示する内容",
			showBand: "Band (Cool … Burning)",
			showSummary: "AI explanation",
			showSummaryDesc: "What Kagi's language model wrote about why the score is where it is.",
			summaryLength: "Explanation length",
			summarySentence: "First sentence",
			summaryFull: "All of it",
			showScale: "Scale",
			showChange: "Change since yesterday",
			showChangeDesc: "How many points the score moved since the day before.",
			showHistory: "History",
			historyDays: "History covers",
			days: (n: number) => `${n} days`,
			showUpdated: "最終更新",
			refresh: "Check every (minutes)",
			refreshDesc: "Kagi publishes a new index once a day, so a card asks nothing until a day has passed since the last one; then it checks this often until the new one is in. 0 checks only when the board opens.",
		},
		weather: {
			location: "保存場所",
			search: "Find a place",
			searchDesc:
				"Search by name — Hearth stores the coordinates on the card, so this " +
				"lookup happens once.",
			searchDisabled:
				"Place search is unavailable while external calls are disabled in Hearth " +
				"settings. You can still enter coordinates below.",
			searchPlaceholder: "Prague, Lisbon, Kyoto…",
			searchButton: "検索",
			searchEmpty: "Type a place name to search for.",
			searchNoResults: "No places matched that name.",
			usePlace: "Use",
			reuse: "Reuse a location",
			reuseDesc: "A place already set on one of your weather cards.",
			reusePick: "Choose a location…",
			unnamedPlace: "(unnamed place)",
			clearPlace: "Clear location",
			coordinates: "Coordinates",
			coordinatesDesc: "Latitude and longitude in decimal degrees, if you'd rather not search.",
			latPlaceholder: "50.08",
			lonPlaceholder: "14.44",
			placeName: "ラベル",
			placeNameDesc: "What the card calls this place.",
			placeNamePlaceholder: "ホーム",

			appearance: "外観",
			style: "スタイル",
			styleDesc: "How much of the forecast the card puts on screen.",
			styleMinimal: "Minimal (glyph + temperature)",
			styleCompact: "Compact (one row)",
			styleDetailed: "Detailed (metrics grid)",
			styleForecast: "Forecast (hourly curve)",
			styleArtistic: "Artistic (painted sky)",
			styleMoon: "Moon (tonight's phase)",
			design: "デザイン",
			designDesc:
				"Classic line icons and a painted sky, or Material 3 Expressive: flat weather drawings, chips and tonal containers in your accent colour.",
			designClassic: "クラシック",
			designExpressive: "表現豊か",
			styleDaylight: "Daylight (the sun's arc)",
			animate: "空のアニメーション",
			animateDesc:
				"Drifting clouds, falling rain and twinkling stars. Always off in low power mode.",
			animateMoonDesc:
				"The moon rises into place and floats, its shape turns and the stars twinkle. Always off in low power mode.",
			animateSunDesc:
				"The sun walks its arc up to the hour and turns there. Always off in low power mode.",
			moonLayout: "レイアウト",
			moonLayoutDesc: "Everything about tonight's moon, or just the moon and where it is in the month.",
			moonLayoutFull: "Full (night sky and details)",
			moonLayoutClean: "Clean (moon and month)",

			units: "単位",
			tempUnit: "Temperature",
			tempUnitC: "Celsius (°C)",
			tempUnitF: "Fahrenheit (°F)",
			windUnit: "Wind speed",
			windUnitKmh: "Kilometres per hour (km/h)",
			windUnitMs: "Metres per second (m/s)",
			windUnitMph: "Miles per hour (mph)",
			windUnitKn: "Knots (kn)",
			precipUnit: "降水量",
			precipUnitMm: "Millimetres (mm)",
			precipUnitInch: "Inches (in)",
			hourFormat: "Time format",
			hourFormatAuto: "Automatic (locale)",
			hourFormat12: "12-hour",
			hourFormat24: "24-hour",

			display: "表示する内容",
			showLocation: "Place name",
			showCondition: "条件",
			showFeelsLike: "Feels like",
			showHighLow: "Today's high and low",
			showHumidity: "湿度",
			showWind: "風",
			showPrecip: "降水量",
			showPrecipDesc: "Chance of rain and how much has fallen, plus per-hour chances.",
			showUv: "UV index",
			showPressure: "Pressure",
			showSun: "Sunrise and sunset",
			showUpdated: "最終更新",
			hourlyCount: "Hours ahead",
			hourlyCountDesc: "How many hours the hourly strip covers. 0 hides it.",
			dailyCount: "今後の日数",
			dailyCountDesc: "How many days the daily forecast covers. 0 hides it.",
			refresh: "自動更新間隔（分）",
			refreshDesc: "How often to refetch the forecast. 0 = only when opened.",
		},
		jira: {
			host: "Jira host",
			hostDesc: "The Jira site origin. HTTPS is required when sending a personal access token.",
			hostPlaceholder: "https://jira.example.com",
			pat: "Personal access token",
			patDesc: "Bearer PAT used for this card. Stored in Hearth's plugin data.",
			apiBase: "API base path",
			apiBaseDesc: "A relative Jira REST path. Full URLs are rejected.",
			apiBasePlaceholder: "/rest/api/latest",
			savedFilter: "Saved filter",
			savedFilterDesc: "Load your favorite Jira filters, then choose one.",
			selectedFilter: (name: string) => `Selected: ${name}`,
			loadFilters: "Load favorite filters",
			chooseFilter: "Choose a filter…",
			noFavoriteFilters: "Jira returned no favorite filters.",
			loadFailed: "Couldn't load Jira filters. Check the host, API path, and token.",
			externalCallsDisabled:
				"Favorite filters can't be loaded while external calls are disabled in Hearth settings.",
			controls: "Filter controls",
			maxResults: "Max results",
			maxResultsDesc: "The most refined issues to show, up to 200.",
			refresh: "自動更新間隔（分）",
			refreshDesc: "How often to refresh Jira. 0 = only when opened or refreshed manually.",
			cache: "Cache interval (minutes)",
			cacheDesc: "How long successful Jira responses stay in memory. 0 disables caching.",
		},
		leaf: {
			view: "View to host",
			viewDesc:
				"A registered side-panel view from a core or community plugin " +
				"(calendar, outline, tag pane, kanban…). The list depends on which " +
				"plugins are enabled.",
			pickPlaceholder: "Pick a view…",
			none: "No hostable views found. Enable a plugin that provides a side-panel view.",
			file: "File to show",
			fileDesc:
				"Optional. Open a specific vault file in the hosted view — an " +
				"Excalidraw drawing, a canvas, a note. Leave empty to host the view " +
				"without a file (some views then show a blank or \"new file\" screen).",
			filePlaceholder: "e.g. Drawings/Sketch.excalidraw.md",
			pickFile: "Choose file",
			clearFile: "Clear file",
			hideHeader: "Hide view header",
			hideHeaderDesc:
				"Hide the hosted view's own header — its breadcrumbs, back/forward " +
				"arrows and menu. Handy when the card shows a single file.",
			perfLabel: "パフォーマンス",
			perfNote:
				"This is by far the heaviest card Hearth has. It runs another " +
				"plugin's full view live inside the dashboard, so it keeps that " +
				"plugin's own timers, listeners and rendering going for as long as " +
				"the board is open — every one of these cards costs again. Use one " +
				"or two at most, and expect a slower dashboard on modest hardware.",
			perfNoteTier:
				"You have stepped the performance tier down. It cannot slow this " +
				"card down — a hosted view manages itself — so this is the one card " +
				"worth removing if the dashboard still feels heavy.",
			note: "Beta",
			noteDesc:
				"Hosts another plugin's view inside the card. Some views expect a " +
				"sidebar and may render or size oddly here.",
		},
		pet: {
			species: "Animal",
			name: "名前",
			nameDesc: "What to call it. Leave empty to use the animal's name.",
			colors: "Colors",
			colorsDesc:
				"Body and accent. The outline, shading and belly are derived from " +
				"the body color.",
			colorsReset: "Back to this animal's colors",
			size: "Size",
			sizeSmall: "Small",
			sizeMedium: "Medium",
			sizeLarge: "Large",
			metric: "Feed it with",
			metricDesc: "Which vault activity the pet's mood follows.",
			metricModified: "Notes edited",
			metricCreated: "Notes created",
			moods: "Moods",
			moodsDesc:
				"Where each mood starts. Nothing here can make the pet unwell or " +
				"lose it — a quiet vault only sends it to sleep, and any writing " +
				"wakes it straight back up.",
			moodsReset: "Back to the default moods",
			excitedAt: "Bouncing with joy at",
			excitedAtDesc: "Notes touched today, or more.",
			happyAt: "Happy at",
			happyAtDesc: "Notes touched today — your good day.",
			contentAt: "Content at",
			contentAtDesc: "Notes touched today. Below this the pet gets bored.",
			sleepyAfter: "Falls asleep after",
			sleepyAfterDesc:
				"Minutes with nothing touched anywhere in the vault. The pet sleeps " +
				"whatever its mood, however good the day was, and any activity wakes " +
				"it again where the day left it.",
			pettedFor: "A petting lasts",
			pettedForDesc: "Minutes of guaranteed happiness after you click the pet.",
			nightSleep: "At night",
			nightSleepDesc:
				"What the clock is allowed to do. A thin small hour is the hour, not " +
				"neglect — a good day still shows as a good day, and petting wakes " +
				"the pet whatever you set here.",
			nightOff: "Nothing — only the vault matters",
			nightQuiet: "A bored or content pet sleeps instead",
			nightAlways: "Always asleep at night",
			nightWindow: "Night runs from",
			nightWindowDesc: "Your local time. The window may cross midnight.",
			eyesFollow: "Eyes follow the pointer",
			eyesFollowDesc: "A sleeping pet keeps its eyes shut whatever you set here.",
			eyesOff: "Never",
			eyesCard: "On its own card",
			eyesBoard: "Anywhere on the dashboard",
			showName: "Show name",
			showMood: "Show mood",
			showActivity: "Show today's activity",
		},
		vaultPet: {
			missing: "Vault Pet isn't installed",
			missingDesc:
				"This card houses the Vault Pet community plugin. Install and enable " +
				"it and the card fills itself in — these settings are kept either way.",
			display: "表示",
			displayDesc:
				"Both are Vault Pet's own: the small card it can insert into a note, " +
				"or its house view, hosted here instead of in the sidebar.",
			displayPet: "The pet",
			displayHouse: "The pet house",
			showHeader: "Keep the house's title bar",
			showHeaderDesc:
				"The hosted view's own header is hidden by default — the card already " +
				"has one.",
			openButton: "“Open the pet house” button",
			openButtonDesc:
				"A button in the card's corner that opens Vault Pet's house in the " +
				"sidebar, the same as its ribbon icon.",
		},
		taskchute: {
			missing: "TaskChute Plus isn't installed",
			missingDesc:
				"This card reads TaskChute's own tasks and records. Install and enable " +
				"the plugin and the card fills itself in — the choice below is kept " +
				"either way.",
			view: "表示",
			viewDesc:
				"Three of TaskChute's own surfaces, drawn small: today's tasks with " +
				"start and stop, a week's overview, or the activity heatmap.",
			viewTasks: "Today's tasks",
			viewOverview: "Overview",
			viewHeatmap: "Heatmap",
		},
		design: {
			name: "デザイン",
			desc: "Classic, or Material 3 Expressive: tonal containers in your accent colour, pills and soft shapes.",
			classic: "クラシック",
			expressive: "表現豊か",
			followDefault: (design: string) => `Default (${design})`,
		},
		colors: {
			heading: "Colors",
			headingDesc: "Accent and background tint for this card.",
			clearAccent: "Clear accent",
			clearBackground: "Clear background",
			cardOpacity: "カードの不透明度",
			cardOpacityDesc:
				"Transparent card surface (overrides the dashboard default).",
			cardBlur: "カードのぼかし",
			cardBlurDesc:
				"Frosted-glass blur behind this card (overrides the dashboard default). Needs opacity below 100%.",
			cardBorderWidth: "カードの枠線",
			cardBorderWidthDesc:
				"Border thickness for this card (overrides the dashboard default). 0 removes the border and the line under the title.",
			useDashboardDefault: "Use dashboard default",
		},
		size: {
			heading: "Size",
			headingDesc:
				"Width (% of the board) and height (pixels). Or just drag any edge or corner of the card.",
			widthAria: "Width in percent of the board",
			heightAria: "Height in pixels",
		},
		pin: {
			heading: "Pin to all dashboards",
			headingDesc:
				"Show this card on every dashboard, sharing one definition and position.",
		},
		sidebar: {
			heading: "Open in sidebar",
			headingDesc:
				"Show this card in Obsidian's right sidebar, next to your notes. It stays the same card — changes made here show up there.",
		},
		command: {
			heading: "Add to command menu",
			headingDesc:
				"Give this card a command of its own, so it can be run from the command palette or from the editor's / menu and opens in a floating dialog.",
		},
		copy: {
			heading: "Copy to dashboard",
			headingDesc:
				"Add a duplicate of this card to the end of another dashboard.",
			copy: "Copy",
			copyTooltip: "Copy this card to the selected dashboard",
		},
	},

	// ---- Card bodies (rendered content) --------------------------------
	cards: {
		music: {
			play: "再生",
			pause: "一時停止",
			next: "次の曲",
			previous: "前の曲",
			shuffle: "シャッフル",
			repeat: "リピート",
			repeatNone: "リピート：オフ",
			repeatAll: "リピート：全曲",
			repeatOne: "リピート：この曲",
			volume: "音量",
			seek: "再生位置",
			nothingPlaying: "再生中の曲がありません",
			queueEmpty: "キューに曲がありません",
			openAlbum: "アルバムを開く",
			allAlbums: "すべてのアルバム",
			looseTracks: "アルバム未分類の曲",
			trackCount: (count: number) => `${count} 曲`,
			stereoIdle: "Stereoで再生キューに曲を追加してください",
			moreTracks: (shown: number, total: number) => `全 ${total} 曲中 ${shown} 曲を表示`,
			errorMissing: "そのファイルは保管庫内に存在しません",
			errorPlayback: "このファイルはここで再生できません",
		},
		empty: {
			musicEmpty: "カード設定で曲を追加してください",
			musicFolderEmpty: "このフォルダに音声ファイルはありません",
			musicStereoMissing:
				"Install and enable the Stereo plugin to play from Navidrome or Subsonic",
			musicStereoUnconfigured: "Add your server address in Stereo's settings",
			searchNoQuery: "カード設定でクエリを指定してください",
			searchNoMatches: "一致する項目がありません",
			embedPickFile: "設定で埋め込むファイルを選択してください",
			embedSectionMissing: (section: string) => `セクションが見つかりません：${section}`,
			slideshowEmpty: "カード設定で画像を追加してください",
			slideshowFolderEmpty: "このフォルダに画像はありません",
			slideshowNotesEmpty: "このフォルダにノートはありません",
			embedEnableBases: "Enable the core Bases plugin to embed .base files",
			embedEnableCanvas: "Enable the core Canvas plugin to embed canvases",
			embedInstallExcalidraw: "Install the Excalidraw plugin to embed drawings",
			dailyEnable: "Enable the core Daily notes plugin",
			periodicInstall: "Install the Periodic Notes plugin",
			journalsInstall: "Install the Journals plugin",
			scheduleNoSources:
				"Enable the core Daily notes plugin, or subscribe to a calendar in this card's settings",
			webNoUrl: "Set a web URL in settings",
			bookmarksEnable: "Enable the core Bookmarks plugin",
			bookmarksEmpty: "ブックマークがありません",
			favoritesEmpty: "設定でお気に入りを追加してください",
			recentEmpty: "最近のファイルはありません",
			folderEmpty: "このフォルダは空です",
			folderMissing: (path: string) =>
				path ? `No folder at "${path}"` : "Pick a folder in card settings",
			linksEmpty: "設定でリンクを追加してください",
			templaterEnable: "Enable the Templater plugin to create notes from templates",
			templaterEmpty: "カード設定でテンプレートを追加してください",
			tasksEnable:
				"Enable the TaskNotes plugin, or switch source to checkboxes",
			tasksPluginEnable:
				"Enable the Tasks plugin to read its tasks here — or switch this card's source to Markdown checkboxes",
			tasksPluginSwitch: "チェックボックスに切り替え",
			tasksPluginTextOnly:
				"The Tasks plugin draws this card in Obsidian — text views can't show its results",
			tasksPluginQueryFailed: "The Tasks plugin couldn't draw its results here",
			tasksEmpty: "未完了のタスクはありません",
			tasksNoMatch: "条件に一致するタスクがありません",
			matrixNeedsPriorities:
				"The matrix sorts tasks by priority — turn on “Dates & priorities” in " +
				"this card's settings so it can read them.",
			kanbanNoBoard:
				"No Kanban board found — pick a board note in card settings, or create one with the Kanban plugin",
			dataviewEnable: "Enable the Dataview plugin to run queries",
			dataviewNoQuery: "Set a Dataview query in card settings",
			datacoreEnable: "Enable the Datacore plugin to run queries",
			datacoreNoQuery: "Set a Datacore query in card settings",
			datacoreBadQuery: "Datacore couldn't read this query",
			datacoreOneQuery:
				"A card runs one query — this looks like several. Keep just the one you want, with no comment after it.",
			datacoreFailed: "Datacore couldn't run this card",
			gitEnable: "Enable the Git plugin to manage your vault's repository",
			gitNotReady: "No repository open yet — set one up in the Git plugin",
			rssNoSources: "カード設定でフィードを追加してください",
			weatherNoLocation: "カード設定で場所を選択してください",
			marketNoSymbols: "Add a stock, fund, currency or coin in card settings",
			renderFailed: "This card couldn't be drawn — see the console for details",
			leafPickView: "カード設定でプラグインビューを選択してください",
			boardPickView: "ダッシュボード設定でビューを選択してください",
			boardPickCard: "This board has no card yet — add one to fill it",
			boardNeedsFile: "ダッシュボード設定でファイルを選択してください",
			leafViewMissing:
				"This view isn't available — enable the plugin that provides it",
			vaultPetInstall: "Install the Vault Pet plugin to keep a pet here",
			vaultPetNoHouse:
				"Vault Pet's house isn't available — enable the plugin, or update it",
			taskChuteInstall: "Install TaskChute Plus to show its day here",
			taskChuteUnsupported:
				"TaskChute's view didn't expose what this card needs — update TaskChute Plus",
			taskChuteNoData:
				"No TaskChute records yet — run a task in TaskChute and come back",
			operonEnable: "Enable the Operon plugin to show its tasks",
			operonDisabled:
				"The Operon integration is off — turn it on in Settings → Hearth → Integrations",
			operonUnsupported:
				"Operon's developer API is desktop-only and needs Obsidian 1.12.2 or newer",
			operonPending:
				"Approve Hearth in Settings → Operon → Core → General → Developer API Integrations",
			operonSuspended:
				"Operon suspended Hearth's access — review it in Operon's Developer API Integrations",
			operonRevoked:
				"Operon access was revoked — grant it again in Operon's Developer API Integrations",
			operonBooting: "Operon is still starting up",
			operonError: "Operon refused the connection",
			operonNoTasks: "No Operon tasks match",
			operonNoAgenda: "Nothing scheduled in this window",
			operonNoColumns: "No Operon statuses to show — pick a pipeline in card settings",
		},
		folder: {
			browse: "Browse this folder",
			/** The card's last row: what it isn't showing. */
			more: (n: number) => `${n} more…`,
			missing: "This folder is no longer in the vault.",
			/** The path row's back arrow, and the vault's own name in it. */
			up: (name: string) => `Up to ${name}`,
			vaultRoot: "the vault root",
			/** The browser's own controls, beside the breadcrumb. */
			showList: "Show as a list",
			showTiles: "Show as tiles",
			openInTab: "Open in a new tab",
			/** Folding a subfolder's section in the browser, one or all of them. */
			collapse: (name: string) => `Fold ${name}`,
			expand: (name: string) => `Unfold ${name}`,
			collapseAll: "Fold all folders",
			expandAll: "Unfold all folders",
		},
		operon: {
			loading: "Reading Operon…",
			untitled: "Untitled task",
			settling: "Operon is still settling",
			timerIdle: "No timer running",
			timerStarting: "Starting…",
			timerStopping: "Stopping…",
			timerUnassigned: "Unassigned time",
			truncated: (shown: number, total: number) => `Showing ${shown} of ${total}`,
			readFailed: (reason: string) => `Operon couldn't answer: ${reason}`,
			/** Operon's own words, shown verbatim under an empty state so the
			 * problem is diagnosable instead of guessed at. */
			errorDetail: (code: string, reason: string) => (reason ? `${code} — ${reason}` : code),
			addTask: "Add task",
			moveTo: "Move to",
			targetDaily: "Operon is set to put new inline tasks in today's daily note.",
			targetFile: (path: string) => `Operon is set to put new inline tasks in ${path}.`,
			targetActive: "Operon is set to put new inline tasks in the active file.",
			targetAsk:
				"Operon is set to ask where each new inline task goes, which a dashboard " +
				"card can't answer — choose “Its own note” on this card instead.",
			targetNote: (folder: string) =>
				folder
					? `Operon is set to create new tasks as notes in ${folder}.`
					: "Operon is set to create new tasks as their own notes.",
			addTaskPlaceholder: "What needs doing?",
			addTaskDue: "期限",
			confirmTitle: "Operon needs a confirmation",
			/** Operon assessed the change and asked for consent; its own summary
			 * of what would happen is shown rather than Hearth's guess at it. */
			confirmMessage: (risk: string, effects: string) =>
				effects
					? `Operon rates this change as ${risk}: ${effects}`
					: `Operon rates this change as ${risk}.`,
			confirmApply: "Apply",
		},
		templater: {
			untitledTile: "新規ノート",
			vaultRoot: "Default location",
			untitledNote: "無題",
			createsIn: (destination: string) => `${destination} を作成`,
			promptTitle: "Name the new note",
			promptPlaceholder: "What is it about?",
		},
		pet: {
			species: {
				cat: "Cat",
				dog: "Dog",
				bird: "Bird",
				fox: "Fox",
				frog: "Frog",
				blob: "Blob",
			},
			moodExcited: "Bouncing with joy",
			moodHappy: "Happy",
			moodContent: "Content",
			moodBored: "A little bored",
			moodSleepy: "Fast asleep",
			moodNight: "Asleep for the night",
			petHint: "Click to pet",
			todayCount: (count: number, metric: "modified" | "created") =>
				metric === "created"
					? `${count} new note${count === 1 ? "" : "s"} today`
					: `${count} note${count === 1 ? "" : "s"} today`,
			streak: (days: number) => `${days}-day streak`,
		},
		vaultPet: {
			openHouse: "Open the pet house",
		},
		taskchute: {
			open: "Open TaskChute",
			start: "Start this task",
			stop: "Stop and complete this task",
			done: "完了",
			today: "今日",
			noTime: "No time",
			previousDay: "Previous day",
			nextDay: "Next day",
			changeTime: "Change time…",
			dropHere: "Drop a task here",
			progress: (done: number, total: number) => `${done}/${total} done`,
			minutesToday: "min today",
			weekDone: "done · 7 days",
			weekMinutes: "total · 7 days",
			heatmapHeading: "アクティビティ",
			addTask: "Add a task",
			more: "Task actions",
			moveUp: "上へ移動",
			moveDown: "下へ移動",
			moveToDate: "Move to date…",
			duplicate: "複製",
			delete: "削除",
			deleteTitle: "Delete this task?",
			deleteMessage: (name: string) => `“${name}” will be removed from TaskChute.`,
			moveDateTitle: "Move the task to a date",
			moveDateLabel: "日付",
			moveDateSave: "Move",
			legendLess: "Less",
			legendMore: "More",
			noTasks: "Nothing scheduled for today",
			loading: "Loading TaskChute…",
		},
		embed: {
			openFile: "Open this file",
			editHint: "Double-click to edit",
			emptyNotePlaceholder: "Empty note…",
			emptyNoteHint: "Empty note — double-click to edit",
		},
		slideshow: {
			previous: "Previous picture",
			next: "Next picture",
			pause: "Pause the slideshow",
			play: "Resume the slideshow",
			openImage: "Open this picture",
			openNote: "Open this note",
			jump: "Jump to a picture",
		},
		text: {
			placeholder: "Jot something down…",
		},
		calculator: {
			placeholder: "2 + 2, 10 km to miles, 10 € to USD…",
			copyResult: "Copy result",
			copied: (value: string) => `${value} をコピーしました`,
			copyFailed: "クリップボードにコピーできませんでした",
		},
		rss: {
			allTab: "All",
			untitled: "(untitled)",
			loading: "Loading feed…",
			empty: "No items in this feed",
			error: "Couldn't load this feed",
			disabled: "Feeds are off (external calls disabled)",
			refresh: "更新",
			nothingToOpen: "This entry has no link or text to open.",
			allFeeds: "All feeds",
			allRead: "All caught up",
			unreadOnly: "Show unread only",
			showAll: "Show all entries",
			markAllRead: "Mark all as read",
			markRead: "Mark as read",
			markUnread: "Mark as unread",
			readHere: "Read in Hearth",
			openTab: "Read in a new tab",
			openBrowser: "ブラウザで開く",
			saveNote: "Save as note",
			openNote: "Open saved note",
			copyLink: "Copy link",
			linkCopied: "Link copied",
			reader: {
				title: "Reader",
				gone: "This feed card no longer exists.",
				noItems: "Nothing to read here.",
				toggleList: "Show or hide the list",
				prevFeed: "Previous feed",
				nextFeed: "Next feed",
				popOut: "Open in a tab",
				prev: "Previous",
				next: "次へ",
				position: (at: number, of: number) => `${at} of ${of}`,
				keys: "← → entries · [ ] feeds · o open · s save · u unread · i pictures · l list",
				imagesBlocked: (n: number) => (n === 1 ? "1 picture not loaded." : `${n} pictures not loaded.`),
				loadImages: "Load pictures",
				noteSaved: (path: string) => `Saved as ${path}`,
				noteFailed: "Couldn't create the note.",
			},
		},
		market: {
			types: {
				equity: "Stock",
				etf: "ETF",
				fund: "Fund",
				index: "Index",
				currency: "Currency",
				crypto: "Crypto",
				future: "Future",
				other: "",
			},
			states: {
				open: "開く",
				pre: "Pre-market",
				post: "After hours",
				closed: "Closed",
			},
			/** The range switcher's chips — keep them short. */
			ranges: {
				"1d": "1D",
				"5d": "5D",
				"1mo": "1M",
				"6mo": "6M",
				"1y": "1Y",
				"5y": "5Y",
			},
			rangeNames: {
				"1d": "One day",
				"5d": "Five days",
				"1mo": "One month",
				"6mo": "Six months",
				"1y": "One year",
				"5y": "Five years",
			},
			sources: {
				yahoo: "Yahoo Finance",
				tencent: "Tencent",
				eastmoney: "Eastmoney",
				coingecko: "CoinGecko",
				frankfurter: "ECB (Frankfurter)",
			},
			updated: (time: string) => `Updated ${time}`,
			loadingShort: "読み込み中…",
			unavailable: "Unavailable",
			disabled: "External calls are off — quotes can't be fetched",
			noChart: "No chart for this range",
			dayRange: "Day's range",
			yearRange: "52-week range",
			open: "開く",
			prevClose: "Previous close",
			volume: "音量",
			currency: "Currency",
			source: "参照元",
			asOf: "As of",
			totalValue: "Total value",
			noHoldings: "Set how many units you hold in card settings",
			today: "今日",
			totalGain: "Total",
			notConverted: (n: number) =>
				n === 1 ? "1 holding left out: no exchange rate for its currency" : `${n} holdings left out: no exchange rate for their currency`,
			units: (n: number) => `${n.toLocaleString()} units`,
			position: "Your position",
			unitsLabel: "単位",
			value: "Value",
			avgCost: "Average cost",
			costBasis: "Cost basis",
			openInBrowser: "ブラウザで開く",
			refresh: "更新",
			searchPlaceholder: "Search a stock, fund, currency or coin",
			searchDisabled: "Search is off while external calls are disabled",
			searching: "Searching…",
			noResults: "Nothing found",
			lookupHint: "Search for anything above — a name, a ticker, a fund code, a currency pair — and add it with one click.",
			back: "戻る",
			addToCard: "Add to card",
			onCard: "On the card",
			added: (name: string) => `Added ${name}`,
		},
		tension: {
			title: "世界情勢",
			bands: {
				cool: "Cool",
				mild: "Mild",
				warm: "Warm",
				hot: "Hot",
				burning: "Burning",
			},
			loading: "Reading the news…",
			error: "Couldn't load the World Tension index",
			disabled: "World tension is off (external calls disabled)",
			none: "Kagi has no World Tension index published right now",
			open: "Open the World Tension index on Kagi News",
			aria: (score: number, band: string) => `World tension ${score} of 100, ${band}`,
			source: "AI assessment · Kagi News",
			updated: (when: string) => `Updated ${when}`,
			historyTip: (days: number, lo: number, hi: number) => `Last ${days} days: ${lo}–${hi}`,
			changeTip: "Change since the day before",
		},
		weather: {
			loading: "Loading forecast…",
			error: "Couldn't load the forecast",
			disabled: "Weather is off (external calls disabled)",
			now: "Now",
			todayLabel: "今日",
			feelsLike: (temp: string) => `Feels like ${temp}`,
			highLow: (high: string, low: string) => `H ${high} · L ${low}`,
			updated: (time: string) => `Updated ${time}`,
			humidity: "湿度",
			wind: "風",
			precip: "降水量",
			uv: "UV",
			pressure: "Pressure",
			sunrise: "Sunrise",
			sunset: "Sunset",
			/** Compass points, clockwise from north. Indexed by the bearing's
			 * eighth — keep all eight, in this order. */
			compass: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
			/** A span of time: "3 h 12 min", or just "40 min" under an hour. */
			duration: (h: number, m: number) => (h ? `${h} h ${m} min` : `${m} min`),
			/** The moon style, and the moon's line in the full forecast. */
			moon: {
				label: "Moon",
				/** One per phase; see `moonPhaseKey`. */
				phases: {
					new: "New moon",
					waxingCrescent: "Waxing crescent",
					firstQuarter: "First quarter",
					waxingGibbous: "Waxing gibbous",
					full: "Full moon",
					waningGibbous: "Waning gibbous",
					lastQuarter: "Last quarter",
					waningCrescent: "Waning crescent",
				},
				illuminated: (percent: string) => `${percent} illuminated`,
				age: (days: number) => `Day ${days} of 29`,
				nextFull: "Full moon",
				nextNew: "New moon",
				moonrise: "Moonrise",
				moonset: "Moonset",
				inDays: (days: number) =>
					days <= 0 ? "Today" : days === 1 ? "Tomorrow" : `In ${days} days`,
				cycle: "Where tonight sits in the lunar month",
			},
			/** The daylight style: the sun on its arc. */
			daylight: {
				until: (span: string) => `in ${span}`,
				dayLength: (span: string) => `${span} of daylight`,
				polarDay: "The sun doesn't set today",
				polarNight: "The sun doesn't rise today",
				arc: "The sun's path from sunrise to sunset",
			},
			/** The full-forecast dialog a weather card opens when it is clicked:
			 * every reading the response carries, whatever the card shows. */
			detail: {
				title: "Forecast",
				open: "Open the full forecast",
				now: "Right now",
				days: "The week ahead",
				hoursFor: (day: string) => `Hour by hour · ${day}`,
				selectDay: (day: string) => `Show ${day} hour by hour`,
				noHours: "No hours left in this day",
				refresh: "更新",
				source: "Open-Meteo",
				feelsLikeLabel: "Feels like",
				gust: "Gusts",
				cloudCover: "Cloud cover",
				precipChance: "Chance of rain",
				precipHour: "Rain this hour",
				precipTotal: "Total rain",
				windMax: "Strongest wind",
				uvMax: "UV max",
				columnTime: "Time",
				columnCondition: "条件",
				columnTemp: "Temp",
				columnFeels: "Feels",
				columnPrecip: "Rain",
				columnWind: "風",
				columnHumidity: "湿度",
				columnUv: "UV",
			},
			/** One per WMO weather code group; see `weatherLabelKey`. */
			conditions: {
				clear: "クリア",
				mainlyClear: "Mainly clear",
				partlyCloudy: "Partly cloudy",
				overcast: "Overcast",
				fog: "Fog",
				rimeFog: "Freezing fog",
				drizzle: "Drizzle",
				freezingDrizzle: "Freezing drizzle",
				rain: "Rain",
				heavyRain: "Heavy rain",
				freezingRain: "Freezing rain",
				showers: "Rain showers",
				snow: "Snow",
				heavySnow: "Heavy snow",
				snowGrains: "Snow grains",
				snowShowers: "Snow showers",
				thunderstorm: "Thunderstorm",
				thunderstormHail: "Thunderstorm with hail",
				unknown: "Unknown",
			},
		},
		jira: {
			controls: {
				status: "ステータス",
				assignee: "Assignee",
				priority: "優先度",
				issueType: "Issue type",
				sprint: "Sprint",
				fixVersion: "Fix version",
			},
			controlCount: (label: string, count: number) => `${label} (${count})`,
			searchPlaceholder: "Search options…",
			searchAria: (label: string) => `Search ${label} options`,
			noOptions: "No options",
			noMatchingOptions: "No matching options",
			refresh: "Refresh Jira issues",
			loading: "Loading Jira issues…",
			error: "Couldn't load Jira issues",
			empty: "No issues match these filters",
			disabled: "Jira is off (external calls disabled)",
			notConfigured: "Configure a Jira host, token, and saved filter in card settings",
		},
		git: {
			sections: {
				status: "Repository status",
				actions: "ボタン",
				changes: "Changed files",
				log: "Recent commits",
			},
			actions: {
				commitAndSync: "Commit and sync",
				commit: "Commit",
				push: "Push",
				pull: "Pull",
				fetch: "Fetch",
				stageAll: "Stage all",
				unstageAll: "Unstage all",
				discardAll: "Discard all changes",
				switchBranch: "Switch branch",
				sourceControl: "Open source control",
				history: "Open history",
			},
			refresh: "Re-read the repository",
			noBranch: "No branch",
			noUpstream: "No upstream branch",
			staged: "staged",
			unstaged: "changed",
			conflicted: "conflicted",
			unpushed: "unpushed commits",
			clean: "Everything is committed",
			noChanges: "Nothing has changed",
			noCommits: "No commits yet",
			noMessage: "(no message)",
			lastCommit: (when: string) => `Last commit ${when}`,
			more: (count: number) => `${count} more…`,
			openSourceControl: "Open source control",
			openHistory: "Open history",
			openDiff: "Open diff",
			stageFile: "Stage",
			unstageFile: "Unstage",
			discardFile: "Discard changes",
			confirmTitle: "Discard changes?",
			confirmDiscard:
				"Every uncommitted change in the vault will be thrown away. This cannot be undone.",
			confirmDiscardFile: (name: string) =>
				`Uncommitted changes to "${name}" will be thrown away. This cannot be undone.`,
			confirmDiscardButton: "Discard",
			unsupported: "This version of the Git plugin doesn't support that",
		},
		daily: {
			createToday: "Create today's note",
			openToday: "Open today's note",
			noNoteYet: "No note for today yet",
		},
		periodic: {
			/** The current period, as it reads inside the sentences below. */
			period: {
				day: "today",
				week: "this week",
				month: "this month",
				quarter: "this quarter",
				year: "this year",
			},
			noNoteYet: (period: string) => `No note for ${period} yet`,
			create: (period: string) => `Create ${period}'s note`,
			open: (period: string) => `Open ${period}'s note`,
			notEnabled: (granularity: string) =>
				`Turn on ${granularity} notes in Periodic Notes`,
			loading: "Looking up the journal\u2019s note\u2026",
			pickJournal: "Choose a journal in this card\u2019s settings",
			noSuchJournal: (journal: string) => `No journal named \u201c${journal}\u201d`,
			noJournalNoteYet: (journal: string) => `No current note in ${journal} yet`,
			createJournalNote: "Create it",
			openJournalNote: (journal: string) => `Open ${journal}\u2019s current note`,
		},
		heatmap: {
			less: "Less",
			more: "More",
			unitModified: "notes edited",
			unitCreated: "notes created",
			unitNotes: "notes",
			dayValue: (date: string, value: string, unit: string) => `${date}: ${value} ${unit}`,
		},
		calendar: {
			previousMonth: "Previous month",
			nextMonth: "Next month",
			backToToday: "Back to today",
			dayEdited: (date: string, count: number) => `${date}: ${count} edited`,
			dayTasks: (date: string, count: number) =>
				count === 1 ? `${date}: 1 task` : `${date}: ${count} tasks`,
			dayMetric: (date: string, count: number, metric: string) =>
				`${date}: ${count} ${metric}`,
			dayEvents: (date: string, count: number) =>
				`${date}: ${count} ${count === 1 ? "event" : "events"}`,
			agendaNoNote: "No note",
			allDay: "All day",
			untitledEvent: "(No title)",
			openDailyNote: "Open daily note",
			createDailyNote: "Create daily note",
			eventsHeading: "Events",
			eventNotes: "ノート",
			createEventNote: "Create note",
			openEventNote: "Open note",
			taskNotesSource: "TaskNotes",
			checkboxSource: "タスク",
			taskDue: "Due",
			taskTimeblock: "Timeblock",
			taskComplete: "Complete",
			taskReopen: "Reopen",
			taskEstimate: (minutes: number) =>
				minutes >= 60
					? `${Math.floor(minutes / 60)}h${minutes % 60 ? ` ${minutes % 60}m` : ""}`
					: `${minutes}m`,
			openTaskLine: "Open in note",
			openTaskNote: "Open task",
		},
		schedule: {
			previous: "Previous",
			next: "次へ",
			today: "今日",
			views: {
				month: "Month",
				week: "Week",
				day: "Day",
				list: "リスト",
			},
			more: (count: number) => `+${count} more`,
			listEmpty: (days: number) => `Nothing in the next ${days} days`,
		},
		stats: {
			notes: "ノート",
			attachments: "Attachments",
			folders: "フォルダ",
			tags: "タグ",
			dayStreak: "Day streak",
			daysUsing: "Days using Obsidian",
		},
		web: {
			openInBrowser: "ブラウザで開く",
			mayRefuse: "This site may refuse to be embedded.",
		},
		bookmarks: {
			untitled: "無題",
			needsSearch: "Enable the core Search plugin to open a saved search",
			needsGraph: "Enable the core Graph view plugin to open a saved graph",
		},
		tasks: {
			tabs: {
				title: "Tab rows",
				all: "All",
				other: "その他",
				none: "なし",
				more: "Tabs not in view",
				facets: {
					tag: "タグ",
					project: "Projects",
					context: "Contexts",
					priority: "優先度",
					status: "ステータス",
				},
				tuiHelp: "t  tab rows",
			},
			createNewTask: "Create new task",
			toDo: "To do",
			done: "完了",
			statusInProgress: "In progress",
			noStatus: "No status",
			hideColumn: (label: string) => `Hide "${label}" column`,
			markOccurrence: "Mark today's occurrence complete",
			recurring: "Recurring",
			addCard: "カードを追加",
			addCardPlaceholder: "Card text…",
			createAsNote: "Create as note",
			noteBody: "Note body",
			convertToNote: "Convert to note",
			editMetadata: "Edit dates & priority",
			editInTasksPlugin: "Edit in Tasks plugin",
			deleteCard: "Delete card",
			openNote: "Open note",
			deleteTask: "Delete task",
			deleteTaskConfirm: "Delete this task? This removes it from the note.",
			noMetadata: "No dates or priority set.",
			save: "Save",
			cancel: "キャンセル",
			setDoneColumn: (label: string) => `Mark "${label}" as a done column`,
			unsetDoneColumn: (label: string) =>
				`Stop "${label}" auto-completing cards`,
			dueDate: "期限",
			startDate: "開始日",
			scheduledDate: "予定日",
			doneDate: "Done date",
			recurrenceLabel: "リピート",
			recurrenceNever: "Never",
			recurrenceEvery: "every",
			recurrenceInterval: "Repeat interval",
			recurrenceUnits: {
				day: "Daily",
				week: "Weekly",
				month: "Monthly",
				year: "Yearly",
			},
			taskCount: (n: number) => (n === 1 ? "1 task" : `${n} tasks`),
			description: "説明",
			descriptionPlaceholder: "One bullet per line — **bold**, [[links]] and #tags work",
			descHelp: {
				summary: "What formatting works here?",
				intro:
					"Each line becomes one bullet under the task; blank lines are dropped. " +
					"Inline formatting is kept — anything that needs a block of its own is not.",
				works: "Works",
				fails: "Doesn't work",
				worksItems: [
					["**bold**", "Bold"],
					["*italic*", "Italic"],
					["~~struck~~", "Strikethrough"],
					["==marked==", "Highlight"],
					["`code`", "Inline code"],
					["[[Note]]", "Link to a note"],
					["[site](https://example.com)", "Web link"],
					["#tag", "Tag"],
				],
				failsItems: [
					["# Heading", "Headings"],
					["- [ ] step", "Checkboxes — they become a sub-task"],
					["> quote", "Quotes"],
					["```", "Code blocks"],
					["| a | b |", "Tables"],
					["![[image.png]]", "Embeds and images"],
					["  nested", "Indentation — lines are flattened"],
				],
				issues: {
					heading: "headings aren't kept — it shows as text starting with #.",
					checkbox: "a checkbox makes this line a sub-task, not part of the description.",
					quote: "quotes aren't kept — it shows as text starting with >.",
					codeblock: "code blocks aren't kept — every line becomes its own bullet.",
					table: "tables aren't kept — each row becomes its own bullet.",
					rule: "a divider shows as plain dashes.",
					embed: "embeds show as link text, not the image or note.",
					indent: "indentation is removed — every line sits at one level.",
				},
				issueLine: (line: number, message: string) => `Line ${line}: ${message}`,
				moreIssues: (n: number) => `…and ${n} more`,
			},
			createNote: "Create note",
			createNoteSaveFirst: "Save your changes first — creating the note rewrites the task from the file.",
			createNoteDefaultFolder: "the default folder",
			createNoteTooltip: (folder: string) => `Make this task a note in ${folder} and link it here`,
			createNoteTooltipTemplate: (folder: string, template: string) =>
				`Make this task a note in ${folder} from ${template} and link it here`,
			matrix: {
				do: "Do",
				schedule: "Schedule",
				delegate: "Delegate",
				eliminate: "Eliminate",
				urgent: "Urgent",
				notUrgent: "Not urgent",
				important: "Important",
				notImportant: "Not important",
				unsorted: "Unsorted",
				unsortedHint: "No quadrant holds their priority — drag one into the matrix",
				empty: "Drop tasks here",
				moveTo: (quadrant: string) => `Move to ${quadrant}`,
				renameHint: "Double-click to rename",
			},
			tags: "タグ",
			tagsPlaceholder: "#work #home/errands",
			renameColumnHint: "Double-click to rename",
			editTitle: "Edit title",
			editTitleHint: "Double-click to edit",
			titlePlaceholder: "Card title…",
			priority: "優先度",
			priorityNone: "No priority",
			priorityHighest: "Highest priority",
			priorityHigh: "High priority",
			priorityMedium: "Medium priority",
			priorityLow: "Low priority",
			priorityLowest: "Lowest priority",
			sort: "並べ替え",
			sortReverse: "Reverse order",
			sortLabels: {
				smart: "Smart",
				due: "期限",
				scheduled: "予定日",
				start: "開始日",
				priority: "優先度",
				created: "作成日",
				alpha: "名前順",
			},
			sortCustom: "Custom",
			sortCustomOption: "Custom sort…",
			sortTitle: "Custom sort",
			sortHint:
				"Sort tasks by these rules in order — the first is the primary sort, each next one breaks ties.",
			sortFields: {
				due: "期限",
				scheduled: "予定日",
				start: "開始日",
				priority: "優先度",
				created: "作成日",
				alpha: "名前順",
				status: "ステータス",
			},
			sortAscending: "Ascending",
			sortDescending: "Descending",
			sortLevelFirst: "Sort by",
			sortLevelNext: "then by",
			sortAddRule: "Add rule",
			sortRemoveRule: "Remove rule",
			sortMoveUp: "上へ移動",
			sortMoveDown: "下へ移動",
			sortEmpty: "No rules yet — add one, or the default Smart sort is used.",
			filter: "フィルター",
			filterTitle: "Filter tasks",
			filterPresets: {
				overdue: "Overdue",
				today: "今日",
				week: "This week",
				highPriority: "High priority",
				noDate: "No date",
			},
			filterDue: "日付",
			filterDueDesc: "Matches a task's due date or its scheduled date.",
			filterDueAny: "Any",
			filterDueHasDate: "Has a date",
			filterPriority: "優先度",
			filterPriorityLevels: {
				highest: "Highest",
				high: "High",
				medium: "Medium",
				low: "Low",
				lowest: "Lowest",
				none: "なし",
			},
			filterStatus: "ステータス",
			filterContexts: "Contexts",
			filterProjects: "Projects",
			filterTags: "タグ",
			filterText: "Text contains",
			filterTextPlaceholder: "Search task text…",
			filterApply: "Apply",
			filterClear: "クリア",
			valueChange: "Change value",
			dateTitle: "Set date",
			dateOn: "日付",
			dateToday: "今日",
			dateTomorrow: "明日",
			dateNextWeek: "Next week",
			dateClear: "Clear date",
			valueCustom: "Other value…",
			valueCustomTitle: "Set value",
			valueClear: "Clear value",
		},
	},

	// ---- Relative dates (tasks card) -----------------------------------
	dates: {
		today: "今日",
		tomorrow: "明日",
		yesterday: "昨日",
		daysAgo: (n: number) => `${n} 日前`,
		nextWeekday: (weekday: string) => `次の${weekday}`,
		lastWeekday: (weekday: string) => `前の${weekday}`,
	},

	// ---- Recurrence rule labels (tasks card) ---------------------------
	recurrence: {
		repeats: "繰り返し",
		units: {
			day: "日",
			week: "週",
			month: "か月",
			year: "年",
		},
		everyOne: (unit: string) => `${unit}ごとに繰り返し`,
		everyMany: (count: number, unit: string) =>
			`${count}${unit}ごとに繰り返し`,
	},

	// ---- Clock greetings -----------------------------------------------
	clock: {
		greetingMorning: "おはようございます",
		greetingAfternoon: "こんにちは",
		greetingEvening: "こんばんは",
		// One array per time-of-day bucket (see greetingBucket in cards.ts):
		// late night, early morning, morning, afternoon, evening, late evening.
		playfulGreetings: [
			[
				"Late night session?",
				"Burning the midnight oil?",
				"The vault never sleeps, huh?",
				"You should probably be asleep.",
			],
			[
				"Working this early already?",
				"Up with the sun, are we?",
				"Coffee first, surely?",
				"Bold of you to be up.",
			],
			[
				"Morning. Let's pretend we're productive.",
				"The notes missed you.",
				"Back at it.",
				"Another day, another vault.",
			],
			[
				"Afternoon grind.",
				"Still going?",
				"Post-lunch productivity — ambitious.",
				"Halfway there, probably.",
			],
			[
				"You again?",
				"Evening. Wrapping up, or just starting?",
				"One more note, then?",
				"The day's winding down. You aren't.",
			],
			[
				"Late again?",
				"The day's over, the ideas aren't.",
				"Shouldn't you be resting?",
				"Burning the candle at both ends.",
			],
		] as string[][],
	},

	// ---- Card templates (Add card menu) --------------------------------
	templates: {
		music: "音楽",
		"music-stereo": "音楽（Stereo）",
		note: "ノートの埋め込み",
		image: "画像の埋め込み",
		slideshow: "スライドショー",
		"slideshow-notes": "ノートのスライドショー",
		base: "Baseの埋め込み",
		excalidraw: "Excalidraw図面",
		canvas: "Canvasの埋め込み",
		daily: "デイリーノート（今日）",
		periodic: "定期ノート",
		journal: "ジャーナルノート",
		web: "ウェブページ（iframe）",
		bookmarks: "ブックマーク",
		favorites: "お気に入り",
		recent: "最近のファイル",
		folder: "フォルダ",
		links: "リンク・ランチャー",
		templater: "テンプレートから新規ノート",
		clock: "時計と挨拶",
		tasks: "タスク",
		calendar: "ミニカレンダー",
		schedule: "カレンダー",
		stats: "保管庫の統計",
		search: "クエリ",
		searchbar: "検索バー",
		heatmap: "アクティビティヒートマップ",
		text: "テキスト・クイックメモ",
		calculator: "計算機",
		dataview: "Dataviewクエリ",
		datacore: "Datacoreクエリ",
		rss: "RSSフィード",
		jira: "Jiraフィルター",
		weather: "天気",
		market: "マーケット",
		tension: "世界情勢",
		git: "Git",
		"operon-tasks": "Operonタスク",
		"operon-board": "Operonボード",
		"operon-agenda": "Operon予定",
		"operon-timer": "Operonタイマー",
		leaf: "プラグインビュー（ベータ）",
		graph: "グラフ",
		pet: "ペット",
		"vault-pet": "Vault Pet",
		"vault-pet-house": "Vault Petの家",
		taskchute: "TaskChute",
		"taskchute-overview": "TaskChute概要",
		"taskchute-heatmap": "TaskChuteヒートマップ",
	},

	/** One line per template, shown under its name in the add-card picker and
	 * searched alongside it. Say what the card *shows* — the name already says
	 * what it is called. */
	templateDescriptions: {
		music: "Plays the audio files in a vault folder, with the queue on the card",
		"music-stereo": "A remote control for the Stereo plugin's Navidrome player",
		note: "Any note, rendered live on the board",
		image: "A picture from the vault, edge to edge",
		slideshow: "Pictures from a list or a folder, or the notes in a folder, rotated on a timer",
		"slideshow-notes": "The notes in a folder, one page at a time",
		base: "A .base file, rendered by Obsidian's Bases",
		excalidraw: "An Excalidraw drawing with native pan and zoom",
		canvas: "A canvas you can pan around in place",
		daily: "Always today's note, created on first click",
		periodic: "This week's, month's or year's note, from Periodic Notes",
		journal: "A journal's current note, from the Journals plugin",
		web: "A web page in an iframe, refreshed on a timer",
		bookmarks: "Your Obsidian bookmarks, one click away",
		favorites: "The notes you starred in Hearth",
		recent: "The files you opened most recently",
		folder: "What is in a folder, one level down, with a browser behind it",
		links: "A launchpad for links, notes, commands and folders",
		templater: "Buttons that make a note from a Templater template, in a folder you pick",
		clock: "The time, the date and a greeting",
		tasks: "Checkboxes from your vault, as a list or a board",
		calendar: "A month at a glance, with your notes on it",
		schedule: "Month, week, day and list, with your events on them",
		stats: "Note, word and file counts for the vault",
		search: "A saved query, kept live",
		searchbar: "A search field on the board, framed or bare",
		heatmap: "A year of vault activity, day by day",
		text: "A scratchpad that lives on the dashboard",
		calculator: "Sums, unit conversion and exchange rates",
		dataview: "A DQL or DataviewJS query, rendered by Dataview",
		datacore: "A Datacore query or script",
		rss: "Headlines from the feeds you follow",
		jira: "Issues from a Jira filter or JQL search",
		weather: "The forecast for a place you pick",
		market: "Stocks, funds, forex and crypto, live",
		tension: "Kagi News' AI reading of how tense the world is",
		git: "Repository status, with commit, pull and push",
		"operon-tasks": "Your Operon tasks, filtered the way you like",
		"operon-board": "Operon's pipeline statuses as board columns",
		"operon-agenda": "The next few days of Operon work, day by day",
		"operon-timer": "Operon's running time tracker, ticking live",
		leaf: "Another plugin's side panel, hosted in a card",
		graph: "Obsidian's graph view, hosted in a card",
		pet: "A small companion that lives on your board",
		"vault-pet": "The Vault Pet plugin's pet, growing as you write",
		"vault-pet-house": "Vault Pet's house — quests, dex, badges and stats",
		taskchute: "Today's TaskChute tasks — start, stop and see what's next",
		"taskchute-overview": "A week of TaskChute work: finished, minutes, day by day",
		"taskchute-heatmap": "TaskChute activity as a heatmap of minutes per day",
	},

	// ---- Add-card picker -----------------------------------------------
	cardPicker: {
		title: "カードを追加",
		searchPlaceholder: "カードを検索…",
		allCards: "すべてのカード",
		noMatches: "一致するカードがありません。",
		/** Badge on a card whose plugin (or other dependency) is missing. */
		requires: (name: string) => `${name} が必要`,
		missingNotice: (name: string) =>
			`${name} を利用できません。有効になるまでカードに案内を表示します。`,
		installLink: (name: string) => `${name} をインストール`,
		categories: {
			notes: "ノートとファイル",
			planning: "計画",
			vault: "保管庫の分析",
			tools: "ツール",
			integrations: "連携",
			fun: "楽しみ",
		},
		request: {
			railLabel: "カードをリクエスト",
			heading: "カードをリクエスト",
			intro:
				"Missing something? Describe the card you wish Hearth had — what it " +
				"should show and where its data would come from.",
			footPrompt: "お探しのカードがありませんか？",
			footLink: "カードをリクエスト",
			githubTitle: "GitHubでIssueを作成",
			githubDesc:
				"Public, searchable, and the best place to discuss the idea. Needs a GitHub account.",
			githubAction: "GitHubを開く",
			emailTitle: "メールを送信",
			emailDesc: "Straight to the maintainer, if you'd rather not use GitHub. Opens your mail app.",
			emailAction: "メールを開く",
			prefilledNote:
				"Both open pre-filled with a few prompts and your Hearth and Obsidian versions — edit anything before sending.",
		},
	},

	// ---- File-type filter labels ---------------------------------------
	fileTypes: {
		folders: "フォルダ",
		markdown: "ノート",
		excalidraw: "Excalidraw",
		canvas: "Canvas",
		bases: "Bases",
		images: "画像",
		videos: "動画",
		audio: "音声",
		pdf: "PDF",
		documents: "文書",
		spreadsheets: "スプレッドシート",
		presentations: "スライド",
		threeD: "3D",
		other: "その他",
	},

	// ---- Export / import (portable packages) ---------------------------
	portable: {
		exportModal: {
			title: "Share dashboard",
			saveFile: "Save a file",
			publishRemovesTitle: "Taken out before it leaves this vault",
			/** Points at the disclosure below, which lists the same groups with
			 * the actual values under each — so the two read as one thing rather
			 * than as two lists that might disagree. */
			publishRemovesTune:
				"The details below list these same groups, with the exact values under each, and let you change what goes.",
			/** Named one by one rather than summarised. "Your private
			 * information is removed" is a promise; this is a list somebody can
			 * check, and the details section below lists the actual values. */
			// Worded to match `groups` below one for one, because they are the
			// same four things and somebody reading both should be able to tell.
			publishRemoves: [
				"Note and folder paths — everything the board points at in your vault",
				"Calendar feeds, private hosts, your location and holdings",
				"Text you typed on the board — a text card's body, a calculator's last sum",
				"Credentials — a Jira token, and anything else a card can hold",
			],
			publishKeeps:
				"Kept, because they're what the board is: the layout, the styling, the colours, the pictures, the card settings, searches and queries, and any public page or feed it shows. Open the details below to see the exact values, and to change what goes.",
			intro:
				"Saves this one dashboard as a file. Everything about how it looks travels with it, so it draws the same in another vault.",
			name: "名前",
			nameDesc: "What this dashboard is called in the file. Defaults to the board's own name.",
			description: "説明",
			descriptionDesc: "Optional. A line or two about what this dashboard is for.",
			snapshot: "Picture of this board",
			snapshotDesc:
				"A screenshot of the board as it looks now — scrolled through, so a long board is captured whole. What's inside your cards is blanked out first; the header, the toolbar and each card's own title stay, and so does a card with nothing of yours in it, like a clock.",
			/** Shown once there is a picture. The one thing being asked of the
			 * author, said as the thing it is: look at it. */
			snapshotCheck:
				"Look at it before you publish. Anything you can read in it, everyone can — click it to see it full size.",
			snapshotTake: "Take the picture",
			snapshotRetake: "Take it again",
			snapshotWorking: "Taking the picture…",
			snapshotEnlarge: "Open the picture full size",
			snapshotTaken: (kb: number) =>
				`${kb} KB — this is exactly what gets published, and what everyone browsing the gallery sees.`,
			/** The gate in front of publishing. Named as a question about this
			 * picture, because that is what it is: the redaction is a rule, and
			 * the author is the only one who can tell whether it read this board
			 * right. */
			snapshotConfirm: "I've looked — nothing private is readable in it",
			snapshotConfirmDesc:
				"Click the picture to see it full size and read it. Card titles, the header and anything a card shows that isn't yours are meant to be there; a note's text, a task, a file name, an event, a number from your life is not. Publishing waits until you've said.",
			snapshotConfirmRequired:
				"Have a look at the picture first, then switch on “I've looked”.",
			/** What to do when the answer is no. Said in the same shape as the
			 * "this board becomes public" warning above, a little more firmly:
			 * not "publish anyway", because a picture that got past the blanking
			 * is a bug, and the next person it happens to won't be looking. */
			snapshotLeak:
				"If something of yours is readable in it, don't publish this board: the picture can't be taken back once people have installed it. Please tell us instead — that's a bug in the blanking, and it's worth fixing before it happens to somebody else.",
			snapshotLeakReport: "Report it on GitHub",
			snapshotFailed: "Hearth couldn't take a picture of the board.",
			snapshotRequired:
				"A gallery entry needs a picture of the board. Take one first — you can look at it before it goes.",
			snapshotUnavailable:
				"Publishing needs a picture of the board, and this build can't take one — screenshots need the desktop app. You can still save the dashboard as a file and publish it from a desktop vault.",
			snapshotNotActive:
				"Publishing needs a picture of the board, and Hearth can only photograph the board that's open. Switch to this dashboard first, then publish it.",
			theme: "Recommended with my theme",
			themeDesc: (name: string) =>
				`Say the board is meant to be seen under ${name}, the theme you're using. It's a note for whoever installs it — nothing is installed or changed on their side.`,
			themeNone:
				"You're on Obsidian's default look, so there's no theme to recommend. Switch to a community theme first if the board is built for one.",
			tags: "タグ",
			tagsDesc: "Optional, comma separated. Useful if the dashboard is going somewhere it can be browsed.",
			tagsPlaceholder: "writing, minimal, dark",

			// ---- Identity ----
			identity: "Published as",
			identityDesc:
				"Made for you from a key that stays in this vault. It's the same handle on everything " +
				"you publish, it says nothing about who you are, and because each file is signed with " +
				"that key, nobody else can publish under it. Copy the key to carry the handle to " +
				"another install.",
			identityNew:
				"You don't have one yet. It's an anonymous handle made from a key that never leaves " +
				"this vault — no account, no email, nothing about who you are.",
			identityCreate: "Create my handle",
			identityCreated: (handle: string) =>
				`You publish as ${handle}. Copy your recovery key and keep it somewhere safe — it's the only way to get this handle back.`,
			identityCopy: "Copy my recovery key",
			identityUnsaved:
				"Save your recovery key somewhere safe before you need it. It's held nowhere but this " +
				"vault, so if you lose it there's no reset and nobody to ask — the handle, and everything " +
				"you published under it, would be gone.",
			identityCopied:
				"Recovery key copied. Keep it somewhere safe — it's the only way to get this handle back.",
			identityCopyFailed: (key: string) => `Your recovery key: ${key}`,
			identityRestore: "Use a key from another install",
			identityReplaceTitle: "Replace your handle?",
			identityReplaceWarning:
				"You haven't copied your current recovery key yet, and pasting another one over it can't be undone — this vault holds the only copy. Anything you've already published under the current handle would stay published, but you could never post as it again. Copy the key first if you might want it back.",
			identityReplaceConfirm: "Replace it",
			identityRestoreLabel: "Recovery key",
			identityRestored: (name: string) => `You're now publishing as ${name}.`,
			identityRestoreFailed: "That isn't a Hearth recovery key.",

			// ---- What travels ----
			contents: "What to include",
			embedAssets: "Include the wallpaper and images",
			embedAssetsDesc:
				"Carries the board's background picture, any image icons and any explicit slideshow pictures inside the file, so it looks right in a vault that has never seen them. Makes the file bigger. Turn it off for a backup of your own vault, where the pictures are already in place.",
			referenceNote: (paths: number, feeds: number) => {
				const parts: string[] = [];
				if (paths > 0) {
					parts.push(paths === 1 ? "1 path from this vault" : `${paths} paths from this vault`);
				}
				if (feeds > 0) {
					parts.push(feeds === 1 ? "1 calendar feed URL" : `${feeds} calendar feed URLs`);
				}
				return `As it stands, this file will mention ${parts.join(" and ")}. That's what makes it work as your own backup — and what the switch above takes out for a board you're publishing.`;
			},
			stripPrivate: "Leave out my private information",
			stripPrivateDesc:
				"Removes the parts of this board that are about you rather than about the design: the note and folder paths it points at, calendar feed links, your location, and anything you typed on a text card. The board still looks exactly the same — the cards just arrive pointing at nothing, which whoever downloads it has to fill in anyway. Leave it off for a copy of your own board, which needs its paths to keep working.",

			// ---- The details disclosure ----
			detailsSummary: "See and tune exactly what travels",
			flatten: "Copy this vault's appearance settings onto the dashboard",
			flattenDesc:
				"Most of what a board looks like — the grid, spacing, card surfaces, background, header — is a vault-wide setting, and the board only stores what it overrides. This writes the resolved values onto the dashboard itself, so it looks the same in someone else's vault instead of picking up theirs. Turn it off and the board carries only its own overrides and adapts to wherever it lands.",
			/** Said on each pinned row, where the switch cannot be moved. */
			groupPinned: "Always removed when publishing.",
			stripIntro:
				"Each group below comes out of the file. What it will remove is listed under it — that is the actual list, read from this board.",
			carriedIntro:
				"Nothing is being left out, so this is everything in the file that points outside it. Turn on “Leave out my private information” above to remove the first three groups.",
			carriedNothing: "This board points at nothing outside itself.",
			// The same four names the publish summary above uses, plus the two
			// it doesn't remove. A reader comparing the two lists should be able
			// to line them up without wondering whether they mean the same thing.
			// Named as the *action*, not as the subject. "Note and folder paths"
			// beside a switch that is on reads just as easily as "include note
			// and folder paths", which is the opposite of what it does — and
			// nobody should have to infer the direction of a privacy control
			// from a heading two rows above it.
			groups: {
				paths: "Remove note and folder paths",
				private: "Remove calendar feeds, private hosts, your location and holdings",
				content: "Remove text you typed on the board",
				queries: "Remove searches and Dataview queries",
				plugins: "Remove command ids and view types",
			},
			groupDesc: {
				paths: "Everything this board points at in your vault, and the folder each embedded picture came from. The pictures themselves still travel when the wallpaper switch above is on — it's the folder they lived in that goes.",
				private: "ICS calendar links (anyone holding one can read that calendar), an internal Jira host, the place a weather card is set to, and the units and costs on a portfolio.",
				content: "A text card's body and a calculator's last input — whatever you happened to jot on your own dashboard.",
				queries: "Off by default: a board without its queries stops doing anything. Worth turning on if a query names a private folder.",
				plugins: "Off by default: these name plugins, not you. Removing them leaves the buttons that ran them doing nothing.",
			},
			groupEmpty: "Nothing on this board.",
			stripTotal: (n: number) =>
				n === 0
					? "Nothing would be removed from this board."
					: n === 1
						? "1 value will be removed."
						: `${n} values will be removed.`,
			stripResidual: (n: number) =>
				`Exported, but ${n} value${n === 1 ? "" : "s"} still look like vault paths. Worth opening the file before you share it.`,

			signFailed:
				"Exported, but it couldn't be signed, so it will import without an author. Your recovery key may be damaged — try pasting it in again.",
			exportButton: "エクスポート",
			assetsSkipped: (paths: string) =>
				`Exported, but these pictures were left out (too large, or no longer in the vault): ${paths}`,
		},
		importModal: {
			title: "インポート",
			kinds: {
				dashboard: "One dashboard",
				layout: "A dashboard layout",
				settings: "A full settings backup",
			},
			by: (author: string) => `by ${author}`,
			signatureInvalid:
				"This file claims an author, but its signature doesn't check out — it was either edited " +
				"after it was signed, or somebody put another maker's handle on it. It's shown without " +
				"an author. Everything else about the import is unaffected.",
			madeWith: (version: string) => `Hearth ${version}`,
			cardCount: (n: number) => (n === 1 ? "1 kind of card" : `${n} kinds of card`),
			assetCount: (n: number) =>
				n === 1 ? "Brings 1 picture with it" : `Brings ${n} pictures with it`,
			pathCount: (n: number) =>
				n === 1 ? "Points at 1 path in a vault" : `Points at ${n} paths in a vault`,
			needsPlugins: (plugins: string) => `Wants these plugins: ${plugins}`,
			mode: "How to import it",
			modeDesc: "Adding leaves every one of your own settings alone.",
			modeAdd: "Add as a new dashboard",
			modeAddBoards: "Add its dashboards to mine",
			modeReplaceBoard: (name: string) => `Update “${name}” in place`,
			modeReplaceAll: "Replace all my settings",
			replaceAllWarning:
				"This replaces your dashboards and every Hearth setting with the ones in this file. It can't be undone.",
			heads: "Worth knowing",
			missingPlugins: (plugins: string) =>
				`Not installed or not enabled here: ${plugins}. Those cards will be empty until they are.`,
			missingPaths: (n: number, sample: string) =>
				`${n} note${n === 1 ? "" : "s"} or folder${n === 1 ? "" : "s"} this board points at aren't in your vault (${sample}${n > 3 ? ", …" : ""}).`,
			remoteContent: (n: number) =>
				n === 1
					? "It loads 1 thing from the internet when you open it."
					: `It loads ${n} things from the internet when you open it.`,
			missingFine:
				"None of this stops the import — the cards come through and you can point them at your own notes.",
			importButton: "インポート",
			addedOne: (name: string) => `Added “${name}”.`,
			addedMany: (n: number) => `Added ${n} dashboards.`,
			replacedOne: (name: string) => `Updated “${name}”.`,
			restored: "Settings restored.",
			assetsWritten: (n: number) =>
				n === 1 ? "1 picture saved to your vault." : `${n} pictures saved to your vault.`,
			warnMissingPaths: (n: number) =>
				`${n} referenced path${n === 1 ? "" : "s"} not found here.`,
			warnMissingPlugins: (n: number) =>
				`${n} plugin${n === 1 ? " it wants isn't" : "s it wants aren't"} enabled.`,
			warnTaskFields:
				"Its task cards use custom fields — turn on task field customization in Settings → Integrations to see them.",
			warnUnknownCards: "Some cards need a newer Hearth and were left out.",
			warnAssets: "Some of its pictures were missing from the file.",
		},
	},

	// ---- Dashboard gallery ---------------------------------------------
	gallery: {
		/** The closed list in `src/gallery/categories.ts`. Ids are stored, so a
		 * name may be reworded freely but an id may never be. */
		categories: {
			productivity: "Getting things done",
			planning: "計画とカレンダー",
			study: "Study & research",
			writing: "Writing & journaling",
			work: "Work & projects",
			personal: "Personal & home",
			minimal: "ミニマル",
			dense: "Information-dense",
			other: "Everything else",
		},
		sorts: {
			trending: "Trending",
			top: "Top rated",
			new: "Newest",
			downloads: "Most installed",
		},
		browse: {
			title: "Dashboard gallery",
			openLabel: "Gallery",
			openAria: "Browse the dashboard gallery",
			searchPlaceholder: "Search dashboards…",
			all: "All dashboards",
			mine: "Published by me",
			scopeLabel: "Category",
			sortLabel: "Sort by",
			refresh: "更新",
			publish: "Publish a dashboard",
			loading: "読み込み中…",
			empty: "Nothing here yet.",
			emptySearch: (query: string) => `Nothing matches “${query}”.`,
			emptyMine:
				"You haven't published anything yet. Publish a board and it shows up here.",
			results: (shown: number, total: number) =>
				total > shown ? `${shown} of ${total}` : `${shown} dashboard${shown === 1 ? "" : "s"}`,
			more: "Show more",
			byAuthor: (handle: string) => `by ${handle}`,
			anonymous: "unattributed",
			downloads: (n: number) => `${n} install${n === 1 ? "" : "s"}`,
			score: (n: number) => `${n > 0 ? "+" : ""}${n}`,
			cardCount: (n: number) => `${n} card${n === 1 ? "" : "s"}`,
			pluginBoard: "Hosts a plugin view",
			noPicture: "No picture",
			needsIdentity:
				"You can browse and install without one, but voting and publishing need a handle. Hearth makes you an anonymous one from a key that never leaves this vault.",
			needsIdentityVote:
				"Voting needs a handle. Hearth will make you an anonymous one from a key that never leaves this vault — no account, and nothing about who you are. Make one now?",
		},
		detail: {
			install: "Install",
			installing: "Downloading…",
			installAria: (name: string) => `${name} をインストール`,
			enlarge: "Open the picture full size",
			profile: (handle: string) => `See everything by ${handle}`,
			upvoteAria: "Upvote",
			downvoteAria: "Downvote",
			published: (when: string) => `Published ${when}`,
			updated: (when: string) => `Updated ${when}`,
			version: (v: string) => `Author's version ${v}`,
			theme: (name: string) => `Recommended with the ${name} theme`,
			madeWith: (v: string) => `Made with Hearth ${v}`,
			contents: "What's on this board",
			requires: "What it needs",
			requiresPlugins: "Plugins",
			requiresViews: "Hosted views",
			requiresSettings: "Settings",
			nothingRequired: "Nothing beyond Hearth itself.",
			size: (kb: number) => `${kb} KB`,
			remote: (n: number) =>
				n === 1
					? "One thing on this board is loaded from the internet."
					: `${n} things on this board are loaded from the internet.`,
			noRemote: "Nothing on this board is loaded from the internet.",
			unverified:
				"This board arrived without a checkable signature, so who made it can't be established.",
			tags: "タグ",
		},
		profile: {
			title: (handle: string) => handle,
			subtitle:
				"An anonymous handle, derived from a signing key. It says nothing about who somebody is — only that the same hand made all of this.",
			karma: "Karma",
			karmaHint: "Every upvote across everything they've published, minus every downvote.",
			totalDownloads: "Installs",
			published: (n: number) => `${n} dashboard${n === 1 ? "" : "s"}`,
			firstSeen: (when: string) => `First published ${when}`,
			empty: "Nothing published under this handle.",
		},
		comments: {
			heading: (n: number) => (n === 1 ? "1 comment" : `${n} comments`),
			headingEmpty: "Comments",
			none: "Nothing yet. Say the first thing.",
			placeholder: "Ask something, or say how it worked for you…",
			post: "Post",
			remove: "Remove this comment",
		},
		publish: {
			title: "Publish to the gallery",
			intro:
				"Puts this dashboard in the gallery, where anyone using this Hearth gallery can find and install it.",
			category: "Category",
			categoryDesc: "What this board is for. It's how people find it.",
			button: "Publish",
			publishing: "Publishing…",
			/** Said before the upload, not after: a published board is copied by
			 * strangers, and neither an unpublish nor an edit reaches the copies. */
			warning:
				"This board becomes public: anyone using this gallery can find and install it. You can withdraw it at any time, though people who already installed it keep their copy.",
			needsName: "Give the dashboard a name before publishing it.",
			residual: (n: number) =>
				`Held back: ${n} value${n === 1 ? "" : "s"} still look like paths from your vault after the strip. Check the details section before publishing.`,
			done: (name: string) => `Published “${name}” to the gallery.`,
			/** The gallery took it but is holding it back — its own check saw
			 * something that still looks like a path from your vault. */
			doneHeld: (name: string) =>
				`The gallery took “${name}” but is holding it for review — something in it still looks like a path from your vault. It won't be listed until somebody there has looked.`,
			doneUpdate: (name: string) => `Updated “${name}” in the gallery.`,
			/** Beside the remove button on your own entry: publish the board
			 * again, over this listing rather than beside it. */
			update: "Update",
			/** While it is reading the entry to work out which board it is. */
			updateChecking: "Checking…",
			updateDesc: "Publish this board again, over this listing.",
			updateMissing:
				"This vault hasn't got the board this was published from — it was deleted, or it lives in another vault. Publishing from here would make a second listing, so there's nothing to update.",
			/** Nothing has said which board this is yet — an entry published
			 * before Hearth kept the note, or to a gallery too old to be asked.
			 * The button still works: pressing it reads the entry to find out. */
			updateUnknown:
				"Hearth doesn't know yet which of your boards this entry is. Press Update and it will read the entry to find out.",
			unpublish: "Remove from the gallery",
			unpublishConfirm: (name: string) =>
				`Remove “${name}” from the gallery? People who already installed it keep their copy; nobody new can find it.`,
			unpublished: "Removed from the gallery.",
		},
		settings: {
			heading: "Dashboard gallery",
			host: "Gallery address",
			hostDesc:
				"The gallery Hearth browses and publishes to. Nothing is fetched until you open it and nothing is sent until you publish. Clear this field to turn the gallery off entirely — it stays off. https only (or http on localhost, for a gallery you run yourself).",
			hostPlaceholder: "https://gallery.example.com",
			hostInvalid: "That isn't an address Hearth will talk to. Use https, or http on localhost.",
			hostCleared: "Gallery turned off.",
			hostSet: (host: string) => `Gallery set to ${host}.`,
			browse: "Browse the gallery",
			browseDesc: "Dashboards other people have published, and the ones you've published yourself.",
			browseButton: "Open gallery",
		},
		errors: {
			noHost:
				"No gallery is set up. Put a gallery address in Hearth's settings, under Dashboard gallery.",
			externalCallsOff:
				"The gallery is a server on the internet, and this vault has \u201cDisable external calls\u201d turned on. Turn that off to browse or publish.",
			offline: "Couldn't reach the gallery. It may be down, or this device may be offline.",
			badResponse: "That address answered, but not like a Hearth gallery.",
			unauthorized: "The gallery didn't accept this vault's identity.",
			forbidden: "The gallery wouldn't let this vault's identity do that.",
			rateLimited: "The gallery is asking you to slow down. Try again in a few minutes.",
			tooLarge: "That dashboard is too large for this gallery. Turn off the wallpaper, or shrink it.",
			rejected: (why: string) => `The gallery refused it: ${why}`,
			notFound: "The gallery doesn't have that.",
			server: "The gallery had a problem with that request.",
			unsigned:
				"Hearth couldn't sign the file, so it wasn't published — an unsigned board has no provable author.",
		},
	},

	// ---- Layout import errors ------------------------------------------
	layout: {
		invalidJson: "有効なJSONではありません。",
		notAnObject: "レイアウトはJSONオブジェクトである必要があります。",
		noValidDashboards: "レイアウトに有効なダッシュボードがありません。",
		noValidCards: "レイアウトに有効なカードがありません。",
		notAHearthLayout:
			'Not a Hearth layout — no "dashboards" or "cards" array found.',
		notHearthSettings:
			'Not a Hearth settings backup — no "hearthSettings" marker or layout found.',
	},

	// ---- A vault item's menu (src/filemenu.ts) ----------------------------
	// ---- Cards with views (#385, src/cardviews.ts) -------------------------
	views: {
		switcherAria: "ビュー",
		switchTo: (label: string) => `Switch to ${label}`,
		chooseView: "Choose a view",
		nextViewAria: (label: string) => `Show the next view (${label})`,
		merged: "Merged. The card's settings, under Views, can move it back out.",
		tuiHelp: "Next or previous view of a card with views",
		editor: {
			tab: "ビュー",
			heading: "ビュー",
			headingDesc:
				"A card can hold several views, each a card of any type, and switch between them. Each view keeps its own content; the size, colours and surface are the card's.",
			kindShown: (kind: string) => `${kind} · on show`,
			edit: "Edit this view's content",
			show: "Show this view on the card",
			moveUp: "上へ移動",
			moveDown: "下へ移動",
			detach: "Move out as a card of its own",
			detached: "Moved out onto the board as a card of its own.",
			remove: "Delete this view",
			removeTitle: "Delete this view?",
			removeMessage: (label: string) => `“${label}” and its content will be deleted from this card.`,
			removeConfirm: "削除",
			add: "Add a view",
			addDesc: "A new card of any type, as the next view of this one.",
			addNew: "New view…",
			merge: "Merge a card into this one",
			mergeDesc:
				"A card already on this board becomes the next view of this one, keeping its content. Holding a card over another while arranging and letting go does the same.",
			mergeButton: "Merge",
			withViews: (name: string, count: number) => `${name}, ${count} views`,
			split: "Split into separate cards",
			splitDesc: "Every view goes back on the board as a card of its own.",
			splitButton: "Split",
			splitTitle: "Split this card?",
			splitMessage: (count: number) => `Its ${count} views become ${count} separate cards on the board.`,
			splitConfirm: "Split",
			editing: "Editing view",
			editingDesc: "Which view the settings below change.",
			label: "Label in the switcher",
			labelDesc: "Left empty, the switcher names the view after its content or its type.",
			icon: "Icon in the switcher",
			iconDesc: "A Lucide icon name. Left empty, the view's type decides.",
			switcher: "Switcher",
			placement: "Position",
			placementDesc:
				"Where the switcher sits. Automatic puts it in the header of a titled card and in the top-right corner of an untitled one.",
			placements: {
				auto: "Automatic",
				header: "In the header",
				"top-left": "Top left corner",
				"top-right": "Top right corner",
				"bottom-left": "Bottom left corner",
				"bottom-right": "Bottom right corner",
				hidden: "非表示",
			},
			hiddenNote: "No switcher is drawn. Views change by swiping, by rotation, or from the card's settings.",
			style: "スタイル",
			styleDesc: "How the choices are drawn. A drop-down suits many views on a narrow card.",
			styles: {
				tabs: "Tabs",
				dropdown: "Drop-down",
				dots: "Dots",
				icons: "Icons",
			},
			labelStyle: "Tabs show",
			labelStyleDesc: "What each tab carries.",
			labels: {
				label: "ラベル",
				icon: "アイコン",
				both: "Icon and label",
			},
			reveal: "Show the switcher",
			revealDesc: "A switcher in a corner can stay out of the way until the pointer is over the card.",
			reveals: {
				always: "Always",
				hover: "On hover",
			},
			rotate: "Rotate every (seconds)",
			rotateDesc:
				"Move to the next view on a timer, pausing while the card is pointed at or being typed into. Empty is off; at least 3 seconds.",
			rotateOff: "オフ",
			swipe: "Swipe to switch",
			swipeDesc: "On a touch screen, a sideways swipe across the card moves to the next or previous view.",
			remember: "Remember the view on show",
			rememberDesc:
				"Start on the last view shown, after a restart too. Every switch is then saved, which a synced vault receives as a change.",
			narrow: "On a narrow board",
			narrowDesc: "Keep the switcher, or show every view as a card of its own, one under another.",
			narrows: {
				switcher: "Keep the switcher",
				split: "One card per view",
			},
		},
	},

	fileMenu: {
		newNote: "新規ノート",
		newFolder: "新規フォルダ",
		rename: "名前を変更…",
		makeCopy: "複製",
		delete: "削除",
		untitled: "無題",
		folderName: "フォルダ名",
		newName: "新しい名前",
		exists: (name: string) => `「${name}」は既に存在します。`,
		invalidName: "A name can't contain / \\ or :.",
	},

	// ---- Terminal mode (src/tui/) -----------------------------------------
	tui: {
		boardLabel: "Dashboard, terminal mode",
		cardMenu: "カードメニュー",
		removeCard: "カードを削除",
		resize: "ドラッグしてサイズ変更",
		moveUp: "上へ移動",
		moveDown: "下へ移動",
		moveBoardLeft: "Move board left",
		moveBoardRight: "Move board right",
		moreBoards: (n: number) => (n === 1 ? "1 more board — list every board" : `${n} more boards — list every board`),
		emptyBoard: "このダッシュボードは空です。",
		emptyBoardHint: "Press F7 or n to add a card.",
		moved: (title: string) => `Moved ${title}`,
		scroll: (first: number, total: number) => `${first}/${total}`,
		arrangeFoot: "arrows move · shift+arrows resize · x removes",
		arrangeHint: "Drag a frame to move it, its corner to resize it.",
		arranging: "配置変更",
		arrange: "配置変更",
		doneArranging: "完了",
		arrangeOn: "Arranging. Arrows move the focused card; F2 finishes.",
		arrangeOff: "レイアウトを保存しました。",
		menuDetail: "拡大ビューを開く",
		menuZoom: "拡大",
		menuRefresh: "更新",
		menuSettings: "カード設定",
		menuPin: "すべてのダッシュボードに固定",
		menuUnpin: "すべてのダッシュボードから固定解除",
		menuDuplicate: "複製",
		menuRemove: "カードを削除",
		searchLabel: "Search:",
		restingHint: "Tab moves between cards · ↑↓ inside · Enter opens · m menu · F1 help",
		cardCount: (n: number) => (n === 1 ? "1 card" : `${n} cards`),
		refreshed: (n: number) => (n === 1 ? "Refreshed 1 card." : `Refreshed ${n} cards.`),
		noSearch: "The search section is hidden on this board.",
		noFilter: "The focused card has no filter.",
		noSort: "The focused card has nothing to sort.",
		schemeSet: (name: string) => `Colour scheme: ${name}`,
		schemes: {
			theme: "Obsidian theme",
			htop: "Htop",
			hearth: "Hearth",
			amber: "Amber",
			paper: "Paper",
		},
		quitTitle: "ターミナルモードを終了しますか？",
		quitMessage:
			"Hearth goes back to its graphical design. Terminal mode can be switched on again in Settings → Hearth → Appearance.",
		quitConfirm: "ターミナルモードを終了",
		fn: {
			help: "ヘルプ",
			arrange: "配置変更",
			search: "検索",
			filter: "フィルター",
			refresh: "更新",
			sort: "並べ替え",
			add: "追加",
			board: "ダッシュボード",
			scheme: "配色",
			quit: "終了",
		},
		open: "開く",
		openNewTab: "新規タブで開く",
		openSplit: "右側に開く",
		cards: {
			filesFoot: "enter opens · right-click for the file menu",
			launchFoot: "arrows pick · enter runs",
			statsEmpty: "No statistics are selected. Pick some in the card's settings.",
			heatTotal: (total: string, weeks: number) => `${total} in ${weeks} weeks`,
			heatFoot: "arrows move the day · enter opens its daily note",
			heatFootNoDaily: "arrows move the day",
			calcFoot: "type a sum · enter selects it",
			loading: "読み込み中…",
			tick: "Tick",
			untick: "Untick",
			noteFoot: "space ticks · enter follows a link · o opens the note",
			noteFootEdit: "i edits · space ticks · enter follows a link · o opens the note",
			sectionEmpty: "This section has nothing under it yet.",
			editing: "Editing",
			editingFoot: "esc or ctrl+enter to finish · saved as you type",
			edit: "Edit",
			notFound: (path: string) => `Not found: ${path}`,
			due: "DUE",
			task: "TASK",
			tasksFoot: "space ticks · enter opens · f filter · s sort · b board · m matrix · + add",
			tasksOpen: (n: number) => (n === 1 ? "1 open" : `${n} open`),
			tasksNoAdd: "This card's source has no quick add. Add a checkbox to a note instead.",
			tasksAddTo: (column: string) => `New card in ${column}`,
			columnLeft: "Move column left",
			columnRight: "Move column right",
			boardNoColumns: "Every column is hidden. Show them again in the card's settings.",
			boardFoot: "arrows move · shift+arrows move the card · space ticks · f filter · b list · m matrix",
			boardHint: (cards: number, columns: number) => `${cards} in ${columns}`,
			showList: "Show as a list",
			showBoard: "Show as a board",
			matrixFoot: "arrows move · shift+arrows move the task to a quadrant · space ticks · enter opens · m list",
			matrixMore: (n: number) => `+ ${n} more`,
			showMatrix: "Show as a matrix",
			calNothing: "Nothing planned. Enter opens the daily note.",
			calNothingNoNotes: "Nothing planned.",
			calEvents: (n: number) => (n === 1 ? "1 event" : `${n} events`),
			calFoot: "arrows move the day · pgup/pgdn month · enter opens · home today",
			agendaFoot: "arrows pick · enter opens",
			schedFoot: "[ ] or pgup/pgdn step · v view · arrows move the day · enter opens · home today",
			allDayShort: "all",
			weatherFoot: "arrows pick a day · enter shows it hour by hour",
			weatherCardFoot: "enter opens the full forecast",
			tensionFoot: "enter opens the index on Kagi News",
			mkName: "NAME",
			mkSymbol: "SYMBOL",
			mkPrice: "PRICE",
			mkChange: "CHANGE",
			mkOpen: "Open large",
			mkListFoot: "enter opens · [ ] range · r refresh",
			mkSingleFoot: "enter opens · ←/→ instrument · [ ] range · r refresh",
			mkDetailFoot: "[ ] range · r refresh · backspace back",
			mkLookupFoot: "[ ] range · enter picks",
			mkResultsFoot: "enter shows it · space adds it to the card",
			gitFoot: "enter opens · space stages · del discards · r re-reads",
			rssOpen: "ブラウザで開く",
			copyLink: "Copy link",
			rssFoot: "enter opens · u read/unread · A all read · f unread only · r refresh",
			rssFootTabs: "enter opens · ←/→ source · u read/unread · A all read · f unread only · r refresh",
			jiraKey: "KEY",
			jiraType: "TYPE",
			jiraPriority: "PRIORITY",
			jiraSummary: "SUMMARY",
			jiraStatus: "STATUS",
			jiraClear: "クリア",
			jiraFoot: "enter opens the issue · arrows reach the filters · r refresh",
			opFlags: "^ pinned · ~ repeats · * timer running · # blocked",
			opReload: "Read again",
			opListFoot: "enter opens · + adds · r reads again",
			opReadFoot: "enter opens · r reads again",
			opAgendaFoot: "enter opens · r reads again",
			opBoardFoot: "arrows move · shift+←/→ moves the task · + adds · r reads again",
			folderFoot: "enter opens · space folds a folder · o browses",
			bookmarksFoot: "enter opens · space folds a group",
			dvNoResults: "No results",
			dvError: "Dataview couldn't run this query",
			petFoot: "enter or space pets it",
		},
		settings: {
			name: "ターミナル",
			experimental: "Experimental",
			desc: "The whole of Hearth as text: a character grid, box-drawn cards and keys for everything, the way a terminal tool looks. Light enough for any machine.",
			heading: "Terminal mode",
			headingDesc: "How the text interface looks. Every board is drawn in it while it's on.",
			scheme: "Colour scheme",
			schemeDesc: "Obsidian theme takes every colour from your theme; the others are fixed palettes.",
			fontSize: "Font size",
			fontSizeDesc: "The size of the terminal's text, in pixels. Every card keeps its place on the grid.",
			overrides: "What terminal mode overrides",
			overridesDesc:
				"The wallpaper, frosted glass, card surfaces and animations are not drawn, and the Classic or Expressive choice of each board and card is set aside until terminal mode is switched off. Cards that are pictures or another plugin's view are shown as they are, inside a terminal frame. Settings that would change nothing meanwhile — a card's Style tab, the wallpaper, card surfaces, the header's icon and sizes — are hidden, unless a plugin board, which terminal mode leaves as it is, still uses them.",
		},
		helpTitle: "Keys",
		help: {
			nextCard: "Next or previous card",
			moveSelection: "Move through the focused card",
			moveSideways: "Move inside the card, or to the card beside it",
			open: "Open the selected item",
			toggle: "Tick a task, fold a folder, move a board card",
			menu: "Card menu (also a right-click, or the ≡ on the frame)",
			zoom: "Zoom the card to full size",
			detail: "Open the card's larger view",
			settings: "カード設定",
			escape: "Leave a field, or drop the focus",
			search: "保管庫内を検索",
			boards: "Switch board",
			stepBoards: "Previous or next board",
			arrange: "Arrange the board",
			add: "カードを追加",
			filter: "Filter the focused card",
			sort: "Sort the focused card",
			refresh: "Refresh every card",
			board: "Board settings",
			scheme: "Next colour scheme",
			help: "This list",
			quit: "ターミナルモードを終了",
			arrangeNote:
				"While arranging, the arrows move the focused card and Shift+arrows resize it; a frame can also be dragged, and resized by its corner.",
		},
	},
};
