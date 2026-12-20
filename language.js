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
  "Making patterns visible",
  "보이지 않던 패턴을 찾습니다",
  "見えなかったパターンを形に",
  "让隐藏的规律显现"
 ],
 "homeDesc": [
  "JW Lab uncovers patterns in markets, personal notes, AI recommendations and music.",
  "JW Lab은 시장과 메모, AI 추천과 음악 속에 숨어 있는 패턴을 찾습니다.",
  "JW Labは市場、メモ、AIの推薦、音楽の中に隠れたパターンを見つけます。",
  "JW Lab 探索市场、个人笔记、AI 推荐和音乐中隐藏的规律。"
 ],
 "work": [
  "What we do",
  "우리가 하는 일",
  "取り組み",
  "我们的工作"
 ],
 "lab": [
  "JW Lab",
  "JW Lab",
  "JW Lab",
  "JW Lab"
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
  "If it can be verified, it can be <i>looped.</i>",
  "검증할 수 있다면, <i>다시 실험할 수 있다.</i>",
  "確かめられるなら、<i>もう一度試せる。</i>",
  "能验证，<i>就能反复试验。</i>"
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
  "AI tests investment strategies",
  "AI가 투자 전략을 세우고 검증합니다",
  "AIで投資の仮説を検証",
  "用 AI 回测投资策略"
 ],
 "decision": [
  "Offline AI Search",
  "오프라인 AI 검색",
  "オフラインAI検索",
  "离线 AI 搜索"
 ],
 "decisionSub": [
  "Find related notes on your device",
  "내 기기에서 관련 메모를 찾습니다",
  "端末の中で関連するメモを検索",
  "在本机查找相关笔记"
 ],
 "geo": [
  "Brand GEO Audit",
  "브랜드 GEO 진단",
  "ブランドのGEO診断",
  "品牌 GEO 诊断"
 ],
 "geoSub": [
  "Does AI recommend your brand?",
  "AI는 우리 브랜드를 추천할까요?",
  "AIは自社の商品を薦める？",
  "AI 会推荐你的品牌吗？"
 ],
 "engine": [
  "AI research engine",
  "AI 리서치 엔진",
  "AIリサーチエンジン",
  "AI 研究引擎"
 ],
 "qHead": [
  "Would this strategy have worked?",
  "이 아이디어로 투자했다면 어땠을까?",
  "このアイデアで売買したら？",
  "如果按这个想法交易，结果会怎样？"
 ],
 "qLead": [
  "An idea like “buy after a sharp drop” leaves a lot open. How big a drop? When do you buy? Our AI research engine turns a hypothesis into trading rules, then tests them against market history. We set aside a stretch of that history to see how the strategy holds up on data the model hasn’t seen.",
  "“많이 떨어진 주식을 사자”는 생각만으로는 실험할 수 없습니다. 얼마나 떨어졌을 때, 언제 살지부터 정해야 하죠. AI 리서치 엔진이 가설을 매매 규칙으로 옮기고 과거 시장에서 시험합니다. 그중 일부 기간은 모델에 보여 주지 않고 따로 남겨 두었다가, 새로운 데이터에서도 전략이 통하는지 확인합니다.",
  "「急落した株を買う」といっても、どれくらい下がったら、いつ買うのでしょうか。AIリサーチエンジンは仮説を売買ルールに落とし込み、過去の市場で試します。データの一部はモデルに見せずに取っておき、初めて見る期間でも通用するかを確かめます。",
  "“大跌后买入”听起来很简单。跌多少算大跌？什么时候买？AI 研究引擎把假设写成交易规则，再用历史行情回测。我们会预留一段模型没见过的数据，看看策略在这段时间表现如何。"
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
  "Why did I decide that?",
  "그때 왜 그렇게 결정했지?",
  "あのとき、なぜそう決めた？",
  "当时为什么这样决定？"
 ],
 "dLead": [
  "You remember the decision, but the reasoning is scattered across old notes. Jevwiki connects those notes on your device so you can retrace your thinking, even offline.",
  "결정은 기억나는데 이유는 여기저기 적어 둔 메모에 흩어져 있죠. Jevwiki는 기기 안에서 관련 메모를 연결합니다. 인터넷이 없는 곳에서도 그때의 생각을 따라갈 수 있습니다.",
  "決めたことは覚えていても、理由はあちこちのメモに散らばっている。Jevwikiは端末の中で関連するメモをつなぎます。オフラインでも、当時の考えをたどれます。",
  "决定还记得，理由却散落在过去的笔记里。Jevwiki 在你的设备上串起相关记录，断网时也能回顾当时的思路。"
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
 "gHead": [
  "Does AI recommend your brand?",
  "AI는 우리 브랜드를 추천할까?",
  "AIは自社の商品を薦める？",
  "AI 会推荐你的品牌吗？"
 ],
 "gLead": [
  "“Which sunscreen won’t leave a white cast on oily skin?” We ask ChatGPT questions like this, then check which brands it names and which pages it cites. You’ll see where competitors show up without you and what to improve on your site first.",
  "“지성 피부에 잘 맞고 백탁 없는 선크림 추천해 줘.” 고객이 이렇게 물으면 ChatGPT는 어떤 브랜드를 추천할까요? 답변과 인용한 페이지를 살펴보고, 경쟁사만 등장한 질문과 우리 사이트에서 먼저 손볼 부분을 짚어 드립니다.",
  "「脂性肌に合う、白浮きしない日焼け止めは？」お客様が尋ねそうな質問をChatGPTに投げかけ、回答に登場するブランドと引用元を調べます。競合だけが挙がった質問を洗い出し、自社サイトで優先して改善したい点をお伝えします。",
  "“油皮适合用哪款不泛白的防晒霜？”我们把顾客可能会问的问题交给 ChatGPT，记录它推荐的品牌和引用的网页。你能看到哪些问题只提到了竞品，以及自己的网站可以先从哪里改起。"
 ],
 "inquire": [
  "Ask about an audit",
  "진단 문의",
  "診断について相談する",
  "咨询诊断服务"
 ],
 "gCase": [
  "What we found for a skincare brand",
  "한 스킨케어 브랜드의 진단 결과",
  "スキンケアブランドの調査例",
  "一个护肤品牌的诊断结果"
 ],
 "mention": [
  "Answers mentioning the brand",
  "브랜드를 언급한 답변",
  "ブランド名が出た回答",
  "提到该品牌的回答"
 ],
 "mentionText": [
  "A Korean skincare brand, anonymized here as Brand A, never came up. The most frequently named brand appeared in 4 of 12 answers (33%).",
  "국내 스킨케어 브랜드 A사(가명)는 한 번도 언급되지 않았습니다. 가장 자주 나온 브랜드는 답변 12개 중 4개(33%)에 등장했습니다.",
  "韓国のスキンケアブランドA社（仮名）は一度も登場しませんでした。最多のブランドは12件中4件（33%）で名前が挙がりました。",
  "韩国护肤品牌 A（化名）一次也没出现。提及最多的品牌出现在 12 条回答中的 4 条（33%）。"
 ],
 "cites": [
  "Links to the brand’s store",
  "공식몰로 연결된 인용 링크",
  "公式ストアへのリンク",
  "指向品牌官方商城的链接"
 ],
 "citesText": [
  "None of the 60 citations linked to Brand A’s store. We counted 57 unique URLs across 37 domains. Competitors’ product pages appeared in 10 of 12 answers (83%).",
  "인용 링크 60건 중 A사 공식몰로 이어진 링크는 없었습니다. 중복을 빼면 도메인 37곳의 URL 57개였습니다. 경쟁사 공식몰 상품 페이지는 답변 12개 중 10개(83%)에 인용됐습니다.",
  "引用60件のうちA社の公式ストアへのリンクはゼロ。重複を除くと37ドメイン、57件のURLでした。競合の公式商品ページは12件中10件（83%）で引用されました。",
  "60 次引用中没有一次指向 A 的官方商城。去重后共有 57 个网址，来自 37 个域名。12 条回答中有 10 条（83%）引用了竞品的官方商品页。"
 ],
 "third": [
  "Answers citing the American Academy of Dermatology",
  "미국피부과학회 자료를 인용한 답변",
  "米国皮膚科学会を引用した回答",
  "引用美国皮肤科学会资料的回答"
 ],
 "thirdText": [
  "The American Academy of Dermatology was a frequent source. Shopping rankings and product comparisons also appeared.",
  "미국피부과학회 자료가 자주 쓰였습니다. 쇼핑몰 순위와 제품 비교 기사도 인용됐습니다.",
  "米国皮膚科学会の資料がよく使われました。通販サイトのランキングや商品比較記事も引用されています。",
  "美国皮肤科学会的资料被频繁引用。购物平台的榜单和产品对比文章也出现在引用中。"
 ],
 "score": [
  "JW Lab’s GEO score",
  "JW Lab GEO 점수",
  "JW LabのGEOスコア",
  "JW Lab 的 GEO 评分"
 ],
 "scoreText": [
  "Our score combines mentions, top-three placements, share of voice and citations to the brand’s own site. Brand A scored zero on all four in this test.",
  "브랜드 언급률, 상위 세 곳 진입률, 언급 점유율, 자사몰 인용률을 합산한 자체 지표입니다. 이번 조사에서 A사는 네 항목 모두 0점이었습니다.",
  "言及率、上位3位への登場率、言及シェア、自社サイトの引用率を加重集計した独自指標です。今回、A社は全項目で0点でした。",
  "这项内部指标对提及率、进入前三的比例、声量份额和官网引用率加权计分。此次测试中，A 在四项上的得分均为零。"
 ],
 "issues": [
  "What we noticed on the store’s website",
  "공식몰을 살펴보니",
  "公式ストアで気づいたこと",
  "官网上有哪些值得注意的地方？"
 ],
 "issueA": [
  "The llms.txt file still held the platform’s default template. It said nothing about the brand.",
  "llms.txt에는 쇼핑몰 플랫폼의 기본 양식만 남아 있었고 브랜드 설명은 없었습니다.",
  "llms.txtは通販プラットフォームの初期テンプレートのままで、ブランドの説明がありませんでした。",
  "llms.txt 沿用了电商平台的默认模板，没有介绍品牌。"
 ],
 "issueB": [
  "Among 236 sitemap URLs we found no articles, FAQs or support pages answering customers’ questions.",
  "사이트맵에 등록된 URL 236개에서 고객 질문에 답하는 글이나 FAQ, 고객지원 페이지를 찾지 못했습니다.",
  "サイトマップの236件のURLからは、顧客の疑問に答える記事やFAQ、サポートページが見つかりませんでした。",
  "在站点地图收录的 236 个网址中，我们没找到回答顾客问题的文章、常见问题或客服页面。"
 ],
 "issueC": [
  "The featured product’s 81 reviews were in a separate review app. Two competing pages that ChatGPT cited showed 539 and 1,566 reviews. This comparison alone can’t explain why a page was cited.",
  "대표 상품 후기 81건은 리뷰 앱 안에 있었습니다. 인용된 경쟁사 상품 페이지 두 곳에는 각각 539건과 1,566건이 있었습니다. 이 차이만으로 인용 여부를 설명할 수는 없습니다.",
  "主力商品のレビュー81件は別のレビューアプリ内にありました。引用された競合の商品ページはそれぞれ539件と1,566件。件数の差だけで引用の理由は判断できません。",
  "主打产品的 81 条评价只出现在评论应用内。被引用的两个竞品页面分别有 539 条和 1,566 条评价。仅凭数量差异无法推断引用原因。"
 ],
 "process": [
  "What you get and when",
  "진단 절차와 소요 시간",
  "診断の流れと所要日数",
  "交付内容和时间"
 ],
 "mini": [
  "Free initial check. We try three questions and share what comes up within two business days.",
  "무료로 질문 3개를 먼저 살펴보고 영업일 기준 이틀 안에 결과를 알려 드립니다.",
  "まず3問を無料で調べ、2営業日以内に結果をお知らせします。",
  "免费初查 3 个问题，两个工作日内反馈结果。"
 ],
 "report": [
  "Full audit. In three business days you get a 12-page report covering 12 questions, cited sources, a comparison with 40 competitors and priorities for the next 90 days.",
  "본 진단은 영업일 기준 3일이 걸립니다. 질문 12개에 대한 답변과 인용 출처, 경쟁사 40곳과의 비교, 90일간의 개선 우선순위를 12쪽 보고서에 담습니다.",
  "本診断は3営業日。12問の回答と引用元、競合40社との比較、今後90日間の改善の優先順位を全12ページにまとめます。",
  "正式诊断需 3 个工作日。12 页报告涵盖 12 个问题的回答和引用来源、与 40 家竞品的对比，以及未来 90 天的改进重点。"
 ],
 "repeat": [
  "Four weeks later, we repeat the same 12 questions under the same conditions to see what changed.",
  "4주 뒤 같은 조건에서 같은 질문 12개로 다시 측정해 달라진 점을 확인합니다.",
  "4週間後に同じ条件で同じ12問を試し、変化を確かめます。",
  "4 周后，在相同条件下重测这 12 个问题，观察变化。"
 ],
 "conditions": [
  "How we ran the test",
  "측정 조건과 연락처",
  "調査条件とお問い合わせ",
  "测试条件与联系方式"
 ],
 "conditionText": [
  "On December 10, 2026, we asked ChatGPT 6 Pro each question in a fresh chat with web search on. We saved the full answers and links. This was one run. Repeating it can change a result by a question or two. An anonymized sample is available on request.",
  "2026년 12월 10일, 웹 검색을 켠 ChatGPT 6 Pro에 질문마다 새 대화를 열어 답변 전문과 인용 링크를 기록했습니다. 한 번 측정한 결과라 다시 물으면 한두 문항 정도 달라질 수 있습니다. 요청하시면 브랜드명을 가린 예시를 보내 드립니다.",
  "2026年12月10日、ウェブ検索を有効にしたChatGPT 6 Proで、質問ごとに新しいチャットを開き、回答全文と引用先を記録しました。1回の調査のため、再測定では1〜2問ほど結果が変わる場合があります。ご希望の方には匿名化したサンプルをお送りします。",
  "2026 年 12 月 10 日，我们开启 ChatGPT 6 Pro 的联网搜索，每个问题都用新对话提问，保存完整回答和引用链接。这是单次测试，复测时可能有一两个问题的结果不同。如需匿名样本，欢迎来信。"
 ],
 "company": [
  "JW Lab · Jiwoong Kim",
  "제이더블유랩 · 대표 김지웅",
  "JW Lab · 代表 Jiwoong Kim",
  "JW Lab · 负责人 Jiwoong Kim"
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
  "Research notes",
  "연구 노트",
  "研究ノート",
  "研究笔记"
 ],
 "notesDesc": [
  "Five notes on building an AI system to test investment ideas.",
  "AI로 투자 가설을 검증하는 시스템을 만들며 쓴 글 다섯 편입니다.",
  "AIで投資の仮説を検証する仕組みを作りながら書いた5本のノートです。",
  "在搭建 AI 投资假设检验系统时写下的五篇笔记。"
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
 "next": [
  "Next",
  "다음 글",
  "次のノート",
  "下一篇"
 ],
 "edition": [
  "Quant research",
  "퀀트 연구 · 한국어 편집본",
  "クオンツ研究 · 日本語編集版",
  "量化研究 · 中文编译版"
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
 "creative": [
  "Creative Technology",
  "크리에이티브 테크",
  "クリエイティブ技術",
  "创意科技"
 ],
 "creativeSub": [
  "See music take shape",
  "소리와 손끝으로 빛을 움직입니다",
  "音と指先で光を動かす",
  "用声音和触摸改变光的形态"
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
  "Listen for the pause before the drop. The particles draw together, then scatter as the beat returns.",
  "드롭 직전의 짧은 정적에 귀를 기울여 보세요. 한곳에 모인 빛이 비트가 돌아오는 순간 흩어집니다.",
  "ドロップ直前の短い静けさに耳を澄ませてください。集まった光が、ビートの戻る瞬間に弾けます。",
  "听听节拍落下前那片刻的安静。光点聚拢，在节拍回来的瞬间散开。"
 ],
 "artHow": [
  "We mapped the track’s rhythm and intensity in advance. Your browser draws the particles as the song plays. Touch the light and you change its path.",
  "곡의 리듬과 강약을 미리 분석해 두었어요. 브라우저가 재생 위치에 맞춰 입자를 그리는 동안 손끝으로 빛의 흐름을 바꿀 수 있습니다.",
  "あらかじめ解析した曲のリズムと強弱をもとに、ブラウザが再生に合わせて粒子を描きます。光に触れると、その流れが変わります。",
  "我们提前分析了这首曲子的节奏和强弱。浏览器随播放进度实时绘制粒子，你可以用指尖改变光的走向。"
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
  "I keep coming back to the same question. What becomes visible when you put observations side by side? In a market, it might be a strategy that only worked for a season. In a notebook, a connection between ideas written months apart. In AI answers, the brands that keep coming up. On this site, you can see a rhythm in the way light moves.",
  "제가 자주 돌아오는 질문이 있습니다. 따로 보던 것들을 나란히 놓으면 무엇이 보일까? 시장에서는 특정 시기에만 통했던 전략이, 메모에서는 몇 달 간격으로 떠올린 생각의 연결이 보입니다. AI 답변을 모으면 유독 자주 추천되는 브랜드가 보이고, 이 화면에서는 빛의 움직임으로 음악의 리듬이 보입니다.",
  "一つずつ見ていたものを並べると、何が見えてくるだろう。何度も立ち返る問いです。市場ではある時期にしか通用しなかった戦略が、メモでは数か月を隔てた発想のつながりが浮かびます。AIの回答を並べると繰り返し薦められるブランドが見え、この画面では光の動きに音楽のリズムが見えます。",
  "我常常回到同一个问题。把一次次观察放在一起，能看到什么？在市场里，可能是一个只在某段时间有效的策略。在笔记里，是相隔几个月的两个想法之间的联系。对照 AI 的回答，会发现哪些品牌总被推荐。在这个页面上，光的运动让你看见音乐的节奏。"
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
   if(page.dataset.head)document.title=get(page.dataset.head)+' · JW Lab'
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
    lang=value
    remember()
    history.replaceState(history.state,'',point(location.href))
    if(document.querySelector('article[data-paper]')){location.reload();return}
    apply()
    document.dispatchEvent(new Event('lab-language'))
 }
 picker.addEventListener('change',()=>select(picker.value))
 window.addEventListener('pageshow',e=>{if(e.persisted&&read()!==lang&&keys.includes(read()))select(read())})
 if(location.search.includes('lang='))remember()
 if(document.querySelector('article[data-paper]')&&lang!=='en'){
    const fragment=document.getElementById('edition-'+lang)
    if(fragment)document.querySelector('article').replaceChildren(fragment.content.cloneNode(true))
 }
 apply()
 return {get,apply,point,select}
})()
