window.ZHS_BANK = {
  papers: [],
  questions: [],
  cheatsheet: [],
  TOPICS: [
    '基本数据类型与表达式',
    '流程控制与循环',
    '编译预处理与宏',
    '函数与递归',
    '数组与字符串',
    '指针与动态内存',
    '结构体与链表',
    '综合程序设计'
  ],
  registerPaper(paper, questions) {
    this.papers.push(paper);
    questions.forEach(q => this.questions.push(q));
  },
  registerCheatsheet(sections) {
    sections.forEach(s => this.cheatsheet.push(s));
  }
};
