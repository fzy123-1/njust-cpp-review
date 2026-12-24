/* 南京理工大学 C++ 复习 PPT（陆建峰老师）题库数据
 * 包含：
 *   1. C++ 复习 1（15 题，总分 19 分，原 PPT 17 页）
 *   2. C++ 复习 2（11 题，总分 27 分，原 PPT 13 页）
 */

(function () {
  if (!window.ZHS_BANK || typeof window.ZHS_BANK.registerPaper !== 'function') {
    throw new Error('ZHS_BANK 未初始化，请先加载 js/data-registry.js');
  }

  // ==================== PPT 1：C++ 复习 1 ====================
  var ppt1Paper = {
    id: 'ppt-1',
    title: 'C++ 复习 PPT 1（陆建峰）',
    subtitle: '基础语法、短路求值、指针与字符串、switch 穿透等 15 道课堂精选',
    category: 'ppt_review',
    year: 2025,
    durationMinutes: 45,
    totalScore: 19,
    badge: '课堂复习 PPT · 15 题',
    note: '依据南理工计算机学院陆建峰老师《C++ 复习 1》课件整理（原 PPT 第 2~16 页）。部分老教材示例使用 <iostream.h> 与省略返回值 main()，标准 C++ 中应写作 <iostream> + using namespace std; + int main()。',
    sections: [
      { key: 'single', title: '一、单项选择题', desc: '共 10 题，每题 1 分，共 10 分' },
      { key: 'fill', title: '二、填空题', desc: '共 5 题，总分 9 分（3 + 1 + 3 + 1 + 1）' }
    ]
  };

  var ppt1Questions = [
    {
      id: 'ppt1-q1',
      paperId: 'ppt-1',
      sectionKey: 'single',
      number: 1,
      type: 'single',
      score: 1,
      difficulty: '基础',
      topic: '流程控制与循环',
      tags: ['while循环', '逗号表达式', '自增运算符'],
      prompt: '下面的程序的运行结果是：',
      code:
`int x=0,y=0;
while(x<15)
    y++,x+=++y;
cout<<y<<","<<x;`,
      options: [
        { key: 'A', text: '20,7', isCode: true },
        { key: 'B', text: '6,12', isCode: true },
        { key: 'C', text: '20,8', isCode: true },
        { key: 'D', text: '8,20', isCode: true }
      ],
      answer: 'D',
      explanation:
        '循环体是一个逗号表达式 `y++, x+=++y;`，从左到右依次求值：\n' +
        '• 初始：x=0, y=0\n' +
        '• 第 1 次（0<15）：y++ 使 y=1；++y 使 y=2；x+=2 → x=2\n' +
        '• 第 2 次（2<15）：y++ 使 y=3；++y 使 y=4；x+=4 → x=6\n' +
        '• 第 3 次（6<15）：y++ 使 y=5；++y 使 y=6；x+=6 → x=12\n' +
        '• 第 4 次（12<15）：y++ 使 y=7；++y 使 y=8；x+=8 → x=20\n' +
        '• 再次判断 20<15 为假，退出循环，输出 `8,20`。',
      pitfall: '注意输出顺序是先 y 后 x（`cout<<y<<","<<x`），不要被选项 C 的 `20,8` 迷惑！'
    },
    {
      id: 'ppt1-q2',
      paperId: 'ppt-1',
      sectionKey: 'single',
      number: 2,
      type: 'single',
      score: 1,
      difficulty: '基础',
      topic: '基本数据类型与表达式',
      tags: ['关系表达式', '逻辑运算符', '大小写敏感'],
      prompt: '表示关系 x<=y<=z 的 C++ 语言正确的表达式为：',
      options: [
        { key: 'A', text: '(x<=y)&&(y<=z)', isCode: true },
        { key: 'B', text: '(x<=y)and(Y<=z)', isCode: true },
        { key: 'C', text: '(x<=y<=z)', isCode: true },
        { key: 'D', text: '(x<=y)&(y<=z)', isCode: true }
      ],
      answer: 'A',
      explanation:
        '数学中的连不等式 x<=y<=z 在 C++ 中必须拆成两个关系表达式并用逻辑与 `&&` 连接，即 `(x<=y)&&(y<=z)`。\n' +
        '• B 项：虽然 C++ 支持替代记号 `and`，但其中变量名写成了大写的 `Y`，C++ 区分大小写，与题目变量 `y` 不一致。\n' +
        '• C 项：`x<=y<=z` 会按左结合先计算 `x<=y`（结果为 0 或 1），再用 0/1 去和 z 比较，逻辑错误。\n' +
        '• D 项：`&` 是按位与运算符，不是逻辑与（虽然布尔值 0/1 按位与结果碰巧相同，但不具备短路求值特性，不作为正确逻辑表达）。',
      pitfall: '仔细看选项 B 的大小写——`Y<=z` 是大写 Y！另外连不等式永远不能直接写 `a<=b<=c`。'
    },
    {
      id: 'ppt1-q3',
      paperId: 'ppt-1',
      sectionKey: 'single',
      number: 3,
      type: 'single',
      score: 1,
      difficulty: '中等',
      topic: '基本数据类型与表达式',
      tags: ['位运算', '按位取反', '补码'],
      prompt: '执行 `int a=1, b=0; a|=~b;` 后，`a` 的内容是：',
      options: [
        { key: 'A', text: '0', isCode: true },
        { key: 'B', text: '1', isCode: true },
        { key: 'C', text: '-1', isCode: true },
        { key: 'D', text: '非法', isCode: false }
      ],
      answer: 'C',
      explanation:
        '在计算机中整数以二进制补码表示：\n' +
        '1. `b = 0`，其二进制全为 0：`0000...0000`。\n' +
        '2. `~b` 为按位取反，得到全 1：`1111...1111`，在有符号补码中代表 `-1`。\n' +
        '3. `a |= ~b` 即 `a = a | (~b)`，任何数与全 1 按位或结果仍为全 1，即 `-1`。',
      pitfall: '牢记补码性质：`~0 == -1`，`~x == -(x+1)`。不要把按位取反 `~` 与逻辑非 `!` 混淆。'
    },
    {
      id: 'ppt1-q4',
      paperId: 'ppt-1',
      sectionKey: 'fill',
      number: 4,
      type: 'fill',
      score: 3,
      difficulty: '基础',
      topic: '基本数据类型与表达式',
      tags: ['短路求值', '逻辑或', '后置自增'],
      prompt: '已知 `a=10; b=20; c=(a++||b++);`，则 `a`、`b`、`c` 分别为多少？\na: {{BLANK_1}}  b: {{BLANK_2}}  c: {{BLANK_3}}',
      code:
`a = 10; b = 20;
c = (a++ || b++);
// a = {{BLANK_1}}, b = {{BLANK_2}}, c = {{BLANK_3}}`,
      blanks: [
        { label: '填空 1（a 的值）', accepted: ['11'], mode: 'number' },
        { label: '填空 2（b 的值）', accepted: ['20'], mode: 'number' },
        { label: '填空 3（c 的值）', accepted: ['1', 'true'], mode: 'cpp_expr' }
      ],
      explanation:
        '逻辑或 `||` 具有短路求值特性（从左到右）：\n' +
        '1. 先计算左侧 `a++`：表达式值为 `10`（非 0 即真），同时副作用使 `a` 自增为 `11`。\n' +
        '2. 由于左侧已为真，整个 `||` 表达式结果必为真（`1`），右侧 `b++` 被短路跳过不执行！\n' +
        '3. 因此 `b` 仍保持 `20`，`c` 被赋值为逻辑真 `1`。',
      pitfall: '`a++` 虽然参与短路判断用的是旧值 10，但 `a` 本身已经自增为 11；而右侧的 `b++` 完全不会执行。'
    },
    {
      id: 'ppt1-q5',
      paperId: 'ppt-1',
      sectionKey: 'single',
      number: 5,
      type: 'single',
      score: 1,
      difficulty: '基础',
      topic: '流程控制与循环',
      tags: ['do-while循环', '复合赋值', '前置自减'],
      prompt: '上面程序段的输出为：',
      code:
`int x=3;
do {
    cout<<(x-=2)<<endl;
} while( !(--x) );`,
      options: [
        { key: 'A', text: '1', isCode: true },
        { key: 'B', text: '1 和 -2', isCode: false },
        { key: 'C', text: '3 和 0', isCode: false },
        { key: 'D', text: '死循环', isCode: false }
      ],
      answer: 'B',
      explanation:
        '`do-while` 先执行循环体再判断条件：\n' +
        '• 初始 `x = 3`。\n' +
        '• 第 1 次循环体：`x -= 2` 后 `x = 1`，输出 `1`。\n' +
        '• 第 1 次判断：`--x` 后 `x = 0`，`!0` 为 `1`（真），继续循环。\n' +
        '• 第 2 次循环体：`x -= 2` 后 `x = -2`，输出 `-2`。\n' +
        '• 第 2 次判断：`--x` 后 `x = -3`，`!(-3)` 为 `0`（假），结束循环。\n' +
        '因此依次输出 `1` 和 `-2`。',
      pitfall: '条件里的 `--x` 会先减 1 再取逻辑非 `!`，第一次从 1 减到 0，`!0` 为真所以还会执行第二次循环。'
    },
    {
      id: 'ppt1-q6',
      paperId: 'ppt-1',
      sectionKey: 'single',
      number: 6,
      type: 'single',
      score: 1,
      difficulty: '基础',
      topic: '数组与字符串',
      tags: ['strcmp', '字符指针', 'ASCII码'],
      prompt: '上述程序的执行结果是：',
      code:
`char str1[]="AbDeG", str2[]="AbdEg";
char *sp1=str1, *sp2=str2;
sp1+=2;
sp2+=2;
cout<<strcmp(sp1,sp2);   //AA`,
      options: [
        { key: 'A', text: '正数', isCode: false },
        { key: 'B', text: '负数', isCode: false },
        { key: 'C', text: '0', isCode: true },
        { key: 'D', text: '编译失败', isCode: false }
      ],
      answer: 'B',
      explanation:
        '`sp1` 和 `sp2` 是字符指针变量，可以移动：\n' +
        '• `sp1 += 2` 后指向 `"DeG"`（首字符 `\'D\'`，ASCII 码 68）。\n' +
        '• `sp2 += 2` 后指向 `"dEg"`（首字符 `\'d\'`，ASCII 码 100）。\n' +
        '• `strcmp(sp1, sp2)` 比较首个不同字符：`\'D\' - \'d\' = 68 - 100 = -32 < 0`，因此输出负数。',
      pitfall: 'ASCII 码表中大写字母（65~90）小于小写字母（97~122），`\'A\' < \'a\'` 相差 32。'
    },
    {
      id: 'ppt1-q7',
      paperId: 'ppt-1',
      sectionKey: 'single',
      number: 7,
      type: 'single',
      score: 1,
      difficulty: '基础',
      topic: '指针与动态内存',
      tags: ['数组名', '左值', '指针对比'],
      prompt: '如果把上题的 `//AA` 改为如下语句：`str1+=2; str2+=2; cout<<strcmp(str1,str2);`，上述程序的执行结果是：',
      code:
`char str1[]="AbDeG", str2[]="AbdEg";
char *sp1=str1, *sp2=str2;
sp1+=2;
sp2+=2;
str1+=2; str2+=2; cout<<strcmp(str1,str2);`,
      options: [
        { key: 'A', text: '正数', isCode: false },
        { key: 'B', text: '负数', isCode: false },
        { key: 'C', text: '0', isCode: true },
        { key: 'D', text: '编译失败', isCode: false }
      ],
      answer: 'D',
      explanation:
        '`str1` 和 `str2` 是字符数组名，代表数组首元素地址常量，属于不可修改的左值（non-modifiable lvalue）。不能对数组名执行 `+=`、`++`、`=` 等修改操作，因此编译失败。',
      pitfall: '数组名与指针变量的本质区别：指针变量可以重新指向（`sp1+=2` 合法），数组名绑定固定地址（`str1+=2` 非法）。'
    },
    {
      id: 'ppt1-q8',
      paperId: 'ppt-1',
      sectionKey: 'single',
      number: 8,
      type: 'single',
      score: 1,
      difficulty: '中等',
      topic: '结构体与链表',
      tags: ['结构体指针', '运算符优先级', '自增运算符'],
      prompt: '有以下定义和语句，下面表达式中值为 `1002` 的是：',
      code:
`struct ss {
    int age;
    int num;
};
struct ss stu[3] = {{1001,20}, {1002,19}, {1003,21}};
struct ss *p;
p = stu;`,
      options: [
        { key: 'A', text: '(p++)->num', isCode: true },
        { key: 'B', text: '(p++)->age', isCode: true },
        { key: 'C', text: '(*p).num', isCode: true },
        { key: 'D', text: '(*++p).age', isCode: true }
      ],
      answer: 'D',
      explanation:
        '初始时 `p` 指向 `stu[0]`（`age=1001, num=20`）：\n' +
        '• A 项：`(p++)->num` 先取 `stu[0].num` = `20`，再让 `p` 指向 `stu[1]`。\n' +
        '• B 项：`(p++)->age` 先取 `stu[0].age` = `1001`，再让 `p` 指向 `stu[1]`。\n' +
        '• C 项：`(*p).num` = `stu[0].num` = `20`。\n' +
        '• D 项：`++p` 与 `*` 同优先级且右结合，先执行 `++p` 使 `p` 指向 `stu[1]`，再解引用取 `.age`，得到 `1002`。',
      pitfall: '区分前置 `++p`（先移指针再取值）与后置 `p++`（先取值再移指针）。'
    },
    {
      id: 'ppt1-q9',
      paperId: 'ppt-1',
      sectionKey: 'fill',
      number: 9,
      type: 'fill',
      score: 1,
      difficulty: '中等',
      topic: '数组与字符串',
      tags: ['命令行参数', 'argc/argv', '前置自减'],
      prompt: '假如该程序生成的可执行文件名为 `abc.exe`，命令行输入为：\n`D:\\>abc Computer and C++ Language`（回车符）\n输出的结果是什么？ {{BLANK_1}}',
      code:
`#include <iostream.h>
main(int argc, char *argv[])
{
    int i=0;
    while (--argc>=1)
        cout<<argv[i++]<<((argc-1)?' ':'\\n');
}`,
      blanks: [
        {
          label: '输出结果（不含末尾换行符）',
          accepted: ['abc Computer and C++'],
          mode: 'exact_trim'
        }
      ],
      explanation:
        '命令行输入 `abc Computer and C++ Language` 共 5 个参数：\n' +
        '`argc = 5`，`argv[0]="abc"`, `argv[1]="Computer"`, `argv[2]="and"`, `argv[3]="C++"`, `argv[4]="Language"`。\n' +
        '循环每次先执行 `--argc` 再判断是否 `>=1`：\n' +
        '• 第 1 次：`argc` 变 4 ≥ 1 → 输出 `argv[0]`（`abc`），`argc-1=3` 非 0 输出空格\n' +
        '• 第 2 次：`argc` 变 3 ≥ 1 → 输出 `argv[1]`（`Computer`），`argc-1=2` 非 0 输出空格\n' +
        '• 第 3 次：`argc` 变 2 ≥ 1 → 输出 `argv[2]`（`and`），`argc-1=1` 非 0 输出空格\n' +
        '• 第 4 次：`argc` 变 1 ≥ 1 → 输出 `argv[3]`（`C++`），`argc-1=0` 输出 `\\n`\n' +
        '• 第 5 次：`argc` 变 0 < 1 → 退出循环。\n' +
        '最终输出 `abc Computer and C++`（末尾带换行），最后一个参数 `"Language"` 不会被输出！',
      pitfall: '易错点有两个：① `argv[0]` 是程序名 `abc`；② 循环中用的是 `--argc>=1` 而不是 `argc-->=1`，所以只执行 4 次，漏掉最后一个参数 `Language`！'
    },
    {
      id: 'ppt1-q10',
      paperId: 'ppt-1',
      sectionKey: 'single',
      number: 10,
      type: 'single',
      score: 1,
      difficulty: '中等',
      topic: '流程控制与循环',
      tags: ['switch穿透', 'default位置', '字符计数'],
      prompt: '执行上述程序后，`a`、`b`、`c`、`x` 的结果分别是什么？（原课件第 11 页未标序号）',
      code:
`#include <iostream.h>
main()
{
    char *s="wbckaaakckb";  int a=0,b=0,c=0,x=0;
    for(;*s;s++)
    switch(*s)
    {
        case 'c': c++;
        case 'b': b++;
        default:  a++;
        case 'a': x++;
    }
    cout<<a<<b<<c<<x;
}`,
      options: [
        { key: 'A', text: 'a=8 b=4 c=2 x=11', isCode: true },
        { key: 'B', text: 'a=4 b=2 c=2 x=3', isCode: true },
        { key: 'C', text: 'a=8 b=4 c=3 x=3', isCode: true },
        { key: 'D', text: 'a=4 b=4 c=2 x=3', isCode: true }
      ],
      answer: 'A',
      explanation:
        '该 `switch` 语句中没有任何 `break`，会发生彻底的贯穿（fall-through）！\n' +
        '先统计字符串 `"wbckaaakckb"`（共 11 个字符）中各类字符数量：\n' +
        '• `\'c\'`：2 个（索引 2, 8）→ 执行 `c++, b++, a++, x++`\n' +
        '• `\'b\'`：2 个（索引 1, 10）→ 执行 `b++, a++, x++`\n' +
        '• 其它字符（`\'w\'`, `\'k\'`, `\'k\'`, `\'k\'`）：4 个 → 进入 `default`，执行 `a++, x++`\n' +
        '• `\'a\'`：3 个（索引 4, 5, 6）→ 执行 `x++`\n' +
        '累加结果：\n' +
        '• `c = 2`\n' +
        '• `b = 2 + 2 = 4`\n' +
        '• `a = 2 + 2 + 4 = 8`\n' +
        '• `x = 2 + 2 + 4 + 3 = 11`',
      pitfall: '`default` 可以写在 `switch` 中任意位置，没有 `break` 时同样会继续向下穿透执行 `case \'a\': x++;`！'
    },
    {
      id: 'ppt1-q11',
      paperId: 'ppt-1',
      sectionKey: 'fill',
      number: 11,
      type: 'fill',
      score: 3,
      difficulty: '基础',
      topic: '基本数据类型与表达式',
      tags: ['短路求值', '运算符优先级', '逻辑与/或'],
      prompt: '已知 `a=b=c=1; ++a||++b&&++c;`，则 `a`、`b`、`c` 分别为多少？\na: {{BLANK_1}}  b: {{BLANK_2}}  c: {{BLANK_3}}',
      code:
`a = b = c = 1;
++a || ++b && ++c;
// a = {{BLANK_1}}, b = {{BLANK_2}}, c = {{BLANK_3}}`,
      blanks: [
        { label: '填空 1（a 的值）', accepted: ['2'], mode: 'number' },
        { label: '填空 2（b 的值）', accepted: ['1'], mode: 'number' },
        { label: '填空 3（c 的值）', accepted: ['1'], mode: 'number' }
      ],
      explanation:
        '逻辑与 `&&` 的优先级高于逻辑或 `||`，所以原表达式等价于：\n' +
        '`(++a) || (++b && ++c)`。\n' +
        '先计算左侧 `++a`，`a` 变为 `2`（非 0 即真）。触发 `||` 短路求值，右侧整个 `(++b && ++c)` 都被跳过，所以 `b` 和 `c` 均保持 `1`。',
      pitfall: '必须先用优先级加括号再看短路！`++a || ++b && ++c` 不是 `(++a || ++b) && ++c`（否则 c 会变成 2）。'
    },
    {
      id: 'ppt1-q12',
      paperId: 'ppt-1',
      sectionKey: 'fill',
      number: 12,
      type: 'fill',
      score: 1,
      difficulty: '中等',
      topic: '数组与字符串',
      tags: ['转义字符', '八进制转义', '字符串长度'],
      prompt: '以下程序段的输出是什么？（直接填写连在一起的字符串）\n{{BLANK_1}}',
      code:
`char *s="a\\065+065\\'b";
for(int i=1; *s++; i++)
    cout<<"i="<<i;`,
      blanks: [
        {
          label: '输出结果',
          accepted: ['i=1i=2i=3i=4i=5i=6i=7i=8'],
          mode: 'exact_trim'
        }
      ],
      explanation:
        '逐个解析字符串 `"a\\065+065\\\'b"` 中的实际字符：\n' +
        '1. `a`（普通字符）\n' +
        '2. `\\065`（八进制转义字符，最多取 3 位八进制数字，即 065₈ = 53₁₀ = `\'5\'`）\n' +
        '3. `+`\n' +
        '4. `0`\n' +
        '5. `6`\n' +
        '6. `5`\n' +
        '7. `\\\'`（转义单引号 `\'`）\n' +
        '8. `b`\n' +
        '末尾隐含结束符 `\\0`。因此共循环 8 次，依次打印 `i=1` 到 `i=8`，且中间没有空格或换行：`i=1i=2i=3i=4i=5i=6i=7i=8`。',
      pitfall: '`\\065` 只占 1 个字符！后面的 `065` 没有反斜杠，是 3 个普通字符；`\\\'` 只占 1 个字符。'
    },
    {
      id: 'ppt1-q13',
      paperId: 'ppt-1',
      sectionKey: 'single',
      number: 13,
      type: 'single',
      score: 1,
      difficulty: '基础',
      topic: '函数与递归',
      tags: ['全局变量', '局部变量', '指针参数'],
      prompt: '执行以下程序后，最终的 `b` 是：',
      code:
`#include <iostream.h>
int b=3; int fun(int *k);
main()
{
    int aa[]={11,12,13,14,15,16};
    b=fun(&aa[1])*b;
    cout<<"\\n b is"<<b<<endl;
}
int fun(int *k)
{
    int b=2;
    return b=*(k++)*b;
}`,
      options: [
        { key: 'A', text: '48', isCode: true },
        { key: 'B', text: '72', isCode: true },
        { key: 'C', text: '78', isCode: true },
        { key: 'D', text: '117', isCode: true }
      ],
      answer: 'B',
      explanation:
        '1. 全局变量 `b` 初值为 `3`；`&aa[1]` 指向元素 `12`。\n' +
        '2. 进入 `fun(int *k)` 后定义了**局部**变量 `b = 2`，屏蔽了全局 `b`。\n' +
        '3. `*(k++) * b`：先取 `*k` = `12`（随后 `k` 自增但不影响 `aa`），乘以局部 `b` = `2`，得到 `24`，赋给局部 `b` 并返回 `24`。\n' +
        '4. 回到 `main()`，全局变量 `b` 仍为 `3`，执行 `b = 24 * 3 = 72`。',
      pitfall: '数组下标从 0 开始，`aa[1]` 是 `12` 不是 `11`；函数内的 `int b=2` 是局部变量，不会改动全局变量 `b`！'
    },
    {
      id: 'ppt1-q14',
      paperId: 'ppt-1',
      sectionKey: 'fill',
      number: 14,
      type: 'fill',
      score: 1,
      difficulty: '基础',
      topic: '流程控制与循环',
      tags: ['枚举法', '条件判断', '经典应用题'],
      prompt: '鸡兔共 30 只，脚共有 90 个，求几个鸡几个兔。请补全代码中 `if` 括号内的条件表达式。',
      code:
`int x, y;
for(x=1; x<=29; x++)
{
    y = 30 - x;
    if ( {{BLANK_1}} )
        cout<<" 鸡 "<<x<<" 兔 "<<y<<endl;
}`,
      blanks: [
        {
          label: '填空 1（条件表达式）',
          accepted: ['2*x+4*y==90', '4*y+2*x==90', 'x*2+y*4==90', 'y*4+x*2==90', '90==2*x+4*y', '90==4*y+2*x'],
          mode: 'cpp_expr'
        }
      ],
      explanation:
        '设鸡有 `x` 只（每只 2 只脚），兔有 `y = 30 - x` 只（每只 4 只脚），总脚数为 `2*x + 4*y`，当等于 `90` 时满足题意，即 `2*x+4*y==90`（解得鸡 15 只，兔 15 只）。',
      pitfall: 'C++ 中判等必须写双等号 `==`，不能误写成赋值 `=`；乘法不能省略 `*`。'
    },
    {
      id: 'ppt1-q15',
      paperId: 'ppt-1',
      sectionKey: 'single',
      number: 15,
      type: 'single',
      score: 1,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['strcpy实现', '字符串结束符', '指针自增'],
      prompt: '与库函数 `strcpy(char *p1, char *p2)` 功能不相等的程序段是：',
      options: [
        { key: 'A', text: "strcpy1(char *p1,char *p2)\n{\n  while((*p1++=*p2++)!='\\0');\n}", isCode: true },
        { key: 'B', text: "strcpy2(char *p1,char *p2)\n{\n  while ((*p1=*p2)!='\\0')\n  { p1++; p2++; }\n}", isCode: true },
        { key: 'C', text: 'strcpy3(char *p1,char *p2)\n{\n  while (*p1++=*p2++);\n}', isCode: true },
        { key: 'D', text: 'strcpy4(char *p1,char *p2)\n{\n  while(*p2) *p1++=*p2++;\n}', isCode: true }
      ],
      answer: 'D',
      explanation:
        '库函数 `strcpy` 必须把源串末尾的结束符 `\'\\0\'` 一并拷贝到目标串中：\n' +
        '• A、C 项：先执行 `*p1 = *p2`，再判断是否等于 `\'\\0\'`（C 项利用 `\'\\0\'` 数值为 0），因此 `\'\\0\'` 已被复制。\n' +
        '• B 项：在 `while` 条件中已执行 `*p1 = *p2`，遇到 `\'\\0\'` 时同样先复制再退出。\n' +
        '• D 项：先判断 `*p2` 是否非 0，遇到 `\'\\0\'` 直接退出循环，**没有复制末尾的 `\'\\0\'`**！目标串会缺失结束符，导致输出乱码或越界。',
      pitfall: '手写 `strcpy` 最容易漏掉末尾的 `\'\\0\'`；同时标准库 `strcpy` 还会返回目标指针首地址（本题只考察拷贝功能）。'
    }
  ];

  window.ZHS_BANK.registerPaper(ppt1Paper, ppt1Questions);

  // ==================== PPT 2：C++ 复习 2 ====================
  var ppt2Paper = {
    id: 'ppt-2',
    title: 'C++ 复习 PPT 2（陆建峰）',
    subtitle: '循环读程、矩阵/级数/递归、二维数组指针、字符串逆序与链表释放 11 题',
    category: 'ppt_review',
    year: 2025,
    durationMinutes: 60,
    totalScore: 27,
    badge: '课堂复习 PPT · 11 题',
    note: '依据南理工计算机学院陆建峰老师《C++ 复习 2》课件整理（原 PPT 第 2~12 页）。课件中个别旧代码存在非标准写法（如将变量命名为 new、cin.getline(str,200) 长度越界等），已在解析易错点中标注。',
    sections: [
      { key: 'single', title: '一、单项选择题', desc: '共 2 题，每题 1 分，共 2 分' },
      { key: 'fill', title: '二、程序填空题', desc: '共 9 题，总分 25 分' }
    ]
  };

  var ppt2Questions = [
    {
      id: 'ppt2-q1',
      paperId: 'ppt-2',
      sectionKey: 'single',
      number: 1,
      type: 'single',
      score: 1,
      difficulty: '基础',
      topic: '流程控制与循环',
      tags: ['for循环', '字符转数字', '循环条件'],
      prompt: '下面的程序的运行结果是：',
      code:
`#include <iostream.h>
main()
{
    char ch[7]={"12ab56"};
    int I, s=0;
    for(I=0; ch[I]>='0' && ch[I]<='9'; I+=2)
    {
        s = 10*s + ch[I] - '0';
        cout<<s;
    }
}`,
      options: [
        { key: 'A', text: '1', isCode: true },
        { key: 'B', text: '1256', isCode: true },
        { key: 'C', text: '12ab56', isCode: true },
        { key: 'D', text: '1\n2\n5\n6', isCode: false }
      ],
      answer: 'A',
      explanation:
        '循环条件为 `ch[I]>=\'0\' && ch[I]<=\'9\'`，步长为 `I+=2`：\n' +
        '• `I = 0`：`ch[0] = \'1\'` 是数字字符，`s = 10*0 + (\'1\'-\'0\') = 1`，输出 `1`。\n' +
        '• `I = 2`：`ch[2] = \'a\'` 不是数字字符，条件为假，**立即终止循环**。\n' +
        '因此最终只输出 `1`。',
      pitfall: '区分 `for` 循环条件（一旦为假立刻终止）与 `if` 筛选（跳过继续往后扫描）。'
    },
    {
      id: 'ppt2-q2',
      paperId: 'ppt-2',
      sectionKey: 'single',
      number: 2,
      type: 'single',
      score: 1,
      difficulty: '基础',
      topic: '流程控制与循环',
      tags: ['do-while循环', '前置/后置自减'],
      prompt: '下列程序段的运行结果是：',
      code:
`#include <iostream.h>
main()
{
    int y=10;
    do {y--;} while (--y);
    cout<<y--;
}`,
      options: [
        { key: 'A', text: '-1', isCode: true },
        { key: 'B', text: '1', isCode: true },
        { key: 'C', text: '8', isCode: true },
        { key: 'D', text: '0', isCode: true }
      ],
      answer: 'D',
      explanation:
        '每轮循环 `y` 先在循环体减 1，再在 `while(--y)` 中减 1（共减 2）：\n' +
        '• 10 → 9 → while(8)\n' +
        '• 8 → 7 → while(6)\n' +
        '• 6 → 5 → while(4)\n' +
        '• 4 → 3 → while(2)\n' +
        '• 2 → 1 → while(0) → 条件为假，退出循环！\n' +
        '此时 `y = 0`。`cout<<y--;` 为后置自减，先输出 `0`，再把 `y` 变为 `-1`。',
      pitfall: '此题同样出现在 2024 年期末真题单选第 6 题（原题号 00001881）！记住 `cout<<y--` 输出的是自减前的值 `0`。'
    },
    {
      id: 'ppt2-q3',
      paperId: 'ppt-2',
      sectionKey: 'fill',
      number: 3,
      type: 'fill',
      score: 2,
      difficulty: '基础',
      topic: '数组与字符串',
      tags: ['二维数组', '矩阵对角线', 'for循环'],
      prompt: '下面程序可求出矩阵 `a` 的两条对角线上的元素之和。请填空。',
      code:
`main()
{
    int a[3][3]={1,3,6,7,9,11,14,15,17}, sum1=0, sum2=0, i, j;
    for(i=0; i<3; i++)
        for(j=0; j<3; j++)
            if(i==j) sum1=sum1+a[i][j];
    for(i=0; i<3; i++)
        for( {{BLANK_1}} ; {{BLANK_2}} ; j--)
            if((i+j)==2) sum2=sum2+a[i][j];
    cout<<"sum1="<<sum1<<" sum2="<<sum2<<endl;
}`,
      blanks: [
        { label: '填空 1（j 初始化）', accepted: ['j=2'], mode: 'cpp_expr' },
        { label: '填空 2（j 循环条件）', accepted: ['j>=0', 'j>-1'], mode: 'cpp_expr' }
      ],
      explanation:
        '3×3 矩阵的下标范围是 `0, 1, 2`。求副对角线（`i+j==2`）的内层循环步长为 `j--`（递减），因此需要从最大列下标 `j=2` 开始，一直递减到 `j>=0`（或 `j>-1`）为止。',
      pitfall: '原 PPT 中 `if((i+j)= =2)` 两个等号间误加了空格，实际 C++ 中必须是连续的 `==`。'
    },
    {
      id: 'ppt2-q4',
      paperId: 'ppt-2',
      sectionKey: 'fill',
      number: 4,
      type: 'fill',
      score: 2,
      difficulty: '中等',
      topic: '流程控制与循环',
      tags: ['泰勒级数', '精度控制', '浮点数'],
      prompt: '以下程序的功能是根据公式 `e = 1/0! + 1/1! + 1/2! + 1/3! + ...` 求 `e` 的近似值，精度要求为 `10^(-6)`。请填空。',
      code:
`#include <iostream.h>
main()
{
    int i; double e, new;
    {{BLANK_1}} ; new=1.0;
    for(i=1; {{BLANK_2}} ; i++)
    {
        new/=(double)i;
        e+=new;
    }
    cout<<"e="<<e<<endl;
}`,
      blanks: [
        { label: '填空 1（e 初始化）', accepted: ['e=1.0', 'e=1'], mode: 'cpp_expr' },
        {
          label: '填空 2（精度控制条件）',
          accepted: ['new>=1e-6', 'new>1e-6', 'new>=0.000001', 'new>0.000001', 'new>=1E-6', 'new>1E-6', 'new>=1.0e-6', 'fabs(new)>=1e-6', 'fabs(new)>1e-6'],
          mode: 'cpp_expr'
        }
      ],
      explanation:
        '循环从 `i=1` 开始累加 `1/1!, 1/2!, 1/3!...`，而公式首项 `1/0! = 1` 并未在循环内相加，所以循环前需初始化 `e=1.0`。\n' +
        '变量 `new` 保存当前项 `1/i!`（通过不断 `new /= (double)i` 递推得到，避免重复算阶乘），当当前项不小于精度 `1e-6` 时继续累加，即 `new>=1e-6`（或 `new>1e-6`）。',
      pitfall: '注意：`new` 是标准 C++ 的动态内存关键字，不能作变量名！这里属于早期课件的历史笔误，自己写代码时请改名为 `term` 或 `item`。'
    },
    {
      id: 'ppt2-q5',
      paperId: 'ppt-2',
      sectionKey: 'fill',
      number: 5,
      type: 'fill',
      score: 2,
      difficulty: '基础',
      topic: '函数与递归',
      tags: ['最小公倍数', '最大值函数', '穷举法'],
      prompt: '以下程序的功能是求三个数的最小公倍数，请填空。',
      code:
`#include <iostream>
using namespace std;
max(int x, int y, int z)
{
    if (x>y && x>z) return (x);
    else if( {{BLANK_1}} ) return (y);
    else return(z);
}
main()
{
    int x1, x2, x3, i=1, j, x0;
    cout<<"Input 3 number:";
    cin>>x1>>x2>>x3;
    x0=max(x1,x2,x3);
    while (1)
    {
        j=x0*i;
        if( {{BLANK_2}} ) break;
        i=i+1;
    }
    cout<<"最小公倍数 是 "<<x1<<'\\t'<<x2<<'\\t'<<x3<<'\\t'<<j<<endl;
}`,
      blanks: [
        {
          label: '填空 1（判断 y 最大）',
          accepted: ['y>x&&y>z', 'y>z&&y>x', 'y>z', 'y>=x&&y>=z', 'y>=z&&y>=x', 'y>=z'],
          mode: 'cpp_expr'
        },
        {
          label: '填空 2（判断整除条件）',
          accepted: [
            'j%x1==0&&j%x2==0&&j%x3==0',
            'j%x1==0&&j%x3==0&&j%x2==0',
            'j%x2==0&&j%x1==0&&j%x3==0',
            'j%x2==0&&j%x3==0&&j%x1==0',
            'j%x3==0&&j%x1==0&&j%x2==0',
            'j%x3==0&&j%x2==0&&j%x1==0',
            '!(j%x1)&&!(j%x2)&&!(j%x3)'
          ],
          mode: 'cpp_expr'
        }
      ],
      explanation:
        '1. `max` 函数求三数最大值：若 `x` 不是最大，再判断 `y` 是否最大：`y>x&&y>z`（或考虑边界等值 `y>=x&&y>=z`；若前支用 `>=` 也可简写 `y>z`）。\n' +
        '2. `x0` 是三数最大值，按 `j = x0 * i`（`i=1,2,3...`）从小到大枚举 `x0` 的倍数，第一个能同时被 `x1, x2, x3` 整除的数就是最小公倍数：`j%x1==0&&j%x2==0&&j%x3==0`。',
      pitfall: '若 `x==y` 且都大于 `z`，严格 `>` 会进入 `else` 返回 `z`（错误）！更严谨的写法是 `x>=y && x>=z` 与 `y>=x && y>=z`。另外标准 C++ 函数必须显式写出返回类型 `int max(...)`。'
    },
    {
      id: 'ppt2-q6',
      paperId: 'ppt-2',
      sectionKey: 'fill',
      number: 6,
      type: 'fill',
      score: 2,
      difficulty: '基础',
      topic: '函数与递归',
      tags: ['递归算法', '牛顿迭代法', '平方根'],
      prompt: '以下程序是应用递归算法求某数 `a` 的平方根，请填空。\n求平方根的迭代公式如下：`x1 = (x0 + a/x0) / 2`',
      code:
`#include <iostream.h>
#include <math.h>
double mysqrt(double a, double x0)
{
    double x1, y;
    x1 = {{BLANK_1}} ;
    if (fabs(x1-x0)>0.00001) y=mysqrt( {{BLANK_2}} );
    else
        y=x1;
    return y;
}
main()
{
    double x;
    cout<<"Enter x: ";
    cin>>x;
    cout<<"The sqrt of "<<x<<" = "<<mysqrt(x,1.0)<<endl;
}`,
      blanks: [
        {
          label: '填空 1（迭代公式）',
          accepted: ['(x0+a/x0)/2', '(x0+a/x0)/2.0', '(x0+a/x0)*0.5'],
          mode: 'cpp_expr'
        },
        { label: '填空 2（递归实参）', accepted: ['a,x1'], mode: 'cpp_expr' }
      ],
      explanation:
        '1. 按题目给出的牛顿迭代公式直接写出 `x1 = (x0+a/x0)/2;`（因 `x0` 和 `a` 都是 `double`，除以 `2` 会自动进行浮点除法）。\n' +
        '2. 若新旧近似值误差 `fabs(x1-x0) > 0.00001`，则用新值 `x1` 作为下一轮初值 `x0` 继续递归调用 `mysqrt(a, x1)`。',
      pitfall: '不要把递归实参顺序写反成 `(x1, a)`！对照形参列表 `(double a, double x0)`：第一个是被开方数 `a`，第二个是当前近似值 `x1`。'
    },
    {
      id: 'ppt2-q7',
      paperId: 'ppt-2',
      sectionKey: 'fill',
      number: 7,
      type: 'fill',
      score: 5,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['二维数组', '地址表示', '解引用'],
      prompt: '7.1 `int a[3][5]`，则 `a[i][j]`（`0<=i<3, 0<=j<5`）的地址可用五种形式表示，它们是：\n' +
        '1) `&a[i][j]`　　2) `a[i]+j`　　3) `*(a+i)+j`　　4) `&a[0][0]+{{BLANK_1}}`　　5) `a[0]+{{BLANK_2}}`\n\n' +
        '7.2 `a` 中的任一元素可用五种形式引用，它们是：\n' +
        '1) `a[i][j]`　　2) `*(a[i]+j)`　　3) `*(*{{BLANK_3}})`　　4) `(*(a+i)){{BLANK_4}}`　　5) `*({{BLANK_5}}+5*i+j)`',
      blanks: [
        { label: '填空 1（&a[0][0]+ ?）', accepted: ['5*i+j', 'i*5+j'], mode: 'cpp_expr' },
        { label: '填空 2（a[0]+ ?）', accepted: ['5*i+j', 'i*5+j'], mode: 'cpp_expr' },
        { label: '填空 3（*(* ? )）', accepted: ['(a+i)+j'], mode: 'cpp_expr' },
        { label: '填空 4（(*(a+i)) ? ）', accepted: ['[j]'], mode: 'cpp_expr' },
        { label: '填空 5（*( ? +5*i+j)）', accepted: ['&a[0][0]', 'a[0]', '*a'], mode: 'cpp_expr' }
      ],
      explanation:
        '二维数组 `int a[3][5]` 在内存中按行连续存放，每行 5 个 `int`：\n' +
        '• 填空 1、2：`&a[0][0]` 和 `a[0]` 类型都是 `int*`（指向首元素），相对首元素的偏移量是 `5*i+j`。\n' +
        '• 填空 3：外层已有 `*(* ... )`，填入 `(a+i)+j` 后构成 `*(*(a+i)+j)`。因一元 `*` 优先级高于 `+`，它等价于 `*( (*(a+i)) + j )`，先取第 `i` 行首地址 `*(a+i)`，再向后偏移 `j` 个 `int` 后解引用，即 `a[i][j]`。\n' +
        '• 填空 4：`*(a+i)` 等价于第 `i` 行数组名 `a[i]`，后面直接加下标 `[j]` 即得 `a[i][j]`。\n' +
        '• 填空 5：偏移量为 `+5*i+j`，说明基地址必须是 `int*` 类型，故填 `&a[0][0]`、`a[0]` 或 `*a`。',
      pitfall: '区分 `a+i`（行指针 `int(*)[5]`，加 1 跨一整行 5 个 int）与 `*(a+i)` / `a[i]` / `a[0]`（列指针 `int*`，加 1 跨 1 个 int）！这是南理工期末必考核心考点。'
    },
    {
      id: 'ppt2-q8',
      paperId: 'ppt-2',
      sectionKey: 'fill',
      number: 8,
      type: 'fill',
      score: 3,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['字符指针', '单词长度', 'while循环'],
      prompt: '本程序用来计算一个英文句子中最长单词的长度（字母个数）`max`。\n假设该英文句子中只含有字母和空格，在空格之间连续的字母串称为单词，句子以 `\'.\'` 为结束。请填空。',
      code:
`#include <iostream.h>
main()
{
    static char *p, a[]={"I am happy."};
    int max=0, i=0;
    p=a;
    while (*p != '.')
    {
        while (((*p<='Z') && (*p>='A')) || ((*p<='z') && (*p>='a')))
        {
            {{BLANK_1}}
        }
        if( {{BLANK_2}} ) {{BLANK_3}} ;
        i=0; p++;
    }
    cout<<"max="<<max;
}`,
      blanks: [
        { label: '填空 1（计数并移动指针）', accepted: ['i++;p++;', 'p++;i++;', 'i++,p++;', 'p++,i++;'], mode: 'cpp_expr' },
        { label: '填空 2（更新最大值条件）', accepted: ['i>max', 'max<i', 'i>=max'], mode: 'cpp_expr' },
        { label: '填空 3（更新最大值）', accepted: ['max=i'], mode: 'cpp_expr' }
      ],
      explanation:
        '1. 内层 `while` 当 `*p` 是英文字母时执行，每读到一个字母需把当前单词长度 `i` 加 1、指针 `p` 后移一位：`i++; p++;`。\n' +
        '2. 退出内层循环表示一个单词结束（遇到了空格或 `\'.\'`），此时若 `i>max`，就更新 `max=i`。\n' +
        '3. 随后 `i=0; p++;` 重置计数并跳过空格。',
      pitfall: '隐藏边界 BUG 提示：当最后一个单词 `"happy"` 结束时 `*p` 恰好指向 `\'.\'`，外层循环尾部的 `p++` 会越过 `\'.\'` 指向 `\'\\0\'`，导致死循环！实际考试/写程序时应判断 `if (*p != \'.\') p++;`（本题按原课件结构作答）。'
    },
    {
      id: 'ppt2-q9',
      paperId: 'ppt-2',
      sectionKey: 'fill',
      number: 9,
      type: 'fill',
      score: 4,
      difficulty: '中等',
      topic: '指针与动态内存',
      tags: ['双指针', '字符串逆序', '指针回退'],
      prompt: '下面的函数的功能是对一个字符串进行逆序操作，例如把 `"123"` 变为 `"321"`。请填空。',
      code:
`char * flip(char * ptr)
{
    char *p1, *p2, temp;
    p1 = p2 = ptr;                //A
    while ( *p2++ );              //B
    {{BLANK_1}}                   //C
    while ( p1 < p2 ) {           //D
        temp = *p2; {{BLANK_2}}
        {{BLANK_3}}
    }
    {{BLANK_4}}
}
main()
{
    char str[100];
    cin.getline(str,200);
    cout<<str<<endl;
    cout<<flip(str)<<endl;
}`,
      blanks: [
        { label: '填空 1（//C 让 p2 指向尾字符）', accepted: ['p2-=2', 'p2=p2-2', 'p2--;p2--'], mode: 'cpp_expr' },
        { label: '填空 2（交换第 2 步）', accepted: ['*p2=*p1'], mode: 'cpp_expr' },
        { label: '填空 3（交换第 3 步并移动双指针）', accepted: ['*p1=temp;p1++;p2--', '*p1=temp;p2--;p1++', '*p1++=temp;p2--', '*(p1++)=temp;p2--'], mode: 'cpp_expr' },
        { label: '填空 4（返回值）', accepted: ['return ptr'], mode: 'cpp_expr' }
      ],
      explanation:
        '1. `while (*p2++);` 每次先判断 `*p2` 再让 `p2++`。当读到结束符 `\'\\0\'` 时条件为假退出，但此时 `p2` 已经多加了 1，指向 `\'\\0\'` 的**下一个字节**！所以需要 `p2 -= 2;` 才回到最后一个有效字符。\n' +
        '2. `while (p1 < p2)` 执行首尾字符交换并相向移动：`temp = *p2; *p2 = *p1; *p1 = temp; p1++; p2--;`。\n' +
        '3. 函数返回类型是 `char*`，且 `main` 中直接 `cout<<flip(str)<<endl;`，所以需 `return ptr;`。',
      pitfall: '① 最经典的坑：`while(*p2++);` 结束时 `p2` 指向 `\'\\0\'` 后面，必须减 2 而不是减 1！② 原课件 `char str[100]; cin.getline(str,200);` 第二参数 200 大于数组长度 100，存在缓冲区溢出隐患。'
    },
    {
      id: 'ppt2-q10',
      paperId: 'ppt-2',
      sectionKey: 'fill',
      number: 10,
      type: 'fill',
      score: 3,
      difficulty: '中等',
      topic: '函数与递归',
      tags: ['级数逼近', '圆周率', '递推'],
      prompt: '根据以下公式，返回满足精度（`0.0005`）要求的 `π` 的值：\n`π/2 = 1 + 1/3 + 1/3*2/5 + 1/3*2/5*3/7 + 1/3*2/5*3/7*4/9 + ...`',
      code:
`#include <iostream.h>
#include <math.h>
double pi(double eps)
{
    double s, t; int n;
    for ( {{BLANK_1}} ; t>eps; n++)
    {
        s += t;
        t = {{BLANK_2}} ;
    }
    return {{BLANK_3}} ;
}
main()
{
    double x;
    cout<<"please input precision :";
    cin>>x;
    cout<<"eps is "<<x<<"pi is "<<pi(x);
}`,
      blanks: [
        {
          label: '填空 1（for 初始化）',
          accepted: ['s=0,t=1,n=1', 's=0.0,t=1.0,n=1', 's=0,t=1.0,n=1', 's=0.0,t=1,n=1', 't=1,s=0,n=1', 'n=1,s=0,t=1', 't=1.0,s=0.0,n=1', 'n=1,s=0.0,t=1.0'],
          mode: 'cpp_expr'
        },
        {
          label: '填空 2（项递推公式）',
          accepted: ['t*n/(2*n+1)', 'n*t/(2*n+1)', 't*n/(2.0*n+1)', 't*(double)n/(2*n+1)', 't*n/(double)(2*n+1)', 't*(n/(2.0*n+1))'],
          mode: 'cpp_expr'
        },
        {
          label: '填空 3（返回 π 值）',
          accepted: ['2*s', 's*2', '2.0*s', 's*2.0'],
          mode: 'cpp_expr'
        }
      ],
      explanation:
        '观察通项递推规律：\n' +
        '• 初始项 `t_0 = 1`，累加和 `s = 0`，因子序号 `n = 1`。\n' +
        '• 第 `n` 轮先将当前项 `t` 加入 `s`，再乘以 `n / (2*n+1)` 得到下一项：`t = t*n/(2*n+1)`。\n' +
        '  验证：`n=1` 时乘 `1/3`；`n=2` 时乘 `2/5`；`n=3` 时乘 `3/7`，完全吻合！\n' +
        '• 因 `t` 是 `double`，`t*n` 自动提升为 `double`，再除以 `(2*n+1)` 不会发生整除截断。\n' +
        '• 级数求和得到的是 `π/2`，所以最终要返回 `2*s`。',
      pitfall: '千万不要写成 `t = t * (n/(2*n+1))`！括号里的 `n/(2*n+1)` 两个操作数都是 `int`，会整除为 `0`！必须写成 `t*n/(2*n+1)`。'
    },
    {
      id: 'ppt2-q11',
      paperId: 'ppt-2',
      sectionKey: 'fill',
      number: 11,
      type: 'fill',
      score: 2,
      difficulty: '基础',
      topic: '结构体与链表',
      tags: ['单向链表', '释放内存', 'delete'],
      prompt: '请补全释放单向链表上各结点占用内存空间的函数。',
      code:
`struct node
{
    int data;
    node *next;
};

void deletechain(node *h)
{
    node *p1;
    while(h){
        {{BLANK_1}} ;
        h = h->next;
        {{BLANK_2}} ;
    }
}`,
      blanks: [
        { label: '填空 1（暂存当前结点）', accepted: ['p1=h'], mode: 'cpp_expr' },
        { label: '填空 2（释放暂存结点）', accepted: ['delete p1'], mode: 'cpp_expr' }
      ],
      explanation:
        '释放链表时不能直接 `delete h; h = h->next;`，因为释放 `h` 后再访问 `h->next` 属于悬空指针（未定义行为）。\n' +
        '正确顺序：\n' +
        '1. 用临时指针 `p1 = h;` 记住当前要释放的结点。\n' +
        '2. 将 `h = h->next;` 先安全后移。\n' +
        '3. 最后 `delete p1;` 释放原结点内存。',
      pitfall: '若链表是用 `new` 创建的就必须用 `delete` 释放，若用 `malloc` 创建则对应 `free`。'
    }
  ];

  window.ZHS_BANK.registerPaper(ppt2Paper, ppt2Questions);
})();
