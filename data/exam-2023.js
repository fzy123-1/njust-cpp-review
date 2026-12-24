(function () {
  'use strict';

  const paper = {
    id: 'exam-2023',
    title: '2023(A卷) 期末真题',
    subtitle: '程序设计基础(I) 期末考试 2023（A 卷）· 含官方答案及评分标准',
    category: 'past_exam',
    year: 2023,
    durationMinutes: 120,
    totalScore: 100,
    badge: '2023 真题 · 含官方答案',
    note: '32位编译环境，C++11/14 标准（第 13、16 题依赖 32 位指针/int 宽度；第 11 题与读程第 2 题附官方勘误说明）',
    sections: [
      { key: 'single', title: '一、单项选择题', desc: '每小题 2 分，共 40 分' },
      { key: 'reading', title: '二、读程序写结果', desc: '每小题 5 分，共 20 分' },
      { key: 'complete', title: '三、完善程序（填程题）', desc: '每空 2 分，共 10 分' },
      { key: 'coding', title: '四、程序设计（编程题）', desc: '共 30 分' }
    ]
  };

  const questions = [
    // ==================== 一、单项选择题（20题，每题2分，共40分） ====================
    {
      id: 'e2023-s1',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 1,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '基本数据类型与表达式',
      tags: ['标识符', '关键字'],
      prompt: '以下能作为自定义标识符的是：',
      options: [
        { key: 'A', text: 'integer', isCode: true },
        { key: 'B', text: '12a_b', isCode: true },
        { key: 'C', text: 'if', isCode: true },
        { key: 'D', text: '#a', isCode: true }
      ],
      answer: 'A',
      explanation: 'C++ 自定义标识符只能由字母、数字、下划线组成，不能以数字开头，且不能是关键字。\n• A：integer 不是 C++ 关键字，符合命名规则；\n• B：12a_b 以数字开头，非法；\n• C：if 是关键字，非法；\n• D：包含非法字符 #。',
      pitfall: 'int 是关键字，但 integer 不是关键字（Pascal 中才是），不要混淆。'
    },
    {
      id: 'e2023-s2',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 2,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '基本数据类型与表达式',
      tags: ['字面量', '浮点常量', '转义字符'],
      prompt: '以下字面值非法的是：',
      options: [
        { key: 'A', text: '0xEF', isCode: true },
        { key: 'B', text: 'e-6', isCode: true },
        { key: 'C', text: '5LL', isCode: true },
        { key: 'D', text: '"\\58"', isCode: true }
      ],
      answer: 'B',
      explanation: '• A：0xEF 是合法的十六进制整型字面量（等于 239）；\n• B：e-6 缺少尾数部分，科学计数法必须写成 1e-6 这种形式（e 前面必须有数字，后面必须是整数）；\n• C：5LL 是合法的 long long 整型字面量；\n• D："\\58" 是合法的字符串字面量，由八进制转义字符 \'\\5\'（ASCII 5）和普通字符 \'8\' 组成。',
      pitfall: '八进制转义最多读取 3 位合法八进制数字（0~7），遇到 8 会自动结束转义，把 8 当作普通字符。'
    },
    {
      id: 'e2023-s3',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 3,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '基本数据类型与表达式',
      tags: ['短路求值', '逻辑运算', '位运算'],
      prompt: '设有语句 int a=6, b=5, c=5, d=8; 则执行以下表达式后，d 的值不为 0 的是：',
      options: [
        { key: 'A', text: '(a>b)||(d=a>b)', isCode: true },
        { key: 'B', text: 'd=a>b>c', isCode: true },
        { key: 'C', text: 'd=b^c;', isCode: true },
        { key: 'D', text: 'd=b/a;', isCode: true }
      ],
      answer: 'A',
      explanation: '逐项分析：\n• A：a>b（6>5）为 true（1），由于 || 短路求值，右侧 (d=a>b) 根本不会执行，因此 d 保持初值 8（不为 0）；\n• B：> 左结合，a>b 为 1，再算 1>c（1>5）为 0，故 d=0；\n• C：^ 为按位异或，5^5 = 0，故 d=0；\n• D：整型除法 5/6 = 0，故 d=0。',
      pitfall: '注意 || 左侧为真时右侧不执行；另外 ^ 是按位异或，不是乘方！'
    },
    {
      id: 'e2023-s4',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 4,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '基本数据类型与表达式',
      tags: ['char溢出', '补码', '整型提升'],
      prompt: '设有声明 char c=128;，则 cout<<c+1; 的输出为：',
      options: [
        { key: 'A', text: '129', isCode: true },
        { key: 'B', text: '-128', isCode: true },
        { key: 'C', text: '-127', isCode: true },
        { key: 'D', text: '以上选项均不对' }
      ],
      answer: 'C',
      explanation: '本题环境默认 char 为有符号 8 位整数（范围 -128 ~ 127）：\n1. 128 的二进制低 8 位为 1000 0000，按补码解释为 -128，因此 c 的值为 -128；\n2. 执行 c+1 时触发整型提升，c 提升为 int(-128)，-128 + 1 = -127；\n3. cout<<c+1 输出 int 类型的 -127。',
      pitfall: 'c+1 的结果类型是 int 而非 char，所以输出数值 -127 而不是字符。'
    },
    {
      id: 'e2023-s5',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 5,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '流程控制与循环',
      tags: ['while循环', '后置自增'],
      prompt: '有下面语句，变量 a 的值为：',
      code: 'int a=3;\nwhile(a++<9) a+=2; a+=2;',
      options: [
        { key: 'A', text: '8', isCode: true },
        { key: 'B', text: '9', isCode: true },
        { key: 'C', text: '12', isCode: true },
        { key: 'D', text: '14', isCode: true }
      ],
      answer: 'C',
      explanation: 'while 循环体只有一条语句 a+=2;，最后的 a+=2; 在循环结束后执行。\n逐步追踪：\n• 第 1 次判断：3<9 为真，a 变为 4；执行循环体 a+=2 → a=6；\n• 第 2 次判断：6<9 为真，a 变为 7；执行循环体 a+=2 → a=9；\n• 第 3 次判断：9<9 为假，但后置自增仍然执行，a 变为 10，退出循环；\n• 循环后执行 a+=2 → a=12。'
    },
    {
      id: 'e2023-s6',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 6,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '编译预处理与宏',
      tags: ['宏展开', '运算符优先级'],
      prompt: '若有宏定义，则编译执行以下语句后，t 的值为：',
      code: '#define D(x) (x) * x\nint x = 2, y = 2, t;\nt = D(x+y) * 8;',
      options: [
        { key: 'A', text: '22', isCode: true },
        { key: 'B', text: '24', isCode: true },
        { key: 'C', text: '80', isCode: true },
        { key: 'D', text: '128', isCode: true }
      ],
      answer: 'B',
      explanation: '宏只是纯文本替换，不做求值也不自动补括号！\nD(x+y) * 8 原样展开为：\n(x+y) * x+y * 8\n代入 x=2, y=2：\n(2+2) * 2 + 2 * 8 = 4 * 2 + 16 = 8 + 16 = 24。',
      pitfall: '必须严格按文本替换后重新套用运算符优先级，切勿误算成 (4*4)*8=128。'
    },
    {
      id: 'e2023-s7',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 7,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '数组与字符串',
      tags: ['二维数组', '初始化'],
      prompt: '有语句：int b[][3]={9,1,6,0,8,1,2,3}; 数组元素 b[1][2] 的值是：',
      options: [
        { key: 'A', text: '3', isCode: true },
        { key: 'B', text: '6', isCode: true },
        { key: 'C', text: '1', isCode: true },
        { key: 'D', text: '9', isCode: true }
      ],
      answer: 'C',
      explanation: '二维数组按行连续填充，每行 3 个元素：\n• b[0] = {9, 1, 6}\n• b[1] = {0, 8, 1}\n• b[2] = {2, 3, 0}（未给出的元素默认补 0）\n因此 b[1][2] = 1。'
    },
    {
      id: 'e2023-s8',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 8,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '数组与字符串',
      tags: ['字符数组', '数组声明'],
      prompt: '以下数组说明语句中正确的是：',
      options: [
        { key: 'A', text: 'char s[][]={"Hello", "NJUST"};', isCode: true },
        { key: 'B', text: 'char s[2][]= {"Hello", "NJUST"};', isCode: true },
        { key: 'C', text: 'char s[5]="NJUST";', isCode: true },
        { key: 'D', text: "char s[]={'N','J','U','S','T'};", isCode: true }
      ],
      answer: 'D',
      explanation: '• A、B：二维数组声明可以省略第一维（行数），但绝对不能省略第二维（列数）；\n• C："NJUST" 包含 5 个字符加末尾结束符 \'\\0\' 共 6 字节，char s[5] 空间不足（C++ 编译报错）；\n• D：用字符列表初始化，数组长度自动推导为 5（不含 \'\\0\'），语法完全正确。',
      pitfall: '用字符串字面量初始化 char 数组时必须留出 \'\\0\' 的位置，用单字符列表初始化则只占列出的字符个数。'
    },
    {
      id: 'e2023-s9',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 9,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '结构体与链表',
      tags: ['结构体数组', '初始化'],
      prompt: '有语句：struct Point{int x, y;}ps[3] ={{1, 2}, {3, 4}}; 那么 ps[1].x 和 ps[2].y 的值分别是：',
      options: [
        { key: 'A', text: '1 2', isCode: true },
        { key: 'B', text: '1 4', isCode: true },
        { key: 'C', text: '3 4', isCode: true },
        { key: 'D', text: '3 0', isCode: true }
      ],
      answer: 'D',
      explanation: '结构体数组部分初始化时，未显式初始化的成员自动清零：\n• ps[0] = {1, 2}\n• ps[1] = {3, 4} → ps[1].x = 3\n• ps[2] = {0, 0} → ps[2].y = 0\n因此输出 3 0。'
    },
    {
      id: 'e2023-s10',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 10,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '指针与动态内存',
      tags: ['指针运算', '自增运算符优先级'],
      prompt: '已知 int a[]={1,3,5}, *p=a+1; 以下表达式的值为 4 的是：',
      options: [
        { key: 'A', text: '++*p;', isCode: true },
        { key: 'B', text: '*--p;', isCode: true },
        { key: 'C', text: '*++p;', isCode: true },
        { key: 'D', text: '--*p;', isCode: true }
      ],
      answer: 'A',
      explanation: 'p 初始化为 a+1，即指向 a[1]=3。++、-- 与 * 优先级相同且右结合：\n• A：++(*p)，先取 *p（即 a[1]=3），再将其前置加 1 变为 4，表达式值为 4；\n• B：*(--p)，p 先前移指向 a[0]，取值 1；\n• C：*(++p)，p 先后移指向 a[2]，取值 5；\n• D：--(*p)，a[1] 变为 2，表达式值为 2。'
    },
    {
      id: 'e2023-s11',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 11,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['指针解引用', '真题勘误'],
      prompt: '下面代码段执行后 a 的值为：',
      code: 'int a=3, *pa=&a;\n*pa=*pa**pa;',
      options: [
        { key: 'A', text: '3', isCode: true },
        { key: 'B', text: '27', isCode: true },
        { key: 'C', text: '81', isCode: true },
        { key: 'D', text: '语法错' }
      ],
      answer: 'B',
      explanation: '【官方标准答案：B（27）】\n原卷印刷代码为 *pa=*pa**pa;。在考试出题语境下，官方答案给出 27（3×3×3=27），出题原意很可能是 *pa *= *pa * *pa; 或 *pa = *pa * *pa * *pa;。',
      pitfall: '严格按 C++ 词法解析，原卷印刷的 *pa=*pa**pa; 等价于 (*pa) = (*pa) * (*pa)，实际编译运行结果为 9（选项中无 9）。备考时请重点理解指针解引用与乘法 * 的结合方式（** 被拆成乘号 * 与解引用 *）。'
    },
    {
      id: 'e2023-s12',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 12,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['指针数组', '字符串指针'],
      prompt: '根据以下声明，语句 cout<<*a+1; 的输出为：',
      code: 'const char *a[]={"Java programming", "C++ programming"};',
      options: [
        { key: 'A', text: 'a', isCode: true },
        { key: 'B', text: 'ava programming', isCode: true },
        { key: 'C', text: 'C', isCode: true },
        { key: 'D', text: 'C++ programming', isCode: true }
      ],
      answer: 'B',
      explanation: 'a 是包含 2 个 const char* 元素的指针数组：\n• *a 优先级高于 +，所以 *a+1 等价于 (*a)+1，即 a[0]+1；\n• a[0] 指向 "Java programming" 的首字符 \'J\'，加 1 后指向 \'a\'；\n• cout 输出从 \'a\' 开始的 C 字符串："ava programming"。'
    },
    {
      id: 'e2023-s13',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 13,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['sizeof', '指针数组', '32位环境'],
      prompt: '根据以下声明，表达式 sizeof(a) 的值为：（注：试卷约定 32 位编译环境）',
      code: 'const char *a[]={"Java programming", "C++ programming"};',
      options: [
        { key: 'A', text: '8', isCode: true },
        { key: 'B', text: '32', isCode: true },
        { key: 'C', text: '33', isCode: true },
        { key: 'D', text: '34', isCode: true }
      ],
      answer: 'A',
      explanation: 'a 的类型是 const char *[2]，存放的是 2 个指针，而不是两个字符串本体。\n在 32 位编译环境下，每个指针占 4 字节，因此 sizeof(a) = 2 × 4 = 8 字节。',
      pitfall: '不要去数字符串长度（16+1+15+1=33）！另外若在 64 位编译器上运行，指针占 8 字节，结果会是 16。'
    },
    {
      id: 'e2023-s14',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 14,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['二级指针', '函数形参', '数组退化'],
      prompt: '根据以下声明，若有函数调用语句 int i=f(a);，则函数 f 的原型可能是：',
      code: 'const char *a[]={"Java programming", "C++ programming"};',
      options: [
        { key: 'A', text: 'int f(const char **);', isCode: true },
        { key: 'B', text: 'void f(const char*[]);', isCode: true },
        { key: 'C', text: 'int f(const char(*)[]);', isCode: true },
        { key: 'D', text: 'int f(const char *);', isCode: true }
      ],
      answer: 'A',
      explanation: 'a 是元素类型为 const char* 的数组，作为函数实参时退化为指向其首元素的指针，即 const char**。\n同时调用语句 int i = f(a); 要求返回值可赋给 int：\n• A：返回值 int，形参 const char**，完全匹配；\n• B：返回值为 void，无法赋值给 i；\n• C：const char(*)[] 是指向“char 数组”的数组指针，类型不匹配；\n• D：一级指针 const char* 与二级指针 const char** 不匹配。'
    },
    {
      id: 'e2023-s15',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 15,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '函数与递归',
      tags: ['引用参数', '左值', '指针返回值'],
      prompt: '若有函数 int * f(int *, int &); 和声明 int a,b,*p=&b; 则以下函数调用语句没有编译错误的是：',
      options: [
        { key: 'A', text: '&b=f(p,a);', isCode: true },
        { key: 'B', text: 'a=f(&b,*p);', isCode: true },
        { key: 'C', text: 'f(*p,b);', isCode: true },
        { key: 'D', text: 'p=f(&b,a)', isCode: true }
      ],
      answer: 'D',
      explanation: '函数要求第 1 参数为 int*，第 2 参数为 int&（左值引用），返回值为 int*：\n• A：&b 是右值地址，不能放在赋值号左边；\n• B：返回的 int* 不能直接赋值给 int 型变量 a；\n• C：*p 是 int 类型，不能传给 int* 形参；\n• D：&b 是 int*，a 是 int 左值，返回值 int* 赋给 int* 指针 p，完全正确（原卷末尾漏印分号，本题聚焦参数与返回类型匹配）。'
    },
    {
      id: 'e2023-s16',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 16,
      type: 'single',
      score: 2,
      difficulty: '拔高',
      topic: '指针与动态内存',
      tags: ['指针类型转换', '步长', '32位环境'],
      prompt: '以下代码的输出结果是：（注：试卷约定 32 位编译环境）',
      code: 'int a[]={1,2,3,4,5,6};\ndouble *p=(double *)a;\np++;\nint *q=(int *)p;\ncout<<*q;',
      options: [
        { key: 'A', text: '2', isCode: true },
        { key: 'B', text: '3', isCode: true },
        { key: 'C', text: '4', isCode: true },
        { key: 'D', text: '5', isCode: true }
      ],
      answer: 'B',
      explanation: '指针加 1 移动的字节数取决于指针本身指向的类型大小：\n• 在 32 位（及主流 64 位 LP64/LLP64）环境下，sizeof(int)=4，sizeof(double)=8；\n• p 强转为 double* 后，p++ 向后移动 8 字节，即跨越 2 个 int 元素；\n• 从 &a[0] 移动到 &a[2]，转回 int* 后解引用 *q 得到 a[2] = 3。',
      pitfall: '指针算术的步长 = sizeof(基类型)，与原始数组元素类型无关。'
    },
    {
      id: 'e2023-s17',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 17,
      type: 'single',
      score: 2,
      difficulty: '拔高',
      topic: '指针与动态内存',
      tags: ['函数指针', '复杂声明'],
      prompt: '若有 int* a(int*(*b)(int *, int)); 则以下描述正确的是：',
      options: [
        { key: 'A', text: 'b的类型为指向函数的指针' },
        { key: 'B', text: 'b是一个函数，带int*和int类型的2个参数' },
        { key: 'C', text: 'a的类型为指向函数的指针' },
        { key: 'D', text: 'a是一个函数，带int*和int类型的2个参数' }
      ],
      answer: 'A',
      explanation: '从内向外按螺旋规则读声明：\n• 外层 int* a(...)：a 是一个返回 int* 的函数；\n• 参数是 int*(*b)(int *, int)：(*b) 表明 b 是指针，指向一个参数为 (int*, int)、返回值为 int* 的函数。\n因此 A 正确，B/C/D 均错误。'
    },
    {
      id: 'e2023-s18',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 18,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '指针与动态内存',
      tags: ['const指针', '指针常量'],
      prompt: '设有 int a=3; 下面能使 *pa=5; 正确编译运行的声明语句是：',
      options: [
        { key: 'A', text: 'const int *pa = &a;', isCode: true },
        { key: 'B', text: 'int const *pa = &a;', isCode: true },
        { key: 'C', text: 'int * const pa = &a;', isCode: true },
        { key: 'D', text: 'const int * const pa = &a;', isCode: true }
      ],
      answer: 'C',
      explanation: '记忆口诀“左定值，右定向”（以 * 为界）：\n• A、B：const 在 * 左侧，为“常量指针”，不能通过 *pa 修改所指对象的值；\n• C：const 在 * 右侧，为“指针常量”，指针本身不可改指向，但 *pa 可以修改，*pa=5 合法；\n• D：两侧都有 const，既不能改指向也不能改值。'
    },
    {
      id: 'e2023-s19',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 19,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['动态内存', 'new', '引用', '数组指针'],
      prompt: '以下说明正确的是：',
      options: [
        { key: 'A', text: 'int *p[5]=new int[5];', isCode: true },
        { key: 'B', text: 'int *&r=new int;', isCode: true },
        { key: 'C', text: 'int &r=*new int;', isCode: true },
        { key: 'D', text: 'int (*p)[5]=new int[5][4];', isCode: true }
      ],
      answer: 'C',
      explanation: '• A：int *p[5] 是包含 5 个指针的数组，不能用 new int[5] 返回的 int* 初始化；\n• B：new int 返回的是临时右值指针，不能绑定到非 const 指针引用 int *&r；\n• C：new int 返回 int*，解引用 *new int 得到堆上 int 对象的左值，可以绑定到 int &r；\n• D：new int[5][4] 返回类型为 int (*)[4]，与左侧 int (*p)[5] 的列宽不匹配。',
      pitfall: '区分数组指针 int (*p)[5] 和指针数组 int *p[5]；*new int 是左值，可绑定引用（后续需 delete &r）。'
    },
    {
      id: 'e2023-s20',
      paperId: 'exam-2023',
      sectionKey: 'single',
      number: 20,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['using类型别名', '数组指针'],
      prompt: '若有定义 using T = int[10]; T *a; 则以下选项中与 a 的声明等价的是：',
      options: [
        { key: 'A', text: 'int *a[10];', isCode: true },
        { key: 'B', text: 'int(*a)[10];', isCode: true },
        { key: 'C', text: 'int* a;', isCode: true },
        { key: 'D', text: 'int a[10];', isCode: true }
      ],
      answer: 'B',
      explanation: 'T 是“含 10 个 int 的数组”类型别名，因此 T *a 表示“指向含 10 个 int 的数组的指针”，等价声明为 int (*a)[10];。\n注意 [] 的优先级高于 *，如果不加括号写成 int *a[10]，就变成了指针数组。'
    },

    // ==================== 二、读程序写结果（4题，每题5分，共20分） ====================
    {
      id: 'e2023-r1',
      paperId: 'exam-2023',
      sectionKey: 'reading',
      number: 1,
      type: 'reading',
      score: 5,
      difficulty: '基础',
      topic: '流程控制与循环',
      tags: ['素数判断', 'break与continue', '嵌套循环'],
      prompt: '写出以下程序的输出结果（输出一行，数字之间用单个空格分隔）：{{BLANK_1}}',
      code: '#include <iostream>\nusing namespace std;\nint main(void){\n    for(int i = 3; i <= 15; i += 2){\n        int j;\n        for(j = 3; j * j <= i; j += 2)\n            if( i % j == 0) break;\n        if(j * j <= i) continue;\n        cout<<i<<" ";\n    }\n    return 0;\n}',
      blanks: [
        { label: '程序输出', accepted: ['3 5 7 11 13'], mode: 'exact_trim' }
      ],
      explanation: '该程序遍历 [3, 15] 中的所有奇数并判断是否为素数：\n• i=3, 5, 7：初始 j=3，j*j=9>i，内层循环不执行，也不触发 continue，直接输出 3 5 7；\n• i=9：j=3 时 9%3==0 break，此时 j*j=9<=9，执行 continue 跳过；\n• i=11：j=3 不能整除，j 自增为 5 后结束，25>11，输出 11；\n• i=13：j=3 不能整除，j=5 结束，输出 13；\n• i=15：j=3 时 15%3==0 break，执行 continue 跳过。\n最终输出：3 5 7 11 13'
    },
    {
      id: 'e2023-r2',
      paperId: 'exam-2023',
      sectionKey: 'reading',
      number: 2,
      type: 'reading',
      score: 5,
      difficulty: '中等',
      topic: '函数与递归',
      tags: ['二分查找', '递归', '真题勘误'],
      prompt: '写出以下程序的输出结果：\n第 1 行：{{BLANK_1}}\n第 2 行：{{BLANK_2}}\n第 3 行：{{BLANK_3}}\n第 4 行：{{BLANK_4}}',
      code: 'using namespace std;\n#include<iostream>\nint f(int a[],int n,int l,int h){\n    if(l>h) return -1;\n    int m=(l+h)/2;\n    if(a[m]==n) return m;\n    if(a[m]<n) {\n        cout<<a[m]<<endl;\n        f(a,n,m+1,h);\n    }\n    else {\n        cout<<a[m]<<endl;\n        f(a,n,l,m-1);\n    }\n}\nint main(void){\n    int a[]={2,4,6,8,10,12,14,16,18,20};\n    cout<<f(a,4,0,sizeof(a)/sizeof(int));\n    return 0;\n}',
      blanks: [
        { label: '第 1 行', accepted: ['12'], mode: 'exact_trim' },
        { label: '第 2 行', accepted: ['6'], mode: 'exact_trim' },
        { label: '第 3 行', accepted: ['2'], mode: 'exact_trim' },
        { label: '第 4 行', accepted: ['1'], mode: 'exact_trim' }
      ],
      explanation: 'sizeof(a)/sizeof(int) = 10，执行二分查找目标 n=4：\n1. f(a, 4, 0, 10)：m=(0+10)/2=5，a[5]=12>4 → 输出 12，递归 f(a, 4, 0, 4)；\n2. f(a, 4, 0, 4)：m=(0+4)/2=2，a[2]=6>4 → 输出 6，递归 f(a, 4, 0, 1)；\n3. f(a, 4, 0, 1)：m=(0+1)/2=0，a[0]=2<4 → 输出 2，递归 f(a, 4, 1, 1)；\n4. f(a, 4, 1, 1)：m=1，a[1]=4==4 → 返回 1，main 中输出 1。\n因此四行输出依次为：12、6、2、1。',
      pitfall: '原卷代码有两处瑕疵：① 递归调用 f(a,n,m+1,h); 和 f(a,n,l,m-1); 漏写了 return，在严格 C++11/14 标准下属未定义行为（但在考试 32 位环境中寄存器恰好保留内层返回值 1）；② 实参 h 传入元素个数 10 而非最大下标 9（查 20 以上会越界）。'
    },
    {
      id: 'e2023-r3',
      paperId: 'exam-2023',
      sectionKey: 'reading',
      number: 3,
      type: 'reading',
      score: 5,
      difficulty: '拔高',
      topic: '指针与动态内存',
      tags: ['数组指针', 'static数组', 'strcat', '字符串修改'],
      prompt: '写出以下程序的输出结果：\n第 1 行：{{BLANK_1}}\n第 2 行：{{BLANK_2}}\n第 3 行：{{BLANK_3}}\n第 4 行：{{BLANK_4}}',
      code: '#include<iostream>\n#include <cstring>\nusing namespace std;\nchar* f(char a[][20],int n){\n    static char s[100];\n    char *q,*m,c;\n    for(char (*p)[20]=a;p<a+n;p++){\n        strcat(s,*p);\n        for(q=m=*p;*q;q++)\n            if(*m>*q) m=q;\n        c=*m; *m=**p; **p=c;\n    }\n    return s;\n}\nint main(){\n    char a[][20]={"NJUST","SEU","NJU"};\n    cout<<f(a,sizeof(a)/sizeof(char)/20)<<endl;\n    for(int i=0;i<sizeof(a)/sizeof(char)/20;i++) cout<<a[i]<<endl;\n    return 0;\n}',
      blanks: [
        { label: '第 1 行', accepted: ['NJUSTSEUNJU'], mode: 'exact_trim' },
        { label: '第 2 行', accepted: ['JNUST'], mode: 'exact_trim' },
        { label: '第 3 行', accepted: ['ESU'], mode: 'exact_trim' },
        { label: '第 4 行', accepted: ['JNU'], mode: 'exact_trim' }
      ],
      explanation: 'f 函数做两件事：① 先把每行原始字符串拼接到 static 数组 s（默认全 0 初始为空串）；② 再找到该行 ASCII 最小字符并与该行首字符交换（原地修改实参数组 a）。\n• 第 0 行 "NJUST"：s → "NJUST"；最小字符 \'J\' 与 \'N\' 交换 → a[0] = "JNUST"；\n• 第 1 行 "SEU"：s → "NJUSTSEU"；最小字符 \'E\' 与 \'S\' 交换 → a[1] = "ESU"；\n• 第 2 行 "NJU"：s → "NJUSTSEUNJU"；最小字符 \'J\' 与 \'N\' 交换 → a[2] = "JNU"。\n注意先 strcat 再交换，所以第 1 行输出的是未交换前的拼接串 NJUSTSEUNJU。'
    },
    {
      id: 'e2023-r4',
      paperId: 'exam-2023',
      sectionKey: 'reading',
      number: 4,
      type: 'reading',
      score: 5,
      difficulty: '中等',
      topic: '函数与递归',
      tags: ['引用返回值', 'static局部变量', '数组引用', '范围for'],
      prompt: '写出以下程序的输出结果：\n第 1 行：{{BLANK_1}}\n第 2 行：{{BLANK_2}}\n第 3 行：{{BLANK_3}}\n第 4 行：{{BLANK_4}}',
      code: '#include <iostream>\nusing namespace std;\nint &f1(void){\n    static int count = 3;\n    return ++count;\n}\nint &f2(int (&a)[3]){\n    for(int &e : a)\n        e++;\n    return a[2];\n}\nint main(void){\n    f1() = 0;\n    for(int i = 0; i < 3; i++)\n        cout<<f1()<<endl;\n    int a[] = {4,5,6};\n    ++f2(a);\n    cout<<a[2]<<endl;\n    return 0;\n}',
      blanks: [
        { label: '第 1 行', accepted: ['1'], mode: 'exact_trim' },
        { label: '第 2 行', accepted: ['2'], mode: 'exact_trim' },
        { label: '第 3 行', accepted: ['3'], mode: 'exact_trim' },
        { label: '第 4 行', accepted: ['8'], mode: 'exact_trim' }
      ],
      explanation: '• f1 返回静态局部变量 count 的引用，可以作为左值放在赋值号左边；\n• f1() = 0：先 ++count 使 count 变为 4，再通过引用将其赋值为 0；\n• 随后 for 循环调用 3 次 f1()，依次输出 1、2、3；\n• f2(a) 接收数组引用，范围 for 中 int &e 也是引用，将 a 原地变为 {5, 6, 7}，并返回 a[2] 的引用；\n• ++f2(a) 使 a[2] 再加 1 变为 8，最后输出 8。',
      pitfall: '范围 for 循环写成 for(int &e : a) 才会修改原数组元素；若漏掉 & 则只是值拷贝。'
    },

    // ==================== 三、完善程序（填程题，5空×2分=10分） ====================
    {
      id: 'e2023-c1',
      paperId: 'exam-2023',
      sectionKey: 'complete',
      number: 1,
      type: 'complete',
      score: 10,
      difficulty: '拔高',
      topic: '结构体与链表',
      tags: ['单向链表', '子序列匹配', '双指针'],
      prompt: '已知一个单向链表结点的数据结构如下。函数 bool sublist(Node *ha, Node *hb) 的功能是：判断 hb 为头指针的链表 B 是否是 ha 为头指针的链表 A 的子序列（连续子链表）。若是，则返回 true，否则返回 false。\n例如，若原链表 B 中的序列为 2,4,6,2，是链表 A 中的序列 5,2,4,6,2,1 的子序列，因此调用 sublist(ha,hb) 返回 true。\n请在程序空格位置填入合适的代码，完成 sublist 函数。',
      code: 'struct Node{\n    int data;\n    Node *next;\n}; // 单向链表的尾结点的 next 为空指针\n\nbool sublist(Node *ha, Node *hb)\n{\n    Node *pa = ha;  // 链表 A 的遍历指针\n    Node *pb = hb;  // 链表 B 的遍历指针\n    Node *pre = ha; // 链表 A 每轮查找子串的起始位置\n    while(pa && pb)\n    {\n        if({{BLANK_1}}) // 相等则继续往下遍历\n        {\n            pa = pa->next;\n            pb = pb->next;\n        }\n        else // 不相等则遍历指针分别回到 B 的开头，找到 A 的 pre 的下一个位置，开始新一轮匹配\n        {\n            {{BLANK_2}};\n            {{BLANK_3}};\n            pa = pre;\n        }\n    }\n    if({{BLANK_4}})\n        return true;\n    {{BLANK_5}};\n}',
      blanks: [
        {
          label: '空 ①',
          accepted: ['pa->data == pb->data', 'pb->data == pa->data', 'pa->data==pb->data', 'pb->data==pa->data'],
          mode: 'cpp_expr'
        },
        {
          label: '空 ②（官方注：与空③可交换）',
          accepted: ['pb = hb', 'pb=hb'],
          mode: 'cpp_expr'
        },
        {
          label: '空 ③（官方注：与空②可交换）',
          accepted: ['pre = pre->next', 'pre=pre->next'],
          mode: 'cpp_expr'
        },
        {
          label: '空 ④',
          accepted: ['pb == NULL', 'pb==NULL', '!pb', 'pb == nullptr', 'pb==nullptr', 'NULL == pb', 'nullptr == pb', 'pb == 0', '0 == pb'],
          mode: 'cpp_expr'
        },
        {
          label: '空 ⑤',
          accepted: ['return false', 'return false;', 'else return false', 'else return false;'],
          mode: 'cpp_expr'
        }
      ],
      explanation: '这是典型的朴素链表子串匹配（类似 BF 字符串匹配）：\n• 空①：当前结点数据相等时 pa->data == pb->data，pa 与 pb 同步后移；\n• 空②、空③：失配时，B 指针复位到表头 pb = hb；A 的本轮起始指针后移一位 pre = pre->next，随后代码将 pa = pre 重新开始下一轮比较；\n• 空④：循环退出时若 pb == NULL（或 !pb），说明链表 B 已全部匹配完毕，返回 true；\n• 空⑤：否则（即 A 已走完而 B 未走完），说明不是子序列，返回 false。',
      pitfall: '官方评分标准注明：第 (2) 空与第 (3) 空可交换顺序，两条语句同时写出即满分。注意原卷 PDF 顶部示意图排版略有错位，请以题目正文序列 2,4,6,2 与 5,2,4,6,2,1 为准。'
    },

    // ==================== 四、程序设计（编程题，共30分） ====================
    {
      id: 'e2023-p1',
      paperId: 'exam-2023',
      sectionKey: 'coding',
      number: 1,
      type: 'coding',
      score: 10,
      difficulty: '基础',
      topic: '函数与递归',
      tags: ['数位分解', '取模与整除', '函数设计'],
      prompt: '求各位数之和：\n（1）（7 分）编写一个函数 int digitSum(int x)，返回形参 x 的十进制数的各位数之和。例如，123 的各位数之和为 1+2+3=6。\n（2）（3 分）编写 main 函数，输入一个整数，输出其各位数之和。',
      inputFormat: '输入一个整数 x。',
      outputFormat: '输出 x 的十进制各位数之和。',
      samples: [
        { input: '123', output: '6', hint: '1 + 2 + 3 = 6' }
      ],
      starterCode: '#include <iostream>\nusing namespace std;\n\nint digitSum(int x) {\n    // TODO: 返回 x 的十进制各位数之和\n    \n}\n\nint main() {\n    int n;\n    cin >> n;\n    cout << digitSum(n) << endl;\n    return 0;\n}',
      referenceAnswers: [
        {
          title: '官方参考答案（原卷命名为 sum）',
          code: '#include<iostream>\nusing namespace std;\nint sum(int n){\n    int s = 0;\n    while(n > 0){\n        s += n % 10;\n        n /= 10;\n    }\n    return s;\n}\nint main(){\n    int n;\n    cin>>n;\n    cout<<sum(n)<<endl;\n}'
        },
        {
          title: '按题干签名 digitSum 写法（兼容负数）',
          code: '#include <iostream>\nusing namespace std;\n\nint digitSum(int x) {\n    if (x < 0) x = -x;\n    int s = 0;\n    while (x > 0) {\n        s += x % 10;\n        x /= 10;\n    }\n    return s;\n}\n\nint main() {\n    int x;\n    cin >> x;\n    cout << digitSum(x) << endl;\n    return 0;\n}'
        }
      ],
      rubric: [
        '正确定义函数签名 int digitSum(int x) 并有返回值（注：官方参考答案中写作 sum）',
        '使用循环通过 % 10 取末位、/= 10 去末位累加各位数字',
        '正确处理 x = 0 的边界情况（返回 0）',
        'main 函数正确读入整数、调用函数并输出结果'
      ],
      explanation: '反复执行 s += x % 10; 和 x /= 10; 直到 x 为 0 即可完成十进制数位拆分。注意题干要求函数名为 digitSum，考试时务必以题干函数名为准（官方答案中误写为 sum）。'
    },
    {
      id: 'e2023-p2',
      paperId: 'exam-2023',
      sectionKey: 'coding',
      number: 2,
      type: 'coding',
      score: 20,
      difficulty: '拔高',
      topic: '综合程序设计',
      tags: ['结构体', '频次统计', 'sort排序', 'map容器'],
      prompt: '统计与排序：从 2023 年开始电瓶车违章纳入交警监控记录。为配合交警对违章记录的操作，请编写程序实现输入 n 次违章车辆的车牌号，统计各车牌违章次数并按违章次数降序输出。\n（1）（12 分）先输入 n（2<=n<=100），再输入 n 次违章车牌号（可重复），车牌号中间没有空格，重复出现的车牌号表示该车多次违章。根据输入的车牌号，统计各车牌的违章次数。\n（2）（8 分）按各车牌的违章次数降序排序，并输出各车牌及其违章次数。如果多个车牌的违章次数一样，那么这些车牌号次序无所谓。输出时 1 个车牌号占 1 行。',
      inputFormat: '第一行输入正整数 n（2<=n<=100），接下来 n 行每行输入一个不含空格的车牌号字符串。',
      outputFormat: '第一行输出表头“车牌号:违章次数(降序)”，随后按违章次数降序每行输出“车牌号:次数”（冒号与括号均为英文半角）。',
      samples: [
        {
          input: '4\n苏A55555\n苏A33333\n苏A22222\n苏A33333',
          output: '车牌号:违章次数(降序)\n苏A33333:2\n苏A55555:1\n苏A22222:1',
          hint: '同次数的车牌号先后顺序不限'
        }
      ],
      starterCode: '#include <iostream>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nstruct Car {\n    string carno;\n    int num;\n};\n\nint main() {\n    int n;\n    cin >> n;\n    // TODO: 读入车牌号、统计频次、按次数降序排序并输出\n    \n    return 0;\n}',
      referenceAnswers: [
        {
          title: '官方参考答案 1：结构体数组 + sort（Lambda）',
          code: '#include<iostream>\n#include<algorithm>\nusing namespace std;\nint main(){\n    int n; cin >> n;\n    struct {string carno; int num;}cars[n];\n    int count=0;\n    for(int i = 0; i < n; i++){\n        string x; cin >> x;\n        int j = 0;\n        for(;j <count;j++){\n            if(cars[j].carno==x){\n                cars[j].num++;\n                break;\n            }\n        }\n        if(j==count){\n            cars[count].carno=x;\n            cars[count++].num=1;\n        }\n    }\n    cout<<"车牌号:违章次数(降序)"<<endl;\n    sort(cars,cars+count,[](auto c1,auto c2){return c1.num > c2.num;});\n    for(int i = 0;i < count; i++){\n        cout<<cars[i].carno<<":"<<cars[i].num<<endl;\n    }\n}'
        },
        {
          title: '官方参考答案 2：map + multimap 容器',
          code: '#include<iostream>\n#include<map>\n#include<string>\nusing namespace std;\nint main(){\n    int n; cin >> n;\n    map<string,int> a; // 车牌：违章次数\n    for(int i = 0; i < n; i++){\n        string x; cin >> x;\n        if(a.find(x) != a.end())\n            a[x]++;\n        else\n            a[x] = 1;\n    }\n    multimap<int,string> b; // 次数(升序):车号\n    for(auto e : a)\n        b.emplace(e.second, e.first);\n    cout<<"车牌号:违章次数(降序)"<<endl;\n    for(auto rit = b.rbegin(); rit != b.rend(); rit++)\n        cout<<rit->second<<":"<<rit->first<<endl;\n}'
        }
      ],
      rubric: [
        '正确读入 n 及 n 个车牌号字符串',
        '正确去重并统计每个车牌号的违章次数（数组线性查找或 map 均可）',
        '正确按违章次数降序排序（手写冒泡/选择、sort 自定义比较器或 multimap 均可）',
        '输出表头与每行“车牌号:次数”格式完全一致（注意半角冒号与括号）'
      ],
      explanation: '本题考察“频次统计 + 按值降序排序”两个核心能力。考场推荐掌握结构体数组 + sort（将 cars[n] 改为定长 cars[105] 可避免变长数组 VLA 在 MSVC 下的兼容问题），若熟悉 STL 则 map<string,int> + vector<pair> / multimap 更加简洁。',
      pitfall: '官方参考答案 1 使用了 C++ 变长数组 cars[n]（GCC 扩展，非标准 C++），且 sort 中使用了 C++14 泛型 lambda [](auto c1, auto c2)。稳妥写法建议声明固定大小 Car cars[105]; 并显式写出参数类型。'
    }
  ];

  window.ZHS_BANK.registerPaper(paper, questions);
})();
