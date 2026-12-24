(function () {
  const paper = {
    id: 'exam-2024',
    title: '2024 期末真题 / 2025级模考',
    subtitle: '程序设计基础I期末考试-2024（与 2025级模考 00000968/00000969 同源去重）',
    category: 'past_exam',
    year: 2024,
    durationMinutes: 120,
    totalScore: 100,
    badge: '2024 真题 · 模考同源',
    note: '本套试卷由 2024 期末真题（00000551 选择填空 + 00000552 编程）与 2025级期末模考（00000968 + 00000969）合并去重整理，题面与官方参考答案完全一致，保留全部原始题号。',
    sections: [
      { key: 'single', title: '一、单项选择题', desc: '每小题 2 分，共 40 分' },
      { key: 'reading', title: '二、阅读程序', desc: '每小题 5 分，共 20 分' },
      { key: 'complete', title: '三、完善程序', desc: '共 10 分（4 分 + 6 分）' },
      { key: 'coding', title: '四、程序设计', desc: '每小题 10 分，共 30 分' }
    ]
  };

  const questions = [
    // ==================== 一、单项选择题 (20 题, 共 40 分) ====================
    {
      id: 'e2024-s1',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 1,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '基本数据类型与表达式',
      tags: ['标识符', '关键字'],
      sourceCodeId: '00001876',
      prompt: '下面四个选项中，均是不合法的用户标识符的选项是：',
      options: [
        { key: 'A', text: 'A, P_0, do', isCode: true },
        { key: 'B', text: 'float, La0, -A', isCode: true },
        { key: 'C', text: 'b-a, goto, int', isCode: true },
        { key: 'D', text: '-123, temp, INT', isCode: true }
      ],
      answer: 'C',
      explanation: '用户标识符只能由字母、数字和下划线组成，不能以数字开头，且不能是 C++ 关键字（区分大小写）。\n- A：`A`、`P_0` 合法，`do` 是关键字（不合法）。\n- B：`La0` 合法，`float` 是关键字，`-A` 含非法字符 `-`。\n- C：`b-a` 含减号 `-`（非法），`goto` 和 `int` 均为关键字，三个全不合法。\n- D：`temp`、`INT` 合法（区分大小写，不同于 `int`），`-123` 不合法。',
      pitfall: '注意 C++ 严格区分大小写，`INT` 是合法用户标识符，而 `int`、`do`、`float`、`goto` 是关键字。'
    },
    {
      id: 'e2024-s2',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 2,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '基本数据类型与表达式',
      tags: ['逗号表达式', '整型除法'],
      sourceCodeId: '00001877',
      prompt: '假设所有变量均为整型，则表达式 (a=2, b=5, b+=2, b/a*a) 的值是：',
      code: '(a=2, b=5, b+=2, b/a*a)',
      options: [
        { key: 'A', text: '5' },
        { key: 'B', text: '6' },
        { key: 'C', text: '7' },
        { key: 'D', text: '8' }
      ],
      answer: 'B',
      explanation: '逗号表达式从左到右依次求值，整个表达式的值等于最后一个子表达式的值：\n1. `a = 2`\n2. `b = 5`\n3. `b += 2` 使 `b = 7`\n4. `b / a * a` 按左结合顺序计算：整型除法 `7 / 2 = 3`，再乘以 `2` 得 `6`。',
      pitfall: '整型相除会截断小数部分（`7 / 2 == 3`），不能按数学上的约分以为等于 `7`。'
    },
    {
      id: 'e2024-s3',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 3,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '基本数据类型与表达式',
      tags: ['字符比较', '逻辑表达式'],
      sourceCodeId: '00001878',
      prompt: '判断 char 型变量 c1 是否为小写字母的正确表达式：',
      options: [
        { key: 'A', text: "'a'<=c1<='z'", isCode: true },
        { key: 'B', text: '(c1>=a)&&(c1<=z)', isCode: true },
        { key: 'C', text: "('a'>=c1)|| ('z'<=c1)", isCode: true },
        { key: 'D', text: "(c1>='a')&&(c1<='z')", isCode: true }
      ],
      answer: 'D',
      explanation: '在 C++ 中必须用逻辑与 `&&` 连接两个关系表达式，且字符常量需要用单引号括起来：\n- A：`\'a\'<=c1` 先算出 `0` 或 `1`，再与 `\'z\'`（122）比较恒为真。\n- B：`a`、`z` 未加单引号，被当作变量名。\n- C：逻辑方向反了且用了 `||`。\n- D：`(c1>=\'a\')&&(c1<=\'z\')` 正确判断 `c1` 是否在 `\'a\'`～`\'z\'` 之间。',
      pitfall: '切忌把数学连不等式直接写成 C++ 代码。'
    },
    {
      id: 'e2024-s4',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 4,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '基本数据类型与表达式',
      tags: ['位运算', '补码', '短路求值'],
      sourceCodeId: '00001879',
      prompt: '设有：int a=-1, b=2, c=3, d=4, m=2, n=2; 执行表达式 (m=a&b)&&(n=c|d) 后 m 和 n 的值分别为：',
      code: 'int a=-1, b=2, c=3, d=4, m=2, n=2;\n(m=a&b)&&(n=c|d);',
      options: [
        { key: 'A', text: '0 2' },
        { key: 'B', text: '0 7' },
        { key: 'C', text: '2 2' },
        { key: 'D', text: '2 7' }
      ],
      answer: 'D',
      explanation: '1. 在补码表示中，`-1` 的所有二进制位全为 `1`（`0xFFFFFFFF`）。\n2. 按位与：`a & b = (-1) & 2 = 2`，因此 `m = 2`（非 0，逻辑为真）。\n3. 由于 `&&` 左侧为真，不会短路，继续执行右侧 `n = c | d`：`3`（`011`）按位或 `4`（`100`）得 `7`（`111`），因此 `n = 7`。\n最终 `m = 2, n = 7`，选 D。',
      pitfall: '注意区分按位运算符 `&`/`|` 与逻辑运算符 `&&`/`||`：`-1` 补码全 1，与任何整数按位与都等于该整数本身。'
    },
    {
      id: 'e2024-s5',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 5,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '流程控制与循环',
      tags: ['if条件赋值', '后置自增'],
      sourceCodeId: '00001880',
      prompt: '以下语句的运行结果是：',
      code: 'int a=5, b=1, c=3;\nif (a=b+c) cout<<a++;\nelse     cout<<++b;',
      options: [
        { key: 'A', text: '1' },
        { key: 'B', text: '2' },
        { key: 'C', text: '4' },
        { key: 'D', text: '5' }
      ],
      answer: 'C',
      explanation: '`if` 条件中是赋值号 `=` 而非相等比较 `==`！先计算 `b + c = 1 + 3 = 4`，将 `4` 赋给 `a`，赋值表达式的值为 `4`（非 0，为真），于是执行 `cout << a++;`。后置 `a++` 先输出当前值 `4`，再将 `a` 自增为 `5`。故选 C。',
      pitfall: '考试最爱在 `if` 中故意写单等号 `=`，且配合后置 `a++` 考察先取值后自增。'
    },
    {
      id: 'e2024-s6',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 6,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '流程控制与循环',
      tags: ['do-while', '自减运算符'],
      sourceCodeId: '00001881',
      prompt: '以下语句的运行结果是：',
      code: 'int y=10;\ndo {y--;} while (--y);\ncout<<y--;',
      options: [
        { key: 'A', text: '-1' },
        { key: 'B', text: '0' },
        { key: 'C', text: '1' },
        { key: 'D', text: '8' }
      ],
      answer: 'B',
      explanation: '逐步追踪 `y` 的变化：\n- 初始 `y = 10`\n- 第 1 轮：循环体 `y--` -> `9`；条件 `--y` -> `8`（真）\n- 第 2 轮：循环体 `y--` -> `7`；条件 `--y` -> `6`（真）\n- 第 3 轮：循环体 `y--` -> `5`；条件 `--y` -> `4`（真）\n- 第 4 轮：循环体 `y--` -> `3`；条件 `--y` -> `2`（真）\n- 第 5 轮：循环体 `y--` -> `1`；条件 `--y` -> `0`（假，退出循环）\n最后 `cout << y--;` 输出当前值 `0`（之后 `y` 变为 `-1`）。故选 B。',
      pitfall: '本题同时出现在复习 PPT 2 第 2 题中，关键是区分 `while(--y)` 判断的是减 1 后的值，而 `cout<<y--` 输出的是减 1 前的值。'
    },
    {
      id: 'e2024-s7',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 7,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '编译预处理与宏',
      tags: ['宏展开', '运算符优先级'],
      sourceCodeId: '00001882',
      prompt: '若有宏定义 #define AA 10 和 #define DOUBLE(r) r*(r)，则以下语句的输出结果为：',
      code: '#define AA 10\n#define DOUBLE(r) r*(r)\n\nint x=2, y=3;\ncout<<DOUBLE(x+y)*AA;',
      options: [
        { key: 'A', text: '38' },
        { key: 'B', text: '40' },
        { key: 'C', text: '152' },
        { key: 'D', text: '250' }
      ],
      answer: 'C',
      explanation: '宏是纯文本替换，不会自动加括号！\n`DOUBLE(x+y)*AA` 原样展开为：\n`x+y*(x+y)*10`\n代入 `x = 2, y = 3`：\n`2 + 3 * (2 + 3) * 10 = 2 + 3 * 5 * 10 = 2 + 150 = 152`。故选 C。',
      pitfall: '带参宏展开一定要按字符级原样替换，先乘除后加减！'
    },
    {
      id: 'e2024-s8',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 8,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '函数与递归',
      tags: ['static', '局部变量', '生存期'],
      sourceCodeId: '00001883',
      prompt: '下面程序的执行结果是：',
      code: '#include <iostream>\nusing namespace std;\nint f1(){\n    static int i=1;\n    i+=2; return i;\n}\nint f2(){\n    int j=1;\n    j+=2; return j;\n}\nint main(void){\n    f1(); cout<<f1()<<" ";\n    f2(); cout<<f2()<<\'\\n\';\n    return 0;\n}',
      options: [
        { key: 'A', text: '3 3' },
        { key: 'B', text: '3 5' },
        { key: 'C', text: '5 3' },
        { key: 'D', text: '5 5' }
      ],
      answer: 'C',
      explanation: '- `f1()` 中 `static int i = 1;` 只在首次调用时初始化，值在函数调用之间保留：第 1 次调用 `i` 变为 `3`，第 2 次调用 `i` 变为 `5`，输出 `5`。\n- `f2()` 中 `int j = 1;` 是普通自动局部变量，每次调用都重新初始化为 `1`，每次均返回 `3`，输出 `3`。\n因此输出 `5 3`，选 C。',
      pitfall: '`static` 局部变量的初始化语句仅执行一次，但修改后的值会一直保留到程序结束。'
    },
    {
      id: 'e2024-s9',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 9,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '数组与字符串',
      tags: ['二维字符数组', '初始化'],
      sourceCodeId: '00001884',
      prompt: '以下数组声明正确的是：',
      options: [
        { key: 'A', text: 'char s[5] = "NJUST";', isCode: true },
        { key: 'B', text: 'char s[5] = { "N","J","U","S","T" };', isCode: true },
        { key: 'C', text: 'char s[][5] = { "N","J","U","S","T" };', isCode: true },
        { key: 'D', text: "char s[][5] = {'N','J','U','S','T'};", isCode: true }
      ],
      answer: 'C',
      explanation: '分析各选项：\n- A：`"NJUST"` 含结尾 `\'\\0\'` 共 6 个字节，放不进 `char s[5]`，编译错误。\n- B：`"N"` 等是字符串字面量（`const char*`），不能用来初始化 `char` 元素的一维数组，编译错误。\n- C：`s` 是二维字符数组，每行 5 个 `char`，用 5 个短字符串分别初始化 5 行（每行 2 字节，剩余补 `\'\\0\'`），完全合法且每行都是合法 C 字符串。**官方答案为 C**。\n- D：见下方易错提醒。',
      pitfall: '【标准补充说明】按 C++11/14 语法严格编译时，D 选项 `char s[][5] = {\'N\',\'J\',\'U\',\'S\',\'T\'};` 也是合法的（推导为 `char s[1][5]`，即 1 行 5 个字符，但无结尾 `\'\\0\'`，不能当 C 字符串打印）。命题人意图可能是考察字符串数组/带结束符的合法声明，复习时请牢记官方答案选 C，同时理解 D 在语法上并非编译错。'
    },
    {
      id: 'e2024-s10',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 10,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '数组与字符串',
      tags: ['二维数组', '默认初始化'],
      sourceCodeId: '00001885',
      prompt: '若有声明：int a[][4]={1,2,3,4,5,6,7,8,9}; 则 a[2][3] 的值为：',
      code: 'int a[][4]={1,2,3,4,5,6,7,8,9};',
      options: [
        { key: 'A', text: '0' },
        { key: 'B', text: '7' },
        { key: 'C', text: '9' },
        { key: 'D', text: '另外3个选项均不对' }
      ],
      answer: 'A',
      explanation: '按行优先规则每行 4 列依次填入：\n- 第 0 行：`{1, 2, 3, 4}`\n- 第 1 行：`{5, 6, 7, 8}`\n- 第 2 行：`{9, 0, 0, 0}`（未显式初始化的元素自动补 `0`）\n因此 `a[2][3]` 为 `0`，选 A。',
      pitfall: '只要提供了初始化列表，局部数组中未填满的元素也会被零初始化为 `0`（而非随机垃圾值）。'
    },
    {
      id: 'e2024-s11',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 11,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '结构体与链表',
      tags: ['结构体指针', '运算符优先级'],
      sourceCodeId: '00001886',
      prompt: '有结构体定义 struct Stu { int id; string name; } s, *p = &s; 以下引用的不正确的是：',
      code: 'struct Stu { int id; string name; } s, *p = &s;',
      options: [
        { key: 'A', text: 'cout<<*p.name;', isCode: true },
        { key: 'B', text: 'p->name= "Zhangsan";', isCode: true },
        { key: 'C', text: 's.id=5;', isCode: true },
        { key: 'D', text: 'cin>>p->id;', isCode: true }
      ],
      answer: 'A',
      explanation: '成员访问运算符 `.` 的优先级高于解引用运算符 `*`！因此 `*p.name` 等价于 `*(p.name)`，而 `p` 是指针不是结构体对象，不能使用 `.` 访问成员，编译报错。正确写法应加括号：`(*p).name` 或 `p->name`。故选 A。',
      pitfall: '优先级口诀：`.` 和 `->` 高于 `*`、`++`、`--`。'
    },
    {
      id: 'e2024-s12',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 12,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['new', '动态数组', '数组指针'],
      sourceCodeId: '00001887',
      prompt: '以下声明正确的是：',
      options: [
        { key: 'A', text: 'float *p=new float[5];', isCode: true },
        { key: 'B', text: 'float (*p)[5]=new float[5][4];', isCode: true },
        { key: 'C', text: 'float *&p=new float;', isCode: true },
        { key: 'D', text: 'float *p[5]=new float[5][4];', isCode: true }
      ],
      answer: 'A',
      explanation: '- A：`new float[5]` 返回 `float*`，赋给 `float *p`，正确。\n- B：`new float[5][4]` 返回类型为 `float (*)[4]`（指向含 4 个 float 的数组），与左值 `float (*)[5]` 列数不匹配。\n- C：`new float` 是右值（prvalue），不能绑定到非 `const` 左值引用 `float *&`。\n- D：`p` 是指针数组，不能用 `new` 表达式直接初始化。故选 A。',
      pitfall: '动态申请二维数组时，指针的列维度必须和 `new` 出来的列数严格一致，如 `float (*p)[4] = new float[5][4];`。'
    },
    {
      id: 'e2024-s13',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 13,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['const指针', '顶层const', '底层const'],
      sourceCodeId: '00001888',
      prompt: '若有函数 char* f(char * const s1, const char * s2); 则以下选项中表达式正确的是：',
      code: 'char* f(char * const s1, const char * s2);',
      options: [
        { key: 'A', text: 's1++;', isCode: true },
        { key: 'B', text: 'char *p=s2;', isCode: true },
        { key: 'C', text: 'return s1;', isCode: true },
        { key: 'D', text: '*s2=*s1;', isCode: true }
      ],
      answer: 'C',
      explanation: '- `char * const s1`：顶层 `const`，`s1` 指针本身不能修改，但 `*s1` 可以修改。\n- `const char * s2`：底层 `const`，`s2` 指向的字符不能通过 `s2` 修改，但 `s2` 指针本身可以移动。\n逐项判断：\n- A：`s1++` 修改常量指针本身，错误。\n- B：不能将 `const char*` 隐式赋给非 `const` 的 `char*`，错误。\n- C：`return s1;` 按值拷贝返回指针，顶层 `const` 在按值返回时被忽略，类型为 `char*`，完全合法。\n- D：`*s2 = *s1;` 企图修改 `s2` 指向的常量内容，错误。故选 C。',
      pitfall: '记住口诀：“左定值（`const` 在 `*` 左），右定向（`const` 在 `*` 右）”。'
    },
    {
      id: 'e2024-s14',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 14,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '数组与字符串',
      tags: ['strcmp', '指针数组'],
      sourceCodeId: '00001889',
      prompt: '若有说明：char * language[]={"1234", "5678","9012","5456","7890"}; 以下表达式能够将字符串 "5678" 和 "5456" 比较的是：',
      code: 'char * language[]={"1234", "5678", "9012", "5456", "7890"};',
      options: [
        { key: 'A', text: '*language[1]> *language[3]', isCode: true },
        { key: 'B', text: 'strcmp(*language[1],*language[3])', isCode: true },
        { key: 'C', text: 'language[1]> language[3]', isCode: true },
        { key: 'D', text: 'strcmp(language[1],language[3])', isCode: true }
      ],
      answer: 'D',
      explanation: '`language` 是 `char*` 指针数组，`language[1]` 指向 `"5678"`，`language[3]` 指向 `"5456"`。\n- A：解引用后比较的是首字符 `\'5\' > \'5\'`。\n- B：`*language[1]` 是 `char`，而 `strcmp` 需要两个 `const char*` 参数，类型错误。\n- C：比较的是两个字符串常量的内存地址，不是字符串内容。\n- D：`strcmp(language[1], language[3])` 正确按字典序比较两个字符串内容。故选 D。',
      pitfall: 'C 风格字符串比较内容必须用 `strcmp`，用 `>`/`==` 只会比较首地址。'
    },
    {
      id: 'e2024-s15',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 15,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['指针数组', '数组指针'],
      sourceCodeId: '00001890',
      prompt: '以下语句正确的是：',
      options: [
        { key: 'A', text: 'int *a[]={1,3,5,7,9};', isCode: true },
        { key: 'B', text: 'int a[5], *num[5]={&a[0], &a[1], &a[2], &a[3], &a[4]};', isCode: true },
        { key: 'C', text: 'int a[]={1,3,5,7,9}; int *num[5]= {a[0], a[1], a[2], a[3], a[4]};', isCode: true },
        { key: 'D', text: 'int a[3][4], (*num)[4]; num[1]=&a[1][3];', isCode: true }
      ],
      answer: 'B',
      explanation: '- A：不能用整数 `1,3,5,7,9` 直接初始化 `int*` 指针数组。\n- B：`num` 是含 5 个 `int*` 的指针数组，分别用 `&a[0]`～`&a[4]`（均为 `int*`）初始化，完全正确。\n- C：`a[0]` 等是 `int`，不是 `int*` 地址。\n- D：`num` 是未初始化的数组指针，`num[1]` 类型是 `int[4]`（不可赋值的数组类型），编译错误。故选 B。',
      pitfall: '定义指针数组时必须用地址（`&a[i]`）而非元素值（`a[i]`）来初始化。'
    },
    {
      id: 'e2024-s16',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 16,
      type: 'single',
      score: 2,
      difficulty: '拔高',
      topic: '指针与动态内存',
      tags: ['函数指针', '函数重载', '默认参数'],
      sourceCodeId: '00001891',
      prompt: '执行以下语句的输出结果为：',
      code: 'int f(int* p, int a) { return *(p+a); }\nint f(int(*fp)(int *, int), int *p=nullptr, int n=3)\n{ return fp(p,n); }\nint a[]={1,2,3,4};\ncout<<f(f,a);',
      options: [
        { key: 'A', text: '1' },
        { key: 'B', text: '2' },
        { key: 'C', text: '3' },
        { key: 'D', text: '4' }
      ],
      answer: 'D',
      explanation: '分析重载解析与参数匹配：\n- 调用 `f(f, a)` 时，第 1 个实参是函数名 `f`，第 2 个实参是数组名 `a`（退化为 `int*`）。\n- 只有第 2 个重载 `int f(int(*fp)(int*, int), int *p=nullptr, int n=3)` 能匹配：\n  - `fp` 自动选中第 1 个重载 `int f(int*, int)`；\n  - `p` 接收实参 `a`；\n  - `n` 取默认参数 `3`。\n- 执行 `fp(p, n)` 即 `*(a + 3)`，即 `a[3] = 4`。故选 D。',
      pitfall: '当 overloaded 函数名作为函数指针实参传递时，编译器会根据目标函数指针签名自动选择匹配的重载版本。'
    },
    {
      id: 'e2024-s17',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 17,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['二级指针', '复杂声明'],
      sourceCodeId: '00001892',
      prompt: '若有说明 int **funp (int); 则以下说法正确的：',
      code: 'int **funp (int);',
      options: [
        { key: 'A', text: 'funp是一个返回值为整型指针的函数' },
        { key: 'B', text: 'funp是一个返回值为整型二级指针的函数' },
        { key: 'C', text: 'funp是指向一个返回值为整数的函数的函数指针' },
        { key: 'D', text: 'funp是指向一个返回值为整型指针的函数的函数指针' }
      ],
      answer: 'B',
      explanation: '函数调用运算符 `()` 的优先级高于 `*`！因此 `funp` 首先与 `(int)` 结合，说明 `funp` 是一个参数为 `int` 的**函数**；其返回类型是左边剩下的 `int **`，即整型二级指针。若要声明函数指针，必须加括号写成 `int **(*funp)(int);`。故选 B。',
      pitfall: '使用“右左法则”阅读 C++ 声明：从标识符出发，先看右边再看左边。'
    },
    {
      id: 'e2024-s18',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 18,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['typedef', '指针别名'],
      sourceCodeId: '00001893',
      prompt: '若有说明和定义：typedef int* INT; INT a, *b, c[3]; 以下说法正确的是：',
      code: 'typedef int* INT;\nINT a, *b, c[3];',
      options: [
        { key: 'A', text: 'a是int型变量' },
        { key: 'B', text: 'b是int的指针变量' },
        { key: 'C', text: 'c指向一维数组的指针变量' },
        { key: 'D', text: '另外3个说法均不正确' }
      ],
      answer: 'D',
      explanation: '`typedef` 是真正的类型别名（**不是** `#define` 文本替换）！`INT` 等价于 `int*`，因此：\n- `a` 是 `int*`（整型指针变量），不是 `int` -> A 错。\n- `b` 是 `INT*` 即 `int**`（整型二级指针），不是一级指针 -> B 错。\n- `c` 是 `INT c[3]` 即 `int* c[3]`（存放 3 个 `int*` 的指针数组），不是指向一维数组的指针 -> C 错。\n三个说法全错，故选 D。',
      pitfall: '区别 `typedef int* INT; INT a, b;`（`a`、`b` 都是指针）与 `#define INT int*; INT a, b;`（`a` 是指针，`b` 是 `int`）。'
    },
    {
      id: 'e2024-s19',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 19,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['二维数组指针', '地址等价'],
      sourceCodeId: '00001903',
      prompt: '已知 int a[3][4] = {{5,6,7,8},{9,10,11,12},{13,14,15,16}}; int (*p)[4]=a, *pi=a[0]; 下面哪一对指针表示的是同一个元素的地址：',
      code: 'int a[3][4] = {{5,6,7,8},{9,10,11,12},{13,14,15,16}};\nint (*p)[4]=a, *pi=a[0];',
      options: [
        { key: 'A', text: 'pi+5和 (p+1) +2', isCode: true },
        { key: 'B', text: 'pi+5和 *(p+1) +2', isCode: true },
        { key: 'C', text: 'pi+5和 (p+1) +1', isCode: true },
        { key: 'D', text: 'pi+5和 *(p+1) +1', isCode: true }
      ],
      answer: 'D',
      explanation: '- `pi` 类型是 `int*`，指向 `a[0][0]`。`pi + 5` 偏移 5 个 `int`（第 1 行第 1 列），即 `&a[1][1]`（元素值为 `10`）。\n- `p` 类型是 `int (*)[4]`（步长为 1 行 = 4 个 `int`）。`p + 1` 指向第 1 行 `a[1]`；解引用 `*(p + 1)` 退化为指向 `a[1][0]` 的 `int*`；再 `+ 1` 即 `&a[1][1]`。\n- 注意 `(p + 1) + 1` 是 `p + 2`（指向第 2 行，步长是 4 个 `int`），与 `pi + 5` 不同。故选 D。',
      pitfall: '区分 `p + i`（行指针，步长为一整行）与 `*(p + i) + j`（元素指针，步长为单个元素）。'
    },
    {
      id: 'e2024-s20',
      paperId: 'exam-2024',
      sectionKey: 'single',
      number: 20,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '函数与递归',
      tags: ['引用参数', '指针参数', '函数调用'],
      sourceCodeId: '00001904',
      prompt: '已知函数的原型说明：void fun(int *, int &); 另有变量说明：int str[100], k; 以下选项中函数调用正确的是：',
      code: 'void fun(int *, int &);\nint str[100], k;',
      options: [
        { key: 'A', text: 'fun(&str[1],&k);', isCode: true },
        { key: 'B', text: 'fun(&k,str[0]);', isCode: true },
        { key: 'C', text: 'fun(&k, str);', isCode: true },
        { key: 'D', text: 'fun(str,&k);', isCode: true }
      ],
      answer: 'B',
      explanation: '形参要求：第 1 个为 `int*`（整型地址），第 2 个为 `int&`（整型左值变量，**不要**取地址 `&`！）。\n- A：第 2 个实参 `&k` 是 `int*`，无法绑定到 `int&`。\n- B：第 1 个实参 `&k` 是 `int*`，第 2 个实参 `str[0]` 是 `int` 左值，完美匹配！\n- C：第 2 个实参 `str` 是 `int*`，不匹配 `int&`。\n- D：第 2 个实参 `&k` 是 `int*`，不匹配 `int&`。\n故选 B。',
      pitfall: '非常容易把引用形参 `int &` 误以为需要传地址 `&k`。传引用时直接传变量名或数组元素左值（如 `str[0]`）即可！'
    },

    // ==================== 二、阅读程序 (4 题, 共 20 分) ====================
    {
      id: 'e2024-r1',
      paperId: 'exam-2024',
      sectionKey: 'reading',
      number: 1,
      type: 'reading',
      score: 5,
      difficulty: '基础',
      topic: '结构体与链表',
      tags: ['struct', 'static静态成员'],
      sourceCodeId: '00001894',
      prompt: '阅读以下程序，写出运行后输出的三行结果：\n第一行：{{BLANK_1}}，第二行：{{BLANK_2}}，第三行：{{BLANK_3}}。',
      code: '#include <iostream>\nusing namespace std;\n\nstruct Point {\n    int x,y;\n    static int z;\n};\nint Point::z=0;\n\nint main() {\n    Point p = {2, 5};\n    Point q = {p.y, p.x + p.y};\n    p.z=1; q.z=2;\n    p.x = p.x + q.y;\n    q.y = q.y - p.y;\n    cout << p.x << \' \' << p.y << endl;\n    cout << q.x << \' \' << q.y << endl;\n    cout << p.z << \' \' << q.z << endl;\n    return 0;\n}',
      blanks: [
        { label: '第 1 行输出', accepted: ['9 5'], mode: 'exact_trim' },
        { label: '第 2 行输出', accepted: ['5 2'], mode: 'exact_trim' },
        { label: '第 3 行输出', accepted: ['2 2'], mode: 'exact_trim' }
      ],
      explanation: '1. `p = {2, 5}`；`q = {p.y, p.x + p.y} = {5, 7}`。\n2. `z` 是 `static` 静态成员变量，**所有 `Point` 对象共享同一份内存**！先执行 `p.z = 1`，再执行 `q.z = 2`，最终 `Point::z == 2`，所以 `p.z` 和 `q.z` 都是 `2`。\n3. `p.x = 2 + 7 = 9`，`p.y` 仍为 `5` -> 第 1 行输出 `9 5`。\n4. `q.y = 7 - 5 = 2`，`q.x` 仍为 `5` -> 第 2 行输出 `5 2`。\n5. 第 3 行输出 `2 2`。',
      pitfall: '结构体/类中的 `static` 成员被所有实例共享，修改 `q.z` 也会同步改变 `p.z`。'
    },
    {
      id: 'e2024-r2',
      paperId: 'exam-2024',
      sectionKey: 'reading',
      number: 2,
      type: 'reading',
      score: 5,
      difficulty: '基础',
      topic: '函数与递归',
      tags: ['递归调用', '输出追踪'],
      sourceCodeId: '00001895',
      prompt: '以上程序运行后，输出的第一行为 {{BLANK_1}}，第二行为 {{BLANK_2}}，第三行为 {{BLANK_3}}。',
      code: '#include <iostream>\nusing namespace std;\n\nvoid printPattern(int n) {\n    if (n <= 0) {\n        cout << 0 << endl;\n        return;\n    }\n    cout << n << endl;\n    printPattern(n - 2);\n}\n\nint main() {\n    printPattern(4);\n    return 0;\n}',
      blanks: [
        { label: '第 1 行输出', accepted: ['4'], mode: 'exact_trim' },
        { label: '第 2 行输出', accepted: ['2'], mode: 'exact_trim' },
        { label: '第 3 行输出', accepted: ['0'], mode: 'exact_trim' }
      ],
      explanation: '递归调用过程：\n1. `printPattern(4)`：`4 > 0`，输出 `4`，调用 `printPattern(2)`。\n2. `printPattern(2)`：`2 > 0`，输出 `2`，调用 `printPattern(0)`。\n3. `printPattern(0)`：`0 <= 0`，输出 `0`，直接 `return`。\n因此三行依次输出 `4`、`2`、`0`。',
      pitfall: '注意 `cout << n << endl;` 在递归调用之前，所以是从大到小输出。'
    },
    {
      id: 'e2024-r3',
      paperId: 'exam-2024',
      sectionKey: 'reading',
      number: 3,
      type: 'reading',
      score: 5,
      difficulty: '拔高',
      topic: '指针与动态内存',
      tags: ['指针类型转换', '步长', 'ASCII'],
      sourceCodeId: '00001896',
      prompt: '以上程序运行后，输出的第一行为 {{BLANK_1}}，第二行为 {{BLANK_2}}，第三行为 {{BLANK_3}}。',
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    char s[]="Abcde",*p=s;\n    int *p1=(int *)s;\n    cout<<++p<<endl;\n    cout<<(char *)++p1<<endl;\n    while(*p){(*p)++;p++;}\n    cout<<s<<endl;\n    return 0;\n}',
      blanks: [
        { label: '第 1 行输出', accepted: ['bcde'], mode: 'exact_trim' },
        { label: '第 2 行输出', accepted: ['e'], mode: 'exact_trim' },
        { label: '第 3 行输出', accepted: ['Acdef'], mode: 'exact_trim' }
      ],
      explanation: '内存布局：`s[0]=\'A\'`, `s[1]=\'b\'`, `s[2]=\'c\'`, `s[3]=\'d\'`, `s[4]=\'e\'`, `s[5]=\'\\0\'`。\n1. `++p`：`char*` 前移 1 字节指向 `s[1]`（`\'b\'`），输出字符串 `bcde`。\n2. `p1` 是 `int*`（默认 32 位/主流平台 `sizeof(int) == 4`），`++p1` 前进 **4 个字节**，指向 `s[4]`（`\'e\'`），强转为 `char*` 后输出 `e`。\n3. `while(*p){ (*p)++; p++; }` 从 `s[1]` 开始逐个把字符 ASCII 码加 1 直到 `\'\\0\'`：\n   - `s[0]` 未改动，仍为 `\'A\'`\n   - `\'b\'->\'c\'`, `\'c\'->\'d\'`, `\'d\'->\'e\'`, `\'e\'->\'f\'`\n   第 3 行输出 `Acdef`。',
      pitfall: '指针自增 `++p1` 的实际字节偏移量等于 `sizeof(*p1)`：`int*` 一次跳 4 字节，而不是 1 字节！'
    },
    {
      id: 'e2024-r4',
      paperId: 'exam-2024',
      sectionKey: 'reading',
      number: 4,
      type: 'reading',
      score: 5,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['数组指针', '二维数组', '元素交换'],
      sourceCodeId: '00001897',
      prompt: '以上程序运行后，输出的第一行为 {{BLANK_1}}，第二行为 {{BLANK_2}}，第三行为 {{BLANK_3}}。（注意不要给出多余的空格）',
      code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[3][3]={1,2,3,4,5,6,7,8,9};\n    int (*p1)[3]=a;\n    int *p=p1[1],t;\n    t=p[0];p[0]=p[2];p[2]=t;\n    for(int i=0;i<3;i++){\n        for(int j=0;j<3;j++)cout<<a[i][j];\n        cout<<endl;\n    }\n}',
      blanks: [
        { label: '第 1 行输出', accepted: ['123'], mode: 'exact_trim' },
        { label: '第 2 行输出', accepted: ['654'], mode: 'exact_trim' },
        { label: '第 3 行输出', accepted: ['789'], mode: 'exact_trim' }
      ],
      explanation: '1. `p1` 指向二维数组 `a` 的第 0 行，`p1[1]` 即第 1 行 `{4, 5, 6}` 的首地址，因此 `p` 指向 `a[1][0]`。\n2. `t=p[0]; p[0]=p[2]; p[2]=t;` 交换了 `a[1][0]`（4）和 `a[1][2]`（6），第 1 行变为 `{6, 5, 4}`。\n3. 逐行无空格输出：`123`、`654`、`789`。',
      pitfall: '输出循环里没有空格分隔符，填写答案时不要多加空格。'
    },

    // ==================== 三、完善程序 (2 题, 共 10 分) ====================
    {
      id: 'e2024-c1',
      paperId: 'exam-2024',
      sectionKey: 'complete',
      number: 1,
      type: 'complete',
      score: 4,
      difficulty: '基础',
      topic: '函数与递归',
      tags: ['素数判断', '函数调用'],
      sourceCodeId: '00001898',
      prompt: '题目内容：计算大于等于 n 的下一个素数。\n输入格式：输入一个整数 n（n >= 2）。\n输出格式：输出一个整数 m，大于等于 n 的下一个素数。输出结果在整型范围内。\n样例输入：14　样例输出：17',
      code: '#include<iostream>\nusing namespace std;\nbool isprime(int n){\n    for(int i=2;i*i<=n;i++)\n        if({{BLANK_1}}) return false;\n    return true;\n}\nint main(){\n    int n;\n    cin>>n;\n    for(int i=n;;i++)\n        if({{BLANK_2}}){\n            cout<<i;\n            break;\n        }\n    return 0;\n}',
      blanks: [
        { label: '填空 1（非素数判定条件）', accepted: ['n%i==0', '!(n%i)', '0==n%i'], mode: 'cpp_expr' },
        { label: '填空 2（调用素数判断函数）', accepted: ['isprime(i)', 'isprime(i)==true', 'true==isprime(i)'], mode: 'cpp_expr' }
      ],
      explanation: '- 填空 1：试除法中若 `n` 能被 `[2, sqrt(n)]` 内的某个 `i` 整除（即 `n%i==0`），说明不是素数，返回 `false`。\n- 填空 2：从 `n` 开始逐个枚举整数 `i`，一旦 `isprime(i)` 为真就输出 `i` 并跳出循环。',
      pitfall: '注意函数名大小写是全小写 `isprime`，实参是循环变量 `i` 而不是 `n`！'
    },
    {
      id: 'e2024-c2',
      paperId: 'exam-2024',
      sectionKey: 'complete',
      number: 2,
      type: 'complete',
      score: 6,
      difficulty: '中等',
      topic: '结构体与链表',
      tags: ['单向链表', '栈', 'push/pop'],
      sourceCodeId: '00001899',
      prompt: '题目内容：用单向链表实现栈的 push 和 pop 操作。push 函数实现将数据插入到链尾，pop 函数实现删除链尾结点并返回其数据。\n样例输入：1 2 3 4 5 6 7 8 9 10\n样例输出：10 9 8 7 6 5 4 3 2 1',
      code: '#include <iostream>\nusing namespace std;\nstruct Node{\n    int data;\n    Node *next;\n};\n//push函数用于入栈结点至链尾，成功则返回true\nbool push(Node *&head,int num){\n    Node *q,*p=new Node; //p指向新建结点\n    if(!p) return false;\n    p->data=num;\n    p->next=NULL;\n    if(!head) { //若为空链\n        head=p;\n        return true;\n    }\n    for(q=head;{{BLANK_1}};q=q->next); //让q指向链尾结点\n    q->next=p; //将新建结点压栈入链尾\n    return true;\n}\n//pop函数用于出栈链尾结点、释放其内存，并返回出栈结点的data值\nint pop(Node *&head){\n    Node *p,*q;//p指向将要出栈的链尾结点\n    int num;\n    if(!head->next){ //若链表只有一个结点\n        {{BLANK_2}};\n        head=NULL;\n    }\n    else{ //若链表不止一个结点\n        for(q=head;{{BLANK_3}};q=q->next);\n        p=q->next;\n        q->next=NULL;\n    }\n    num=p->data; //释放内存，返回出栈结点的data值\n    delete p;\n    return num;\n}\nint main(){\n    Node *h=NULL;\n    int a[10],i;\n    for(i=0;i<10;i++) cin>>a[i];\n    for(i=0;i<10;i++)\n        if(!push(h,a[i])) return 0;\n    while(h) cout<<pop(h)<<" ";\n    return 0;\n}',
      blanks: [
        { label: '填空 1（定位链尾结点循环条件）', accepted: ['q->next', 'q->next!=NULL', 'q->next!=nullptr', 'NULL!=q->next', 'nullptr!=q->next'], mode: 'cpp_expr' },
        { label: '填空 2（单结点出栈保存指针）', accepted: ['p=head'], mode: 'cpp_expr' },
        { label: '填空 3（定位倒数第二个结点）', accepted: ['q->next->next', 'q->next->next!=NULL', 'q->next->next!=nullptr', 'NULL!=q->next->next', 'nullptr!=q->next->next'], mode: 'cpp_expr' }
      ],
      explanation: '- 填空 1：要让 `q` 停在最后一个结点上（此时 `q->next` 为空），循环继续条件为 `q->next`（即 `q->next != NULL`）。\n- 填空 2：链表只有一个结点时，将待删除/返回值指针 `p` 指向 `head`（`p = head`），随后将 `head` 置空，统一在 `else` 后取 `p->data` 并 `delete p`。\n- 填空 3：链尾出栈需要把倒数第二个结点的 `next` 置空，因此要让 `q` 停在倒数第二个结点，循环条件为 `q->next->next`（即 `q->next->next != NULL`）。',
      pitfall: '区分“找链尾结点”（`q->next`）和“找倒数第二个结点”（`q->next->next`）；`pop` 前已判定 `!head->next`，保证了 `else` 分支至少有两个结点，因此 `q->next->next` 不会空指针解引用。'
    },

    // ==================== 四、程序设计 (3 题, 共 30 分) ====================
    {
      id: 'e2024-p1',
      paperId: 'exam-2024',
      sectionKey: 'coding',
      number: 1,
      type: 'coding',
      score: 10,
      difficulty: '基础',
      topic: '流程控制与循环',
      tags: ['最值统计', '平均值', '四舍五入'],
      sourceCodeId: '00001900',
      prompt: '设有 n（4 < n < 10）个评委对某事项进行评分，每个评委都给出自己的一个整数评分 p（0 < p <= 10），然后去掉一个最高分，去掉一个最低分，剩余分数求平均值，再四舍五入为整数，作为最后结果。',
      inputFormat: '第一行输入一个正整数 n（4 < n < 10），第二行输入 n 个不大于 10 的正整数，整数之间用空格分割。',
      outputFormat: '输出计算后的正整数结果。',
      samples: [
        { input: '5\n4 6 9 8 6', output: '7', hint: '去掉 9 和 4，剩余 (6+8+6)/3 = 6.67，四舍五入为 7' }
      ],
      starterCode: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    // 在此编写你的代码\n    \n    return 0;\n}',
      referenceAnswers: [
        {
          title: '官方参考答案（边读边统计极值）',
          code: '#include<iostream>\nusing namespace std;\nint main(){\n    int c, a;\n    cin >> c;\n    cin >> a;\n    int s = a, min = a, max = a;\n    for(int i = 1; i < c; i++){\n        cin >> a;\n        s += a;\n        if(min > a)\n            min = a;\n        if(max < a)\n            max = a;\n    }\n    cout << int((s - max - min) / (c - 2.0) + 0.5) << endl;\n}'
        }
      ],
      rubric: [
        '正确读入评委数量 n 和全部 n 个整数评分',
        '用第一个分数初始化 sum、min、max（避免硬编码错误）',
        '累加总分并减去一个最大值、一个最小值',
        '使用浮点除法 (n - 2.0) 并实现四舍五入（+0.5 取整）'
      ],
      explanation: '无需保存数组，只需在读入时同步维护总和 `s`、最小值 `min` 和最大值 `max`。最后 `(s - max - min) / (c - 2.0)` 得到浮点平均值，正数四舍五入直接 `+ 0.5` 后强转为 `int` 即可。',
      pitfall: '必须写成 `(c - 2.0)` 或显式转 `double`，否则整型除法会提前截断小数导致四舍五入失效！'
    },
    {
      id: 'e2024-p2',
      paperId: 'exam-2024',
      sectionKey: 'coding',
      number: 2,
      type: 'coding',
      score: 10,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['字符串逆序', '函数封装'],
      sourceCodeId: '00001901',
      prompt: '编程实现一个函数：char* getRev(char * str) 或 string getRev(string str)，将字符串 str 形成逆序串并返回，str 串中无空格。\n注意：在答题框中只需选择其中一个函数实现，一定不要增加 main 函数等其他函数。\n若将字符串 "University" 作为实参调用 getRev 函数，则返回 "ytisrevinU" 或者其指针。\n配合主函数：\nint main(void){ char s[100]; cin>>s; cout<<getRev(s); return 0; }',
      inputFormat: '函数参数为无空格字符串 str（char* 或 string）。',
      outputFormat: '返回逆序后的字符串（char* 或 string）。',
      samples: [
        { input: 'University', output: 'ytisrevinU' }
      ],
      starterCode: '// 选择其一实现，不要添加 main 函数\n#include <cstring>\n#include <algorithm>\nusing namespace std;\n\nchar* getRev(char* str) {\n    // 在此编写代码\n    return str;\n}',
      referenceAnswers: [
        {
          title: '官方参考答案 1（char* 版本）',
          code: 'char * getRev(char * str){\n    for(int i = 0; i < strlen(str) / 2; i++)\n        swap(str[i], str[strlen(str) - i - 1]);\n    return str;\n}'
        },
        {
          title: '官方参考答案 2（string 版本）',
          code: 'string getRev(string str){\n    for(int i = 0; i < str.size() / 2; i++)\n        swap(str[i], str[str.size() - i - 1]);\n    return str;\n}'
        }
      ],
      rubric: [
        '函数签名与题目要求一致（二选一），且不包含 main 函数',
        '正确计算字符串长度并只交换前一半位置（避免换两次还原）',
        '正确处理奇数和偶数长度字符串',
        '返回逆序后的指针 str（不要返回局部数组地址）或 string 对象'
      ],
      explanation: '原地双指针或下标对称交换 `str[i]` 与 `str[len - i - 1]`，循环只需跑到 `len / 2`。`char*` 版本直接修改传入缓冲区并返回 `str`；`string` 版本按值接收并返回修改后的副本。',
      pitfall: '考试若写 `char*` 版本，切记不要在函数内定义局部数组 `char tmp[100];` 并 `return tmp;`（返回悬垂指针）！'
    },
    {
      id: 'e2024-p3',
      paperId: 'exam-2024',
      sectionKey: 'coding',
      number: 3,
      type: 'coding',
      score: 10,
      difficulty: '中等',
      topic: '综合程序设计',
      tags: ['stringstream', 'getline', '多单词逆序'],
      sourceCodeId: '00001902',
      prompt: '编程实现函数 char* getRev(char * str) 或 string getRev(string str)，将字符串 str 形成逆序串并返回（str 中无空格），并通过调用 getRev 函数，编写 main 函数实现输入一个多单词的字符串（用一个或多个空格分割各单词，单词内没有空格，但可能有标点符号），输出各单词的逆序串。\n提示：可用 cin.getline(str, 100); 或 getline(cin, str); 读入带空格整行。',
      inputFormat: '输入一个多单词的字符串，总长度不超过 1000，单词之间用一个或多个空格分割，单词长度不超过 30。',
      outputFormat: '输出字符串中的每个单词的逆序串，一个单词一行。',
      samples: [
        {
          input: "I'm in Nanjing  University of Science and  Technology.",
          output: "m'I\nni\ngnijnaN\nytisrevinU\nfo\necneicS\ndna\n.ygolonhceT",
          hint: '注意多个连续空格会被跳过，标点符号跟着所属单词一起逆序'
        }
      ],
      starterCode: '#include <iostream>\n#include <string>\n#include <sstream>\nusing namespace std;\n\nstring getRev(string str) {\n    // 在此实现逆序函数\n    return str;\n}\n\nint main() {\n    // 在此读入整行并分词输出\n    return 0;\n}',
      referenceAnswers: [
        {
          title: '官方参考答案（getline + stringstream）',
          code: '#include<iostream>\n#include<string>\n#include<sstream>\nusing namespace std;\n//将字符串str形成逆序串并返回\nstring getRev(string str){\n    int len = str.length();\n    for(int i = 0, j = len - 1; i < len / 2; i++, j--){\n        char t = str[i];\n        str[i] = str[j];\n        str[j] = t;\n    }\n    return str;\n}\nint main(){\n    string str;\n    getline(cin, str);\n    stringstream ss(str);\n    string word;\n    while(ss >> word)\n        cout << getRev(word) << endl;\n}'
        }
      ],
      rubric: [
        '正确封装并调用 getRev 函数',
        '使用 getline 读入包含空格的整行字符串',
        '正确跳过一个或多个连续空格并拆分每个单词（如 stringstream 或双指针）',
        '保留单词内的标点符号（如 I\'m、Technology.），每个逆序单词单独占一行'
      ],
      explanation: '使用 `getline(cin, str)` 读入整行，再用 `<sstream>` 中的 `stringstream ss(str);` 配合 `while(ss >> word)` 自动按任意数量空格提取单词（连带标点符号），逐个调用 `getRev(word)` 并换行输出。若不用 `stringstream`，也可以用 `cin.getline(str, 1005)` 加双指针/状态机逐词扫描。',
      pitfall: '不要把 `cin.getline` 的缓冲区开成 `100`，题目说明总长度不超过 `1000`；使用 `std::string` + `getline` 更安全且不会溢出。'
    }
  ];

  window.ZHS_BANK.registerPaper(paper, questions);
})();
