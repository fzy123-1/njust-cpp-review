(function () {
  const paper = {
    id: 'exam-2025',
    title: '2025 期末真题',
    subtitle: '程序设计基础I期末考试2025（试卷 00000970 + 00000971）',
    category: 'past_exam',
    year: 2025,
    durationMinutes: 120,
    totalScore: 100,
    badge: '2025 最新真题 · 含官方答案',
    note: '完整收录 2025 年南理工《程序设计基础 I》期末选择填空卷（00000970）与编程卷（00000971），含官方答案、易错辨析与逐行解析。',
    sections: [
      { key: 'single', title: '一、单项选择题', desc: '每小题 2 分，共 40 分' },
      { key: 'reading', title: '二、阅读程序', desc: '每小题 5 分，共 20 分' },
      { key: 'complete', title: '三、完善程序', desc: '共 10 分（4 分 + 6 分）' },
      { key: 'coding', title: '四、程序设计', desc: '共 30 分（14 分 + 8 分 + 8 分）' }
    ]
  };

  const questions = [
    // ==================== 一、单项选择题 (20题 × 2分 = 40分) ====================
    {
      id: 'e2025-s1',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 1,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '基本数据类型与表达式',
      tags: ['标识符', '语法规则'],
      sourceCodeId: '00004162',
      prompt: '以下能作为 C/C++ 自定义标识符的是：',
      options: [
        { key: 'A', text: '3num', isCode: true },
        { key: 'B', text: '_func123', isCode: true },
        { key: 'C', text: 'float', isCode: true },
        { key: 'D', text: 'a-b', isCode: true }
      ],
      answer: 'B',
      explanation: 'C/C++ 自定义标识符只能由字母、数字和下划线组成，不能以数字开头，也不能与关键字重名。\n• A `3num` 以数字开头，非法；\n• B `_func123` 以下划线开头，仅含字母数字下划线，且非关键字，合法；\n• C `float` 是 C/C++ 关键字，非法；\n• D `a-b` 含有减号 `-`，非法。',
      pitfall: '注意下划线开头的标识符虽符合语法规则，但实际工程中应避免使用双下划线或下划线+大写字母（保留给标准库/编译器）。'
    },
    {
      id: 'e2025-s2',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 2,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '基本数据类型与表达式',
      tags: ['逻辑短路', '自增运算符', '按位与'],
      sourceCodeId: '00004148',
      prompt: '以下程序的输出为：',
      code: `int main() {
    int a = 5, b = 3;
    bool x = (a > b) && (b++ < 4);
    cout << a << " " << b << " " << (a & b);
    return 0;
}`,
      options: [
        { key: 'A', text: '5 3 0', isCode: true },
        { key: 'B', text: '5 4 1', isCode: true },
        { key: 'C', text: '5 3 1', isCode: true },
        { key: 'D', text: '5 4 4', isCode: true }
      ],
      answer: 'D',
      explanation: '1. `a = 5, b = 3`，左侧 `a > b` 为 `true`，逻辑与 `&&` 不会短路，继续求值右侧 `b++ < 4`。\n2. `b++` 先取 `3 < 4`（为 `true`），随后 `b` 自增为 `4`。\n3. 按位与 `a & b` 即 `5 & 4`：二进制 `0101 & 0100 = 0100`，十进制为 `4`。\n4. 因此输出 `5 4 4`。',
      pitfall: '不要把按位与 `&` 误看成逻辑与 `&&`（逻辑与结果才是 `1`）。'
    },
    {
      id: 'e2025-s3',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 3,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '基本数据类型与表达式',
      tags: ['整型提升', 'char溢出', '补码'],
      sourceCodeId: '00004165',
      prompt: '设有声明 `char c=127;`，执行以下语句的输出为：',
      code: `cout<<c+2;
c=127+2;
cout<<(int)c;`,
      options: [
        { key: 'A', text: '129 129', isCode: true },
        { key: 'B', text: '-127 -127', isCode: true },
        { key: 'C', text: '129 -127', isCode: true },
        { key: 'D', text: '-127 129', isCode: true }
      ],
      answer: 'C',
      explanation: '1. 在表达式 `c + 2` 中，`char` 类型的 `c` 会发生整型提升（integral promotion）转为 `int` 型 `127`，故 `127 + 2 = 129`（`int` 类型，不会溢出），第一处输出 `129`。\n2. 语句 `c = 127 + 2;` 将 `129`（`0x81`，即 `10000001`）存入 8 位有符号 `char`（范围 `-128 ~ 127`），补码 `10000001` 表示 `-127`。\n3. `(int)c` 对 `-127` 做符号扩展后仍为 `-127`。因此输出 `129` 和 `-127`（选项 C）。',
      pitfall: '表达式运算时 `char` 会先提升为 `int`；只有真正写回 `char` 变量时才会发生 8 位截断溢出。'
    },
    {
      id: 'e2025-s4',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 4,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '流程控制与循环',
      tags: ['while循环', '后置自增'],
      sourceCodeId: '00004166',
      prompt: '设有声明和语句，执行后 `b` 的值为：',
      code: `int b=4;
while(b++<10) b+=3; b+=3;`,
      options: [
        { key: 'A', text: '15', isCode: true },
        { key: 'B', text: '16', isCode: true },
        { key: 'C', text: '12', isCode: true },
        { key: 'D', text: '11', isCode: true }
      ],
      answer: 'B',
      explanation: '逐轮追踪 `b` 的变化：\n• 第 1 次判断：`b++ < 10` 用 `4 < 10`（真），之后 `b` 变为 `5`；循环体 `b += 3` → `b = 8`。\n• 第 2 次判断：`b++ < 10` 用 `8 < 10`（真），之后 `b` 变为 `9`；循环体 `b += 3` → `b = 12`。\n• 第 3 次判断：`b++ < 10` 用 `12 < 10`（假），**条件为假时后置自增依然执行**，`b` 变为 `13`，退出循环。\n• 循环外语句 `b += 3`（注意 `while` 没有大括号，第二个 `b += 3;` 在循环外！）→ `b = 16`。',
      pitfall: '很容易漏掉两个陷阱：① 条件为假时 `b++` 依然会让 `b` 加 1；② 第二个 `b+=3;` 不在循环体内。'
    },
    {
      id: 'e2025-s5',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 5,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '函数与递归',
      tags: ['函数重载', '默认参数', '二义性'],
      sourceCodeId: '00004180',
      prompt: '对以下程序说法正确的是：',
      code: `#include <iostream>
void func(int a, int b = 10);
void func(int a) { std::cout << "One"; }
void func(int a, int b) { std::cout << "Two"; }
int main() {
    func(5);
    return 0;
}`,
      options: [
        { key: 'A', text: '编译通过，输出 One' },
        { key: 'B', text: '编译通过，输出 Two' },
        { key: 'C', text: '编译错误，调用func(5)二义性' },
        { key: 'D', text: '编译错误，重载与缺省参数冲突' }
      ],
      answer: 'C',
      explanation: '在 C++ 中，同时声明 `void func(int a, int b = 10);` 和 `void func(int a);` **声明本身是合法的**（参数个数不同构成重载）。但当 `main()` 中调用 `func(5)` 时，编译器既可以匹配 `func(int)`，也可以匹配带默认参数的 `func(int, int = 10)`，二者优先级完全相同，从而产生**调用二义性**（ambiguous call），导致编译错误。官方答案选 C。',
      pitfall: '区分 D 与 C：重载声明本身与默认参数并不直接冲突（如果不调用 `func(5)`，只调用 `func(5, 6)` 甚至能正常编译运行），真正报错发生在 `func(5)` 调用点的二义性。'
    },
    {
      id: 'e2025-s6',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 6,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '函数与递归',
      tags: ['static', '静态局部变量'],
      sourceCodeId: '00004149',
      prompt: '以下程序的输出结果为：',
      code: `int generate() {
    static int count = 0;
    return count++;
}
int main() {
    cout << generate() << " ";
    for (int i = 0; i < 3; ++i) cout << generate() << " ";
    return 0;
}`,
      options: [
        { key: 'A', text: '1 2 3 4', isCode: true },
        { key: 'B', text: '0 1 2 3', isCode: true },
        { key: 'C', text: '0 0 0 0', isCode: true },
        { key: 'D', text: '1 1 1 1', isCode: true }
      ],
      answer: 'B',
      explanation: '`static int count = 0;` 只在程序第一次进入 `generate()` 时初始化一次，后续调用保留上次修改后的值。\n因为返回语句是后置自增 `count++`，每次先返回当前值再加 1，故 4 次调用依次返回 `0`、`1`、`2`、`3`，输出 `0 1 2 3`。'
    },
    {
      id: 'e2025-s7',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 7,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '编译预处理与宏',
      tags: ['宏展开', '运算符优先级'],
      sourceCodeId: '00004176',
      prompt: '若有宏定义如下，则执行 `cout<<SQR(2+3)*M;` 的输出结果是：',
      code: `#define M 5
#define SQR(x) x*x`,
      options: [
        { key: 'A', text: '25', isCode: true },
        { key: 'B', text: '23', isCode: true },
        { key: 'C', text: '100', isCode: true },
        { key: 'D', text: '125', isCode: true }
      ],
      answer: 'B',
      explanation: '宏定义只是简单的文本替换，不会自动加括号！\n`SQR(2+3)*M` 原样展开为：\n`2+3*2+3*5`\n按乘除优先于加减计算：\n`2 + (3*2) + (3*5) = 2 + 6 + 15 = 23`。',
      pitfall: '南理工期末必考题型！正确写法应给参数和整体都加括号：`#define SQR(x) ((x)*(x))`。'
    },
    {
      id: 'e2025-s8',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 8,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '编译预处理与宏',
      tags: ['头文件保护', '#ifndef', '#undef'],
      sourceCodeId: '00004150',
      prompt: '有两个文件 `header.h` 和 `main.cpp`，代码如下，程序的输出是：',
      code: `// file: header.h
#ifndef _header_h
#define _header_h
#define MAX 100
#endif

// file: main.cpp
#include "header.h"
#undef MAX
#define MAX 200
#include "header.h"
#include <iostream>
int main() {
    std::cout << MAX;
    return 0;
}`,
      options: [
        { key: 'A', text: '100', isCode: true },
        { key: 'B', text: '200', isCode: true },
        { key: 'C', text: '编译错误，MAX重定义' },
        { key: 'D', text: '编译错误，多次包含header.h' }
      ],
      answer: 'B',
      explanation: '1. 第一次 `#include "header.h"` 时，`_header_h` 未定义，于是定义了 `_header_h` 和 `MAX`（值为 `100`）。\n2. `#undef MAX` 取消了 `MAX` 的定义（但 `_header_h` 依然保持已定义状态！）。\n3. `#define MAX 200` 将 `MAX` 重新定义为 `200`。\n4. 第二次 `#include "header.h"` 时，由于 `_header_h` 已定义，`#ifndef _header_h` 条件为假，头文件内容被全部跳过，`MAX` 仍是 `200`。故输出 `200`。',
      pitfall: '`#undef MAX` 不会取消保护宏 `_header_h`，所以第二次包含完全不会生效。'
    },
    {
      id: 'e2025-s9',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 9,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '数组与字符串',
      tags: ['数组越界', '未定义行为', '前置自增'],
      sourceCodeId: '00004141',
      prompt: '有数组 `int a[10]`，以下语句存在执行错误风险的是：',
      options: [
        { key: 'A', text: 'int i=9; int x = a[i++];', isCode: true },
        { key: 'B', text: 'int i=9; int x = a[++i];', isCode: true },
        { key: 'C', text: 'int i=9;a[i++] = 10;', isCode: true },
        { key: 'D', text: 'int i=9;a[++i] = 10;', isCode: true }
      ],
      answer: 'D',
      explanation: '数组 `int a[10]` 的合法下标范围是 `0 ~ 9`。\n• A 中 `i++` 先用 `9` 访问 `a[9]`，合法；\n• C 中 `i++` 先用 `9` 写入 `a[9]`，合法；\n• B 中 `++i` 先将 `i` 变为 `10`，越界读取 `a[10]`（未定义行为）；\n• D 中 `++i` 先将 `i` 变为 `10`，越界写入 `a[10] = 10`（破坏相邻栈内存，风险最为严重，易直接崩溃）。\n官方参考答案为 **D**。',
      pitfall: '【题面瑕疵提示】严格按 C++ 标准，B（越界读 `a[10]`）和 D（越界写 `a[10]`）都属于未定义行为（UB）；但在期末考单选语境下，命题人认为越界**写入**（D）会篡改内存、执行风险更直接，因此官方答案选 D。考试遇此类对比题优先选越界写入项。'
    },
    {
      id: 'e2025-s10',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 10,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '数组与字符串',
      tags: ['std::string', 'C风格字符串', '字符串拼接'],
      sourceCodeId: '00004173',
      prompt: '已知如下定义，以下表达式结果为 `"abcxyz"` 的是：',
      code: `char s[6] = "abc";
string t = "xyz";`,
      options: [
        { key: 'A', text: 's + t', isCode: true },
        { key: 'B', text: 'string(s) + t', isCode: true },
        { key: 'C', text: 't + s[0]', isCode: true },
        { key: 'D', text: 's + "xyz"', isCode: true }
      ],
      answer: 'B',
      explanation: '• B `string(s) + t` 显式将字符数组 `s` 构造为 `std::string("abc")`，再与 `string t` 拼接，得到 `"abcxyz"`，标准写法最安全明确。\n• C `t + s[0]` 得到 `"xyza"`。\n• D `s + "xyz"` 是两个 `const char*` 指针相加，编译错误。\n官方参考答案为 **B**。',
      pitfall: '【C++ 标准细节说明】实际上在标准 C++ 的 `<string>` 头文件中确实重载了 `operator+(const char*, const std::string&)`，所以选项 A（`s + t`）在现代编译器下也能通过编译并得到 `"abcxyz"`；但教材/命题人常强调显式类型转换 `string(s) + t`（避免误记成不支持左操作数为 C 字符串），故官方答案给的是 **B**。考场请记住选显式转换的 B。'
    },
    {
      id: 'e2025-s11',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 11,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '数组与字符串',
      tags: ['二维数组', '按行初始化'],
      sourceCodeId: '00004168',
      prompt: '有语句：`int arr [][4]={5,2,7,1,8,3,9,4,6};` 数组元素 `arr[1][3]` 的值是：',
      options: [
        { key: 'A', text: '4', isCode: true },
        { key: 'B', text: '9', isCode: true },
        { key: 'C', text: '3', isCode: true },
        { key: 'D', text: '8', isCode: true }
      ],
      answer: 'A',
      explanation: '二维数组列数为 4，共 9 个初值，按行依次填充：\n• 第 0 行：`{5, 2, 7, 1}`\n• 第 1 行：`{8, 3, 9, 4}`\n• 第 2 行：`{6, 0, 0, 0}`\n下标从 0 开始，`arr[1][3]` 是第 1 行第 3 列（即第 2 行第 4 个元素），值为 `4`。'
    },
    {
      id: 'e2025-s12',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 12,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '结构体与链表',
      tags: ['枚举', 'enum'],
      sourceCodeId: '00004153',
      prompt: '`enum Level { LOW = 1, MID, HIGH = 10, TOP };` 则 `TOP` 的值为：',
      options: [
        { key: 'A', text: '4', isCode: true },
        { key: 'B', text: '11', isCode: true },
        { key: 'C', text: '10', isCode: true },
        { key: 'D', text: '12', isCode: true }
      ],
      answer: 'B',
      explanation: '枚举成员未显式赋值时，等于前一个成员值加 1：\n`LOW = 1`，`MID = 2`，`HIGH = 10`，`TOP = 10 + 1 = 11`。'
    },
    {
      id: 'e2025-s13',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 13,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '结构体与链表',
      tags: ['结构体指针', '成员访问', '链表'],
      sourceCodeId: '00004160',
      prompt: '以下表达式值为 `1` 的是：',
      code: `struct Node { int data; Node *next; };
Node a{1}, b{2,&a}, c{3,&b};
Node *p=&c;`,
      options: [
        { key: 'A', text: 'b->next->data', isCode: true },
        { key: 'B', text: 'c.next->data', isCode: true },
        { key: 'C', text: 'p->next->next->data', isCode: true },
        { key: 'D', text: '(*p).next->data', isCode: true }
      ],
      answer: 'C',
      explanation: '指针链为：`p → c(3) → b(2) → a(1)`。\n• A `b->next->data`：`b` 是结构体变量而非指针，应使用 `.`，编译错误；\n• B `c.next->data`：`b.data = 2`；\n• C `p->next->next->data`：`c.next` 指向 `b`，`b.next` 指向 `a`，`a.data = 1`；\n• D `(*p).next->data`：`b.data = 2`。'
    },
    {
      id: 'e2025-s14',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 14,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '指针与动态内存',
      tags: ['typedef', '指针数组'],
      sourceCodeId: '00004161',
      prompt: '以下声明等价于 `DP arr[4];` 的是：',
      code: `typedef double* DP;
DP arr[4];`,
      options: [
        { key: 'A', text: 'double arr[4];', isCode: true },
        { key: 'B', text: 'double *arr[4];', isCode: true },
        { key: 'C', text: 'double (*arr)[4];', isCode: true },
        { key: 'D', text: 'double **arr;', isCode: true }
      ],
      answer: 'B',
      explanation: '`DP` 是类型别名 `double*`。因此 `DP arr[4]` 表示一个包含 4 个元素的数组，每个元素的类型都是 `double*`（指针数组），等价于 `double *arr[4];`。\n而 C 选项 `double (*arr)[4];` 是指向“长度为 4 的 double 数组”的数组指针。'
    },
    {
      id: 'e2025-s15',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 15,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['new', '数组指针', '引用'],
      sourceCodeId: '00004098',
      prompt: '以下说明正确的是：',
      options: [
        { key: 'A', text: 'int (*p)[5]=new int[5];', isCode: true },
        { key: 'B', text: 'int *&r=new int;', isCode: true },
        { key: 'C', text: 'int &r=new int;', isCode: true },
        { key: 'D', text: 'int (*p)[5]=new int[4][5];', isCode: true }
      ],
      answer: 'D',
      explanation: '• A `new int[5]` 返回 `int*`，不能赋值给数组指针 `int (*)[5]`；\n• B `new int` 返回临时右值指针，不能绑定到非常量左值引用 `int *&`；\n• C `new int` 返回指针，不能绑定到 `int&`；\n• D `new int[4][5]` 返回指向“含 5 个 int 的一维数组”的指针，类型恰好是 `int (*)[5]`，完全匹配！'
    },
    {
      id: 'e2025-s16',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 16,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '指针与动态内存',
      tags: ['函数指针', '回调'],
      sourceCodeId: '00004158',
      prompt: '已包含相应头文件的基础上，以下语句正确的是：',
      code: `int f1(int x) { return x+2; }
void f2(int x) { cout<< x*3; }
int f3(int (*p)(int),int x) { return p(x); }`,
      options: [
        { key: 'A', text: 'cout<<f2(5);', isCode: true },
        { key: 'B', text: 'f3(f2,5);', isCode: true },
        { key: 'C', text: 'cout<<f3(f1,5);', isCode: true },
        { key: 'D', text: 'f2(f3(f1))', isCode: true }
      ],
      answer: 'C',
      explanation: '• A `f2` 返回 `void`，不能传入 `cout <<`；\n• B `f3` 的第一个参数要求 `int (*)(int)`，而 `f2` 返回 `void`，签名不匹配；\n• C `f1` 签名为 `int(int)`，与 `p` 匹配，`f3(f1, 5)` 返回 `7`，输出 `7`，正确；\n• D `f3(f1)` 缺少第二个 `int` 参数，且语句结尾缺少分号。'
    },
    {
      id: 'e2025-s17',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 17,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['二维数组指针', '解引用'],
      sourceCodeId: '00004144',
      prompt: '存在二维数组 `int a[10][10]`，以下不能读取第 `i` 行第 `j` 列元素的是：',
      options: [
        { key: 'A', text: 'a[i][j]', isCode: true },
        { key: 'B', text: '*(&a[0]+i)+j', isCode: true },
        { key: 'C', text: '*(a[i]+j)', isCode: true },
        { key: 'D', text: '*(*(a+i)+j)', isCode: true }
      ],
      answer: 'B',
      explanation: '逐项分析表达式类型：\n• A `a[i][j]` → `int`（元素值）；\n• B `*(&a[0]+i)+j`：`&a[0]` 类型为 `int (*)[10]`，`+i` 指向第 `i` 行，`*(&a[0]+i)` 得到第 `i` 行首地址（退化为 `int*`），再 `+j` 结果仍是 **`int*` 地址**，少了一次解引用！正确读取值应写为 `*(*(&a[0]+i)+j)`；\n• C `*(a[i]+j)` → `int`（元素值）；\n• D `*(*(a+i)+j)` → `int`（元素值）。',
      pitfall: '做指针表达式题务必一路追踪“当前表达式类型是值还是指针”。'
    },
    {
      id: 'e2025-s18',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 18,
      type: 'single',
      score: 2,
      difficulty: '基础',
      topic: '指针与动态内存',
      tags: ['const', '常量指针', '指针常量'],
      sourceCodeId: '00004146',
      prompt: '下列关于 `const` 关键字的使用错误的是：',
      options: [
        { key: 'A', text: 'const int i=5;', isCode: true },
        { key: 'B', text: 'int i,j;\nconst int *p=&i;\np=&j;', isCode: true },
        { key: 'C', text: 'int i,j;\nint * const p=&i;\n*p=5;', isCode: true },
        { key: 'D', text: 'const int i;\ni=5;', isCode: true }
      ],
      answer: 'D',
      explanation: '`const` 常量必须在定义时初始化，且之后不能再赋值。\n• B `const int *p` 是指向常量的指针，不能通过 `*p` 改值，但**指针本身 `p` 可以改指向**（`p = &j` 合法）；\n• C `int * const p` 是指针常量，不能改指向 `p`，但**可以通过 `*p` 修改所指变量**（`*p = 5` 合法）；\n• D `const int i;` 未初始化且随后 `i = 5;` 试图修改常量，编译错误。'
    },
    {
      id: 'e2025-s19',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 19,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['二级指针', '指针数组'],
      sourceCodeId: '00004152',
      prompt: '以下程序的输出是：',
      code: `int main() {
    int a = 10, b = 20, c = 30;
    int *ptr[3] = {&a, &b, &c};
    int **pp = ptr;
    cout<<(*pp)[0];pp++;
    cout<< **pp; pp++;
    cout<< *(*(pp - 1));
    return 0;
}`,
      options: [
        { key: 'A', text: '102020', isCode: true },
        { key: 'B', text: '102030', isCode: true },
        { key: 'C', text: '103020', isCode: true },
        { key: 'D', text: '102010', isCode: true }
      ],
      answer: 'A',
      explanation: '初始 `pp` 指向 `ptr[0]`（存 `&a`）：\n1. `(*pp)[0]` 等价于 `*(ptr[0] + 0)` = `a` = `10`；随后 `pp++`，现指向 `ptr[1]`（存 `&b`）。\n2. `**pp` = `*ptr[1]` = `b` = `20`；随后 `pp++`，现指向 `ptr[2]`（存 `&c`）。\n3. `*(*(pp - 1))` 中 `pp - 1` 回指 `ptr[1]`，解引用两次得 `b` = `20`（注意 `pp` 本身未被修改）。\n三段连在一起输出 `102020`。'
    },
    {
      id: 'e2025-s20',
      paperId: 'exam-2025',
      sectionKey: 'single',
      number: 20,
      type: 'single',
      score: 2,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['二维数组', '数组指针'],
      sourceCodeId: '00004151',
      prompt: '以下程序输出为：',
      code: `int main() {
    int mat[2][3] = {1,2,3,4,5};
    int (*p)[3] = mat+1;
    cout << *(*mat + 2) << " " << p[0][2] << " " << (*(mat + 1))[1];
    return 0;
}`,
      options: [
        { key: 'A', text: '0 5 5', isCode: true },
        { key: 'B', text: '3 4 5', isCode: true },
        { key: 'C', text: '3 3 5', isCode: true },
        { key: 'D', text: '3 0 5', isCode: true }
      ],
      answer: 'D',
      explanation: '`mat` 只有 5 个初值，未指定的元素默认初始化为 `0`：\n`mat[0] = {1, 2, 3}`，`mat[1] = {4, 5, 0}`。\n`p = mat + 1` 指向第 1 行 `mat[1]`。\n• `*(*mat + 2)` = `mat[0][2]` = `3`\n• `p[0][2]` = `mat[1][2]` = `0`\n• `(*(mat + 1))[1]` = `mat[1][1]` = `5`\n故输出 `3 0 5`。',
      pitfall: '局部数组**部分初始化**时，剩余元素一定会被自动补 0。'
    },

    // ==================== 二、阅读程序 (4题 × 5分 = 20分) ====================
    {
      id: 'e2025-r1',
      paperId: 'exam-2025',
      sectionKey: 'reading',
      number: 1,
      type: 'reading',
      score: 5,
      difficulty: '拔高',
      topic: '流程控制与循环',
      tags: ['for循环', 'continue', 'break', '作用域遮蔽', '负数取模'],
      sourceCodeId: '00004053',
      prompt: '以上程序运行后，输出的第一行为 {{BLANK_1}}，第二行为 {{BLANK_2}}，第三行为 {{BLANK_3}}。（注意不要给出多余的空格，程序中的空格为英文半角符号）',
      code: `#include <iostream>
using namespace std;

int main(void){
    int i,j,k=4;
    for(i=2,j=3; i<50; i++,j++){
        if(i>=15) break;
        if(i%2==0){
            i += 2;
            continue;
        }
        i -= -j%3;
    }
    cout<<i<<' '<<j<<' '<<k<<"\\n";
    if(i>k){
        int j=7;
        k = ++i + j;
        cout<<i<<' '<<j<<' '<<k<<"\\n";
    }
    cout<<i<<' '<<j<<' '<<k<<endl;
    return 0;
}`,
      blanks: [
        { label: '第 1 行输出', accepted: ['15 8 4'], mode: 'exact_trim' },
        { label: '第 2 行输出', accepted: ['16 7 23'], mode: 'exact_trim' },
        { label: '第 3 行输出', accepted: ['16 8 23'], mode: 'exact_trim' }
      ],
      explanation: '逐步追踪 `for` 循环（注意 `continue` 后仍会执行 `i++, j++`）：\n• 初始：`i=2, j=3, k=4`\n• 第 1 轮：`i=2` 偶数 → `i+=2` 得 `4`，`continue` → 步进 `i=5, j=4`\n• 第 2 轮：`i=5` 奇数 → `-j%3 = -4%3 = -1`，`i -= -1` 得 `6` → 步进 `i=7, j=5`\n• 第 3 轮：`i=7` 奇数 → `-j%3 = -5%3 = -2`，`i -= -2` 得 `9` → 步进 `i=10, j=6`\n• 第 4 轮：`i=10` 偶数 → `i+=2` 得 `12`，`continue` → 步进 `i=13, j=7`\n• 第 5 轮：`i=13` 奇数 → `-j%3 = -7%3 = -1`，`i -= -1` 得 `14` → 步进 `i=15, j=8`\n• 第 6 轮：`i=15 >= 15`，直接 `break`！\n第 1 行输出：`15 8 4`。\n进入 `if (i > k)`（`15 > 4` 为真）：内层定义了局部新变量 `int j = 7;` 遮蔽外层 `j`；`k = ++i + j` 先使 `i` 变为 `16`，再得 `k = 16 + 7 = 23`。\n第 2 行输出：`16 7 23`。\n离开 `if` 块后，内层 `j` 销毁，恢复外层 `j = 8`，而 `i`、`k` 已修改。\n第 3 行输出：`16 8 23`。',
      pitfall: '三大易错点：① C++11 起负数取模向零截断，`-4 % 3 == -1`；② `continue` 不会跳过 `for` 的步进表达式；③ `if` 块内 `int j=7;` 是新变量，不影响外层 `j`。'
    },
    {
      id: 'e2025-r2',
      paperId: 'exam-2025',
      sectionKey: 'reading',
      number: 2,
      type: 'reading',
      score: 5,
      difficulty: '基础',
      topic: '函数与递归',
      tags: ['递归', '奇偶分支'],
      sourceCodeId: '00004054',
      prompt: '以上程序运行后，输出的第一行为 {{BLANK_1}}，第二行为 {{BLANK_2}}。（注意不要给出多余的空格）',
      code: `#include <iostream>
using namespace std;
int func(int n, int m) {
    if(n == 0) return m;
    if(n % 2 == 0) {
        return func(n-1, m+2);
    } else {
        return func(n-1, m*2);
    }
}
int main() {
    for(int i=0; i<2; i++) {
        cout << func(i+2, i) << endl;
    }
    return 0;
}`,
      blanks: [
        { label: '第 1 行输出', accepted: ['4'], mode: 'exact_trim' },
        { label: '第 2 行输出', accepted: ['8'], mode: 'exact_trim' }
      ],
      explanation: '• `i = 0`：调用 `func(2, 0)`\n  → `n=2`（偶）：`func(1, 0+2)` = `func(1, 2)`\n  → `n=1`（奇）：`func(0, 2*2)` = `func(0, 4)`\n  → `n=0`：返回 `4`。\n• `i = 1`：调用 `func(3, 1)`\n  → `n=3`（奇）：`func(2, 1*2)` = `func(2, 2)`\n  → `n=2`（偶）：`func(1, 2+2)` = `func(1, 4)`\n  → `n=1`（奇）：`func(0, 4*2)` = `func(0, 8)`\n  → `n=0`：返回 `8`。'
    },
    {
      id: 'e2025-r3',
      paperId: 'exam-2025',
      sectionKey: 'reading',
      number: 3,
      type: 'reading',
      score: 5,
      difficulty: '中等',
      topic: '数组与字符串',
      tags: ['二维数组', '数组传参', '划分算法'],
      sourceCodeId: '00004059',
      prompt: '以上程序运行后，输出的第一行为 {{BLANK_1}}，第二行为 {{BLANK_2}}，第三行为 {{BLANK_3}}。（注意不要给出多余的空格，程序中的空格均为英文半角空格）',
      code: `#include <iostream>
using namespace std;
const int COLS = 4;
int partitionRow(int row[], int size) {
    int left = 0;
    for (int i = 0; i < size; i++) {
        if (row[i] < 80) {
            int temp = row[left];
            row[left] = row[i];
            row[i] = temp;
            left++;
        }
    }
    return left;
}
int main() {
    int m[3][COLS] = {{82, 90, 88, 100},{80, 79, 78, 80},{85, 75, 72, 79}};
    for (int i = 0; i < 3; i++) {
        cout<<partitionRow(m[i], COLS)<<' ';
        for (int j = 0; j < COLS; j++) cout << m[i][j]<<' ';
        cout << endl;
    }
    return 0;
}`,
      blanks: [
        { label: '第 1 行输出', accepted: ['0 82 90 88 100'], mode: 'exact_trim' },
        { label: '第 2 行输出', accepted: ['2 79 78 80 80'], mode: 'exact_trim' },
        { label: '第 3 行输出', accepted: ['3 75 72 79 85'], mode: 'exact_trim' }
      ],
      explanation: '`partitionRow` 将严格小于 `80` 的元素依次交换到数组前部（保持相对顺序），并返回 `< 80` 的元素个数 `left`。\n• 第 0 行 `{82, 90, 88, 100}`：无 `< 80` 元素，`left = 0`，数组不变 → `0 82 90 88 100`。\n• 第 1 行 `{80, 79, 78, 80}`：\n  - `i=1`（`79<80`）：与 `row[0](80)` 交换 → `{79, 80, 78, 80}`，`left=1`\n  - `i=2`（`78<80`）：与 `row[1](80)` 交换 → `{79, 78, 80, 80}`，`left=2`\n  输出 → `2 79 78 80 80`。\n• 第 2 行 `{85, 75, 72, 79}`：\n  - `i=1`：`75` 与 `85` 交换 → `{75, 85, 72, 79}`，`left=1`\n  - `i=2`：`72` 与 `85` 交换 → `{75, 72, 85, 79}`，`left=2`\n  - `i=3`：`79` 与 `85` 交换 → `{75, 72, 79, 85}`，`left=3`\n  输出 → `3 75 72 79 85`。',
      pitfall: '注意条件是严格小于 `< 80`，不是 `<= 80`！每行实际输出末尾还有一空格，判题时已自动忽略行尾空格。'
    },
    {
      id: 'e2025-r4',
      paperId: 'exam-2025',
      sectionKey: 'reading',
      number: 4,
      type: 'reading',
      score: 5,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['双指针', '字符串翻转', '单词逆序'],
      sourceCodeId: '00004060',
      prompt: '以上程序运行后，输出的第一行为 {{BLANK_1}}，第二行为 {{BLANK_2}}，第三行为 {{BLANK_3}}。（注意不要给出多余的空格，程序中的空格均为英文半角空格）',
      code: `#include <iostream>
#include <cstring>
using namespace std;

void f(char *start, char *end) {
    while (start < end) {
        char temp = *start;
        *start = *end;
        *end = temp;
        start++;
        end--;
    }
}

int main() {
    char str[] = "the sky is blue";   // 可修改的字符数组
    f(str, str+strlen(str) - 1);
    cout << str << endl;
    int i=0;
    char *start = str;
    while (true) {
        char *end = start;
        while (*end && *end != ' ') end++;
        i++;
        f(start, end - 1);
        if (*end == '\\0') break;
        start = end + 1;
    }
    cout << i << endl;
    cout << str << endl;
    return 0;
}`,
      blanks: [
        { label: '第 1 行输出', accepted: ['eulb si yks eht'], mode: 'exact_trim' },
        { label: '第 2 行输出', accepted: ['4'], mode: 'exact_trim' },
        { label: '第 3 行输出', accepted: ['blue is sky the'], mode: 'exact_trim' }
      ],
      explanation: '经典的“整体翻转 + 逐单词翻转”算法：\n1. `f(str, str + strlen(str) - 1)` 将 `"the sky is blue"` 整体倒置为 `"eulb si yks eht"`，输出第 1 行。\n2. `while (true)` 按空格切分单词，共处理 4 个单词（`eulb`, `si`, `yks`, `eht`），每次 `i++`，并将每个单词原地再次翻转。因此 `i = 4`，输出第 2 行 `4`。\n3. 翻转完成后字符串变为 `"blue is sky the"`，输出第 3 行。',
      pitfall: '写第 1 行 `"eulb si yks eht"` 时容易把某个字母顺序抄错，务必逐词从右往左倒写核对。'
    },

    // ==================== 三、完善程序 (2题，共 10分) ====================
    {
      id: 'e2025-c1',
      paperId: 'exam-2025',
      sectionKey: 'complete',
      number: 1,
      type: 'complete',
      score: 4,
      difficulty: '基础',
      topic: '数组与字符串',
      tags: ['进制转换', '十六进制', '字符处理'],
      sourceCodeId: '00001482',
      prompt: '将十六进制（其中的字母均为大写）转换为十进制。\n输入样例：`1A`\n输出样例：`26`\n\n请补全程序中的两处空白：',
      code: `#include<iostream>
#include<cstring>
using namespace std;
int fun(char p[])
{
    int n=0;
    for(int i=0;{{BLANK_1}};i++)
    {
        if(p[i]>='A'&&p[i]<='Z')
            n={{BLANK_2}};
        else
            n=n*16+p[i]-'0';
    }
    return n;
}
int main()
{
    char str[100];
    cin.getline (str,100);
    cout<<fun(str)<<endl;
    return 0;
}`,
      blanks: [
        {
          label: '填空 1（循环终止条件）',
          accepted: ['p[i]', "p[i]!='\\0'", 'p[i]!=0', 'i<strlen(p)'],
          mode: 'cpp_expr'
        },
        {
          label: '填空 2（A~F 对应进制累加）',
          accepted: [
            "n*16+p[i]-'A'+10",
            "n*16+(p[i]-'A'+10)",
            "n*16+10+p[i]-'A'",
            "n*16+p[i]-55"
          ],
          mode: 'cpp_expr'
        }
      ],
      explanation: '• **填空 1**：遍历 C 风格字符串直到结束符 `\'\\0\'`，可写 `p[i]`、`p[i]!=\'\\0\'` 或 `i<strlen(p)`。\n• **填空 2**：当 `p[i]` 是大写字母 `\'A\'~\'F\'` 时，其代表的数值为 `p[i] - \'A\' + 10`，按秦九韶算法累加：`n = n * 16 + p[i] - \'A\' + 10`。',
      pitfall: '不要漏掉 `+10`，否则 `\'A\'` 会被算成 `0` 而不是 `10`。'
    },
    {
      id: 'e2025-c2',
      paperId: 'exam-2025',
      sectionKey: 'complete',
      number: 2,
      type: 'complete',
      score: 6,
      difficulty: '中等',
      topic: '结构体与链表',
      tags: ['单向链表', '删除结点', '按位与判奇', '负数陷阱'],
      sourceCodeId: '00004182',
      prompt: '填充 `void delOdd(node* &head)` 函数，实现将原链表 `head` 中所有**值为奇数的结点**删除的功能。\n本题将输出：`4 6 8 10`\n\n请补全程序中的三处空白：',
      code: `using namespace std;
#include <iostream>
struct node{
    int data;
    node* next;
};
node* createList(int a[],int n){
    node *p,*tail,*head=nullptr;
    for(int i=0;i<n;i++){
        p=new node;
        p->data=a[i];
        p->next=nullptr;
        if(head==nullptr) head=p;
        else tail->next=p;
        tail=p;
    }
    return head;
}
void delOdd(node* &head){
    if (!head) return;
    node *prev = nullptr, *cur = head;
    while (cur) {
        if ({{BLANK_1}}) {          /* 若是奇数 */
            node *oddNode = cur;    /* 摘下当前奇数结点 */
            if (prev)
                {{BLANK_2}};
            else                    /* 若摘下的是首结点 */
                head = cur->next;
            cur = cur->next;
            delete oddNode;
        }
        else {                      /* 若为偶数，继续往后扫 */
            prev = cur;
            {{BLANK_3}};
        }
    }
}
void printList(node* head){
    node* p;
    for(p=head;p;p=p->next)
        cout<<p->data<<' ';
    cout<<endl;
}
void delList(node* head){
    node* p;
    for(p=head,head=p->next;head;p=head,head=p->next)
        delete p;
}
int main(){
    int a[]={1,5,4,6,7,-1,8,10,11};
    node* head=createList(a,sizeof(a)/sizeof(int));
    node* odd=nullptr;
    delOdd(head);//将head链中的奇数结点删除
    printList(head);
    delList(head);
    return 0;
}`,
      blanks: [
        {
          label: '填空 1（判断奇数）',
          accepted: [
            'cur->data & 1',
            '(cur->data & 1) == 1',
            'cur->data % 2 != 0',
            'cur->data % 2 == 1 || cur->data % 2 == -1',
            'abs(cur->data) % 2 == 1'
          ],
          mode: 'cpp_expr'
        },
        {
          label: '填空 2（非首结点摘链）',
          accepted: ['prev->next = cur->next'],
          mode: 'cpp_expr'
        },
        {
          label: '填空 3（偶数时后移 cur）',
          accepted: ['cur = cur->next'],
          mode: 'cpp_expr'
        }
      ],
      explanation: '• **填空 1**：判断当前结点值是否为奇数，官方答案为 `cur->data & 1`（也可写 `cur->data % 2 != 0`）。\n• **填空 2**：如果前驱 `prev` 存在（不是删除头结点），让前驱直接跳过 `cur` 指向下一个结点：`prev->next = cur->next`。\n• **填空 3**：当前结点是偶数，先保存 `prev = cur;` 后将扫描指针后移：`cur = cur->next`。',
      pitfall: '【超级陷阱】注意 `main()` 中数组包含**负奇数 `-1`**：`int a[]={1,5,4,6,7,-1,8,10,11}`！在 C++ 中 `-1 % 2 == -1`，因此若写 `cur->data % 2 == 1` 会漏删 `-1`！务必使用 `cur->data & 1` 或 `cur->data % 2 != 0`。'
    },

    // ==================== 四、程序设计 (3题，共 30分) ====================
    {
      id: 'e2025-p1',
      paperId: 'exam-2025',
      sectionKey: 'coding',
      number: 1,
      type: 'coding',
      score: 14,
      difficulty: '基础',
      topic: '综合程序设计',
      tags: ['排序', '中位数', '四舍五入'],
      prompt: '中位数，又称中点数或中值，是按顺序排列的一组数据中居于中间位置的数。\n定义如下：\n• 如果数据集中有奇数个数据，中位数是中间的那个数。\n• 如果有偶数个数据，中位数是中间两个数的平均值。\n\n提示：样例 2 中，`4` 与 `5` 的平均值 `4.5` 四舍五入为 `5`。',
      inputFormat: '第一行输入正整数 n（3 <= n <= 20）；\n第二行输入 n 个整数。',
      outputFormat: '输出其中位数，如果是平均值则四舍五入为整数。',
      samples: [
        { input: '3\n4 3 6', output: '4' },
        { input: '4\n4 3 6 5', output: '5', hint: '排序后 3 4 5 6，(4+5)/2.0 = 4.5，四舍五入为 5' }
      ],
      starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    // 在此读入数据、排序并输出中位数
    
    return 0;
}`,
      referenceAnswers: [
        {
          title: '官方参考答案（sort 排序 + 四舍五入）',
          code: `using namespace std;
#include <iostream>
#include <algorithm>
int main(){
    int n;
    cin>>n;
    int a[n];
    for(int i=0;i<n;i++)
        cin>>a[i];
    sort(a,a+n);
    if(n%2!=0)
        cout<<a[n/2]<<endl;
    else
        cout<<int((a[n/2-1]+a[n/2])/2.0 + 0.5)<<endl;
}`
        }
      ],
      rubric: [
        '正确读入 n 及 n 个整数（建议使用定长数组 int a[25] 或 vector，避免变长数组兼容性问题）',
        '正确对数组升序排序（使用 std::sort 或冒泡/选择排序）',
        '奇数个元素时输出 a[n/2]',
        '偶数个元素时用浮点除法 / 2.0 计算平均值并正确四舍五入（若可能为负数可补充 round() 处理）'
      ],
      explanation: '先对数组升序排序。当 `n` 为奇数时直接输出中间元素 `a[n/2]`；当 `n` 为偶数时取中间两数 `a[n/2-1]` 与 `a[n/2]` 的浮点平均值 `/ 2.0`，再加 `0.5` 取整实现四舍五入。',
      pitfall: '1. 必须除以 `2.0` 而不是 `2`，否则整数除法会直接舍去 `.5`；\n2. 官方答案中使用了 GCC 扩展 `int a[n];`（VLA），考场若用标准 C++ 建议写成 `int a[25];`；\n3. 如果数据含负且平均值为负小数，用 `std::round` 更严谨。'
    },
    {
      id: 'e2025-p2',
      paperId: 'exam-2025',
      sectionKey: 'coding',
      number: 2,
      type: 'coding',
      score: 8,
      difficulty: '中等',
      topic: '数组与字符串',
      tags: ['字符串', 'trim', '指针', '边界处理'],
      prompt: '编程实现一个函数：`char* trim(char * str)` 或 `string trim(string str)`，将字符串 `str` 首尾空格去除后返回，中间的空格保留。\n\n注意：在答题框中只需选择其中一个函数实现，一定不要增加 `main` 函数等其他函数。注意包含所需的头文件。\n若将保存字符串 `"   James Bond   "` 的数组名作为实参调用 `trim` 函数，则将返回字符串 `"James Bond"` 或者其指针。\n\n函数将配合以下主函数测试：\n```cpp\nint main(void){\n    char s[100];\n    cin.getline(s, 100); // 注：原卷模板误写为 cin.getline(s)\n    cout<<trim(s);\n    return 0;\n}\n```',
      inputFormat: '函数参数为含可能首尾空格的字符串（`char*` 或 `string`）。',
      outputFormat: '返回去除首尾空格后的字符串（或指向其首字符的指针），保留中间空格。',
      samples: [
        { input: '   James Bond   ', output: 'James Bond', hint: '全空格字符串应返回空串 ""' }
      ],
      starterCode: `#include <iostream>
#include <string>
#include <cstring>
using namespace std;

// 请二选一实现（不要提交 main 函数）：
string trim(string str) {
    
}
`,
      referenceAnswers: [
        {
          title: '官方参考答案 1（char* 指针版本）',
          code: `#include<iostream>
#include<string>
#include<cstring>
using namespace std;

char * trim(char * str){
    if (str == NULL || strlen(str) == 0) return str;
    char *tail = str + strlen(str) - 1;   // 1，收缩串尾的空格
    while (*tail == ' ' && tail >= str) tail--;
    if(tail < str + strlen(str) - 1)
        *(tail + 1) = '\\0';
    char * head = str;
    // 2，收缩串头的空格
    while (*head == ' ') head++;
    return head;
}`
        },
        {
          title: '官方参考答案 2（std::string 版本）',
          code: `#include<iostream>
#include<string>
using namespace std;

string trim(string str){
    int n = str.size();
    if( n == 0) return str;
    int begin=0,i=0;
    for(;i<n && str[i]==' ';i++);
    if(i==n)
        return "";
    begin = i;
    for(i=n-1; i>=0 && str[i] ==' '; i--);
    return string(str,begin,i - begin + 1);
}`
        }
      ],
      rubric: [
        '正确处理空串 ""（以及 char* 下的 NULL）边界',
        '正确处理全空格字符串（如 "    "），返回空串 ""',
        '仅去除首尾空格，中间空格原样保留（包括连续中间空格）',
        '函数签名正确且不包含 main 函数，包含必要头文件'
      ],
      explanation: '• **`string` 版**最稳妥：先从左找第一个非空格位置 `begin`（若扫描到末尾说明全是空格，直接返回 `""`）；再从右找最后一个非空格位置 `i`；最后用 `str.substr(begin, i - begin + 1)` 或 `string(str, begin, i - begin + 1)` 返回子串。\n• **`char*` 版**：先将尾指针 `tail` 从末尾向左跳过空格并写入 `\'\\0\'`，再将头指针 `head` 从开头向右跳过空格返回。',
      pitfall: '1. 原卷题面测试主函数中写作 `cin.getline(s);`，缺少缓冲区长度参数，标准 C++ 中应为 `cin.getline(s, 100);`；\n2. 在 `char*` 版官方代码中 `while (*tail == \' \' && tail >= str)` 建议把边界判断放前面 `while (tail >= str && *tail == \' \')`，防止全空格时越界解引用 `str[-1]`；\n3. **注意题目要求不要提交 `main` 函数！**'
    },
    {
      id: 'e2025-p3',
      paperId: 'exam-2025',
      sectionKey: 'coding',
      number: 3,
      type: 'coding',
      score: 8,
      difficulty: '基础',
      topic: '综合程序设计',
      tags: ['字符串', 'getline', 'trim', '模拟'],
      prompt: '填空题自动判题所采用的都是字符串匹配方法，如果答题者答案和参考答案的字符串完全相同，则回答正确。但是往往会遇到有的答题者会无意在提交的答案前后加上一些不必要的空格，这样就需要自动判题程序能够自动去除答题者答案的首尾空格，进而判定对错。\n例如，某填空题参考答案为 `"James Bond"`，那么提交 `"James Bond"`、`" James Bond"`、`"James Bond "` 或 `" James Bond "` 都应该是正确的。本题则需要实现若干填空题的自动判题。',
      inputFormat: '第一行输入一个正整数 n（n <= 20），表示要判定 n 道填空题；\n第 2 到 n+1 行，共输入 n 行可包含空格的字符串，依次是答题者对于这 n 道填空题的答案；\n第 n+2 到 2n+1 行，共输入 n 行首尾不含空格的字符串，依次是这 n 道填空题的参考答案。',
      outputFormat: '输出 n 行，依次对应每道题的对错，正确则输出 `"Yes"`，错误则输出 `"No"`。',
      samples: [
        {
          input: '3\n   James Bond\nNanjing University of Science\n   Computer\nJames Bond\nNanjing University of Science and Technology\nSoftware',
          output: 'Yes\nNo\nNo',
          hint: '注意第一行读入 n 后要用 cin.get() 或 cin.ignore() 吞掉换行符！'
        }
      ],
      starterCode: `#include <iostream>
#include <string>
using namespace std;

string trim(string str) {
    // 复用第 2 题的 trim 函数
    
}

int main() {
    int n;
    cin >> n;
    cin.get(); // 吸收换行符
    
    return 0;
}`,
      referenceAnswers: [
        {
          title: '官方参考答案（复用 trim + getline）',
          code: `using namespace std;
#include <iostream>
#include <string>

string trim(string str){
    int n = str.size();
    if( n == 0) return str;
    int begin=0,i=0;
    for(;i<n && str[i]==' ';i++);
    if(i==n)
        return "";
    begin = i;
    for(i=n-1; i>=0 && str[i] ==' '; i--);
    return string(str,begin,i - begin + 1);
}
int main(){
    int n;
    cin>>n;
    cin.get();
    string s[n],answer;
    for(int i=0;i<n;i++)
        getline(cin,s[i]);
    for(int i=0;i<n;i++){
        getline(cin,answer);
        if(trim(s[i])==answer) cout<<"Yes"<<endl;
        else cout<<"No"<<endl;
    }
    return 0;
}`
        }
      ],
      rubric: [
        '正确读入 n 后吸收行尾换行符（cin.get() 或 cin.ignore()）',
        '使用 getline(cin, ...) 读取含空格的整行字符串，不能用 cin >>',
        '正确去除答题者答案的首尾空格并保留中间空格',
        '逐题比较并准确输出 Yes / No（注意大小写）'
      ],
      explanation: '直接复用上一题的 `trim(string)` 函数。读入 `n` 后必须先调用 `cin.get()`（或 `cin.ignore()`）吃掉缓冲区的换行符，再循环使用 `getline(cin, s[i])` 读入前 `n` 行学生答案，最后循环读入 `n` 行参考答案并用 `trim(s[i]) == answer` 判断输出 `Yes` 或 `No`。',
      pitfall: '1. `cin >> n` 后忘记吞掉换行符是读行题第一高频错误，会导致第一行读成空串！\n2. 同样建议把 `string s[n]` 写成定长 `string s[25]` 以符合标准 C++。'
    }
  ];

  window.ZHS_BANK.registerPaper(paper, questions);
})();
