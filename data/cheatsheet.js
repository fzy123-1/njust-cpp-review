/* 南京理工大学《程序设计基础(I) C++》期末高频考点速查手册
 * 紧扣陆建峰老师复习 PPT 1/2 及 2023~2025 期末真题高频命题规律
 */

(function () {
  if (!window.ZHS_BANK || typeof window.ZHS_BANK.registerCheatsheet !== 'function') {
    throw new Error('ZHS_BANK 未初始化，请先加载 js/data-registry.js');
  }

  var sections = [
    {
      id: 'cs-types',
      title: '1. 标识符、字面量与整型溢出',
      subtitle: '每年单选第 1~4 题固定考查区域',
      badge: '必考基础',
      items: [
        {
          title: '合法自定义标识符规则',
          summary: '只能由字母、数字、下划线组成，不能以数字开头，不能与 C++ 关键字（如 int, float, do, goto, if 等）重名，区分大小写。',
          traps: [
            'INT / integer 是合法的（C++ 区分大小写，它们不是关键字）。',
            'b-a、-A、#a、12a_b、float、do、goto 全部不合法。'
          ]
        },
        {
          title: '字面量合法性速判',
          summary: '十六进制前缀 0x/0X；八进制前缀 0（每位只能 0~7）；浮点科学计数法 e/E 前后都必须有数字；后缀 LL 表示 long long。',
          code:
`0xEF    // 合法：十六进制
5LL     // 合法：long long 整型
"\\58"   // 合法：八进制 \\5 + 字符 '8'
e-6     // 非法！e 前面缺少数字（应写 1e-6）`,
          traps: [
            '注意 `e-6` 是非法字面量，会被当成标识符 e 减去 6。'
          ]
        },
        {
          title: '有符号 char 范围与整型提升',
          summary: '8 位 signed char 范围是 -128 ~ 127。参与算术运算或 `cout<<c+2` 时先发生整型提升（按 int 计算）；赋值回 `char` 时才会截断回绕（overflow）。',
          code:
`char c = 127;
cout << c + 2 << " ";   // 整型提升：输出 129
c = 127 + 2;            // 129 截断为 signed char：-127
cout << (int)c;         // 输出 -127`,
          traps: [
            '`char c = 128;` 在 8 位补码环境下回绕为 -128，但 `cout << c + 1` 输出的是提升后的 `-127`！'
          ]
        }
      ]
    },
    {
      id: 'cs-ops',
      title: '2. 运算符优先级、短路求值与位运算',
      subtitle: '连不等式、||/&& 短路、补码取反与 *p++',
      badge: '高频陷阱',
      items: [
        {
          title: '短路求值与优先级（&& 高于 ||）',
          summary: '逻辑与 `&&` 左假则右不执行；逻辑或 `||` 左真则右不执行。遇到混合表达式必须先按 `&&` 高于 `||` 加括号。',
          code:
`int a=10, b=20, c=(a++ || b++); // a=11, b=20, c=1
a=b=c=1; ++a || ++b && ++c;     // (++a) || (++b && ++c) -> a=2,b=1,c=1`,
          traps: [
            '表达式 `x<=y<=z` 是错的，必须写成 `(x<=y)&&(y<=z)`。',
            '`if (a = b + c)` 是赋值后判真假，不是判相等 `==`！'
          ]
        },
        {
          title: '补码与按位取反 ~',
          summary: '按位取反 `~` 会把所有二进制位翻转，补码下满足恒等式 `~x == -(x + 1)`。',
          code:
`int a=1, b=0;
a |= ~b;       // ~0 全 1 即 -1，1 | (-1) = -1
int x = -1 & 2; // -1 全 1，按位与得 2`,
          traps: [
            '切勿混淆按位取反 `~` / 按位与 `&` / 按位或 `|` 与逻辑运算 `!` / `&&` / `||`。'
          ]
        },
        {
          title: '指针与成员/自增优先级',
          summary: '后缀 `()`、`[]`、`->`、`.`、`++` 优先级高于一元 `*` 与前置 `++`；一元 `*` 与前置 `++` 同优先级且右结合。',
          code:
`*p.name       // 错！等价于 *(p.name)，应写 (*p).name 或 p->name
(*++p).age    // 先 ++p 移到下一元素，再解引用取 age
(p++)->age    // 先取当前 age，再让 p 后移
(*p)++        // 当前元素值加 1（指针不动）
*p++          // 先取 *p，再让指针后移`,
          traps: [
            '结构体指针访问成员优先用 `p->member`，安全不易错。'
          ]
        }
      ]
    },
    {
      id: 'cs-macro',
      title: '3. 编译预处理与宏陷阱',
      subtitle: '机械文本替换不加括号 + 头文件保护',
      badge: '必考陷阱',
      items: [
        {
          title: '不加括号的带参宏展开',
          summary: '宏在预处理阶段做**纯文本替换**，绝不先求参数值也不自动补括号！做题时务必原样代入展开再看优先级。',
          code:
`#define AA 10
#define DOUBLE(r) r*(r)
// DOUBLE(x+y)*AA 展开为：x+y*(x+y)*AA
// x=2,y=3 -> 2 + 3*5*10 = 152（不是 250！）

#define M 5
#define SQR(x) x*x
// SQR(2+3)*M 展开为：2+3*2+3*5 = 2+6+15 = 23（不是 125！）`,
          traps: [
            '永远逐字替换！写宏定义时外层和每个参数都要加括号：`((x)*(x))`。'
          ]
        },
        {
          title: '#ifndef 头文件保护与 #undef',
          summary: '头文件第一次被 `#include` 后宏标记已定义，第二次再 `#include` 整段代码会被跳过，因此之前的 `#undef` / `#define` 不会被覆盖。',
          code:
`#include "header.h" // 定义 _header_h 和 MAX 100
#undef MAX
#define MAX 200
#include "header.h" // _header_h 已存在，直接跳过！MAX 仍是 200`
        }
      ]
    },
    {
      id: 'cs-func',
      title: '4. 函数、static、重载与引用返回值',
      subtitle: '静态局部变量生命周期、二义性重载、左值引用',
      badge: '常考考点',
      items: [
        {
          title: 'static 静态局部变量',
          summary: '只初始化一次，函数返回后值保留在静态存储区，但作用域仍仅限该函数内部。',
          code:
`int generate() {
    static int count = 0; // 仅首次调用执行
    return count++;       // 依次返回 0, 1, 2, 3
}`
        },
        {
          title: '重载与缺省参数冲突',
          summary: '若同时存在 `func(int a, int b = 10)` 和 `func(int a)`，调用 `func(5)` 时编译器无法分辨要调用哪一个，触发二义性编译错误。',
          traps: [
            '函数重载仅靠返回值不同不能区分，靠参数类型/个数/顺序区分，还要小心默认参数引起的二义性。'
          ]
        },
        {
          title: '返回引用与数组引用参数',
          summary: '函数返回 `int&` 可以直接作为左值被赋值（如 `f1() = 0;`）。形参 `int (&a)[3]` 表示对长度为 3 的数组取引用，不退化为指针，支持范围 for 循环。',
          code:
`int& f1() { static int cnt = 3; return ++cnt; }
// 调用 f1() = 0; 会把 cnt 先++为 4，再改写成 0！

int& f2(int (&a)[3]) {
    for (int &e : a) e++;
    return a[2]; // ++f2(a) 会把 a[2] 再加 1
}`,
          traps: [
            '引用形参 `int &` 只能绑定左值（如 `str[0]`），不能绑定地址 `&k`！'
          ]
        }
      ]
    },
    {
      id: 'cs-array',
      title: '5. 数组与 C 字符串',
      subtitle: '二维数组缺省行、sizeof、strcmp 与转义字符',
      badge: '必考重点',
      items: [
        {
          title: '数组声明与初始化',
          summary: '二维数组声明时可以省略第一维（行数），但**绝不能省略第二维（列数）**。字符串字面量末尾自动含 `\'\\0\'`，数组长度至少比字符数多 1。',
          code:
`char s[5] = "NJUST";          // 错！需要至少 6 字节（含 '\\0'）
char s[] = {'N','J','U','S','T'}; // 合法：长度 5，无 '\\0'
int a[][4] = {1,2,3,4,5,6,7,8,9}; // 共 3 行 4 列，未初始化项补 0（a[2][3]==0）`,
          traps: [
            '不能把双引号字符串 `"N"` 塞进 `char` 元素里（如 `char s[5]={"N","J"...}` 错误）。',
            '数组名是地址常量，不能做 `str1 += 2` 或 `arr++`。'
          ]
        },
        {
          title: 'sizeof 与字符串库函数',
          summary: '`sizeof(arr)` 返回整个数组字节数；`strlen(s)` 不含 `\'\\0\'`；`strcmp(s1,s2)` 传指针并按 ASCII 比较，相等为 0；`strcpy` 必须把 `\'\\0\'` 一起拷贝。',
          code:
`const char *a[] = {"Java programming", "C++ programming"};
// 32 位下指针 4 字节：sizeof(a) == 8（64 位下为 16）
strcmp(language[1], language[3]);   // 正确：传入 char*
strcmp(*language[1], *language[3]); // 错！传入的是 char`,
          traps: [
            '32 位编译环境（2023 A 卷说明）下指针和 int 均为 4 字节，double 为 8 字节。',
            '`char s[6]="abc"; string t="xyz";` 考试标准答案推荐显式写 `string(s) + t`。'
          ]
        },
        {
          title: '转义字符计数（八进制/十六进制）',
          summary: '`\\ddd` 最多读取 3 位八进制数字（0~7），算作 **1 个字符**；`\\\'`、`\\\"`、`\\n`、`\\\\` 也各算 1 个字符。',
          code:
`char *s = "a\\065+065\\'b";
// 字符序列：'a', '\\065'('5'), '+', '0', '6', '5', '\\'', 'b' -> 共 8 个有效字符`
        }
      ]
    },
    {
      id: 'cs-ptr',
      title: '6. 指针、数组指针与函数指针',
      subtitle: '南理工期末区分度最高的王牌考点',
      badge: '核心难点',
      items: [
        {
          title: '数组指针 vs 指针数组',
          summary: '看括号！`[]` 优先级高于 `*`。',
          code:
`int *p[4];               // 指针数组：含 4 个 int* 指针
int (*p)[4];             // 数组指针：指向含 4 个 int 的一维数组
int (*p)[5] = new int[4][5]; // 正确！行宽必须匹配 5
int (*p)[5] = new int[5];    // 错！右侧类型是 int*`
        },
        {
          title: 'typedef / using 与指针',
          summary: '`typedef` 和 `using` 定义的是完整类型别名，不能像 `#define` 那样做文本展开理解。',
          code:
`typedef int* INT;
INT a, *b, c[3];
// a 是 int*（整型指针）
// b 是 int**（二级指针）
// c 是 int*[3]（含 3 个 int* 的指针数组）

using T = int[10];
T *a;                    // 等价于 int (*a)[10]（数组指针）`
        },
        {
          title: '二维数组 5 种地址与 5 种取值',
          summary: '对于 `int a[3][5]`：`a+i` 是行指针（跨 5 个 int），`*(a+i)` / `a[i]` / `a[0]` / `&a[0][0]` 是列指针（跨 1 个 int）。',
          code:
`// 元素 a[i][j] 的地址（类型 int*）：
&a[i][j] == a[i]+j == *(a+i)+j == &a[0][0]+5*i+j == a[0]+5*i+j
// 元素 a[i][j] 的值（类型 int）：
a[i][j] == *(a[i]+j) == *(*(a+i)+j) == (*(a+i))[j] == *(&a[0][0]+5*i+j)`,
          traps: [
            '`*(&a[0]+i)+j` 少了一层外星号，结果仍是地址 `int*`，不是元素值！'
          ]
        },
        {
          title: 'const 修饰位置（左定值，右定向）',
          summary: '`const` 在 `*` 左边：指向的内容不可改（指针可改指向）；`const` 在 `*` 右边：指针本身不可改指向（内容可改）。',
          code:
`const int *p1 = &a; // *p1 不可改，p1 可改指向
int * const p2 = &a;// p2 不可改指向，*p2 可改
const int x;        // 错！const 变量必须定义时初始化
char *p = s2;       // 错（若 s2 是 const char*），不能去掉底层 const`
        },
        {
          title: '函数指针声明辨析',
          summary: '从标识符出发由内向外读：先看圆括号。',
          code:
`int **funp(int);           // funp 是函数，返回 int**（二级指针）
int* a(int*(*b)(int*,int));// a 是函数，返回 int*；b 是函数指针参数
int f3(int (*p)(int), int x) { return p(x); } // 回调调用`
        }
      ]
    },
    {
      id: 'cs-struct',
      title: '7. 结构体、枚举与单向链表模板',
      subtitle: '完善程序大题（6~10 分）几乎年年必出链表',
      badge: '大题必背',
      items: [
        {
          title: 'struct 静态成员与 enum 枚举',
          summary: '结构体的 `static` 成员被所有实例共享，必须在类外定义初始化（如 `int Point::z=0;`）。枚举成员未显式赋值时比前一个成员加 1（首个默认为 0）。',
          code:
`enum Level { LOW = 1, MID, HIGH = 10, TOP };
// LOW=1, MID=2, HIGH=10, TOP=11`
        },
        {
          title: '单向链表五大高频操作模板',
          summary: '牢记空链表判断、引用头指针 `Node* &head`（修改头结点必用引用！）、删除/释放时先保存后继再 `delete`。',
          code:
`// 1. 找尾结点（q 非空）：
for (q = head; q->next != nullptr; q = q->next);
// 2. 找倒数第二个结点（链表至少 2 个结点）：
for (q = head; q->next->next != nullptr; q = q->next);
// 3. 删除所有奇数结点（注意负数奇数用 & 1 或 % 2 != 0）：
if (cur->data & 1) {
    Node *tmp = cur;
    if (prev) prev->next = cur->next;
    else head = cur->next;
    cur = cur->next;
    delete tmp;
} else { prev = cur; cur = cur->next; }
// 4. 释放整条链表：
while (h) { Node *p = h; h = h->next; delete p; }`,
          traps: [
            '判断奇数不要只写 `x % 2 == 1`！负数 `-1 % 2 == -1` 会漏判！推荐写 `x & 1` 或 `x % 2 != 0`。',
            '释放结点前必须先 `h = h->next` 或保存 `next`，绝不能先 `delete` 再读 `->next`。'
          ]
        }
      ]
    },
    {
      id: 'cs-coding',
      title: '8. 编程题常用套路速查',
      subtitle: '掌握这 6 个模板，轻松拿下 30 分编程题',
      badge: '满分套路',
      items: [
        {
          title: '四舍五入与去极值/中位数',
          summary: '正数平均值四舍五入：`(sum) / (double)cnt + 0.5` 再强转为 `int`；中位数先 `sort(a, a+n)`。',
          code:
`// 去极值求平均四舍五入
cout << int((sum - maxVal - minVal) / (n - 2.0) + 0.5) << endl;
// 中位数（已排序）
if (n % 2 != 0) cout << a[n / 2] << endl;
else cout << int((a[n / 2 - 1] + a[n / 2]) / 2.0 + 0.5) << endl;`,
          traps: [
            '除以 `2.0` 或 `c - 2.0` 保证浮点除法，不要写成 `/ 2`！'
          ]
        },
        {
          title: '字符串反转 getRev 与去首尾空格 trim',
          summary: '双指针首尾交换反转；`trim` 分别从前、从后找第一个非空格位置，再用 `substr` 截取。',
          code:
`string getRev(string s) {
    for (int i = 0, j = (int)s.size() - 1; i < j; i++, j--)
        swap(s[i], s[j]);
    return s;
}
string trim(string s) {
    int i = 0, j = (int)s.size() - 1;
    while (i <= j && s[i] == ' ') i++;
    while (j >= i && s[j] == ' ') j--;
    return s.substr(i, j - i + 1); // 全空格时 i > j，返回 ""
}`,
          traps: [
            '`cin >> n;` 后若紧接着 `getline(cin, str);`，必须先用 `cin.get();` 或 `cin.ignore();` 吞掉换行符！'
          ]
        },
        {
          title: '按空格分词（stringstream）与频次统计排序',
          summary: '`<sstream>` 的 `stringstream ss(line); while (ss >> word)` 自动跳过一个或多个空格。频次降序统计可用结构体数组 + `sort` 或 `map`。',
          code:
`#include <sstream>
string line, word;
getline(cin, line);
stringstream ss(line);
while (ss >> word) cout << getRev(word) << endl;

// 结构体降序排序
sort(cars, cars + cnt, [](const Car &a, const Car &b) {
    return a.num > b.num;
});`
        }
      ]
    }
  ];

  window.ZHS_BANK.registerCheatsheet(sections);
})();
