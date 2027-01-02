window.EXAM_BANKS = window.EXAM_BANKS || {};
window.EXAM_BANKS.java_final = {
 "id": "java_final",
 "name": "Java期末重点",
 "short": "Java重点",
 "tagline": "考试范围速记与答题模板",
 "chapters": [
  {
   "id": "jf1",
   "name": "基础语法与流程控制"
  },
  {
   "id": "jf2",
   "name": "面向对象（上）"
  },
  {
   "id": "jf3",
   "name": "面向对象（下）"
  },
  {
   "id": "jf4",
   "name": "异常与常用类"
  },
  {
   "id": "jf5",
   "name": "编程题答题模板"
  }
 ],
 "questions": [
  {
   "id": 1,
   "ch": "jf1",
   "t": "short",
   "q": "java.exe 和 javac.exe 分别有什么作用？Java 程序从哪里开始执行？",
   "a": "javac.exe 是 Java 编译器，把 .java 源文件编译成 .class 字节码；java.exe 是 Java 运行工具，启动 JVM 解释执行字节码。Java 程序从 main 方法开始执行。",
   "e": "见 01_单元1 PPT 第 34、49-50 页。",
   "o": []
  },
  {
   "id": 2,
   "ch": "jf1",
   "t": "short",
   "q": "Java 的 8 种基本数据类型有哪些？",
   "a": "byte、short、int、long、float、double、char、boolean。整数字面量默认是 int，小数字面量默认是 double；char 用单引号，boolean 只有 true 和 false。",
   "e": "见 02_单元2 PPT 第 15-18 页。",
   "o": []
  },
  {
   "id": 3,
   "ch": "jf1",
   "t": "short",
   "q": "自动类型转换需要满足什么条件？常见方向是什么？",
   "a": "两种类型彼此兼容，并且目标类型取值范围大于源类型。常见方向：byte → short/int/long，short/char → int/long，int → long；整数类型可转 float，多种类型可转 double。byte、short、char 参与表达式运算时通常先提升为 int。",
   "e": "见 02_单元2 PPT 第 57-59、68 页。",
   "o": []
  },
  {
   "id": 4,
   "ch": "jf1",
   "t": "short",
   "q": "强制类型转换的写法是什么？有什么风险？",
   "a": "格式：目标类型 变量 = (目标类型) 值; 例如 byte b = (byte) num;。大范围转小范围可能丢失精度。",
   "e": "见 02_单元2 PPT 第 60-64 页。",
   "o": []
  },
  {
   "id": 5,
   "ch": "jf1",
   "t": "short",
   "q": "什么是方法重载？",
   "a": "同一个类中，方法名相同，参数列表不同（参数个数、参数类型或参数顺序不同）。返回值类型不同不能单独构成重载。",
   "e": "见 02_单元2 PPT 第 191-193 页。",
   "o": []
  },
  {
   "id": 6,
   "ch": "jf1",
   "t": "short",
   "q": "if...else if...else 的执行特点是什么？",
   "a": "条件表达式必须是布尔值；从上到下判断，只执行第一个成立的分支；前面都不成立时才执行 else。",
   "e": "见 02_单元2 PPT 第 86-88 页。",
   "o": []
  },
  {
   "id": 7,
   "ch": "jf1",
   "t": "short",
   "q": "switch 支持哪些表达式类型？break 和 default 有什么作用？",
   "a": "PPT 给出的类型：byte、short、char、int、枚举、String；不能是 boolean。break 结束当前 case，漏写可能发生穿透；default 在没有匹配项时执行。",
   "e": "见 02_单元2 PPT 第 96-100 页。",
   "o": []
  },
  {
   "id": 8,
   "ch": "jf1",
   "t": "short",
   "q": "while 和 for 循环的执行顺序是什么？",
   "a": "while：先判断条件，再执行循环体；条件为 false 时一次也不执行。for：初始化 → 判断条件 → 循环体 → 操作表达式 → 再判断条件。",
   "e": "见 02_单元2 PPT 第 109-119 页。",
   "o": []
  },
  {
   "id": 9,
   "ch": "jf1",
   "t": "short",
   "q": "continue 和 break 有什么区别？",
   "a": "continue 结束本次循环，进入下一次循环；break 结束整个循环（在 switch 中用于结束 case）。",
   "e": "见 02_单元2 PPT 第 123-126 页。",
   "o": []
  },
  {
   "id": 10,
   "ch": "jf1",
   "t": "short",
   "q": "数组的初始化方式、默认值和访问规则是什么？",
   "a": "静态初始化：int[] arr = {1,2,3}; 或 new int[]{1,2,3}; 动态初始化：new int[5];。默认值：整数 0，浮点 0.0，char 为 \\u0000，boolean 为 false，引用为 null。长度用 arr.length，合法索引 0 到 length-1；越界抛 ArrayIndexOutOfBoundsException，null 数组访问抛 NullPointerException。",
   "e": "见 02_单元2 PPT 第 133-156 页。",
   "o": []
  },
  {
   "id": 11,
   "ch": "jf2",
   "t": "short",
   "q": "面向对象的三大特征是什么？",
   "a": "封装、继承、多态。",
   "e": "见 03_单元3 PPT 第 2、9 页。",
   "o": []
  },
  {
   "id": 12,
   "ch": "jf2",
   "t": "short",
   "q": "类和对象是什么关系？",
   "a": "类是对象的模板，描述一类事物的共同属性和行为；对象是类的实例，是现实中的具体个体。一个类可以创建多个对象。",
   "e": "见 03_单元3 PPT 第 10-14 页。",
   "o": []
  },
  {
   "id": 13,
   "ch": "jf2",
   "t": "short",
   "q": "private、默认、protected、public 的访问范围分别是什么？",
   "a": "private：仅当前类；默认（不写修饰符）：当前类和同一包；protected：同一包及不同包的子类；public：任意位置。",
   "e": "见 03_单元3 PPT 第 17-20 页。",
   "o": []
  },
  {
   "id": 14,
   "ch": "jf2",
   "t": "short",
   "q": "封装的概念和实现方式是什么？",
   "a": "封装是把属性和行为包装在一起，并隐藏内部实现细节。做法：属性用 private 修饰，提供 public 的 get/set 方法访问，在方法中校验数据。",
   "e": "见 03_单元3 PPT 第 41-46 页。",
   "o": []
  },
  {
   "id": 15,
   "ch": "jf2",
   "t": "short",
   "q": "构造方法有哪些特点？",
   "a": "方法名必须与类名相同；不能声明返回值类型；创建对象时自动调用；可以重载。定义有参构造方法后，系统不再自动提供默认无参构造方法。",
   "e": "见 03_单元3 PPT 第 57-66 页。",
   "o": []
  },
  {
   "id": 16,
   "ch": "jf2",
   "t": "short",
   "q": "this 关键字有哪些用法和限制？",
   "a": "this.属性 用于区分成员变量和局部变量；this.方法() 调用本类方法；this(参数) 调用本类其他构造方法。this(参数) 只能在构造方法中使用，必须是第一条语句，且只能出现一次。",
   "e": "见 03_单元3 PPT 第 67-79 页。",
   "o": []
  },
  {
   "id": 17,
   "ch": "jf2",
   "t": "short",
   "q": "static 修饰属性、方法和局部变量时有什么规则？",
   "a": "static 属性是类共享的静态变量，可用 类名.属性名 访问；static 方法是静态方法，可用 类名.方法名 或对象调用；静态方法只能直接访问静态成员；static 不能修饰局部变量。",
   "e": "见 03_单元3 PPT 第 90-105 页。",
   "o": []
  },
  {
   "id": 18,
   "ch": "jf2",
   "t": "short",
   "q": "静态代码块什么时候执行？执行几次？",
   "a": "用 static {} 定义；在类加载时执行，因为类只加载一次，所以静态代码块只执行一次。",
   "e": "见 03_单元3 PPT 第 106-109 页。",
   "o": []
  },
  {
   "id": 19,
   "ch": "jf3",
   "t": "short",
   "q": "继承的语法和特点是什么？",
   "a": "子类使用 extends 继承父类，例如 class B extends A {}。子类继承父类的属性和方法。Java 类支持单继承，一个父类可以有多个子类，也支持多层继承；所有类都直接或间接继承 Object。",
   "e": "见 04_单元4 PPT 第 10-22、58-62 页。",
   "o": []
  },
  {
   "id": 20,
   "ch": "jf3",
   "t": "short",
   "q": "方法重写（Override）有哪些规则？",
   "a": "子类方法与父类被重写方法的方法名、参数列表、返回值类型一致；子类方法的访问权限不能比父类更严格。",
   "e": "见 04_单元4 PPT 第 23-26 页。",
   "o": []
  },
  {
   "id": 21,
   "ch": "jf3",
   "t": "short",
   "q": "super 关键字有哪些用法？",
   "a": "super.属性 或 super.方法() 访问父类非私有成员；super(参数) 在子类构造方法中调用父类构造方法。",
   "e": "见 04_单元4 PPT 第 27-37 页。",
   "o": []
  },
  {
   "id": 22,
   "ch": "jf3",
   "t": "short",
   "q": "什么是多态？",
   "a": "多态指不同类的对象调用同一个方法时表现出不同行为。典型写法：父类引用指向子类对象，例如 Animal a = new Dog();，调用被重写的方法时执行子类实现。",
   "e": "见 04_单元4 PPT 第 73-78 页。",
   "o": []
  },
  {
   "id": 23,
   "ch": "jf3",
   "t": "short",
   "q": "对象的向上转型、向下转型及 Object 类常用方法是什么？",
   "a": "向上转型：子类对象赋给父类引用，自动完成，父类引用不能直接调用子类特有方法。向下转型：父类引用转回子类引用，必须强制转换，可先用 instanceof 判断，类型不匹配会抛 ClassCastException。Object 常用方法：equals()、hashCode()、toString()。",
   "e": "见 04_单元4 PPT 第 58-62、73-78、109-111 页。",
   "o": []
  },
  {
   "id": 24,
   "ch": "jf3",
   "t": "short",
   "q": "抽象方法和抽象类的规则是什么？",
   "a": "抽象方法用 abstract 修饰，没有方法体；包含抽象方法的类必须是抽象类；抽象类不能直接 new；非抽象子类必须实现父类全部抽象方法。",
   "e": "见 04_单元4 PPT 第 44-50 页。",
   "o": []
  },
  {
   "id": 25,
   "ch": "jf3",
   "t": "short",
   "q": "接口是什么？有哪些特点？",
   "a": "接口用 interface 定义，用于描述一组行为规范，不能被直接实例化。接口中的抽象方法默认访问权限是 public；JDK 8 起还可以定义有方法体的 default 方法和 static 方法。",
   "e": "见 04_单元4 PPT 第 4、66-72 页。",
   "o": []
  },
  {
   "id": 26,
   "ch": "jf3",
   "t": "short",
   "q": "类如何实现接口？接口之间的继承有什么规则？",
   "a": "类用 implements 实现接口，必须实现全部抽象方法。一个类可以同时实现多个接口，多个接口用逗号分隔；一个接口可以同时继承多个父接口。",
   "e": "见 04_单元4 PPT 第 67-71 页。",
   "o": []
  },
  {
   "id": 27,
   "ch": "jf4",
   "t": "short",
   "q": "异常体系的顶层父类是什么？Error 和 Exception 有什么区别？",
   "a": "顶层父类是 Throwable，直接子类是 Error 和 Exception。Error 表示系统内部错误或资源耗尽等严重错误，程序通常无法处理；Exception 表示程序可以处理的异常。",
   "e": "见 05_单元5 PPT 第 11-12 页。",
   "o": []
  },
  {
   "id": 28,
   "ch": "jf4",
   "t": "short",
   "q": "编译时异常和运行时异常有什么区别？",
   "a": "编译时异常（Checked）是 Exception 中除 RuntimeException 及其子类以外的异常，编译器强制要求用 try...catch 处理或用 throws 声明抛出。运行时异常（Unchecked）是 RuntimeException 及其子类，编译器不强制捕获。",
   "e": "见 05_单元5 PPT 第 14-15 页。",
   "o": []
  },
  {
   "id": 29,
   "ch": "jf4",
   "t": "short",
   "q": "常见运行时异常有哪些？",
   "a": "ArithmeticException（算术异常）、IndexOutOfBoundsException（索引越界）、ClassCastException（类型转换异常）、NullPointerException（空指针异常）、NumberFormatException（数字格式化异常）。",
   "e": "见 05_单元5 PPT 第 16 页。",
   "o": []
  },
  {
   "id": 30,
   "ch": "jf4",
   "t": "short",
   "q": "try...catch...finally 的执行规则是什么？",
   "a": "try 必须存在；catch 可以有多个，捕获子类异常的 catch 必须写在捕获父类异常的 catch 前面；finally 中的代码无论是否发生异常都会执行。",
   "e": "见 05_单元5 PPT 第 18-23 页。",
   "o": []
  },
  {
   "id": 31,
   "ch": "jf4",
   "t": "short",
   "q": "String 有什么特点？比较字符串内容应使用什么方法？",
   "a": "String 对象创建后，内容和长度不可变；重新赋值是改变引用指向。比较字符串内容使用 equals()，不要用 == 比较内容。",
   "e": "见 06_单元6 PPT 第 9-20、31-35 页。",
   "o": []
  },
  {
   "id": 32,
   "ch": "jf4",
   "t": "short",
   "q": "String 的常用方法有哪些？",
   "a": "length()、charAt()、indexOf()、lastIndexOf()、equals()、equalsIgnoreCase()、startsWith()、endsWith()、contains()、toUpperCase()、toLowerCase()、substring()、split()、replace()、trim()。substring(begin, end) 包含 begin，不包含 end。",
   "e": "见 06_单元6 PPT 第 19-40 页。",
   "o": []
  },
  {
   "id": 33,
   "ch": "jf4",
   "t": "short",
   "q": "Math 和 Random 类的用法是什么？",
   "a": "Math 是工具类，不能 new Math()，通过 Math.方法名() 调用：abs、sqrt、pow、ceil、floor、round、max、min、random。Random：new Random() 或用种子构造；nextInt(n) 返回 [0,n) 的整数，nextDouble() 返回 [0.0,1.0) 的小数；相同种子会得到相同序列。",
   "e": "见 06_单元6 PPT 第 74-88 页。",
   "o": []
  },
  {
   "id": 34,
   "ch": "jf4",
   "t": "short",
   "q": "List 接口有什么特点？常见实现类和常用方法有哪些？",
   "a": "List 继承 Collection，元素有序、可重复、可按索引访问；常见实现类 ArrayList、LinkedList。常用方法：add、add(index, e)、get、set、remove、size、indexOf、contains、clear。ArrayList 底层类似可变长数组。",
   "e": "见 07_单元7 PPT 第 11-24 页。",
   "o": []
  },
  {
   "id": 35,
   "ch": "jf5",
   "t": "short",
   "q": "编程题模板：定义类、属性、构造方法和普通方法，并创建对象。",
   "a": "class Student {\n    private String name;\n    private int age;\n    public Student() {}\n    public Student(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n    public void show() {\n        System.out.println(name + \"，\" + age);\n    }\n}\npublic class TestStudent {\n    public static void main(String[] args) {\n        Student s = new Student(\"张三\", 18);\n        s.show();\n    }\n}",
   "e": "考点：构造方法名与类名相同、无返回值类型；this 区分成员变量和参数；new 创建对象。",
   "o": []
  },
  {
   "id": 36,
   "ch": "jf5",
   "t": "short",
   "q": "编程题模板：定义教师类（属性、构造方法、普通方法）并创建对象。",
   "a": "class Teacher {\n    private String name;\n    private int age;\n    public Teacher() {}\n    public Teacher(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n    public void teach() {\n        System.out.println(name + \"老师正在上课\");\n    }\n    public String getName() { return name; }\n    public void setName(String name) { this.name = name; }\n    public int getAge() { return age; }\n    public void setAge(int age) { this.age = age; }\n}\nclass TestTeacher {\n    public static void main(String[] args) {\n        Teacher t = new Teacher(\"覃老师\", 35);\n        System.out.println(t.getName() + \"，\" + t.getAge() + \"岁\");\n        t.teach();\n    }\n}",
   "e": "按题目要求保留属性、构造方法、get/set 和普通方法，再用 new 创建对象调用。",
   "o": []
  },
  {
   "id": 37,
   "ch": "jf5",
   "t": "short",
   "q": "编程题模板：判断奇数和偶数。",
   "a": "int num = 19;\nif (num % 2 == 0) {\n    System.out.println(num + \" 是偶数\");\n} else {\n    System.out.println(num + \" 是奇数\");\n}",
   "e": "能被 2 整除（num % 2 == 0）是偶数，否则是奇数。",
   "o": []
  },
  {
   "id": 38,
   "ch": "jf5",
   "t": "short",
   "q": "编程题模板：访问数组、遍历数组。",
   "a": "int[] arr = {1, 2, 3, 4, 5};\nfor (int i = 0; i < arr.length; i++) {\n    System.out.println(arr[i]);\n}\nfor (int value : arr) {\n    System.out.println(value);\n}",
   "e": "索引从 0 开始，i < arr.length 防止越界。",
   "o": []
  },
  {
   "id": 39,
   "ch": "jf5",
   "t": "short",
   "q": "编程题模板：统计 1-n 之间的偶数和、奇数和、质数和。",
   "a": "public static boolean isPrime(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n// 主循环\nint even = 0, odd = 0, prime = 0;\nfor (int i = 1; i <= n; i++) {\n    if (i % 2 == 0) even += i;\n    else odd += i;\n    if (isPrime(i)) prime += i;\n}",
   "e": "1 不是质数；判断质数只需试除到 i * i <= n。",
   "o": []
  },
  {
   "id": 40,
   "ch": "jf5",
   "t": "short",
   "q": "编程题模板：用 if...else if...else 判断成绩等级。",
   "a": "int grade = 75;\nif (grade > 80) {\n    System.out.println(\"优\");\n} else if (grade > 70) {\n    System.out.println(\"良\");\n} else if (grade > 60) {\n    System.out.println(\"中\");\n} else {\n    System.out.println(\"差\");\n}",
   "e": "按 PPT 原例使用 >：80 进入“良”，70 进入“中”，60 进入“差”。",
   "o": []
  },
  {
   "id": 41,
   "ch": "jf5",
   "t": "short",
   "q": "编程题模板：switch 条件语句。",
   "a": "int week = 5;\nswitch (week) {\n    case 1:\n        System.out.println(\"星期一\");\n        break;\n    case 2:\n        System.out.println(\"星期二\");\n        break;\n    default:\n        System.out.println(\"输入不正确\");\n        break;\n}",
   "e": "每个 case 后写 break 防止穿透；default 处理其他值。",
   "o": []
  }
 ]
};
