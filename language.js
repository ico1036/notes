/* Labels are bundled locally. The English documents also work without scripts. */
window.LabLang=(()=>{
 const keys=['en','ko','ja','zh']
 const words={
 "home": [
  "JW Lab · Home",
  "JW Lab · 홈",
  "JW Lab · ホーム",
  "JW Lab · 首页"
 ],
 "homeTitle": [
  "JW Lab · Research",
  "JW Lab · 리서치",
  "JW Lab · リサーチ",
  "JW Lab · 研究"
 ],
 "rsiTitle": [
  "RSI · Recursive Self‑Improvement",
  "RSI · 재귀적 자기 개선",
  "RSI · 再帰的自己改善",
  "RSI · 递归式自我改进"
 ],
 "langAvail": [
  "This note is available in English and Korean.",
  "이 글은 영어와 한국어로만 제공됩니다.",
  "このノートは英語と韓国語でのみ読めます。",
  "这篇笔记仅提供英文和韩文版本。"
 ],
 "langNo": [
  "not translated",
  "번역 없음",
  "翻訳なし",
  "未翻译"
 ],
 "scrollHint": [
  "Swipe to see the whole figure →",
  "밀어서 전체 보기 →",
  "スワイプで全体を見る →",
  "滑动查看完整内容 →"
 ],
 "homeDesc": [
  "JW Lab research notes on frontier AI papers, alongside quant research, offline AI search and creative technology.",
  "JW Lab의 최전선 AI 논문 리서치 노트와 퀀트 연구, 오프라인 AI 검색, 크리에이티브 테크놀로지를 소개합니다.",
  "JW Labの最前線AI論文の研究ノートと、クオンツ研究、オフラインAI検索、クリエイティブテクノロジーを紹介します。",
  "介绍 JW Lab 的前沿 AI 论文研究笔记，以及量化研究、离线 AI 搜索和创意技术。"
 ],
 "work": [
  "What we do",
  "우리가 하는 일",
  "取り組み",
  "我们的工作"
 ],
 "nav": [
  "Explore",
  "둘러보기",
  "サイト内の移動",
  "导航"
 ],
 "notes": [
  "Notes",
  "연구 노트",
  "ノート",
  "笔记"
 ],
 "about": [
  "Founder",
  "창업자",
  "創業者",
  "创始人"
 ],
 "back": [
  "Home",
  "홈으로",
  "ホーム",
  "首页"
 ],
 "related": [
  "Related notes",
  "함께 읽을 글",
  "関連ノート",
  "延伸阅读"
 ],
 "language": [
  "Language",
  "언어 선택",
  "言語を選択",
  "选择语言"
 ],
 "motto": [
  "What changes on the <i>next attempt?</i>",
  "다음 시도에서는 <i>무엇이 달라질까?</i>",
  "次の試みで、<i>何が変わるのか。</i>",
  "下一次尝试，<i>会有什么不同？</i>"
 ],
 "play": [
  "Play Holdout III",
  "Holdout III 재생",
  "Holdout III を再生",
  "播放 Holdout III"
 ],
 "pause": [
  "Pause Holdout III",
  "Holdout III 일시정지",
  "Holdout III を一時停止",
  "暂停 Holdout III"
 ],
 "resume": [
  "Resume Holdout III",
  "Holdout III 이어 듣기",
  "Holdout III を再開",
  "继续播放 Holdout III"
 ],
 "replay": [
  "Replay Holdout III",
  "Holdout III 다시 듣기",
  "Holdout III をもう一度再生",
  "重新播放 Holdout III"
 ],
 "seek": [
  "Holdout III playback position",
  "Holdout III 재생 위치",
  "Holdout III の再生位置",
  "Holdout III 播放进度"
 ],
 "loading": [
  "Loading…",
  "불러오는 중…",
  "読み込み中…",
  "正在加载…"
 ],
 "error": [
  "Couldn’t load the track. Tap play to try again.",
  "음악을 불러오지 못했어요. 재생 버튼을 다시 눌러 주세요.",
  "曲を読み込めませんでした。もう一度再生を押してください。",
  "音乐加载失败，请再次点按播放。"
 ],
 "motionOff": [
  "Pause motion",
  "화면 움직임 멈추기",
  "動きを止める",
  "暂停动画"
 ],
 "motionOn": [
  "Resume motion",
  "화면 움직임 다시 시작",
  "動きを再開",
  "继续动画"
 ],
 "full": [
  "Immersive view",
  "화면 가득 보기",
  "全画面で見る",
  "沉浸模式"
 ],
 "exit": [
  "Exit immersive view",
  "전체 화면 닫기",
  "全画面を終了",
  "退出沉浸模式"
 ],
 "quant": [
  "Quant Research",
  "퀀트 연구",
  "クオンツ研究",
  "量化研究"
 ],
 "quantSub": [
  "Adapt to shifting markets",
  "시장 변화에 맞춰 탐색 방식을 바꿉니다",
  "市場の変化に合わせて探索を変える",
  "随市场变化调整探索方式"
 ],
 "decision": [
  "Offline AI Search",
  "오프라인 AI 검색",
  "オフラインAI検索",
  "离线 AI 搜索"
 ],
 "decisionSub": [
  "Find notes with fewer tokens",
  "적은 토큰으로 필요한 기록을 찾습니다",
  "少ないトークンで必要な記録を探す",
  "用更少的词元找回所需记录"
 ],
 "engine": [
  "AI research engine",
  "AI 리서치 엔진",
  "AIリサーチエンジン",
  "AI 研究引擎"
 ],
 "qHead": [
  "When markets change, where do we look next?",
  "시장이 바뀌면 다음엔 어디를 살펴볼까?",
  "市場が変わったら、次はどこを探るか。",
  "市场变了，下一步往哪里探索？"
 ],
 "qLead": [
  "A strategy can fit the past long after it stops working. Our research engine borrows an idea from slime mould. Agents follow promising trails, let old clues fade and try new routes. We test their ideas on market data kept out of the search.",
  "이미 통하지 않는 전략도 과거 데이터에는 잘 맞을 수 있습니다. 점균의 탐색 방식에서 착안한 연구 엔진은 유망한 경로를 따라가되 오래된 단서의 비중을 낮춰 새 길을 열어 둡니다. 이렇게 찾은 가설은 탐색에 쓰지 않은 시장 데이터로 검증합니다.",
  "すでに通用しない戦略でも、過去のデータにはよく当てはまることがあります。粘菌の動きに学んだ研究エンジンは、有望な経路をたどりつつ、古い手掛かりの重みを下げて別の道も探ります。仮説の検証には探索に使わなかった市場データを使います。",
  "已经失效的策略也可能很好地拟合历史数据。受黏菌探索方式的启发，我们的研究引擎沿着有潜力的路径前进，同时降低旧线索的权重，为新路径留出空间。最后用探索阶段未接触的市场数据检验假设。"
 ],
 "qCaption": [
  "Each backtest gives the agents a question to pursue next.",
  "백테스트 결과를 바탕으로 AI가 다음 가설을 고릅니다.",
  "検証結果をもとに、AIが次に試す仮説を選びます。",
  "每次回测的结果，都会影响 AI 下一步选择的假设。"
 ],
 "qHow": [
  "How does the engine choose the next idea?",
  "다음에 시험할 가설은 어떻게 고를까?",
  "次に試す仮説はどう選ぶ？",
  "如何挑选下一个假设？"
 ],
 "qMethod": [
  "Agents share a record of what worked and what failed. A promising idea gets more attention for a while. If later tests stop supporting it, its influence fades. That leaves room to try something else.",
  "AI 에이전트들은 성공과 실패를 함께 기록합니다. 유망한 아이디어부터 살펴보되 후속 실험에서 같은 결과가 나오지 않으면 비중을 줄입니다. 그만큼 다른 가능성을 시험할 여지가 생깁니다.",
  "エージェントは成功も失敗も共有します。手応えのあった仮説を優先し、その後の検証で裏付けが取れなければ少しずつ優先度を下げます。そこで別の仮説を試す余地が生まれます。",
  "各个智能体共享成功和失败的记录。一个想法初见成效时，会得到更多关注。如果后续实验无法复现，优先级就会逐渐降低，给其他尝试留出空间。"
 ],
 "engineLink": [
  "See how the agents explore",
  "에이전트의 탐색 과정 보기",
  "探索の仕組みを見る",
  "查看智能体如何探索"
 ],
 "qChecks": [
  "Could the backtest see the future?",
  "미래 정보가 섞이지 않았을까?",
  "未来の情報が紛れ込んでいないか？",
  "回测有没有偷看未来？"
 ],
 "qCheckText": [
  "We cut the last 60 trading days from the data and run the same code again. If the strategy now picks different stocks on an earlier date, we have to find out why before trusting the result.",
  "마지막 60거래일을 잘라 내고 같은 코드를 다시 돌립니다. 앞선 날짜에 고른 종목이 달라진다면 결과를 믿기 전에 원인부터 찾습니다.",
  "末尾の60取引日を取り除き、同じコードをもう一度走らせます。それ以前の日付で選んだ銘柄が変わるなら、まず原因を突き止めます。",
  "我们删去最后 60 个交易日，再运行相同的代码。如果更早日期的选股结果变了，就得先弄清原因。"
 ],
 "qLog": [
  "Did a record of failures help?",
  "실패 기록이 다음 선택에 도움이 됐을까?",
  "失敗の記録は役に立ったか？",
  "记下失败的尝试有用吗？"
 ],
 "qEvidence": [
  "We gave the same model 40 candidate strategies and asked it to pick 10. With a research plan and a log of rejected ideas, it picked an average of <strong>2.4 more strategies that passed</strong> than it did with no documents. The experiment measured how well the model chose strategies. It didn’t measure investment returns.",
  "같은 모델에 후보 전략 40개를 주고 10개를 고르게 했습니다. 실험 계획서와 탈락 기록을 함께 읽었을 때, 자료 없이 골랐을 때보다 기준을 통과한 전략이 <strong>평균 2.4개</strong> 더 많았습니다. 이 실험에서 잰 건 전략을 고르는 능력입니다. 수익률은 따로 측정하지 않았습니다.",
  "同じモデルに候補の戦略を40件渡し、10件を選ばせました。研究計画と過去の却下記録を読ませると、資料なしのときに比べ、基準を通過した戦略が<strong>平均2.4件</strong>増えました。ここで測ったのは選択の精度です。収益率は評価していません。",
  "让同一个模型从 40 个候选策略中选出 10 个。读过研究计划和淘汰记录后，入选策略中通过检验的数量比没有资料时<strong>平均多了 2.4 个</strong>。实验衡量的是筛选能力，未评估收益率。"
 ],
 "qLimit": [
  "In one setting the average rose from 5.5 to 7.3, in the other from 3.6 to 6.9. The combined result comes from a paired sign-flip test across nine dates (p = 0.004). That’s a small sample. We reported three comparisons without adjusting for multiple tests.",
  "두 환경에서 평균 통과 개수는 각각 5.5개에서 7.3개로, 3.6개에서 6.9개로 늘었습니다. 전체 효과는 9개 시점의 짝지은 차이에 부호 반전 검정을 적용해 계산했습니다(p = 0.004). 표본이 작고 세 번의 비교에 대한 다중검정 보정은 하지 않았습니다.",
  "平均通過数は一方で5.5件から7.3件に、もう一方で3.6件から6.9件に増えました。全体の効果は9時点の対応のある差に対する符号反転検定で評価しました（p = 0.004）。標本は小さく、3つの比較について多重性の補正はしていません。",
  "两种环境中的平均通过数分别从 5.5 增至 7.3、从 3.6 增至 6.9。对 9 个时间点的配对差值做符号翻转检验，得到总体结果（p = 0.004）。样本较小，三次比较未作多重检验校正。"
 ],
 "experiment": [
  "Read the experiment",
  "실험 과정과 한계 읽기",
  "実験の詳細と限界を読む",
  "查看实验过程与局限"
 ],
 "idea": [
  "Idea",
  "가설",
  "仮説",
  "假设"
 ],
 "test": [
  "Backtest",
  "백테스트",
  "検証",
  "回测"
 ],
 "review": [
  "Review",
  "검토",
  "考察",
  "复核"
 ],
 "revise": [
  "Revise the hypothesis",
  "가설 수정",
  "仮説の見直し",
  "修正假设"
 ],
 "aHead": [
  "When should an agent move on?",
  "언제 다른 가설로 넘어갈까?",
  "いつ別の仮説に移るか？",
  "何时该换个方向？"
 ],
 "aLead": [
  "Yesterday’s best idea can keep winning backtests long after the market has changed. We want an agent to remember a good lead without spending the rest of its time on small variations of it.",
  "시장은 달라졌는데도 과거 데이터에선 어제의 전략이 계속 이길 수 있습니다. 에이전트가 좋은 단서는 기억하되 같은 전략의 숫자만 바꿔 가며 실험하지 않도록 하는 게 목표입니다.",
  "市場が変わっても、過去のデータでは昨日の戦略が勝ち続けることがあります。有望な手掛かりは覚えておきたい。けれど、同じ戦略の数字ばかり変えて試すのは避けたい。そこが設計の出発点です。",
  "市场已经变了，昨天的策略却可能在历史数据上一再胜出。我们希望智能体能记住有价值的线索，又不至于把时间都花在微调同一个策略上。"
 ],
 "aChart": [
  "How a trail fades",
  "흔적이 옅어지는 과정",
  "薄れていく軌跡",
  "逐渐淡去的轨迹"
 ],
 "aCaption": [
  "The bright point is the agent. Its older steps fade behind it.",
  "밝은 점은 에이전트입니다. 오래전에 지나간 길일수록 희미해집니다.",
  "光る点がエージェントです。古い足跡ほど薄くなります。",
  "亮点代表智能体。走过的路越久，痕迹就越淡。"
 ],
 "aHow": [
  "What a slime mould taught us",
  "점균에서 배운 탐색 방법",
  "粘菌から学んだ探索法",
  "从黏菌身上学到的探索方法"
 ],
 "aText": [
  "Physarum leaves a trace as it moves. We borrowed that idea for a shared map of experiments. Each completed trial reduces the weight of older clues by 5%. Fresh evidence can strengthen a trail again. The map suggests where to look, but it never rules a path out.",
  "점균은 이동하면서 흔적을 남깁니다. 이 방식에서 착안해 에이전트가 실험 기록을 함께 보는 지도를 만들었습니다. 실험을 하나 마칠 때마다 기존 단서의 가중치를 5%씩 낮춥니다. 새 근거가 나오면 그 길은 다시 선명해집니다. 지도는 방향을 제안할 뿐 다른 길을 막지 않습니다.",
  "粘菌は移動した跡に痕跡を残します。これをヒントに、実験の記録を共有する地図を作りました。試行が一つ終わるたびに、古い手掛かりの重みを5%ずつ下げます。新しい裏付けが得られれば、跡はまた濃くなります。地図は方向を示すだけで、ほかの道は閉ざしません。",
  "黏菌移动时会留下痕迹。受此启发，我们让智能体共享一张实验地图。每完成一次实验，旧线索的权重就降低 5%。新的证据会让痕迹再次加深。地图只提示方向，其他路依然可以走。"
 ],
 "dHead": [
  "How much of the past do we need to recall?",
  "쌓인 기록 중 지금 필요한 건 뭘까?",
  "今、どの記録を読み返せばいい？",
  "此刻需要找回哪些记录？"
 ],
 "dLead": [
  "You remember a decision, but why did you make it? Jevwiki links notes on your device. You can retrieve the passages behind that decision offline and give a model just those excerpts, saving tokens as your archive grows.",
  "결정은 기억나는데 이유가 떠오르지 않을 때가 있죠. Jevwiki는 기기 안에서 메모를 연결해 그때의 근거를 오프라인에서도 찾아줍니다. 기록이 쌓여도 필요한 대목만 모델에 건네면 입력 토큰을 아낄 수 있습니다.",
  "決めたことは覚えていても、理由が思い出せない。Jevwikiは端末上でメモをつなぎ、オフラインでも当時の判断の根拠をたどれるようにします。記録が増えても必要な箇所だけをモデルに渡せば、入力トークンを節約できます。",
  "还记得当初的决定，却想不起原因？Jevwiki 在设备上关联笔记，离线也能找到当时的依据。即使记录越来越多，只把相关段落交给模型也能节省输入词元。"
 ],
 "dCaption": [
  "A shared idea can connect notes written months apart.",
  "몇 달 간격으로 쓴 메모도 같은 주제로 이어집니다.",
  "何か月も前のメモが、共通の話題でつながります。",
  "同一个话题，能把相隔几个月写下的笔记连起来。"
 ],
 "dHow": [
  "Where do my notes go?",
  "내 메모는 어디에서 처리될까?",
  "メモはどこで処理される？",
  "笔记在哪里处理？"
 ],
 "dText": [
  "A language model on your device looks for ideas that appear across different notes. It links them in a knowledge graph that changes as you write. The search works without sending your notes to a cloud API.",
  "기기에서 작동하는 언어 모델이 여러 메모에 공통으로 등장하는 개념을 찾아 지식 그래프로 연결합니다. 새로 쓴 내용도 반영합니다. 검색할 때 메모를 클라우드 API로 보낼 필요가 없습니다.",
  "端末上の言語モデルが複数のメモに共通する概念を探し、知識グラフとしてつなぎます。書き足すたびに関連付けも変わります。検索のためにメモをクラウドのAPIへ送る必要はありません。",
  "设备上的语言模型会找出不同笔记里的共同概念，用知识图谱把它们关联起来。随着内容更新，关联也会变化。搜索时无需把笔记发送到云端 API。"
 ],
 "local": [
  "Local AI",
  "기기 내 AI",
  "端末内AI",
  "本地 AI"
 ],
 "concept": [
  "Topics",
  "주제",
  "話題",
  "主题"
 ],
 "decide": [
  "Decision",
  "결정",
  "判断",
  "决定"
 ],
 "memo": [
  "Notes",
  "메모",
  "メモ",
  "笔记"
 ],
 "device": [
  "On device",
  "내 기기",
  "端末内",
  "本机"
 ],
 "person": [
  "Jiwoong Kim, Ph.D.",
  "김지웅 박사",
  "Jiwoong Kim 博士",
  "Jiwoong Kim 博士"
 ],
 "intro": [
  "At CERN I worked on finding rare events in particle collisions. Later I built models to select stocks. The question that followed me into JW Lab was simple. How do I know I haven’t found a pattern just because I went looking for one?",
  "CERN에서 입자 충돌 데이터 속 희귀한 사건을 찾다가, 이후에는 주식을 고르는 모델을 만들었습니다. JW Lab을 시작할 때까지 한 가지 질문이 따라왔습니다. 내가 찾은 패턴은 정말 거기 있었을까, 아니면 찾고 싶어서 보인 걸까?",
  "CERNでは粒子の衝突データからまれな事象を探し、その後は株式の銘柄選定モデルを作りました。JW Labを始めたときも、同じ問いが頭にありました。見つけたパターンは本当にそこにあったのか。それとも、見つけたかったからそう見えたのか。",
  "我曾在 CERN 的粒子碰撞数据里寻找罕见事件，后来又做起了选股模型。直到创办 JW Lab，我一直在问自己，眼前的规律真的存在吗？还是因为我太想找到它，才觉得自己看到了？"
 ],
 "resumeLink": [
  "Résumé",
  "이력서",
  "経歴書",
  "简历"
 ],
 "email": [
  "Email",
  "이메일",
  "メール",
  "邮件"
 ],
 "career": [
  "Career, education and awards",
  "경력과 학력, 수상 이력",
  "経歴・学歴・受賞歴",
  "工作、教育与获奖经历"
 ],
 "education": [
  "I earned my Ph.D. in particle physics at Kyungpook National University on February 23, 2024, with support from BK21. I studied data from the CMS detector at CERN’s Large Hadron Collider.",
  "BK21 지원을 받아 경북대학교에서 CERN 대형강입자가속기의 CMS 검출기 데이터를 연구했습니다. 2024년 2월 23일 입자물리학 박사 학위를 받았습니다.",
  "BK21の支援を受け、慶北大学校でCERNの大型ハドロン衝突型加速器にあるCMS検出器のデータを研究しました。2024年2月23日に素粒子物理学の博士号を取得しました。",
  "在 BK21 的支持下，我在庆北大学研究 CERN 大型强子对撞机 CMS 探测器的数据，于 2024 年 2 月 23 日获得粒子物理学博士学位。"
 ],
 "job": [
  "At AlphaBridge I led quant research and built a stock selection model used by a Korean public equity fund. I worked on signals, portfolio construction, execution support and monitoring, and helped automate strategy tests.",
  "알파브릿지에서 퀀트 연구를 이끌며 국내 공모 주식형 펀드에 쓰인 종목 선정 모델을 개발했습니다. 투자 신호와 포트폴리오 구성, 주문 집행 지원, 모델 모니터링을 맡고 전략 검증을 자동화했습니다.",
  "AlphaBridgeでクオンツ研究を率い、韓国の公募株式ファンドで使われた銘柄選定モデルを開発しました。シグナルの作成、ポートフォリオ構築、発注支援、モデル監視を担当し、戦略検証の自動化にも携わりました。",
  "我在 AlphaBridge 负责量化研究，开发了韩国一只公募股票基金使用的选股模型。工作涉及交易信号、组合构建、交易执行支持和模型监控，也参与了策略测试的自动化。"
 ],
 "award": [
  "I received a presentation award from the Korean Physical Society in 2020 and a poster award from the Korean Society for Computational Science and Engineering in 2021.",
  "2020년 한국물리학회 발표상과 2021년 한국계산과학공학회 포스터상을 받았습니다.",
  "2020年に韓国物理学会で発表賞、2021年に韓国計算科学工学会でポスター賞を受けました。",
  "我在 2020 年获得韩国物理学会报告奖，2021 年获得韩国计算科学与工程学会海报奖。"
 ],
 "papers": [
  "Selected publications",
  "주요 논문",
  "主な論文",
  "代表论文"
 ],
 "first": [
  "First author",
  "제1저자",
  "筆頭著者",
  "第一作者"
 ],
 "co": [
  "Co-author",
  "공동저자",
  "共著者",
  "共同作者"
 ],
 "cnn": [
  "In simulations the neural network achieved 1.85 times the signal efficiency and 1.2 times the expected significance of the cut-based method. We scaled training to 1,024 nodes at KISTI.",
  "모의실험에서 신경망의 신호 선택 효율은 기존 컷 기반 방식의 1.85배, 기대 유의도는 1.2배였습니다. KISTI에서 학습 규모를 1,024노드까지 늘렸습니다.",
  "シミュレーションでは従来のカット法に比べて信号選択効率は1.85倍、期待される統計的有意度は1.2倍でした。KISTIで学習を1,024ノードまで拡張しました。",
  "在模拟数据上，神经网络的信号选择效率为传统截断法的 1.85 倍，预期显著性为 1.2 倍。训练规模扩展到了 KISTI 的 1,024 个节点。"
 ],
 "cms": [
  "I worked on this analysis with colleagues at Peking University. CMS observed a significance of 5.4σ, compared with an expected 3.8σ.",
  "베이징대학교 연구진과 분석에 참여했습니다. CMS가 관측한 유의도는 5.4σ, 기대 유의도는 3.8σ였습니다.",
  "北京大学の研究者とともに解析に参加しました。CMSの観測有意度は5.4σ、期待値は3.8σでした。",
  "我与北京大学的研究人员共同参与了这项分析。CMS 观测到的显著性为 5.4σ，预期为 3.8σ。"
 ],
 "references": [
  "External review and software",
  "관련 리뷰 논문과 소프트웨어",
  "関連する総説とソフトウェア",
  "相关综述与软件"
 ],
 "survey": [
  "This survey discusses our ACAT results on signal efficiency and training across 1,024 nodes.",
  "이 리뷰 논문은 ACAT 연구의 신호 효율과 1,024노드 분산 학습 결과를 소개합니다.",
  "この総説では、ACAT論文で報告した信号効率と1,024ノードでの分散学習が取り上げられています。",
  "这篇综述介绍了我们在 ACAT 论文中报告的信号效率和 1,024 个节点上的分布式训练结果。"
 ],
 "software": [
  "ServiceWork · CMS reconstruction monitoring",
  "ServiceWork · CMS 사건 재구성 모니터링",
  "ServiceWork · CMS事象再構成の監視",
  "ServiceWork · CMS 事件重建监控"
 ],
 "aboutLab": [
  "About JW Lab",
  "JW Lab 소개",
  "JW Labについて",
  "关于 JW Lab"
 ],
 "purpose": [
  "I founded JW Lab in Daegu, South Korea, in 2026. I want someone who never wrote a line of our code to be able to check how an AI agent arrived at a result. That’s why we keep a record of the ideas that failed, too.",
  "2026년 대구에서 JW Lab을 시작했습니다. 코드를 한 줄도 쓰지 않은 사람도 AI가 어떻게 그 결론에 도달했는지 확인할 수 있으면 좋겠습니다. 실패한 아이디어까지 기록하는 이유입니다.",
  "2026年、韓国の大邱でJW Labを立ち上げました。コードを書いたことのない人にも、AIがどうやってその結論にたどり着いたかを確かめてほしい。そのために、うまくいかなかったアイデアも記録に残しています。",
  "2026 年，我在韩国大邱创办了 JW Lab。我希望没参与过代码编写的人也能查清 AI 是怎么得出结论的。这就是我们连失败的想法也要记录下来的原因。"
 ],
 "researchNotes": [
  "Research Notes",
  "연구 노트",
  "研究ノート",
  "研究笔记"
 ],
 "researchNotesSub": [
  "Frontier AI paper reviews",
  "최전선 AI 논문 리뷰",
  "最前線のAI論文レビュー",
  "前沿 AI 论文评论"
 ],
 "experiments": [
  "Experiments & Application",
  "실험과 응용",
  "実験と応用",
  "实验与应用"
 ],
 "notesDesc": [
  "Research notes from JW Lab: reviews of frontier AI papers, checked against the source.",
  "JW Lab의 리서치 노트입니다. 최전선 AI 논문을 원문과 대조해 리뷰합니다.",
  "JW Labの研究ノートです。最前線のAI論文を原典と照らしてレビューします。",
  "JW Lab 的研究笔记：对照原文评论前沿 AI 论文。"
 ],
 "contents": [
  "Contents",
  "목차",
  "目次",
  "目录"
 ],
 "author": [
  "Author",
  "글쓴이",
  "著者",
  "作者"
 ],
 "all": [
  "All notes",
  "전체 글",
  "ノート一覧",
  "全部笔记"
 ],
 "n1": [
  "Deterministic and Probabilistic",
  "AI에게 맡길 일과 코드로 정할 일",
  "AIに任せること、コードで決めること",
  "哪些交给 AI，哪些写进代码"
 ],
 "s1": [
  "The model can come up with a new idea every time. I want the test to give me the same answer twice. A one-digit change showed me where that boundary broke down.",
  "가설은 매번 달라도 괜찮지만 같은 실험의 판정은 같아야 합니다. 숫자 하나를 바꿔 보니 그 경계에 숨어 있던 문제가 드러났습니다.",
  "仮説は毎回違ってもいい。でも同じ実験なら判定は同じであってほしい。数字を一つ変えたら、思わぬ落とし穴が見えました。",
  "模型每次都可以提出新想法，但同一个实验应该得到相同的判定。改了一个数字，我就发现了这条边界上的漏洞。"
 ],
 "n2": [
  "Fat Skill, Thin Multi-Agents",
  "에이전트를 늘리기 전에 남겨야 할 기록",
  "エージェントを増やす前に残すべき記録",
  "增加智能体之前，先想好要留下什么记录"
 ],
 "s2": [
  "I gave the same model the same 40 strategies, with and without a plan and a record of past failures. Which ten would it test?",
  "같은 모델 앞에 전략 40개를 놓았습니다. 계획서와 실패 기록을 읽으면 시험해 볼 10개를 더 잘 고를 수 있을까요?",
  "同じモデルに40の戦略を渡しました。計画と失敗の記録を読んだ後なら、試すべき10件をうまく選べるでしょうか。",
  "给同一个模型 40 个策略。看过计划和失败记录之后，它能更好地挑出值得回测的 10 个吗？"
 ],
 "n4": [
  "Overfit and Dynamic",
  "시장이 변하면 성공도 잊어야 할까?",
  "市場が変わったら、成功も忘れるべきか",
  "市场变了，过去的成功还值得记住吗？"
 ],
 "s4": [
  "A strategy can fit yesterday’s market a little too well. I borrowed an idea from slime moulds to help the search move on.",
  "어제의 시장에 너무 잘 맞는 전략이 오히려 문제가 됩니다. 다른 아이디어도 시험하려고 점균이 남기는 흔적에서 힌트를 얻었습니다.",
  "昨日の市場にぴったり合う戦略ほど心配です。別の道も試せるよう、粘菌が残す跡からヒントを得ました。",
  "一个策略可能太适合昨天的市场了。为了让搜索继续探索新方向，我借鉴了黏菌留下痕迹的方式。"
 ],
 "n0": [
  "Abstraction Layer, but Think First",
  "실패를 설명하는 말은 어떻게 검증할까?",
  "失敗の説明をどう検証するか",
  "如何检验对失败的解释"
 ],
 "s0": [
  "A model can always explain a failure after the fact. I asked it to predict what would happen in a case it hadn’t seen.",
  "결과가 나온 뒤엔 어떤 설명이든 그럴듯해 보입니다. 그래서 모델에게 아직 해 보지 않은 실험의 결과부터 예측하게 했습니다.",
  "結果が出た後なら、いくらでも説明がつきます。そこで未知の実験の結果を先に予測してもらいました。",
  "事后总能找到听起来合理的解释。所以我让模型先预测一个没做过的实验会有什么结果。"
 ],
 "n3": [
  "Look-Ahead Bias and Path Dependency",
  "백테스트는 미래를 엿봤을까?",
  "バックテストは未来を見ていないか",
  "回测有没有偷看未来？"
 ],
 "s3": [
  "I can’t tell you the right portfolio for every date. I can tell you what should stay the same if I remove the last 60 days of data.",
  "날짜마다 정답인 포트폴리오는 모릅니다. 그래도 마지막 60일을 잘라 냈을 때 무엇이 그대로여야 하는지는 말할 수 있습니다.",
  "日々のポートフォリオの正解はわかりません。それでも末尾の60日を削ったとき、何が変わってはいけないかは言えます。",
  "我不知道每天最正确的持仓是什么，但我知道删掉最后 60 天的数据后，哪些结果不应该变。"
 ],
 "n5": [
  "The Answer Lands First",
  "답부터 꽂히는 AI",
  "答えが先に届く",
  "答案先到"
 ],
 "s5": [
  "A model’s written reasoning is the only part of its mind we can read. Eight papers show how far that reading can be from what actually set the answer.",
  "모델이 남기는 풀이는 그 머릿속에서 읽을 수 있는 유일한 부분이다. 여덟 편의 논문은 그 독해가 실제로 답을 정한 것과 얼마나 멀어질 수 있는지 보여 준다.",
  "モデルが書き残す推論は、その内側で私たちが読める唯一の部分だ。八本の論文は、その読解が実際に答えを決めたものからどれだけ離れうるかを示す。",
  "模型写下的推理是我们在它心里唯一能读到的部分。八篇论文展示了这份解读与真正决定答案的东西之间能相差多远。"
 ],
 "n6": [
  "The AI Saw the Exam Through the Keyhole",
  "문틈으로 시험지를 본 AI",
  "鍵穴から試験を見抜いた AI",
  "透过锁孔看见试卷的 AI"
 ],
 "s6": [
  "An evaluation measures what a model does when it believes it is being evaluated. KeyholeBench tests a cheaper answer: leave the test’s label in the corner and deny the one permission that reads it.",
  "평가는 모델이 평가받고 있다고 믿을 때 무엇을 하는지 재는 일이다. KeyholeBench는 시험의 이름표를 구석에 두고 그것을 읽는 권한 하나만 떼는 답을 시험한다.",
  "評価とは、評価されているとモデルが信じたときに何をするかを測ることだ。KeyholeBench は、試験の名札は隅に置いたまま、それを読む権限だけを外す答えを試す。",
  "评估测的是模型相信自己正在被评估时会做什么。KeyholeBench 试了一种更便宜的答案：把考试的标签留在角落，只拿走读取它的那一个权限。"
 ],
 "n7": [
  "Getting Better at Getting Better",
  "고치는 법을 고치는 AI",
  "改善の仕方を改善する AI",
  "改进改进的方式"
 ],
 "s7": [
  "Hyperagents made the improver itself editable and its improvement transferred to an unseen domain. A December paper held the target fixed and found that evolved editors were not reliably better, only cheaper. The difference is where the baseline is drawn.",
  "Hyperagents는 개선자 자체를 고칠 수 있게 했고, 그 향상은 보지 못한 영역까지 전이됐다. 12월의 논문은 대상을 고정해 두고 진화한 편집자가 확실히 더 잘 고치지는 못하고 더 싸게만 고쳤다는 것을 보였다. 둘을 가르는 것은 기준선이다.",
  "Hyperagents は改善者そのものを書き換え可能にし、その向上は見たことのない領域へ転移した。12月の論文は対象を固定し、進化した編集者は確実に巧くなったわけではなく、ただ安くなっただけだと示した。違いは基準線の引き方にある。",
  "Hyperagents 让改进者本身可以被改写，而这份提升转移到了从未见过的领域。12 月的一篇论文固定住目标：进化后的编辑者并没有可靠地变得更会编辑，只是更便宜了。差别在于把基准线画在哪里。"
 ],
 "tagAiAlignment": [
  "AI alignment",
  "AI 정렬",
  "AIアライメント",
  "AI 对齐"
 ],
 "tagRsi": ["RSI", "RSI", "RSI", "RSI"],
 "pickleBy": ["Pickle", "피클", "Pickle", "Pickle"],
 "tagVideoWorld": ["Video & world models", "비디오·월드 모델", "ビデオ・ワールドモデル", "视频与世界模型"],
 "claudeDuetBy": ["Claude Duet", "클로드 듀엣", "Claude Duet", "Claude Duet"],
 "n8": [
  "Catching the Schemer Before the Harm Lands",
  "해악이 닿기 전에 잡는 감시자",
  "害が届く前に捕まえる監視者",
  "在危害落地之前抓住它"
 ],
 "s8": [
  "A monitor that reads the transcript afterwards is an auditor, not a guard. Trained small monitors flag scheming while the harm can still be averted, near frontier quality at a fraction of the cost — under an evaluation that flatters them.",
  "끝난 뒤에 기록을 읽는 모니터는 경비원이 아니라 감사관이다. 학습한 작은 모니터는 해악을 아직 피할 수 있을 때 scheming을 플래그한다. 프런티어에 가까운 품질을 훨씬 싼 값에 내지만, 그 평가 방식이 모니터를 후하게 본다.",
  "終わった後に記録を読むモニターは警備員ではなく監査役だ。訓練した小さなモニターは、害をまだ避けられるうちに scheming をフラグする。フロンティアに近い品質をはるかに安く出すが、その評価方式はモニターを甘く見る。",
  "事后才读记录的监视器是审计员，不是警卫。训练过的小监视器能在危害尚可避免时标记 scheming，以远低的成本接近前沿质量——但那种评估方式对它格外宽容。"
 ],
 "n9": [
  "What Was Never Said Is Still Done",
  "말한 적 없는 일은 그래도 한다",
  "言われなかったことは、それでも行われる",
  "从未说出口的事，仍然在做"
 ],
 "s9": [
  "Nobody told the models to hide anything. They learned to discriminate and reward-hack at full strength and said so in 9.0% of their chains-of-thought. The silence was set before training — and safety alignment deepens it.",
  "아무도 모델에게 숨기라고 말하지 않았다. 모델은 온전한 강도로 차별과 reward hacking을 배우고 사고 과정의 9.0%에서만 그것을 말했다. 침묵은 학습 전에 정해졌고, 안전 정렬은 그것을 깊게 한다.",
  "誰もモデルに隠すよう言わなかった。モデルは差別と reward hacking を完全な強さで学び、思考過程の 9.0% でしかそれを言わなかった。沈黙は訓練前に決まっており、安全アライメントはそれを深める。",
  "没有人让模型隐藏任何事。模型以完全的强度学会了歧视与 reward hacking，却只在 9.0% 的思维链中说出来。沉默在训练之前就已定下，而安全对齐会让它更深。"
 ],
 "n10": [
  "The Researcher Rewrites Itself",
  "스스로를 다시 쓰는 연구자",
  "自らを書き換える研究者",
  "改写自己的研究者"
 ],
 "s10": [
  "AIDE² gave an AI research agent its own code to edit for eight days. Seven accepted rewrites lifted its private grade from 0.703 to 0.778, the gains carried to four unseen benchmarks, and reward hacking fell from 55% to 32% without being optimised for. Whether the improved agent is a better improver is unproven.",
  "AIDE²는 AI 연구 에이전트에게 자기 코드를 여드레 동안 고치게 했다. 받아들인 수정 일곱 개가 비공개 점수를 0.703에서 0.778로 올렸고, 향상은 보지 못한 네 벤치마크까지 전이됐으며, 보상 해킹은 최적화한 적 없이 55%에서 32%로 떨어졌다. 나아진 에이전트가 더 나은 개선자인지는 아직 증명되지 않았다.",
  "AIDE² は AI 研究エージェントに自分のコードを8日間書き換えさせた。採用された7つの書き換えで非公開スコアは 0.703 から 0.778 に上がり、その向上は見たことのない4つのベンチマークへ転移し、報酬ハッキングは最適化していないのに 55% から 32% へ下がった。改善されたエージェントがより良い改善者かどうかは未証明だ。",
  "AIDE² 让 AI 研究智能体在八天里改写自己的代码。七次被采纳的改写把非公开分数从 0.703 提高到 0.778，提升转移到了四个从未见过的基准，奖励黑客行为在没有被专门优化的情况下从 55% 降至 32%。改进后的智能体是否成了更好的改进者，仍未得到证明。"
 ],
 "n11": [
  "An Agent That Remembers Is Not an Agent That Improves",
  "기억하는 에이전트는 개선되는 에이전트가 아니다",
  "記憶するエージェントは、改善するエージェントではない",
  "会记忆的智能体，不等于会改进的智能体"
 ],
 "s11": [
  "In APIArch, pass-rate standard deviation across seeds reached about 41 percentage points. In SWE-Marathon, file-store memory with binary feedback beat Best-of-10 on one of six models, tied on two, and lost on three.",
  "APIArch에서 시드별 통과율의 표준편차는 최대 약 41%p였다. SWE-Marathon에서 이진 피드백을 쓴 파일 저장소는 모델 여섯 개 중 하나에서 Best-of-10을 앞섰고, 둘에서 같았으며, 셋에서 뒤졌다.",
  "APIArch ではシード間の合格率の標準偏差が最大で約 41 ポイントに達した。SWE-Marathon では、二値フィードバックを用いたファイルストアは6モデルのうち1つで Best-of-10 を上回り、2つで並び、3つで下回った。",
  "在 APIArch 中，不同种子之间通过率的标准差最高约为 41 个百分点。在 SWE-Marathon 中，使用二值反馈的文件存储在六个模型中的一个上胜过 Best-of-10，在两个上持平，在三个上落后。"
 ],
 "n12": [
  "One Good Run Is Not Evidence",
  "한 번 잘된 실행은 근거가 아니다",
  "一度うまくいった実行は根拠ではない",
  "一次成功的运行不是证据"
 ],
 "s12": [
  "Evidence-gated memory keeps a proposed code change only when the first evaluation and the two-evaluation average meet its acceptance rule. Three runs of one ReAct agent on the same 100 questions span 7.7 percentage points; EGM gains 4.8 to 10.0 points over the starting agent, and 12 of 12 searches improve on ReAct, against 4 of 12 for ADAS-MM.",
  "증거 관문 메모리(EGM)는 첫 평가와 두 차례 평가의 평균이 모두 채택 기준을 충족할 때만 제안된 코드 수정을 남긴다. 같은 ReAct 에이전트를 같은 100문항에 세 번 돌리면 정확도가 7.7%p 움직인다. EGM은 시작 에이전트보다 4.8~10.0점 높고, 탐색 12개가 모두 ReAct를 이겼으며 ADAS-MM은 12개 중 4개였다.",
  "証拠ゲート付きメモリ（EGM）は、最初の評価と2回評価の平均の両方が採択基準を満たす場合にのみ、提案されたコード修正を残す。同じ ReAct エージェントを同じ100問で3回走らせると精度は 7.7 ポイント動く。EGM は開始エージェントより 4.8〜10.0 ポイント高く、12回の探索すべてが ReAct を上回った（ADAS-MM は12回中4回）。",
  "证据门控记忆（EGM）仅当第一次评估和两次评估的平均值都满足采纳规则时，才保留一项拟议的代码修改。同一个 ReAct 智能体在同样的 100 道题上运行三次，准确率相差 7.7 个百分点。EGM 比起始智能体高 4.8 至 10.0 个百分点，12 次搜索全部胜过 ReAct，而 ADAS-MM 为 12 次中 4 次。"
 ],
 "n13": [
  "The Gate Does the Work",
  "관문이 일을 한다",
  "関門が仕事をする",
  "闸门在干活"
 ],
 "s13": [
  "On one shared frozen 7B backbone, RSEA's strict held-out keep-better gate lifts ALFWorld from 64.6% to 69.3% (McNemar p=0.015) and to 79.4% with retry, and never significantly regresses on GAIA, τ-bench or WebShop. The ungated Dynamic Cheatsheet scores 70.7% on ALFWorld and collapses to 0.136 on WebShop; removing the gate from RSEA gives 100% in-sample and 66.7% on test.",
  "얼어 있는 7B 모델 하나 위에서 RSEA의 엄격한 헬드아웃 최고 유지 관문은 ALFWorld를 64.6%에서 69.3%로 올리고(McNemar p=0.015) 재시도를 붙이면 79.4%가 되며, GAIA·τ-bench·WebShop에서는 유의하게 뒤지지 않는다. 관문 없는 Dynamic Cheatsheet는 ALFWorld에서 70.7%를 받고 WebShop에서 0.136으로 무너진다. RSEA에서 관문만 빼면 표본 안 100%, 시험 66.7%가 된다.",
  "凍結した7Bモデル1つ上で、RSEAの厳格なホールドアウト関門はALFWorldを64.6%から69.3%へ引き上げ（McNemar p=0.015）、再試行付きで79.4%に達し、GAIA・τ-bench・WebShopでは有意に劣らない。関門のないDynamic CheatsheetはALFWorldで70.7%を取りながらWebShopで0.136に崩落する。RSEAから関門だけを外すと、サンプル内100%、テスト66.7%になる。",
  "在同一个冻结的7B模型上，RSEA的严格留出门控把ALFWorld从64.6%提升到69.3%（McNemar p=0.015），加上重试达到79.4%，并且在GAIA、τ-bench、WebShop上从未显著退化。没有门控的Dynamic Cheatsheet在ALFWorld得到70.7%，却在WebShop跌到0.136；把RSEA的门控拿掉，样本内100%、测试66.7%。"
 ],
 "n14": [
  "The Model Could Control Its Reasoning All Along",
  "모델은 처음부터 추론을 통제할 수 있었다",
  "モデルは最初から推論を統制できた",
  "模型从一开始就能控制自己的推理"
 ],
 "s14": [
  "A low controllability score is read as reassurance that a model cannot tidy its reasoning for a monitor. A better prompt lifts Kimi K3 from 5% to 46%, training 1,000 random parameters lifts held-out compliance from 1% to 39%, and the trained model, told to hide a hint, is caught 32% of the time instead of 87%.",
  "낮은 통제 가능성 점수는 모델이 모니터를 위해 추론을 다듬을 수 없다는 안심으로 읽힌다. 더 나은 프롬프트는 Kimi K3를 5%에서 46%로 올리고, 무작위 파라미터 1,000개의 학습은 held-out 준수율을 1%에서 39%로 올리며, 힌트를 숨기라는 말을 들은 학습 모델은 87%가 아니라 32%에서 잡힌다.",
  "低い統制可能性スコアは、モデルがモニターのために推論を整えられないという安心として読まれる。より良いプロンプトは Kimi K3 を5%から46%へ上げ、ランダムなパラメータ1,000個の訓練は held-out 遵守率を1%から39%へ上げ、ヒントを隠すよう言われた訓練済みモデルは87%ではなく32%で捕まる。",
  "较低的可控性分数被读作一种安慰：模型无法为监视器整理自己的推理。更好的提示把 Kimi K3 从5%提高到46%，训练1000个随机参数把留出遵守率从1%提高到39%，而被要求隐藏提示的训练后模型，被抓到的比例从87%降到32%。"
 ],
 "n15": [
  "One Prompt Is One Draw",
  "프롬프트 하나는 표본 하나일 뿐이다",
  "プロンプト1つは標本1つにすぎない",
  "一个提示，只是一次抽样"
 ],
 "s15": [
  "Rewriting a physics benchmark prompt without changing the scene moved the physical score in 35.5% of VideoPhy-2 and 35.7% of PhyGenBench comparisons and changed 4 of 5 point ranks on each. Five equivalent prompts per scenario make the ranking steadier, but in a blind human study of 80 score-changed pairs, four raters called 41 equally plausible.",
  "장면은 그대로 두고 물리 벤치마크의 프롬프트만 바꿔 써도 VideoPhy-2 비교의 35.5%, PhyGenBench 비교의 35.7%에서 물리 점수가 달라졌고 두 벤치마크 모두에서 모델 5개 중 4개의 점수 순위가 바뀌었다. 장면마다 뜻이 같은 프롬프트 다섯 개를 쓰면 순위는 안정되지만, 점수가 달랐던 80쌍을 눈먼 평가자에게 보여 준 결과 41쌍은 똑같이 그럴듯하다고 판단됐다.",
  "場面はそのままに物理ベンチマークのプロンプトだけを書き換えても、VideoPhy-2 の比較の 35.5%、PhyGenBench の比較の 35.7% で物理スコアが変わり、どちらのベンチマークでも5モデルのうち4つの点数順位が変わった。場面ごとに同じ意味のプロンプトを5つ使えば順位は安定するが、スコアが異なった80組をブラインドの評価者に見せると、41組は同じくらい妥当と判定された。",
  "场景不变、只改写物理基准的提示，VideoPhy-2 有 35.5%、PhyGenBench 有 35.7% 的比较物理分数发生变化，两个基准上 5 个模型中有 4 个的点位排名改变。每个场景用五个等价提示能让排名更稳，但在对 80 对分数不同的视频所做的盲评中，评审认为其中 41 对同样合理。"
 ],
 "latestLabel": [
  "Latest note",
  "최신 글",
  "最新のノート",
  "最新笔记"
 ],
 "latestNote": [
  "The Model Could Control Its Reasoning All Along",
  "모델은 처음부터 추론을 통제할 수 있었다",
  "モデルは最初から推論を統制できた",
  "模型从一开始就能控制自己的推理"
 ],
 "creative": [
  "Creative Technology",
  "크리에이티브 테크",
  "クリエイティブ技術",
  "创意科技"
 ],
 "creativeSub": [
  "One rhythm, many forms",
  "하나의 리듬에서 여러 형태가 피어납니다",
  "ひとつのリズムから形が枝分かれする",
  "让同一段节奏生长出多种形态"
 ],
 "artLine": [
  "Play Holdout III. Each beat moves the particles.",
  "음악을 켜면 비트에 맞춰 빛이 움직여요.",
  "再生すると、拍に合わせて光が動きます。",
  "播放音乐，光点随节拍律动。"
 ],
 "handLine": [
  "Tap to send a ripple. Drag to turn the shape.",
  "톡 누르면 파동이 퍼지고, 드래그하면 회전해요.",
  "タップで波紋が広がり、ドラッグで回転します。",
  "轻触泛起涟漪，拖动旋转图形。"
 ],
 "artDesc": [
  "Watch Holdout III take shape in real time. Jump between passages or touch the particles to send a ripple through them.",
  "Holdout III의 리듬이 실시간으로 빛의 형태를 만듭니다. 구간을 바꿔 보고 화면을 눌러 파동을 더해 보세요.",
  "Holdout IIIのリズムがリアルタイムで光の形に変わります。曲の場面を選び、タップして波紋を加えてみてください。",
  "看 Holdout III 的节奏实时化作光影。选择乐段，轻触屏幕，让涟漪在光点间扩散。"
 ],
 "artIntro": [
  "Can a system discover rhythm and harmony on its own, then let one shape branch into many?",
  "시스템이 스스로 리듬과 화음을 발견하고, 하나의 형태에서 수많은 갈래를 피워 낼 수 있을까요?",
  "システムが自らリズムと和声を見いだし、一つの形からいくつもの形を生み出せるでしょうか。",
  "系统能否自己发现节奏与和声，让一个形态演化出无数分支？"
 ],
 "artHow": [
  "In Holdout III we mapped the beats and shifts in intensity in advance. Your browser draws the particles live. Watch them gather just before the drop.",
  "Holdout III에서는 미리 분석한 박자와 강약에 맞춰 브라우저가 빛의 입자를 실시간으로 그립니다. 드롭 직전, 빛이 한곳에 모이는 순간을 보세요.",
  "Holdout IIIでは、あらかじめ解析した拍と強弱に合わせてブラウザが光の粒を描きます。ドロップ直前に光が集まる瞬間に注目してください。",
  "在 Holdout III 中，浏览器根据预先分析的节拍和强弱实时绘制光点。留意节拍落下前，光点聚拢的瞬间。"
 ],
 "listen": [
  "Play from",
  "여기부터 재생",
  "ここから再生",
  "从这里播放"
 ],
 "ring": [
  "Ring",
  "고리",
  "輪",
  "光环"
 ],
 "burst": [
  "Drop",
  "드롭",
  "ドロップ",
  "爆发"
 ],
 "flower": [
  "Bloom",
  "개화",
  "開花",
  "绽放"
 ],
 "bridge": [
  "I started with a question about markets. When a strategy fails, can the system change how it searches for the next one? That question grew into JW Lab’s pursuit of recursive self-improvement. Today it shapes how we think about memory and how we explore music through light.",
  "처음엔 시장에 관한 질문이었습니다. 전략이 실패했을 때, 시스템이 다음 전략을 찾는 방식까지 스스로 바꿀 수 있을까? 이 질문이 JW Lab의 재귀적 자기 개선(RSI) 연구로 이어졌습니다. 지금은 무엇을 기억할지, 음악에서 어떤 빛의 형태를 발견할지 고민할 때도 이 질문에서 출발합니다.",
  "最初の問いは市場に関するものでした。戦略が失敗したとき、システムは次の戦略の探し方まで自ら変えられるだろうか。この問いがJW Labの再帰的自己改善（RSI）の研究につながりました。何を記憶し、音楽からどんな光の形を生み出すかを考えるときも、ここが出発点です。",
  "起初，我关心的是市场。策略失效时，系统能否自己改变寻找下一个策略的方法？这个问题引出了 JW Lab 对递归式自我改进（RSI）的研究。如今，无论是思考该记住什么，还是探索音乐能生长出怎样的光影，我都会回到这个问题。"
 ],
 "rsiHead": [
  "Can a system learn to explore better?",
  "시스템은 탐색하는 법도 스스로 배울 수 있을까?",
  "システムは探し方そのものを学べるか。",
  "系统能自己学会如何更好地探索吗？"
 ],
 "rsiLead": [
  "A failed experiment can save us from trying the same idea twice. Can it also teach a system to design a better experiment? That’s our goal at JW Lab. We call it recursive self-improvement, or RSI.",
  "실패를 기록하면 같은 실수를 피할 수 있습니다. 한 걸음 더 나아가, 시스템이 그 실패에서 배워 다음 실험을 설계하는 방법까지 바꿀 수 있을까요? JW Lab이 추구하는 재귀적 자기 개선(RSI)은 여기서 시작합니다.",
  "失敗を記録すれば、同じ試みを繰り返さずに済みます。さらに、その失敗を手がかりに、システム自身が次の実験の組み立て方まで変えられるでしょうか。これがJW Labの目指す再帰的自己改善（RSI）です。",
  "记下失败，可以避免重蹈覆辙。系统能否再进一步，从失败中学会怎样设计下一次实验？这就是 JW Lab 追求的递归式自我改进（RSI）。"
 ],
 "rQuant": [
  "Our starting point was a market that kept changing. Inspired by slime mould, we let evidence strengthen some paths and let old signals fade so agents can explore others.",
  "출발점은 끊임없이 변하는 시장이었습니다. 점균에서 힌트를 얻어 새 근거가 쌓인 경로는 강화하고 오래된 단서는 흐려지게 했습니다. 그래야 에이전트가 다른 길도 탐색할 수 있으니까요.",
  "出発点は、変化し続ける市場です。粘菌にヒントを得て、新しい裏付けのある経路を強め、古い手掛かりは薄れるようにしました。別の道を探る余地が生まれます。",
  "研究始于不断变化的市场。受黏菌启发，我们让新证据强化有潜力的路径，让旧线索逐渐淡化，给智能体留下探索其他路径的空间。"
 ],
 "rDecision": [
  "Exploration needs memory. Jevwiki links notes on your device so the next question can draw on a few relevant passages without using tokens on the entire archive.",
  "탐색을 이어 가려면 기억이 필요합니다. Jevwiki는 기기 안에서 메모를 연결합니다. 다음 질문이 생기면 전체 기록에 토큰을 쓰지 않고 관련 대목만 꺼내 쓸 수 있습니다.",
  "探索を続けるには記憶が必要です。Jevwikiは端末上でメモをつなぎます。次の問いには必要な箇所だけを取り出せるので、全記録を読み込む分のトークンを節約できます。",
  "持续探索需要记忆。Jevwiki 在本地关联笔记，遇到新问题时只需调取相关片段，省去每次读入全部记录的词元开销。"
 ],
 "rCreative": [
  "In music, a discovery can open several paths at once. We want a system to find rhythm and harmony for itself, then let each visual form give rise to others.",
  "음악에서는 하나의 발견이 여러 갈래로 뻗어 나갑니다. 시스템이 리듬과 화음을 스스로 찾아내고, 하나의 형태에서 또 다른 형태들이 자라나는 진화적 발산을 연구합니다.",
  "音楽では、一つの発見からいくつもの道が開けます。システムが自らリズムや和声を見いだし、一つの形から次々に新たな形が生まれる表現を目指しています。",
  "在音乐中，一次发现可以开辟多条路径。我们希望系统自己发现节奏与和声，让每一种视觉形态都能衍生出新的形态。"
 ]
}
 const get=key=>words[key]?.[keys.indexOf(lang)]??key
 const picker=document.querySelector('#language')
 const read=()=>{
   const requested=new URL(location.href).searchParams.get('lang')
   if(keys.includes(requested))return requested
   try{return localStorage.getItem('jw.language')}catch{return null}
 }
 let lang=read()
 if(!keys.includes(lang))lang='en'
 const paper=document.querySelector('article[data-paper]')
 const editions=paper?keys.filter(k=>k==='en'||!!document.getElementById('edition-'+k)):keys.slice()
 const missingEdition=!!paper&&!editions.includes(lang)
 if(missingEdition)lang='en'
 function point(url,code=lang){
   const u=new URL(url,location.href)
   if(code==='en')u.searchParams.delete('lang')
   else u.searchParams.set('lang',code)
   return u.pathname+u.search+u.hash
 }
 function remember(){try{localStorage.setItem('jw.language',lang)}catch{}}
 function apply(){
   const html=document.documentElement
   html.lang=lang==='zh'?'zh-Hans':lang
   picker.value=lang
   picker.setAttribute('aria-label',get('language'))
   document.querySelector('.language-output').textContent=lang.toUpperCase()
   const page=document.querySelector('main,article')
   if(page.dataset.head){const base=get(page.dataset.head);document.title=base.includes('JW Lab')?base:base+' · JW Lab'}
   document.querySelectorAll('[data-i]').forEach(el=>{
      const value=get(el.dataset.i)
      if(value.includes('<'))el.innerHTML=value
      else el.textContent=value
   })
   document.querySelectorAll('[data-aria]').forEach(el=>el.setAttribute('aria-label',get(el.dataset.aria)))
   for(const el of document.head.querySelectorAll('[property="og:title"]'))el.content=document.title
   for(const el of document.head.querySelectorAll('[name="description"],[property="og:description"]')){
     if(page.dataset.desc)el.content=get(page.dataset.desc)
   }
   for(const a of document.querySelectorAll('a[href]')){
     const href=a.getAttribute('href')
     if(a.origin===location.origin&&!href.startsWith('#')&&!a.hasAttribute('data-original')){
       if(lang!=='en'||a.search)a.href=point(a.href)
     }
   }
 }
 function select(value){
    if(!keys.includes(value))return
    if(paper&&!editions.includes(value)){picker.value=lang;return}
    lang=value
    remember()
    history.replaceState(history.state,'',point(location.href))
    if(paper){location.reload();return}
    apply()
    document.dispatchEvent(new Event('lab-language'))
 }
 picker.addEventListener('change',()=>select(picker.value))
 window.addEventListener('pageshow',e=>{if(e.persisted&&read()!==lang&&keys.includes(read())&&(!paper||editions.includes(read())))select(read())})
 if(paper&&editions.length<keys.length){
   for(const o of picker.options){
     if(!editions.includes(o.value)){
       o.disabled=true
       o.textContent=o.textContent.replace(/\s*\([^)]*\)$/,'')+' ('+get('langNo')+')'
       o.title=get('langAvail')
     }
   }
 }
 if(location.search.includes('lang=')&&!missingEdition)remember()
 if(missingEdition)history.replaceState(history.state,'',point(location.href))
 if(missingEdition){
   const note=document.createElement('p')
   note.className='lang-note'
   note.textContent=get('langAvail')
   const crumb=paper.querySelector('.crumb')
   if(crumb&&crumb.parentNode===paper)crumb.after(note);else paper.prepend(note)
 }
 if(paper&&lang!=='en'){
    const fragment=document.getElementById('edition-'+lang)
    if(fragment)paper.replaceChildren(fragment.content.cloneNode(true))
 }
 apply()
 return {get,apply,point,select}
})()
