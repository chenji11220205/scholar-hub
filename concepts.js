// The index matches the existing review deck so saved progress remains valid.
const seminar = [
{
 question:'谁决定了国家追求什么目标？',
 argument:'把政府的政策直接归因于强势集团，会遗漏一个环节：官僚组织和政治领导人也可能基于领土安全、财政汲取或组织存续形成自己的偏好。研究自主性，要先界定哪个国家机关、面对哪些社会力量、在哪一项决策上有多大行动空间。一个部门在产业政策上具有自主性，并不保证它在土地政策上同样如此。',
 mechanism:'组织掌握独立的信息与资源，可以提出自己的政策方案。如果关键任命、预算或执行渠道高度依赖某一集团，该集团就可能在议程形成阶段排除不合意的选项。',
 test:'假设地方政府扶持某产业，企业也从中获利。结果本身同时符合“政府自主规划”和“企业游说成功”。可以对照企业最初的诉求、部门草案的版本变化和最后保留下来的约束条款，重建谁先提出方案，以及谁有能力拒绝谁。',
 people:[['西达·斯考切波','Theda Skocpol','历史比较社会学家。她把革命与国家组织放回国际竞争、阶级结构和制度历史中考察。在“把国家带回来”的研究议程中，她区分国家官员形成自身目标与实现这些目标的能力。','Bringing the State Back In: Strategies of Analysis in Current Research（1985）','https://www.cambridge.org/core/books/abs/bringing-the-state-back-in/bringing-the-state-back-in-strategies-of-analysis-in-current-research/B0C3ED9DB395D236BB9195FCBA7CE910']],
 compare:'自主性追问目标从何而来，能力追问目标能否实现。官员可以自主决定改革，同时缺少把改革推向基层的人员和资源。',related:[1,2]},
{
 question:'同样写进法律的政策，为什么在不同地方产生不同效果？',
 argument:'国家能力需要分解到具体任务。征税需要识别税基和征收收入，执行监管需要信息、人员与持续执法，保障产权又涉及登记、裁判与执行。不同能力可以互相支持，也可能发展不均。比较国家之前，应先说明要比较哪项任务、哪个层级和哪个时期。',
 mechanism:'建设税册、培训人员、维持法院等投资提高未来行动的可行性。预期政策收益由谁分享，以及执政者如何看待未来，会改变当下是否愿意作这些投资。',
 test:'某县税收增长可能来自商品价格上涨。若要说明征收能力提高，可同时观察税基覆盖、相近税率下的征收缺口，以及景气回落后新登记体系是否仍能工作。',
 people:[['蒂莫西·贝斯利与托尔斯滕·佩尔松','Timothy Besley & Torsten Persson','两位政治经济学者把国家能力看作历届政府投资积累的结果。他们分别建模财政能力与法律能力，讨论共同利益、政治稳定和制度安排如何影响投资动机。','The Origins of State Capacity: Property Rights, Taxation, and Politics（2009）','https://doi.org/10.1257/aer.99.4.1218']],
 compare:'意愿、资源存量和组织能力应分别考察。偶然完成一次任务，与在常规条件下可重复地履行同一职能，是两种不同的证据。',related:[0,3]},
{
 question:'产业官僚如何既了解企业，又能对企业提出要求？',
 argument:'产业升级面临两类信息问题。政府远离企业，很难判断技术瓶颈与投资风险；与少数企业联系过密，又可能把公共资源用于维持既有利益。嵌入式自主性关注两种组织条件如何组合：内部具有凝聚力的官僚体系，以及连接政府与生产者的稳定社会网络。',
 mechanism:'职业化招募与相对稳定的晋升预期有助于官员形成共同目标。持续的政企沟通使技术与市场信息得以流动。前者支持政府筛选要求，后者帮助政府调整政策，两者的配合才构成理论解释。',
 test:'埃文斯比较巴西、印度和韩国的计算机产业。把这一框架用于越南时，可先问：产业主管部门从哪些企业获得信息？承诺未兑现时能否调整支持？会议次数只能说明存在联系，无法独自识别互惠协作或利益俘获。',
 people:[['彼得·埃文斯','Peter Evans','比较政治经济学与发展社会学学者。他通过国家组织、国内企业和跨国资本的关系解释产业转型差异，将官僚体系的内部组织与外部社会联系纳入同一分析。','Embedded Autonomy: States and Industrial Transformation（1995）','https://www.jstor.org/stable/j.ctt7t0sr']],
 compare:'发展型国家是对一类国家发展取向与制度特征的概括。嵌入式自主性提供其中一种组织机制，可以进一步追问它是否只在特定产业或历史时期成立。',related:[0,1]},
{
 question:'中央有权发号施令，地方就一定会执行吗？',
 argument:'基础性权力关注国家穿透社会、在整个领土上经常性落实决定的组织能力。交通、通信、档案和地方行政网络让中央获得信息并协调行动。分析时要区分国家高层能决定什么，以及这些决定能够抵达哪些人群和地区。',
 mechanism:'基层登记让人口和资源更可识别，交通与通信降低跨地区协调成本，稳定的执行组织把一次性命令转化为常规行政活动。',
 test:'比较一项补贴在两个县的覆盖范围。若资格规则相同，应分别检查对象识别、拨款传递、基层核验与申诉渠道，以定位决定在哪个环节失效。',
 people:[['迈克尔·曼','Michael Mann','历史社会学家，从权力的组织方式分析国家。他区分国家精英绕过社会协商采取行动的专断性权力，以及国家通过社会组织落实决策的基础性权力。两者是可以独立变化的维度。','The Autonomous Power of the State: Its Origins, Mechanisms and Results（1984）','https://doi.org/10.1017/S0003975600004239']],
 compare:'一个需要广泛协商、领导人受到约束的国家，仍然可能拥有覆盖全国的征税系统。不能由政体标签直接推出基础性权力强弱。',related:[1,0]},
{
 question:'为何一种制度即使受到批评，转换到另一种安排仍然困难？',
 argument:'路径依赖要求解释早期选择如何改变后续选择的相对收益。最初可能存在多条可行路径；一旦采用某种安排，组织投资、学习经验、利益联盟与协调预期便可能围绕它积累。研究重点是找出这种反馈发生的时序。',
 mechanism:'政策逐渐产生受益者，这些人组织起来维护政策；与此同时，执行机构投入专用人员和设施。后来的决策者因而面对比最初更高的转换成本。',
 test:'假设两个地方沿用不同的医保结算方式。检验路径依赖可追踪早期可选方案、软件和人员投入、此后改革遭遇的阻力，并排查现行方案始终效率更高这一解释。',
 people:[['保罗·皮尔逊','Paul Pierson','历史制度主义学者，把递增收益、自我强化与政治过程结合。他重视事件发生的次序，也考察政策如何重塑利益集团和未来政治选择。','Increasing Returns, Path Dependence, and the Study of Politics（2000）','https://doi.org/10.2307/2586011']],
 compare:'长期持续是待解释的现象。要支持路径依赖，还须找到早期选择改变后来激励或成本的证据。',related:[5,7]},
{
 question:'为什么文本相同的制度，在不同地方会形成不同的实际规则？',
 argument:'非正式制度是由行动者共享、通常不成文，并在正式认可渠道之外形成和实施的规则。识别时应说明谁知道这条规则、在什么情境下它适用，以及违背规则会付出什么代价。某种行为很常见，仍可能只是个体面对相同激励作出独立选择。',
 mechanism:'参与者形成相互预期，依靠声誉、关系排斥或未来合作机会维持规则。它与正式制度的作用方向是否一致、正式制度能否有效实施，共同决定两者的互动。',
 test:'若干部普遍提前协调会议人选，可以追问：新人如何获知这种要求？绕过协调会发生什么？如果没有共享预期和制裁证据，应保留“个人办事习惯”的替代解释。',
 people:[['格蕾琴·赫尔姆克与史蒂文·列维茨基','Gretchen Helmke & Steven Levitsky','两位比较政治学者提出研究非正式制度的分类框架，区分互补、调适、替代和竞争四种关系，使研究者可以比较同一种惯例在不同正式制度环境中的作用。','Informal Institutions and Comparative Politics: A Research Agenda（2004）','https://doi.org/10.1017/S1537592704040472']],
 compare:'非正式制度既可能支持正式规则，也可能削弱其效果。违法、腐败、私人关系与非正式制度各有不同的识别条件。',related:[4,2]},
{
 question:'公民知道政府做了什么，为什么仍可能无法追责？',
 argument:'问责包含一段可以追踪的关系：某一行动者对某一监督者负有说明义务，监督者能获取信息、要求解释，并具有推动后果的权力。选举提供公民评价执政者的一条渠道，法院、审计或立法机构也可能监督其他国家机关。',
 mechanism:'信息公开使问题可见，质询把行动与责任人联系起来，调查、纠正或制裁权限使回应具有约束力。任一环节都可能因管辖权、资源或政治依赖而中断。',
 test:'审计报告披露预算偏差后，追踪责任部门是否必须答复、谁能启动调查，以及整改结果是否可核验。单凭报告数量无法判断问责是否有效。',
 people:[['吉列尔莫·奥唐奈','Guillermo O’Donnell','比较民主化研究者。他提出横向问责，关注国家机关是否依法拥有并实际愿意运用监督或制裁其他国家机关的权力。','Horizontal Accountability in New Democracies（1998）','https://www.journalofdemocracy.org/articles/horizontal-accountability-in-new-democracies/'],['安德烈亚斯·谢德勒','Andreas Schedler','从概念分析出发，将问责拆分为说明与辩护义务，以及执行或制裁的可能性。这个区分有助于识别信息公开之后仍然缺失的制度环节。','Conceptualizing Accountability（1999）','https://doi.org/10.1515/9781685854133-003']],
 compare:'回应性关注政府在多大程度上响应偏好。问责还要检查谁有权追问既有行为，以及行为者是否面临可执行的后果。',related:[1,5]},
{
 question:'大家都能从合作中获益，为什么有时仍无人愿意先付成本？',
 argument:'集体行动的难点来自个人激励与共同利益之间的落差。若成员无需贡献也能享受公共收益，个人就可能等待他人行动。能否合作取决于收益能否排除未参与者、成员能否监督彼此、组织成本与重复互动的条件。',
 mechanism:'奥尔森关注选择性激励如何改变参与和搭便车的收益。奥斯特罗姆进一步考察共同池资源使用者怎样设计边界、监督和分级制裁，使地方合作得以维持。共同池资源还存在一人使用会减少他人可用量的特点。',
 test:'一个村庄需要集资维修灌溉渠道。可以分别观察谁出工、谁用水、违规能否被发现、规则由谁制定。比较上下游的成本与收益差异，有助于解释为什么仅靠宣传共同利益仍不足以动员合作。',
 people:[['曼瑟尔·奥尔森','Mancur Olson','政治经济学者，从个体参与成本、集团规模与选择性激励解释集团组织的困难。其问题意识是共同利益在何种条件下能转化为有组织的行动。','The Logic of Collective Action（1965）','https://www.hup.harvard.edu/books/9780674537514'],['埃莉诺·奥斯特罗姆','Elinor Ostrom','制度分析学者，通过灌溉、渔业等共同池资源治理研究地方自主组织的条件。她考察实际使用中的规则及其执行，而非假定所有社群都有相同的合作能力。','Governing the Commons（1990）','https://www.cambridge.org/core/books/governing-the-commons/A8BB63BC4A1433A50A3FB92EDBBB97D5']],
 compare:'两位学者从不同层次研究合作难题。前者帮助提出个体为何参与的问题，后者帮助检验参与者能否通过自定规则改变原来的激励结构。',related:[4,5]}
];
function selectConcept(i){idx=i;shown=false;render();document.getElementById('concept-reader')?.scrollIntoView({block:'start'})}
function reader(){const entry=seminar[idx],card=cards[idx];return '<section class="page" id="concept-reader"><div class="head"><h2>政治学概念精读</h2><small>比较政治制度</small></div><div class="actions">'+cards.map((c,i)=>'<button aria-pressed="'+(idx===i)+'" class="'+(idx===i?'primary':'')+'" onclick="selectConcept('+i+')">'+c[0]+'</button>').join('')+'</div><div class="course"><small>'+card[1]+'</small><h2>'+card[0]+'</h2><b>'+entry.question+'</b><p>'+card[2]+'</p></div><h3>概念内涵</h3><p>'+entry.argument+'</p><h3>解释机制</h3><p>'+entry.mechanism+'</p><h3>重要学者与代表作</h3>'+entry.people.map(([name,en,bio,title,url])=>'<div class="scholar"><strong>'+name+'</strong><small>　'+en+'</small><p>'+bio+'</p><a target="_blank" rel="noopener" href="'+url+'">'+title+'</a></div>').join('')+'<h3>相近概念辨析</h3><p>'+entry.compare+'</p><h3>如何用证据判断？</h3><p>'+entry.test+'</p><div class="course"><small>研究生思考题</small><p>'+card[3]+'</p><button onclick="conceptNote()">写下我的回答</button></div><div class="actions">关联阅读　'+entry.related.map(i=>'<button onclick="selectConcept('+i+')">'+cards[i][0]+'</button>').join('')+'</div></section>'}
function conceptNote(){editor('概念学习笔记','问题：'+cards[idx][3]+'\n我的解释：\n需要的证据：');$('#nt').value=cards[idx][0]+' · 学习笔记'}
