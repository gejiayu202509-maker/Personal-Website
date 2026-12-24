/* Original, deterministic portfolio simulation. No external API or persisted visitor data. */
(() => {
  'use strict';
  const topics = [
    {
      id:'quiet', label:'01 / CAMPUS WELLBEING',
      question:'Should our school create a quiet room for students during lunch?',
      intro:'Our student council has one unused classroom. Discuss how students could benefit from a quiet space, what rules would work and whether it is worth a trial.',
      opening:'I would like a quiet room because the playground gets crowded at lunchtime. It could help students who need a break. What do you think?',
      pass:'I see another benefit: students who have nowhere peaceful to read could use it too. We should probably set some limits.',
      first:[
        {label:'赞同并扩展 · Build on', text:'I agree with Maya. A quiet room could also help students prepare for afternoon lessons, especially before a test.', follow:'That is a good point about afternoon lessons. We should make sure the room stays quiet without turning it into another classroom.', c:6,v:6,i:6, why:['Acknowledges Maya and adds a distinct benefit.','Uses a clear cause-and-effect expression: could help.','Links a proposed space to a specific learning benefit.'], tip:['Ask another teammate whether they share this experience.','Try a more precise phrase, such as a designated study space.','Include a concrete example of when students might use the room.']},
        {label:'提出不同看法 · Raise a concern', text:'I understand the benefit, but I worry that a quiet room might be used by only a small group of students.', follow:'That is a fair concern about access. Perhaps we could keep it open to everyone and rotate the available seats.', c:5,v:5,i:5,why:['Recognises the previous view before disagreeing.','Uses a polite contrast and a conditional concern.','Identifies an access issue, but does not yet propose a solution.'],tip:['Invite Maya to suggest a way to make access fair.','Replace small group with a more precise description of likely users.','Suggest how a sign-up system could address the concern.']}
      ],
      afterPass:[
        {label:'回应队友 · Respond to a peer',text:'Owen makes a fair point. A reading space could be useful, provided that students with other needs also have access.',follow:'I like that you connected reading to fair access. We could reserve a few seats for anyone who needs a break.',c:6,v:6,i:6,why:['Responds directly to Owen and adds an inclusive condition.','Uses provided that to qualify an idea.','Combines two objectives: reading and fair access.'],tip:['Invite Nina to suggest a fair rule.','Try using a specific term like priority access.','Explain how the room could balance the different needs.']},
        {label:'提出条件 · Suggest a condition',text:'I think the room could work if we limit the number of people using it at the same time.',follow:'A limit would keep the space peaceful. We would need someone to check how many seats are available.',c:4,v:5,i:5,why:['Contributes a rule after hearing a peer.','Uses a conditional sentence appropriately.','Identifies a way to prevent overcrowding.'],tip:['Refer explicitly to Owen’s concern about readers.','Use the expression capacity limit.','Give a reasonable limit and explain how it would be enforced.']}
      ],
      mid:'Before we decide, I think we should consider who will supervise the quiet room, because teachers are already busy.',
      wait:'My suggestion is to ask the student council to manage it on a rotating basis, with a teacher nearby if needed.',
      interrupt:{label:'礼貌插话 · Interject politely',text:'Sorry to jump in, Nina. Could student volunteers manage a simple sign-in sheet so teachers do not have to supervise every minute?',follow:'That is a practical alternative. Volunteers could keep track of seats and ask a teacher for help only when necessary.',c:7,v:6,i:6,why:['Signals the interruption politely, names the speaker and uses a question.','Uses a relevant workplace expression, sign-in sheet.','Addresses the staffing concern with an actionable alternative.'],tip:['Pause for Nina to finish her current point after asking.','Try rotating roster as a precise alternative.','Explain how volunteers would be trained and supported.']},
      second:[
        {label:'协作解决 · Offer a solution',text:'That sounds manageable. We could use a simple volunteer roster and ask students to report any problems to a teacher.',follow:'I like that arrangement. It gives students responsibility without leaving them unsupported.',c:6,v:6,i:6,why:['Builds directly on Nina’s suggested arrangement.','Uses concrete vocabulary: volunteer roster and report problems.','Adds a workable escalation process to the proposal.'],tip:['Ask whether the others agree on the teacher’s role.','Consider a more specific expression, report an incident.','Specify who might arrange the roster.']},
        {label:'补充顾虑 · Add a concern',text:'I am not sure volunteers would be available every day. We might need a backup plan.',follow:'That makes sense. A backup could prevent the room from closing unexpectedly.',c:5,v:5,i:5,why:['Expresses a concern respectfully.','Uses understandable modal language and a useful collocation.','Raises a realistic operational risk.'],tip:['Acknowledge what Nina’s proposal gets right.','Try reliable staffing or contingency plan.','Give one specific backup arrangement.']}
      ],
      close:'We have considered access and supervision. Shall we recommend a short trial and review it with the students?',
      final:[
        {label:'总结共识 · Summarise',text:'We seem to agree on a two-week trial. The room should have limited seats, clear rules and student volunteers. We can review feedback before making it permanent.',follow:'Great. We have a concrete trial with a way to evaluate it. I think we can present that to the student council.',c:7,v:6,i:7,why:['Checks shared agreement and organises the group decision.','Uses specific operational and evaluation vocabulary.','Connects the rules, time frame and review step into a coherent conclusion.'],tip:['Ask if anybody has a remaining concern before closing.','Try evaluate its effectiveness instead of review feedback.','Suggest one success measure for the two-week trial.']},
        {label:'接受提议 · Agree to trial',text:'Yes, I support a trial. We can try it first and decide later.',follow:'Okay, a trial is our starting point. We should record our recommendations in more detail.',c:4,v:4,i:4,why:['Signals agreement, but does not acknowledge individual ideas.','Uses simple and clear vocabulary with repetition.','Accepts a direction without giving details or a review criterion.'],tip:['Summarise one point from Nina and one from Owen.','Replace try it with launch a pilot.','Give a trial length and a way to judge it.']}
      ]
    },
    {
      id:'swap',label:'02 / CAMPUS SUSTAINABILITY',
      question:'Should our school hold a monthly school-supply swap fair?',
      intro:'The school wants to reduce waste from unused notebooks, stationery and art materials. Discuss how a swap fair could work, which items should be accepted and how to measure its impact.',
      opening:'A lot of usable stationery gets thrown away at the end of term. I think a swap fair could reduce waste and help students save money. What are your thoughts?',
      pass:'We could also include leftover art supplies, as long as they are clean and usable. It might help students who cannot buy everything new.',
      first:[
        {label:'赞同并扩展 · Build on',text:'I agree with Maya. A swap fair could also encourage students to check what they already own before buying new supplies.',follow:'That could change our habits beyond the fair itself. We should make the reuse message part of the event.',c:6,v:6,i:6,why:['Acknowledges Maya and extends her idea.','Uses a precise phrase about buying behaviour.','Connects the event to longer-term waste reduction.'],tip:['Ask whether the others have noticed similar habits.','Try conscious consumption to express the idea precisely.','Give an example of a commonly unused school supply.']},
        {label:'提出不同看法 · Raise a concern',text:'I see the benefits, but I worry that people might bring broken items instead of things that others can use.',follow:'That is a reasonable concern. We could set clear rules about the condition of donated items.',c:5,v:5,i:5,why:['Raises an opposing concern without dismissing Maya.','Uses a clear contrast with instead of.','Identifies a quality-control problem.'],tip:['Ask Maya how she would handle donated items.','Use the term minimum condition standard.','Suggest a simple screening rule for items.']}
      ],
      afterPass:[
        {label:'回应队友 · Respond to a peer',text:'Owen, I like your idea of including art supplies. We could accept them if they are complete, clean and safe to share.',follow:'That gives us a practical rule. Students could read the criteria before bringing their supplies.',c:6,v:6,i:6,why:['Uses Owen’s idea and develops it collaboratively.','Lists clear and relevant acceptance criteria.','Adds a practical safety and quality condition.'],tip:['Ask Nina how students could check the criteria.','Try usable condition to combine the criteria.','Explain how the criteria would be communicated.']},
        {label:'提出条件 · Suggest a condition',text:'I think we should only accept items that students would be happy to use themselves.',follow:'That is a useful starting point. We might also need a list of things that should not be accepted.',c:4,v:5,i:5,why:['Contributes a useful idea after a teammate speaks.','Uses a relative clause to define an acceptable item.','Proposes a general quality guideline.'],tip:['Connect your point to Owen’s art-supply proposal.','Use reusable items rather than things.','Add one example of something to reject.']}
      ],
      mid:'Another issue is fairness. If someone arrives early, they might take all the most useful supplies before others get there.',
      wait:'Maybe we should give students one token for each suitable item they bring, but also leave a few free items for anyone who needs them.',
      interrupt:{label:'礼貌插话 · Interject politely',text:'Sorry to interrupt, Nina. Could we set aside some basic supplies for students who arrive late, rather than giving everything away at once?',follow:'Good idea. Reserving some items for later arrivals would make the event more inclusive.',c:7,v:6,i:6,why:['Uses a courteous interruption and responds to Nina’s fairness concern.','Uses set aside and rather than appropriately.','Suggests a specific distribution rule for equal access.'],tip:['Let Nina finish her alternative before asking others to decide.','Try reserve a portion for late arrivals.','Define how many items should be set aside.']},
      second:[
        {label:'协作解决 · Offer a solution',text:'I like the token idea. We could also cap the number of items each student can take during the first half hour.',follow:'A temporary limit could help prevent a few students from taking everything.',c:6,v:6,i:6,why:['Builds directly on Nina’s token proposal.','Uses precise vocabulary: cap the number and first half hour.','Adds a specific way to distribute items more evenly.'],tip:['Check whether Nina thinks a cap fits her token system.','Try an initial collection limit.','Suggest a reasonable number of items per student.']},
        {label:'补充顾虑 · Add a concern',text:'I worry the token system might be hard to organise. We should keep the rules simple.',follow:'That is worth thinking about. A simple rule may be easier for volunteers to apply consistently.',c:5,v:5,i:5,why:['Respectfully highlights a limitation of a peer’s suggestion.','Uses conditional language clearly.','Identifies the trade-off between fairness and complexity.'],tip:['Suggest one part of the token idea worth keeping.','Use administrative burden to name the difficulty.','Offer a simpler alternative.']}
      ],
      close:'We have discussed item quality and fair access. How should we finish our proposal and measure whether the event is useful?',
      final:[
        {label:'总结共识 · Summarise',text:'We can start with one fair, accept usable supplies and apply a fair collection rule. Afterwards, we should count how many items are reused and ask students for feedback.',follow:'That gives us rules and a clear way to measure the result. We can recommend the pilot to the student council.',c:7,v:6,i:7,why:['Pulls together the group’s discussion and suggests next steps.','Uses precise language about monitoring and distribution.','Links the event rules to measurable reuse and student feedback.'],tip:['Confirm whether the other teammates agree before closing.','Try tracking the number of items redistributed.','Suggest a target to decide whether to hold a second fair.']},
        {label:'接受提议 · Agree to trial',text:'I agree that we should try a fair and ask people if they liked it.',follow:'That is a useful start. We can add concrete rules and measurements to the written plan.',c:4,v:4,i:4,why:['Agrees with the group’s direction.','Uses straightforward phrasing but limited detail.','Suggests an initial event and feedback, without specific criteria.'],tip:['Refer to the quality and fairness ideas raised by the group.','Try pilot event and participant feedback.','Decide what the group will count or measure.']}
      ]
    }
  ];
  const people = [
    { name: 'You', role: 'Student 1', seat: 'left', style: 'student' },
    { name: 'Maya', role: 'AI 1', seat: 'top', style: 'maya' },
    { name: 'Owen', role: 'AI 2', seat: 'right', style: 'owen' },
    { name: 'Nina', role: 'AI 3', seat: 'bottom', style: 'nina' }
  ];
  const byName = new Map(people.map(person => [person.name, person]));
  const app = document.getElementById('demo-app');
  let chosen = topics[0].id;
  let state = null;

  function element(tag, attributes = {}, contents = []) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) {
      if (key === 'text') node.textContent = value;
      else node.setAttribute(key, value);
    }
    node.append(...contents);
    return node;
  }

  function button(label, action, fn, variant = '') {
    const node = element('button', { type: 'button', class: 'demo-button ' + variant, 'data-action': action, text: label });
    node.addEventListener('click', fn);
    return node;
  }

  function show(phase, content, move = true) {
    app.dataset.phase = phase;
    app.replaceChildren(content);
    if (!move) return;
    const heading = app.querySelector('h2');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    app.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function setup(move = false) {
    state = null;
    const select = element('select', { id: 'demo-topic' }, topics.map(topic =>
      element('option', { value: topic.id, lang: 'en', text: topic.question })
    ));
    select.value = chosen;
    const task = element('p', { class: 'demo-task-preview', lang: 'en' });
    const panel = element('section', { class: 'demo-panel demo-config' }, [
      element('h2', { text: 'Set up your group' }),
      element('div', { class: 'demo-field' }, [
        element('span', { class: 'demo-field-label', text: '练习模式 · Practice type' }),
        element('p', { class: 'demo-field-value', lang: 'en', text: 'DSE Group Discussion' })
      ]),
      element('div', { class: 'demo-field' }, [
        element('label', { for: 'demo-topic', text: '讨论题目 · Discussion topic' }), select, task
      ]),
      element('dl', { class: 'demo-counts' }, [
        element('dt', { text: '学生 · Students' }), element('dd', { text: '1' }),
        element('dt', { text: '模拟队友 · AI partners' }), element('dd', { text: '3' })
      ])
    ]);
    let roomPreview = element('div');
    const workspace = element('div', { class: 'demo-workspace' }, [panel, roomPreview]);
    function updateTopic() {
      const topic = topics.find(item => item.id === select.value);
      chosen = topic.id;
      task.textContent = topic.intro;
      const preview = roomShell('Your discussion room', '小组讨论室 · Discussion room', '00:00', false);
      const stage = table(topic, null);
      const actions = element('div', { class: 'demo-room-actions' }, [
        button('开始讨论 · Start discussion', 'start', () => start(topic.id), 'demo-primary')
      ]);
      preview.body.append(stage, actions);
      roomPreview.replaceWith(preview.panel);
      roomPreview = preview.panel;
    }
    select.addEventListener('change', updateTopic);
    updateTopic();
    show('setup', workspace, move);
  }

  function say(person, text, note = '', response = null) {
    state.transcript.push({ person, text, note, response, included: true });
  }

  function start(id) {
    const topic = topics.find(item => item.id === id);
    if (!topic) return;
    chosen = id;
    state = { topic, stage: 'first', transcript: [], startedAt: Date.now() };
    say('Maya', topic.opening, '开场 · Opening');
    room(true);
  }

  function choose(action, nextStage, replyFrom, note = '') {
    say('You', action.text, note, action);
    say(replyFrom, action.follow);
    state.stage = nextStage;
    if (nextStage === 'peer') say('Nina', state.topic.mid);
    if (nextStage === 'last') say('Maya', state.topic.close);
    if (nextStage === 'complete') review();
    else room();
  }

  function pass() {
    say('Owen', state.topic.pass, '交棒 · Handover');
    state.stage = 'afterPass';
    room();
  }

  function waitTurn() {
    say('Nina', state.topic.wait);
    state.stage = 'second';
    room();
  }

  function avatar(person) {
    return element('span', { class: 'demo-avatar demo-avatar--' + person.style, 'aria-hidden': 'true' }, [
      element('span', { class: 'demo-avatar-body' }),
      element('span', { class: 'demo-avatar-head' }, [
        element('span', { class: 'demo-avatar-face' })
      ])
    ]);
  }

  function table(topic, active) {
    const status = active === 'You' ? 'Your turn' : active ? active + ' has the floor' : 'Ready when you are';
    const stage = element('div', { class: 'demo-stage', 'aria-label': '四席讨论桌 Four-seat discussion table' }, [
      element('div', { class: 'demo-table' }, [
        element('span', { class: 'demo-topic-icon', 'aria-hidden': 'true' }, [element('i'), element('i'), element('i')]),
        element('span', { class: 'demo-table-label', text: 'Discussion topic' }),
        element('p', { lang: 'en', text: topic.question }),
        element('span', { class: 'demo-floor', role: 'status' }, [
          element('span', { class: 'demo-floor-bars', 'aria-hidden': 'true' }, [element('i'), element('i'), element('i')]),
          status
        ])
      ])
    ]);
    for (const person of people) {
      stage.append(element('div', { class: 'demo-seat demo-seat--' + person.seat, 'data-active': String(person.name === active) }, [
        avatar(person),
        element('strong', { text: person.name }),
        element('small', { text: person.role })
      ]));
    }
    return stage;
  }

  function timeText(ms) {
    const seconds = Math.max(0, Math.floor(ms / 1000));
    return [Math.floor(seconds / 60), seconds % 60].map(unit => String(unit).padStart(2, '0')).join(':');
  }

  function roomShell(title, subtitle, time, active) {
    const clock = element('time', { 'data-demo-clock': '', 'aria-label': 'Elapsed time', text: time });
    const body = element('div', { class: 'demo-room-content' });
    const panel = element('section', { class: 'demo-panel demo-room' }, [
      element('header', { class: 'demo-room-head' }, [
        element('div', {}, [element('h2', { text: title }), element('p', { text: subtitle })]),
        element('div', { class: 'demo-timer', 'data-running': String(active) }, [
          element('span', { 'aria-hidden': 'true' }), clock
        ])
      ]),
      body
    ]);
    return { panel, body };
  }

  function transcriptLine(line, number) {
    return element('li', { class: 'demo-turn', 'data-person': line.person }, [
      avatar(byName.get(line.person)),
      element('div', {}, [
        element('strong', { text: (number ? number + '. ' : '') + line.person }),
        ...(line.note ? [element('span', { class: 'demo-turn-note', text: line.note })] : []),
        element('p', { lang: 'en', text: line.text })
      ])
    ]);
  }

  function responseButton(action, fn, id) {
    const node = button('', id, fn, 'demo-choice');
    node.append(element('strong', { text: action.label }), element('span', { lang: 'en', text: action.text }));
    return node;
  }

  function discussionControls() {
    const { stage, topic } = state;
    const choices = element('div', { class: 'demo-choices' });
    const actions = element('div', { class: 'demo-room-actions' });
    let label = '选择回应 · Choose a response';
    if (stage === 'peer') {
      label = 'Nina 正在发言 · Nina has the floor';
      choices.append(
        responseButton(topic.interrupt, () => choose(topic.interrupt, 'last', 'Nina', '礼貌插话 · Interjection'), 'interrupt'),
        button('等 Nina 说完 · Let Nina finish', 'wait', waitTurn)
      );
    } else {
      const options = stage === 'last' ? topic.final : topic[stage];
      const next = { first: 'peer', afterPass: 'peer', second: 'last', last: 'complete' }[stage];
      if (stage === 'last') label = '总结讨论 · Close the discussion';
      for (const [index, response] of options.entries()) {
        choices.append(responseButton(response, () => choose(response, next, 'Owen'), stage + '-' + index));
      }
      if (stage === 'first') actions.append(button('交棒给 Owen · Pass to Owen', 'pass', pass));
    }
    const stop = button('结束讨论 · Stop', 'stop', review, 'demo-stop');
    stop.disabled = !state.transcript.some(line => line.response);
    actions.append(stop);
    return element('div', { class: 'demo-controls' }, [element('h3', { text: label }), choices, actions]);
  }

  function room(move = false) {
    const { topic, stage, transcript, startedAt } = state;
    const shell = roomShell('Your discussion room', '模拟讨论 · Simulated discussion', timeText(Date.now() - startedAt), true);
    const task = element('section', { class: 'demo-reading' }, [
      element('h3', { text: '讨论任务 · Discussion task' }),
      element('h4', { lang: 'en', text: topic.question }),
      element('p', { lang: 'en', text: topic.intro }),
      element('h3', { class: 'demo-transcript-title', text: '讨论记录 · Transcript' })
    ]);
    const lines = element('ol', { class: 'demo-dialogue', tabindex: '0', 'aria-label': 'Discussion transcript' }, transcript.map(line => transcriptLine(line)));
    task.append(lines);
    const latest = element('div', { class: 'demo-latest' }, [
      element('h3', { text: '最新发言 · Latest turn' }),
      element('ol', { 'aria-label': 'Latest turn' }, [transcriptLine(transcript.at(-1))])
    ]);
    shell.body.append(element('div', { class: 'demo-live-grid' }, [
      task,
      element('div', { class: 'demo-conversation' }, [
        table(topic, stage === 'peer' ? 'Nina' : 'You'), latest, discussionControls()
      ])
    ]));
    show('discussion', shell.panel, move);
    lines.scrollTop = lines.scrollHeight;
    if (!move) app.querySelector('.demo-choices button').focus({ preventScroll: true });
  }

  function review() {
    const submit = button('查看反馈 · View feedback', 'report', report, 'demo-primary');
    const count = element('p', { class: 'demo-muted', role: 'status' });
    function updateCount() {
      const total = state.transcript.filter(line => line.included && line.response).length;
      count.textContent = '保留 ' + total + ' 段学生发言 · ' + total + ' student turns selected';
      submit.disabled = total === 0;
    }
    const turns = state.transcript.map((line, index) => {
      const node = transcriptLine(line, index + 1);
      if (line.response) {
        const checkbox = element('input', { type: 'checkbox', 'data-action': 'include-turn' });
        checkbox.checked = line.included;
        checkbox.addEventListener('change', () => {
          line.included = checkbox.checked;
          updateCount();
        });
        node.lastElementChild.append(element('label', { class: 'demo-review-check' }, [
          checkbox, '纳入反馈 · Include turn ' + (index + 1)
        ]));
      }
      return node;
    });
    const panel = element('section', { class: 'demo-panel demo-review' }, [
      element('header', { class: 'demo-section-head' }, [
        element('div', {}, [element('h2', { text: '核对发言 · Review & submit' }), count]),
        submit
      ]),
      element('p', { class: 'demo-muted', lang: 'en', text: state.topic.question }),
      element('ol', { class: 'demo-review-turns', 'aria-label': 'Review transcript' }, turns),
      sessionActions()
    ]);
    updateCount();
    show('review', panel);
  }

  const metrics = [
    { zh: '沟通策略', en: 'Communication strategies', key: 'c', index: 0 },
    { zh: '词汇与语言', en: 'Vocabulary & language', key: 'v', index: 1 },
    { zh: '观点与组织', en: 'Ideas & organisation', key: 'i', index: 2 }
  ];

  function sessionActions() {
    return element('div', { class: 'demo-room-actions demo-restart' }, [
      button('重练本题 · Play again', 'restart', () => start(state.topic.id)),
      button('换题 · Change topic', 'change', () => setup(true))
    ]);
  }

  function report() {
    const selected = state.transcript.filter(line => line.included && line.response).map(line => line.response);
    const scores = metrics.map(metric => {
      // The scoring data belongs to each scripted response, so evidence always matches a retained turn.
      const evidence = selected.reduce((weakest, response) => response[metric.key] < weakest[metric.key] ? response : weakest);
      const score = Math.round(selected.reduce((sum, response) => sum + response[metric.key], 0) / selected.length);
      return { ...metric, score: score + '/7', quote: evidence.text, reason: evidence.why[metric.index], tip: evidence.tip[metric.index] };
    });
    scores.push({
      zh: '发音与表达', en: 'Pronunciation & delivery', score: '未评估',
      quote: null,
      reason: 'Pronunciation and delivery require audio. This demo uses scripted text.',
      tip: 'Build in a short pause between ideas, then stress the words that carry your main point.'
    });
    const detail = element('section', { class: 'demo-feedback-detail', 'aria-live': 'polite' });
    const tiles = scores.map((item, index) => {
      const tile = button('', 'dimension-' + index, () => selectScore(index), 'demo-domain');
      tile.setAttribute('aria-controls', 'demo-dimension-detail');
      tile.append(
        element('strong', { text: item.zh }),
        element('span', { lang: 'en', text: item.en }),
        element('b', { class: 'demo-score', text: item.score })
      );
      return tile;
    });
    detail.id = 'demo-dimension-detail';
    function selectScore(index) {
      const item = scores[index];
      tiles.forEach((tile, position) => tile.setAttribute('aria-pressed', String(position === index)));
      detail.replaceChildren(
        element('h3', {}, [item.zh + ' ', element('span', { lang: 'en', text: item.en })]),
        ...(item.quote ? [element('h4', { text: '发言证据 · Evidence' }), element('blockquote', { lang: 'en', text: item.quote })] : []),
        element('h4', { text: '反馈 · Feedback' }),
        element('p', { lang: 'en', text: item.reason }),
        element('h4', { text: '练习建议 · Next step' }),
        element('p', { lang: 'en', text: item.tip })
      );
    }
    selectScore(0);
    const panel = element('section', { class: 'demo-panel demo-report' }, [
      element('header', { class: 'demo-section-head' }, [
        element('h2', { text: '讨论反馈 · Discussion feedback' }),
        button('返回发言记录 · Review transcript', 'review', review)
      ]),
      element('p', { class: 'demo-muted', text: '模拟评分 · Sample scores' }),
      element('div', { class: 'demo-feedback-hero' }, [
        element('div', {}, [
          element('span', { class: 'demo-feedback-kicker', text: 'Student 1 · You' }),
          element('h3', { lang: 'en', text: state.topic.question })
        ]),
        element('div', { class: 'demo-feedback-status' }, [
          element('strong', { text: String(selected.length) }),
          element('span', { text: '学生发言 · Student turns' })
        ])
      ]),
      element('div', { class: 'demo-score-grid', role: 'group', 'aria-label': '评分维度 Feedback dimensions' }, tiles),
      detail,
      sessionActions()
    ]);
    show('report', panel);
  }

  window.setInterval(() => {
    if (app.dataset.phase !== 'discussion') return;
    app.querySelector('[data-demo-clock]').textContent = timeText(Date.now() - state.startedAt);
  }, 1000);

  setup();
})();
