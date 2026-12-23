window.EXAM_BANKS = window.EXAM_BANKS || {};
window.EXAM_BANKS.dc = {
 "id": "dc",
 "name": "数据采集与预处理",
 "short": "数据采集",
 "tagline": "Linux、爬虫、Kafka、Flume 与 pandas",
 "chapters": [
  {
   "id": "dc1",
   "name": "第 1 章 绪论"
  },
  {
   "id": "dc2",
   "name": "第 2 章 Linux 与 HDFS 基础"
  },
  {
   "id": "dc3",
   "name": "第 3 章 网络数据采集"
  },
  {
   "id": "dc4",
   "name": "第 4–5 章 Kafka 与 Flume"
  },
  {
   "id": "dc5",
   "name": "第 8 章 pandas 数据清洗与分组统计"
  }
 ],
 "questions": [
  {
   "ch": "dc1",
   "t": "s",
   "q": "下列数据中，属于结构化数据的是（　）",
   "o": [
    "关系型数据库中的学生成绩表",
    "一段监控视频",
    "一张风景照片",
    "一篇纯文本小说"
   ],
   "a": [
    0
   ],
   "e": "结构化数据具有固定的行列二维表结构，如数据库表、标准 Excel 表格。",
   "k": "",
   "id": 1
  },
  {
   "ch": "dc1",
   "t": "s",
   "q": "下列数据中，属于半结构化数据的是（　）",
   "o": [
    "监控视频文件",
    "JSON 文件和 HTML 网页",
    "音频 MP3 文件",
    "图片 JPG 文件"
   ],
   "a": [
    1
   ],
   "e": "JSON、XML、HTML 具有标签或键值对结构，但不具备严格的固定表结构，属于半结构化数据。",
   "k": "",
   "id": 2
  },
  {
   "ch": "dc1",
   "t": "s",
   "q": "下列数据中，属于非结构化数据的是（　）",
   "o": [
    "银行交易流水表",
    "标准 CSV 学生名单",
    "监控摄像头录制的视频文件",
    "JSON 格式的配置文件"
   ],
   "a": [
    2
   ],
   "e": "图片、音频、视频、纯文本文档没有固定数据结构，属于非结构化数据。",
   "k": "",
   "id": 3
  },
  {
   "ch": "dc1",
   "t": "s",
   "q": "在大数据处理流程中，数据预处理（数据清洗）的主要任务不包括（　）",
   "o": [
    "处理缺失值与重复记录",
    "识别并处理不符合业务逻辑的异常值",
    "统一字段类型与文本格式",
    "替代操作系统管理服务器硬件驱动"
   ],
   "a": [
    3
   ],
   "e": "数据预处理聚焦于提升数据质量（缺失、重复、异常、格式与类型清洗），不负责硬件驱动管理。",
   "k": "",
   "id": 4
  },
  {
   "ch": "dc1",
   "t": "s",
   "q": "下列关于数据采集、传输与预处理工具选型的说法，错误的是（　）",
   "o": [
    "采集公开网页中的资讯内容可使用 Python 网络爬虫",
    "实时采集服务器本地不断增长的日志文件可使用 Flume",
    "在采集端与处理端之间做缓冲解耦可使用 Kafka",
    "对表格中的缺失值、重复值做清洗只能手写 C 语言程序，不能用 pandas"
   ],
   "a": [
    3
   ],
   "e": "pandas 是 Python 中最常用的表格数据清洗与预处理工具。",
   "k": "",
   "id": 5
  },
  {
   "ch": "dc1",
   "t": "short",
   "q": "数据采集与预处理工具选型对比\n问题：简述在真实大数据项目中，网络爬虫、Flume、Kafka、pandas 各自适合解决什么问题？",
   "o": [],
   "a": "• 网络爬虫：抓取外部公开网站上的网页数据；\n• Flume：实时采集自己服务器上不断新增的访问日志、业务日志；\n• Kafka：在数据采集端与下游处理系统之间提供缓冲、解耦与多方分发；\n• pandas：对采集下来的表格型脏数据进行去重、缺失/异常值处理、格式统一与分组统计。",
   "e": "按“数据来源 + 所处环节”区分工具：爬虫负责外部网页数据采集；Flume 负责服务器本地实时日志采集；Kafka 负责采集端与处理端之间的缓冲、解耦与分发；pandas 负责落地后的表格数据清洗、去重、缺失/异常处理和分组统计。实际项目常串联使用，而非互相替代。",
   "k": "",
   "id": 6
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Linux 系统中，所有目录和文件构成树形结构，其最顶层的根目录表示为（　）",
   "o": [
    "\\",
    "C:",
    "/",
    "~"
   ],
   "a": [
    2
   ],
   "e": "Linux 根目录为 /，~ 表示当前用户的家目录。",
   "k": "",
   "id": 7
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Linux 常见目录中，通常用来存放系统配置文件的是（　）",
   "o": [
    "/home",
    "/etc",
    "/tmp",
    "/var"
   ],
   "a": [
    1
   ],
   "e": "/etc 存放系统配置文件，/home 存放普通用户主目录，/tmp 存放临时文件。",
   "k": "",
   "id": 8
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Linux 目录结构中，通常用于存放普通用户个人主目录的目录是（　）",
   "o": [
    "/etc",
    "/bin",
    "/home",
    "/dev"
   ],
   "a": [
    2
   ],
   "e": "普通用户（如 ubuntu）的个人文件夹默认位于 /home/用户名 下，超级管理员在 /root。",
   "k": "",
   "id": 9
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Linux 终端中，查看当前所在工作目录绝对路径的命令是（　）",
   "o": [
    "pwd",
    "cd",
    "ls",
    "cat"
   ],
   "a": [
    0
   ],
   "e": "pwd（print working directory）输出当前目录的完整路径。",
   "k": "",
   "id": 10
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Linux 中，若当前位于 /root/data/code 目录，执行 cd .. 后所在目录变为（　）",
   "o": [
    "/root/data/code",
    "/root/data",
    "/",
    "/home"
   ],
   "a": [
    1
   ],
   "e": ".. 表示上一级父目录，. 表示当前目录。",
   "k": "",
   "id": 11
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Linux 中，要将文件 old.csv 重命名为 new.csv（或移动到其他目录），应使用的命令是（　）",
   "o": [
    "cp old.csv new.csv",
    "touch old.csv new.csv",
    "mv old.csv new.csv",
    "mkdir old.csv new.csv"
   ],
   "a": [
    2
   ],
   "e": "mv 用于移动文件或重命名；cp 是复制，touch 是新建空文件，mkdir 是建目录。",
   "k": "",
   "id": 12
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Linux 中，要一次性查看一个小型文本文件的全部内容，最常用的命令是（　）",
   "o": [
    "mkdir",
    "cat",
    "cd",
    "touch"
   ],
   "a": [
    1
   ],
   "e": "cat 适合直接打印小文件全部内容；大文件可用 more 分页查看。",
   "k": "",
   "id": 13
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Linux 中，要查看日志文件的最后若干行（或加 -f/-F 持续监视文件末尾新增内容），最常用的命令是（　）",
   "o": [
    "mkdir",
    "rm",
    "cd",
    "tail"
   ],
   "a": [
    3
   ],
   "e": "tail 默认显示文件末尾 10 行，tail -F 可持续追踪新增日志行。",
   "k": "",
   "id": 14
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Linux 中，使用 ls -l 命令查看目录内容时，无法直接看到以下哪项信息（　）",
   "o": [
    "文件权限（r/w/x）",
    "文件大小和修改时间",
    "文件所属用户",
    "文件内部的全部正文内容"
   ],
   "a": [
    3
   ],
   "e": "ls -l 显示元数据（权限、所有者、大小、修改时间），查看正文内容需用 cat/more/tail。",
   "k": "",
   "id": 15
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "执行 ls -l 后，某一行权限字段开头显示为 drwxr-xr-x，最前面的字母 d 表示（　）",
   "o": [
    "该项是一个普通文本文件",
    "该项是一个目录（文件夹）",
    "该文件已被删除",
    "该文件不可读取"
   ],
   "a": [
    1
   ],
   "e": "ls -l 首位字符 d 表示目录（directory），- 表示普通文件。",
   "k": "",
   "id": 16
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Linux 中，若要删除一个非空目录 test_dir 及其内部所有文件，常用的命令是（　）",
   "o": [
    "touch test_dir",
    "rm -r test_dir（或 rm -rf test_dir）",
    "cat test_dir",
    "pwd test_dir"
   ],
   "a": [
    1
   ],
   "e": "删除目录需加 -r（递归），-f 为强制不提示。",
   "k": "",
   "id": 17
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 vim 编辑器的编辑（插入）模式下，要保存所做修改并退出，正确的操作是（　）",
   "o": [
    "按 Esc 键回到命令模式，再输入 :wq 并回车",
    "直接输入 :wq 并回车",
    "按 Esc 键后输入 :q! 并回车",
    "按 i 键后输入 :q 并回车"
   ],
   "a": [
    0
   ],
   "e": "在编辑模式直接敲 :wq 会当成正文文字输入，必须先按 Esc 切回命令模式再输入 :wq；:q! 是不保存强制退出。",
   "k": "",
   "id": 18
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Ubuntu / Kylin 系统中，使用系统包管理器安装软件（如 python3-pip）时，常用的命令是（　）",
   "o": [
    "sudo apt install python3-pip",
    "cd install python3-pip",
    "hdfs install python3-pip",
    "mkdir python3-pip"
   ],
   "a": [
    0
   ],
   "e": "Ubuntu/Kylin 基于 Debian，使用 apt 管理软件包，安装系统包需管理员权限 sudo。",
   "k": "",
   "id": 19
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "在 Python 环境中，使用 pip 安装第三方库（如 pandas）并临时指定国内镜像源加速下载时，使用的参数是（　）",
   "o": [
    "-u",
    "-i",
    "-f",
    "-r"
   ],
   "a": [
    1
   ],
   "e": "pip install -i https://pypi.tuna.tsinghua.edu.cn/simple 包名。",
   "k": "",
   "id": 20
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "要将 Linux 本地当前目录下的 notice.csv 上传到 HDFS 的 /data 目录，正确的命令是（　）",
   "o": [
    "hdfs dfs -get notice.csv /data",
    "hdfs dfs -ls notice.csv /data",
    "hdfs dfs -put notice.csv /data",
    "hdfs dfs -rm notice.csv /data"
   ],
   "a": [
    2
   ],
   "e": "-put 表示从本地上传到 HDFS，-get 表示从 HDFS 下载到本地。",
   "k": "",
   "id": 21
  },
  {
   "ch": "dc2",
   "t": "s",
   "q": "要在 HDFS 上查看根目录 `/` 下的文件与子目录，正确的命令是（　）",
   "o": [
    "hdfs dfs -ls /",
    "hdfs dfs -mkdir /",
    "hdfs dfs -put /",
    "hdfs dfs -touch /"
   ],
   "a": [
    0
   ],
   "e": "hdfs dfs -ls 路径 用于列出 HDFS 指定路径下的文件和目录。",
   "k": "",
   "id": 22
  },
  {
   "ch": "dc2",
   "t": "j",
   "q": "（　）在 Linux 中，rm -rf 删除的文件会先放入回收站，随时可以恢复。",
   "o": [],
   "a": false,
   "e": "rm -rf 直接永久删除文件或目录，不会进入回收站。",
   "k": "",
   "id": 23
  },
  {
   "ch": "dc2",
   "t": "j",
   "q": "（　）Linux 采用树形目录结构，所有目录和文件都挂载在根目录 / 之下。",
   "o": [],
   "a": true,
   "e": "Linux 采用单根树形目录结构，所有目录和文件都从根目录 / 开始挂载。",
   "k": "",
   "id": 24
  },
  {
   "ch": "dc2",
   "t": "j",
   "q": "（　）在 Linux 中，cp 用于复制文件或目录，touch 可用于创建空文件。",
   "o": [],
   "a": true,
   "e": "cp 用于复制文件或目录；touch 在文件不存在时创建空文件，常用于新建空文件或更新时间戳。",
   "k": "",
   "id": 25
  },
  {
   "ch": "dc2",
   "t": "j",
   "q": "（　）使用 pip install 安装 Python 库时，切换国内镜像源（如清华源）可以显著提升下载速度。",
   "o": [],
   "a": true,
   "e": "国内镜像源（如清华 TUNA）可减少跨网下载延迟，pip 安装第三方库时通常能明显提速。",
   "k": "",
   "id": 26
  },
  {
   "ch": "dc2",
   "t": "j",
   "q": "（　）在 vim 编辑器的编辑（插入）模式下，无需按 Esc 键，直接输入 :q! 并回车即可立刻退出编辑器。",
   "o": [],
   "a": false,
   "e": "必须先按 Esc 退回命令模式，再输入 :q! 回车。",
   "k": "",
   "id": 27
  },
  {
   "ch": "dc2",
   "t": "j",
   "q": "（　）在 Linux 中，cd ~ 或单独输入 cd 可以快速回到当前用户的家目录。",
   "o": [],
   "a": true,
   "e": "cd ~ 或单独输入 cd 都会回到当前用户的家目录（普通用户为 /home/用户名，root 为 /root）。",
   "k": "",
   "id": 28
  },
  {
   "ch": "dc2",
   "t": "j",
   "q": "（　）在 Hadoop 中，hdfs dfs -get 命令用于把 Linux 本地文件上传到 HDFS。",
   "o": [],
   "a": false,
   "e": "-put 是上传到 HDFS，-get 是从 HDFS 下载到本地。",
   "k": "",
   "id": 29
  },
  {
   "ch": "dc2",
   "t": "j",
   "q": "（　）在 Linux 中，root 用户拥有最高管理权限，普通用户执行系统安装等操作常需借助 sudo。",
   "o": [],
   "a": true,
   "e": "root 是超级管理员，拥有最高权限；普通用户执行系统安装等操作通常需用 sudo 临时提权。",
   "k": "",
   "id": 30
  },
  {
   "ch": "dc2",
   "t": "f",
   "q": "在 Linux 中，创建新目录的命令是 ____________。",
   "o": [],
   "a": "mkdir",
   "e": "mkdir（make directory）用于创建新目录。",
   "k": "",
   "id": 31
  },
  {
   "ch": "dc2",
   "t": "f",
   "q": "在 Linux 中，切换当前工作目录的命令是 ____________。",
   "o": [],
   "a": "cd",
   "e": "cd（change directory）用于切换当前工作目录。",
   "k": "",
   "id": 32
  },
  {
   "ch": "dc2",
   "t": "f",
   "q": "在 Linux 中，查看当前工作目录绝对路径的命令是 ____________。",
   "o": [],
   "a": "pwd",
   "e": "pwd（print working directory）用于输出当前工作目录的绝对路径。",
   "k": "",
   "id": 33
  },
  {
   "ch": "dc2",
   "t": "f",
   "q": "在 Linux 中，普通用户临时以管理员权限执行命令时，在命令前加关键字 ____________。",
   "o": [],
   "a": "sudo",
   "e": "sudo（superuser do）让普通用户临时以管理员/root 权限执行命令。",
   "k": "",
   "id": 34
  },
  {
   "ch": "dc2",
   "t": "f",
   "q": "在 vim 编辑器中，在命令模式下按字母键 ____________ 可进入编辑（插入）模式。",
   "o": [],
   "a": "i",
   "e": "vim 命令模式下按 i 进入插入（编辑）模式，按 Esc 返回命令模式。",
   "k": "",
   "id": 35
  },
  {
   "ch": "dc2",
   "t": "f",
   "q": "在 vim 编辑器中，放弃所有修改并强制退出的末行命令是 ____________。",
   "o": [],
   "a": ":q!",
   "e": "在末行命令模式下输入 :q! 表示放弃修改并强制退出 vim。",
   "k": "",
   "id": 36
  },
  {
   "ch": "dc2",
   "t": "f",
   "q": "在 Linux 中，用于移动文件或给文件重命名的命令是 ____________。",
   "o": [],
   "a": "mv",
   "e": "mv（move）用于移动文件或目录，也可用于给文件重命名。",
   "k": "",
   "id": 37
  },
  {
   "ch": "dc2",
   "t": "f",
   "q": "在 Hadoop 中，把本地文件上传到 HDFS 目录使用的命令是 hdfs dfs ____________ 本地文件 HDFS目录。",
   "o": [],
   "a": "-put",
   "e": "-put：hdfs dfs -put 本地文件 HDFS目录 表示把本地文件上传到 HDFS；-get 则相反。",
   "k": "",
   "id": 38
  },
  {
   "ch": "dc2",
   "t": "short",
   "q": "常用 Linux 与 HDFS 命令行应用\n问题：请写出完成下列操作对应的 Linux 或 HDFS 命令：\n1. 查看当前所在目录的完整路径；\n2. 在当前目录下创建 lab 文件夹；\n3. 查看 /root/access.log 文件的最后 5 行；\n4. 将本地 result.csv 上传到 HDFS 的 /output 目录。",
   "o": [],
   "a": "1. pwd\n2. mkdir lab\n3. tail -5 /root/access.log（或 tail -n 5 /root/access.log）\n4. hdfs dfs -put result.csv /output",
   "e": "查看路径用 pwd；创建目录用 mkdir lab；查看文件末尾 5 行用 tail -n 5（或 tail -5）；上传本地文件到 HDFS 用 hdfs dfs -put。注意 HDFS 命令要带 hdfs dfs 前缀，上传用 -put。",
   "k": "",
   "id": 39
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "HTTP 协议中，客户端向服务器请求获取网页资源时最常用的请求方法是（　）",
   "o": [
    "GET",
    "DELETE",
    "HEAD",
    "OPTIONS"
   ],
   "a": [
    0
   ],
   "e": "浏览器打开网页和爬虫抓取页面最常用 GET 请求；提交表单数据常用 POST。",
   "k": "",
   "id": 40
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "HTTP 响应状态码中，表示请求成功的是（　）",
   "o": [
    "200",
    "403",
    "404",
    "500"
   ],
   "a": [
    0
   ],
   "e": "200 成功，403 拒绝访问，404 资源不存在，429 请求过快，500 服务器内部错误。",
   "k": "",
   "id": 41
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "爬虫访问网站时，服务器返回状态码 403 Forbidden，最常见的原因是（　）",
   "o": [
    "请求成功",
    "网页地址拼写错误导致页面不存在",
    "缺少合法请求头（如 User-Agent）或权限不足，被服务器拒绝访问",
    "本地磁盘已满"
   ],
   "a": [
    2
   ],
   "e": "403 表示服务器理解请求但拒绝执行，爬虫中常见于未设置 User-Agent。",
   "k": "",
   "id": 42
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "爬虫短时间内连续快速请求网站，服务器返回状态码 429，表示（　）",
   "o": [
    "页面永久跳转",
    "请求频率过高（访问过快），触发限流",
    "请求成功",
    "找不到网页"
   ],
   "a": [
    1
   ],
   "e": "429 Too Many Requests 表示单位时间内请求次数超过服务器限制，应使用 time.sleep() 降频。",
   "k": "",
   "id": 43
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "服务器返回 HTTP 状态码 404，表示（　）",
   "o": [
    "请求成功",
    "请求的网页资源不存在",
    "请求被限流",
    "客户端未登录"
   ],
   "a": [
    1
   ],
   "e": "404 Not Found 表示目标 URL 对应的资源不存在。",
   "k": "",
   "id": 44
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "服务器返回 HTTP 状态码 301 或 302，通常表示（　）",
   "o": [
    "服务器内部代码崩溃",
    "网页重定向（跳转到新的 URL）",
    "客户端请求语法错误",
    "网络连接超时"
   ],
   "a": [
    1
   ],
   "e": "3xx 系列状态码表示重定向，301 为永久重定向，302 为临时重定向。",
   "k": "",
   "id": 45
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "服务器返回 HTTP 状态码 500，通常表示（　）",
   "o": [
    "请求成功",
    "页面找不到",
    "服务器内部错误",
    "请求频率过快"
   ],
   "a": [
    2
   ],
   "e": "5xx 系列状态码表示服务器端发生错误。",
   "k": "",
   "id": 46
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "在浏览器按 F12 打开开发者工具后，若要查看网页的 HTML 标签结构，应切换到哪个面板（　）",
   "o": [
    "元素（Elements）",
    "控制台（Console）",
    "源代码（Sources）",
    "应用（Application）"
   ],
   "a": [
    0
   ],
   "e": "“元素（Elements）”查看 DOM/HTML 结构，“网络（Network）”查看 HTTP 请求、响应状态码与请求头。",
   "k": "",
   "id": 47
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "在浏览器开发者工具中，若要查看某次网页请求的 状态码、请求头（User-Agent）和响应头，应打开哪个面板（　）",
   "o": [
    "元素（Elements）",
    "网络（Network）",
    "内存（Memory）",
    "性能（Performance）"
   ],
   "a": [
    1
   ],
   "e": "“网络（Network）”面板记录所有 HTTP 请求与标头（Headers）。",
   "k": "",
   "id": 48
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "某网站 robots.txt 内容如下：\n    User-agent: *\n    Disallow: /private/\n    Crawl-delay: 1\n下列说法正确的是（　）",
   "o": [
    "禁止所有爬虫访问网站首页",
    "只允许爬虫访问 /private/",
    "禁止爬虫访问 /private/ 目录，建议每次抓取间隔 1 秒",
    "robots.txt 是强制防火墙，程序无法绕过"
   ],
   "a": [
    2
   ],
   "e": "User-agent: * 针对所有爬虫，Disallow 指定禁止路径，Crawl-delay 为建议延迟；robots.txt 是君子协定。",
   "k": "",
   "id": 49
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "使用 requests.get() 请求网站时，为了防止网络无响应导致程序一直卡死，应当设置的参数是（　）",
   "o": [
    "timeout",
    "encoding",
    "indent",
    "index"
   ],
   "a": [
    0
   ],
   "e": "timeout=5 表示超过 5 秒未响应则抛出超时异常。",
   "k": "",
   "id": 50
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "使用 requests.get(url) 获取中文网页后，response.text 显示乱码，最常见的解决方法是（　）",
   "o": [
    "改用 POST 请求",
    "手动设置 response.encoding = \"utf-8\"（或 response.apparent_encoding）",
    "把 timeout 调大",
    "重新安装 Python"
   ],
   "a": [
    1
   ],
   "e": "响应头未指定 charset 时 requests 默认按 ISO-8859-1 解码中文，需显式设置正确编码。",
   "k": "",
   "id": 51
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "使用 requests.get() 下载一张网页图片并准备保存为 .jpg 文件时，应获取响应对象的哪个属性（　）",
   "o": [
    "response.text",
    "response.status_code",
    "response.encoding",
    "response.content"
   ],
   "a": [
    3
   ],
   "e": "response.text 返回解码后的字符串，response.content 返回原始二进制字节（适合图片、音频、文件）。",
   "k": "",
   "id": 52
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "在编写爬虫处理网络超时或连接异常时，为了让程序在个别页面出错时不直接崩溃中断，应使用 Python 的哪种结构（　）",
   "o": [
    "try ... except",
    "def ... return",
    "import ... as",
    "with ... open"
   ],
   "a": [
    0
   ],
   "e": "try ... except requests.RequestException: 可捕获超时和连接异常，保证多页采集稳健运行。",
   "k": "",
   "id": 53
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "在 Python 爬虫项目中，如果自己新建的脚本文件命名与第三方库重名（如命名为 requests.py），运行时通常会导致（　）",
   "o": [
    "运行速度变快",
    "优先导入自身文件，导致 AttributeError（找不到 requests.get 等）",
    "自动覆盖系统库",
    "没有任何影响"
   ],
   "a": [
    1
   ],
   "e": "Python 优先从当前目录查找模块，因此脚本切忌命名为 requests.py、time.py、csv.py、json.py 等。",
   "k": "",
   "id": 54
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "创建 BeautifulSoup 对象时，若使用 Python 自带的内置 HTML 解析器，第二个参数应写为（　）",
   "o": [
    "\"html.parser\"",
    "\"csv.parser\"",
    "\"json.parser\"",
    "\"text.parser\""
   ],
   "a": [
    0
   ],
   "e": "html.parser 是 Python 标准库内置解析器，无需额外安装第三方依赖。",
   "k": "",
   "id": 55
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "关于 BeautifulSoup 中的 find() 和 find_all()，下列说法正确的是（　）",
   "o": [
    "两者都返回列表",
    "find() 返回第一个匹配标签对象，find_all() 返回所有匹配标签组成的列表",
    "find() 只能找 <a> 标签，find_all() 只能找 <div> 标签",
    "找不到匹配元素时，find_all() 返回 None"
   ],
   "a": [
    1
   ],
   "e": "找不到时 find() 返回 None，find_all() 返回空列表 []。",
   "k": "",
   "id": 56
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "当 soup.find(\"h2\", class_=\"not-exist\") 在网页中找不到匹配标签时，它的返回值是（　）",
   "o": [
    "空字符串 \"\"",
    "空列表 []",
    "None",
    "数字 0"
   ],
   "a": [
    2
   ],
   "e": "find() 找不到返回 None；若直接对 None 访问 .text 会报 AttributeError，应先判空。",
   "k": "",
   "id": 57
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "在 BeautifulSoup 中，按 HTML 的 class 属性查找所有 <span class=\"date\"> 标签，正确写法是（　）",
   "o": [
    "soup.find_all(\"span\", class=\"date\")",
    "soup.find_all(\"span\", id=\"date\")",
    "soup.find_all(\"span\", class_=\"date\")",
    "soup.find(\"date\", tag=\"span\")"
   ],
   "a": [
    2
   ],
   "e": "class 是 Python 关键字，因此在 BeautifulSoup 参数中必须写作 class_。",
   "k": "",
   "id": 58
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "在 BeautifulSoup 中，已知 a = soup.find(\"a\") 对应 <a href=\"/info/1.html\">详情</a>，要提取 href 属性值，正确的是（　）",
   "o": [
    "a.text",
    "a.find(\"href\")",
    "a.string",
    "a.get(\"href\")"
   ],
   "a": [
    3
   ],
   "e": "提取属性值可用 a.get(\"href\") 或 a[\"href\"]；.text 提取标签内文本。",
   "k": "",
   "id": 59
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "用 Python 将采集到的中文数据保存为 CSV 文件，为防止 Windows 下 Excel 直接双击打开出现乱码，编码通常设为（　）",
   "o": [
    "encoding=\"utf-8-sig\"",
    "encoding=\"ascii\"",
    "encoding=\"iso-8859-1\"",
    "encoding=\"latin1\""
   ],
   "a": [
    0
   ],
   "e": "utf-8-sig 会在文件开头写入 BOM 标记，Excel 即可正确识别为 UTF-8 中文。",
   "k": "",
   "id": 60
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "使用 Python 标准库 csv.DictWriter 将字典列表写入 CSV 文件时，写入表头行应调用（　）",
   "o": [
    "writer.writerows()",
    "writer.writeheader()",
    "writer.readheader()",
    "writer.dump()"
   ],
   "a": [
    1
   ],
   "e": "writeheader() 写入字段名表头，writerows(rows) 批量写入所有数据行。",
   "k": "",
   "id": 61
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "使用 json.dump() 保存含中文的字典列表时，为直接输出可读中文而不是 \\uXXXX 转义符，需设置（　）",
   "o": [
    "index=False",
    "newline=\"\"",
    "ensure_ascii=False",
    "header=False"
   ],
   "a": [
    2
   ],
   "e": "json.dump() 默认 ensure_ascii=True 会把非 ASCII 字符转义，设为 False 即可原样输出中文。",
   "k": "",
   "id": 62
  },
  {
   "ch": "dc3",
   "t": "s",
   "q": "多页采集网站公告时，如果置顶公告在每一页都重复出现，最合理的处理方式是（　）",
   "o": [
    "只采集第 1 页，放弃后续页面",
    "不做处理，保留重复行参与统计",
    "采集时按唯一链接去重，或在后续 pandas 清洗阶段调用 drop_duplicates() 去重",
    "修改浏览器字体"
   ],
   "a": [
    2
   ],
   "e": "翻页导致的置顶重复应按唯一标识（如链接或编号）去重。",
   "k": "",
   "id": 63
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）爬虫每次请求之间适当使用 time.sleep() 控制频率，既能减少目标服务器压力，也能避免触发限流。",
   "o": [],
   "a": true,
   "e": "time.sleep() 让相邻请求之间暂停指定秒数，可降低服务器压力并避免触发频率限制。",
   "k": "",
   "id": 64
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）HTTP 状态码 403 表示请求的网页在服务器上不存在。",
   "o": [],
   "a": false,
   "e": "403 表示禁止/拒绝访问，404 才是资源不存在。",
   "k": "",
   "id": 65
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）只要程序能够爬到网页，就可以随意采集并公开传播他人的个人隐私数据（如身份证号、手机号）。",
   "o": [],
   "a": false,
   "e": "采集必须遵守法律法规与数据安全要求，严禁非法获取和传播个人隐私。",
   "k": "",
   "id": 66
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）HTTP 状态码 200 表示客户端的网页请求已成功处理。",
   "o": [],
   "a": true,
   "e": "HTTP 200 表示请求成功，服务器已正常返回所请求的资源。",
   "k": "",
   "id": 67
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）在 BeautifulSoup 中，soup.find(\"div\", id=\"main\") 可以按 id 属性定位元素。",
   "o": [],
   "a": true,
   "e": "soup.find(\"div\", id=\"main\") 按标签名 div 与 id 属性值 main 定位元素，写法正确。",
   "k": "",
   "id": 68
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）使用 requests.get() 请求网页时，只要不设置 headers 请求头，任何网站都一定会返回错误并拒绝访问。",
   "o": [],
   "a": false,
   "e": "只有校验 User-Agent 的网站才会拒绝默认请求头，未设拦截规则的网站仍可返回 200。",
   "k": "",
   "id": 69
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）将爬虫数据保存为 CSV 或 JSON 是常见且轻量级的数据持久化方式。",
   "o": [],
   "a": true,
   "e": "CSV 适合保存结构化表格，JSON 适合保存层级化/半结构化数据，二者都是常见的轻量级持久化格式。",
   "k": "",
   "id": 70
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）在 BeautifulSoup 中，按 CSS 类名查找标签时应写为 soup.find_all(\"li\", class=\"item\")。",
   "o": [],
   "a": false,
   "e": "class 是 Python 保留字，必须写成 class_=\"item\"。",
   "k": "",
   "id": 71
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）robots.txt 协议属于行业道德规范，不具备技术强制拦截能力，但合规爬虫应当遵守。",
   "o": [],
   "a": true,
   "e": "robots.txt 属于行业道德规范，不具备技术强制拦截能力；合规爬虫仍应遵守其中的抓取规则。",
   "k": "",
   "id": 72
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）使用 requests.get() 请求网页后，response.text 和 response.content 返回的数据类型完全相同。",
   "o": [],
   "a": false,
   "e": "response.text 返回字符串（str），response.content 返回二进制字节（bytes）。",
   "k": "",
   "id": 73
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）在 BeautifulSoup 中，若网页不存在任何符合条件的标签，find_all() 会返回空列表 [] 而不会直接报错。",
   "o": [],
   "a": true,
   "e": "find_all() 查找不到匹配标签时返回空列表 []，不会抛出异常；find() 则返回 None。",
   "k": "",
   "id": 74
  },
  {
   "ch": "dc3",
   "t": "j",
   "q": "（　）将自己的爬虫脚本文件命名为 requests.py 放在当前目录，不会影响代码中 import requests 的正常运行。",
   "o": [],
   "a": false,
   "e": "会引发模块名冲突，Python 会导入当前目录下的 requests.py 而不是第三方 requests 库。",
   "k": "",
   "id": 75
  },
  {
   "ch": "dc3",
   "t": "f",
   "q": "网站根目录下用于告知爬虫允许或禁止抓取路径的规则文件名是 ____________。",
   "o": [],
   "a": "robots.txt",
   "e": "robots.txt 是放在网站根目录下、用于告知爬虫允许或禁止抓取路径的规则文件。",
   "k": "",
   "id": 76
  },
  {
   "ch": "dc3",
   "t": "f",
   "q": "在 requests.get() 中，用于设置等待响应最长时间（防卡死）的参数名是 ____________。",
   "o": [],
   "a": "timeout",
   "e": "requests.get() 的 timeout 参数设置等待响应的最长时间（秒），超时会抛出超时异常，避免程序卡死。",
   "k": "",
   "id": 77
  },
  {
   "ch": "dc3",
   "t": "f",
   "q": "爬虫中用于声明客户端身份、防止被网站默认拒绝的常见 HTTP 请求头字段是 ____________。",
   "o": [],
   "a": "User-Agent",
   "e": "User-Agent 是 HTTP 请求头字段，用于声明客户端（浏览器/爬虫）身份，减少被网站默认拒绝的概率。",
   "k": "",
   "id": 78
  },
  {
   "ch": "dc3",
   "t": "f",
   "q": "使用 requests 发送请求得到响应对象 r 后，查看 HTTP 状态码应访问属性 r.____________。",
   "o": [],
   "a": "status_code",
   "e": "response.status_code 保存 HTTP 响应状态码，如 200、403、404、429 等。",
   "k": "",
   "id": 79
  },
  {
   "ch": "dc3",
   "t": "f",
   "q": "使用 requests 获取中文网页出现乱码时，常通过设置 r.____________ = \"utf-8\" 来指定解码方式。",
   "o": [],
   "a": "encoding",
   "e": "response.encoding 指定响应文本的解码字符集，设为 \"utf-8\" 可解决中文乱码。",
   "k": "",
   "id": 80
  },
  {
   "ch": "dc3",
   "t": "f",
   "q": "在爬虫循环中，为避免访问过快被限流，常调用 time 模块的 time.____________(秒数) 函数暂停等待。",
   "o": [],
   "a": "sleep",
   "e": "time.sleep(秒数) 让程序暂停指定时间，常用于控制爬虫请求频率。",
   "k": "",
   "id": 81
  },
  {
   "ch": "dc3",
   "t": "f",
   "q": "在 BeautifulSoup 中，获取标签对象 tag 内部纯文本的属性是 tag.____________。",
   "o": [],
   "a": "text（或 get_text()）",
   "e": "tag.text（或 tag.get_text()）用于获取标签内部的纯文本内容。",
   "k": "",
   "id": 82
  },
  {
   "ch": "dc3",
   "t": "f",
   "q": "在 BeautifulSoup 中，查找页面中所有符合条件标签的方法名是 ____________。",
   "o": [],
   "a": "find_all",
   "e": "soup.find_all() 查找所有符合条件的标签，返回列表；找不到时返回空列表 []。",
   "k": "",
   "id": 83
  },
  {
   "ch": "dc3",
   "t": "f",
   "q": "将中文数据保存为 CSV 文件时，为避免 Windows Excel 直接打开乱码，常设置编码为 ____________。",
   "o": [],
   "a": "utf-8-sig",
   "e": "utf-8-sig 是带 BOM 的 UTF-8 编码，Windows Excel 直接打开 CSV 时能正确识别中文。",
   "k": "",
   "id": 84
  },
  {
   "ch": "dc3",
   "t": "f",
   "q": "使用 json.dump() 保存含中文的数据时，为直接输出可读中文而不是 \\uXXXX，需设置 ____________=False。",
   "o": [],
   "a": "ensure_ascii",
   "e": "json.dump() 的 ensure_ascii=False 让非 ASCII 字符（中文）直接输出，而不是转义为 \\uXXXX。",
   "k": "",
   "id": 85
  },
  {
   "ch": "dc3",
   "t": "short",
   "q": "爬虫设置 User-Agent 与控制频率的原因\n问题：编写网络爬虫时，为什么要设置请求头 User-Agent 并使用 time.sleep() 控制访问频率？",
   "o": [],
   "a": "• 设置 User-Agent：用于声明/模拟正常浏览器或客户端身份，避免使用默认库标识（如 python-requests）被网站返回 403 拒绝访问；\n• 使用 time.sleep()：控制相邻两次请求的时间间隔，减轻目标服务器压力，避免触发 429 限流或 IP 被封禁，做到合规采集。",
   "e": "本题考查反爬与合规采集：User-Agent 解决“客户端身份识别”问题，避免默认库标识被网站返回 403；time.sleep() 解决“访问频率”问题，降低服务器压力并避免 429 限流或 IP 封禁。答题时两点分别答出“作用 + 对应问题”即可。",
   "k": "",
   "id": 86
  },
  {
   "ch": "dc3",
   "t": "short",
   "q": "爬虫常见报错 403 与 429 的排查与解决\n问题：某同学编写爬虫请求网站时，先遇到了 403（拒绝访问） 错误，解决后又在连续采集多页时遇到了 429（请求过快） 错误。请分别说明产生原因及代码解决方法。",
   "o": [],
   "a": "• 403：原因通常是未传 User-Agent 请求头，被服务器识别为默认脚本并拦截；解决方法是在 requests.get() 中传入 headers={\"User-Agent\": \"...\"}。\n• 429：原因是短时间内连续请求过快触发限流；解决方法是在每次请求之间调用 time.sleep(秒数) 拉开访问间隔。",
   "e": "403 表示服务器拒绝访问，常见原因是缺少合法请求头（如 User-Agent）或权限不足，解决是在 requests.get() 中传入 headers；429 表示请求频率过高触发限流，解决是在请求间调用 time.sleep() 降频。注意不要把 403 与 404 混淆。",
   "k": "",
   "id": 87
  },
  {
   "ch": "dc3",
   "t": "short",
   "q": "robots.txt 协议与网页中文乱码处理\n问题：什么是 robots.txt 协议？当使用 requests 抓取网页出现中文乱码时，原因是什么、如何解决？",
   "o": [],
   "a": "• robots.txt：网站根目录下的纯文本规则文件，告知爬虫哪些目录允许抓取、哪些禁止抓取及建议访问间隔（行业道德协定，不强制拦截）。\n• 乱码原因与解决：服务器响应头未声明字符集时，requests 默认按 ISO-8859-1 解码中文导致乱码；解决方法是手动设置 response.encoding = \"utf-8\"（或 response.apparent_encoding）。",
   "e": "robots.txt 是网站根目录下的抓取规则文件，属于行业道德规范而非强制技术拦截；中文乱码是因为响应头未声明 charset 时 requests 默认按 ISO-8859-1 解码，显式设置 response.encoding=\"utf-8\"（或使用 response.apparent_encoding）即可。",
   "k": "",
   "id": 88
  },
  {
   "ch": "dc3",
   "t": "code",
   "title": "第 1 组：第 3 章——新闻列表采集并保存为 CSV（①～⑤）",
   "q": "请补全代码中 ①～⑤ 处的内容，点击“查看答案”后进行自评。",
   "o": [],
   "code": [
    "import csv",
    "import requests",
    "from bs4 import BeautifulSoup",
    "",
    "url = \"http://example.com/news.html\"",
    "headers = {\"User-Agent\": \"Mozilla/5.0\"}",
    "",
    "# 1. 发送 GET 请求，超时设为 5 秒",
    "response = requests.①(url, headers=headers, timeout=5)",
    "# 2. 手动指定编码为 utf-8 防止中文乱码",
    "response.② = \"utf-8\"",
    "",
    "# 3. 使用 html.parser 解析网页",
    "soup = ③(response.text, \"html.parser\")",
    "",
    "rows = []",
    "# 4. 查找所有 class 为 \"news-item\" 的 li 标签",
    "for li in soup.④(\"li\", class_=\"news-item\"):",
    "    title = li.find(\"a\").text.strip()",
    "    link = li.find(\"a\").get(\"href\")",
    "    rows.append({\"title\": title, \"link\": link})",
    "",
    "# 5. 使用 utf-8-sig 编码保存为 CSV，避免 Excel 打开乱码",
    "with open(\"news.csv\", \"w\", newline=\"\", encoding=\"⑤\") as f:",
    "    writer = csv.DictWriter(f, fieldnames=[\"title\", \"link\"])",
    "    writer.writeheader()",
    "    writer.writerows(rows)"
   ],
   "a": [
    "get",
    "encoding",
    "BeautifulSoup",
    "find_all",
    "utf-8-sig"
   ],
   "e": "① requests.get()：发送 GET 请求并返回响应对象；timeout=5 设置 5 秒超时。\n② response.encoding：手动指定响应解码编码为 utf-8，避免 response.text 中文乱码。\n③ BeautifulSoup：用 html.parser 解析器构造 BeautifulSoup 对象，便于后续查找标签。\n④ soup.find_all()：查找所有 class=\"news-item\" 的 li 标签，返回列表供 for 循环遍历。\n⑤ \"utf-8-sig\"：open() 的 encoding 参数，带 BOM 的 UTF-8 编码可避免 Excel 打开 CSV 中文乱码。",
   "k": "",
   "id": 89
  },
  {
   "ch": "dc3",
   "t": "code",
   "title": "第 2 组：第 3 章——热门图书列表采集并保存为 CSV（①～⑤）",
   "q": "请补全代码中 ①～⑤ 处的内容，点击“查看答案”后进行自评。",
   "o": [],
   "code": [
    "import csv",
    "import requests",
    "from bs4 import BeautifulSoup",
    "",
    "url = \"http://example.com/books.html\"",
    "headers = {\"User-Agent\": \"Mozilla/5.0\"}",
    "",
    "# 1. 发送 GET 请求并传入请求头 headers，超时设为 5 秒",
    "res = requests.get(url, ①=headers, timeout=5)",
    "res.encoding = \"utf-8\"",
    "",
    "# 2. 使用 Python 内置解析器 html.parser 解析网页",
    "soup = BeautifulSoup(res.text, \"②\")",
    "",
    "books = []",
    "# 3. 查找所有 class 为 \"book-card\" 的 div 标签",
    "for card in soup.find_all(\"div\", ③=\"book-card\"):",
    "    a_tag = card.find(\"a\")",
    "    name = a_tag.text.strip()",
    "    # 4. 提取 a 标签的 href 属性值",
    "    link = a_tag.④(\"href\")",
    "    books.append({\"name\": name, \"link\": link})",
    "",
    "# 5. 使用 utf-8-sig 编码保存为 CSV",
    "with open(\"books.csv\", \"w\", newline=\"\", encoding=\"⑤\") as f:",
    "    writer = csv.DictWriter(f, fieldnames=[\"name\", \"link\"])",
    "    writer.writeheader()",
    "    writer.writerows(books)"
   ],
   "a": [
    "headers",
    "html.parser",
    "class_",
    "get",
    "utf-8-sig"
   ],
   "e": "① requests.get(url, headers=headers, timeout=5)：传入请求头的参数名是 headers。\n② html.parser：Python 内置 HTML 解析器，无需安装第三方解析库。\n③ class_：BeautifulSoup 按 class 属性筛选标签时，因 class 是 Python 关键字需写成 class_。\n④ get：Tag.get(\"href\") 提取 a 标签的 href 属性值（也可用 a_tag[\"href\"]）。\n⑤ utf-8-sig：与第 1 组相同，用于 CSV 保存时兼容 Windows Excel 中文显示。",
   "k": "",
   "id": 90
  },
  {
   "ch": "dc3",
   "t": "code",
   "title": "第 3 组：第 3 章——多页采集与 JSON 保存（①～⑤）",
   "q": "请补全代码中 ①～⑤ 处的内容，点击“查看答案”后进行自评。",
   "o": [],
   "code": [
    "import json",
    "import time",
    "import requests",
    "from bs4 import BeautifulSoup",
    "",
    "headers = {\"User-Agent\": \"Mozilla/5.0\"}",
    "articles = []",
    "",
    "for page in range(1, 4):",
    "    url = f\"http://example.com/list/{page}.html\"",
    "    # 1. 发送 GET 请求，设置超时参数 timeout 为 5 秒",
    "    r = requests.get(url, headers=headers, ①=5)",
    "    r.encoding = \"utf-8\"",
    "    soup = BeautifulSoup(r.text, \"html.parser\")",
    "    for item in soup.find_all(\"div\", class_=\"article\"):",
    "        # 2. 查找 h3 标签并提取标签内纯文本",
    "        title = item.②(\"h3\").③.strip()",
    "        articles.append({\"page\": page, \"title\": title})",
    "    # 3. 每采集一页暂停 1 秒，控制访问频率",
    "    time.④(1)",
    "",
    "# 4. 保存为 JSON 文件，设置 ensure_ascii=False 保留中文",
    "with open(\"articles.json\", \"w\", encoding=\"utf-8\") as f:",
    "    json.dump(articles, f, ⑤=False, indent=2)"
   ],
   "a": [
    "timeout",
    "find",
    "text",
    "sleep",
    "ensure_ascii"
   ],
   "e": "① timeout=5：设置请求超时时间为 5 秒，防止网络异常时程序一直卡住。\n② find：item.find(\"h3\") 查找当前条目的第一个 h3 标签（只需单个标签，不用 find_all）。\n③ text：Tag.text 获取标签内纯文本，再配合 strip() 去首尾空格。\n④ sleep：time.sleep(1) 每采集完一页暂停 1 秒，控制访问频率、避免触发限流。\n⑤ ensure_ascii=False：json.dump() 直接输出可读中文，而不是 \\uXXXX 转义形式。",
   "k": "",
   "id": 91
  },
  {
   "ch": "dc4",
   "t": "s",
   "q": "在分布式消息系统 Kafka 中，用来对消息进行逻辑分类的概念是（　）",
   "o": [
    "Broker",
    "Topic（主题）",
    "Offset（位移）",
    "Source"
   ],
   "a": [
    1
   ],
   "e": "生产者把消息发送到指定 Topic，消费者按 Topic 订阅读取。",
   "k": "",
   "id": 92
  },
  {
   "ch": "dc4",
   "t": "s",
   "q": "在 Kafka 中，为了提高并行处理能力，一个 Topic（主题）可以划分为多个（　）",
   "o": [
    "Partition（分区）",
    "Channel（通道）",
    "Sink（汇）",
    "DataFrame"
   ],
   "a": [
    0
   ],
   "e": "分区是 Kafka 并行消费的基本单位，同组内消费者按分区分配任务。",
   "k": "",
   "id": 93
  },
  {
   "ch": "dc4",
   "t": "s",
   "q": "在 Kafka 中，一台运行中的 Kafka 服务器节点通常被称为（　）",
   "o": [
    "Topic",
    "Broker",
    "Offset",
    "Event"
   ],
   "a": [
    1
   ],
   "e": "Broker 是 Kafka 集群中的单个服务端代理节点，负责接收、存储和转发消息。",
   "k": "",
   "id": 94
  },
  {
   "ch": "dc4",
   "t": "s",
   "q": "在 Kafka 中，用来记录某消费者组在某个分区中已经读到了哪一条位置的概念称为（　）",
   "o": [
    "Partition",
    "Offset（位移）",
    "Channel",
    "Header"
   ],
   "a": [
    1
   ],
   "e": "Offset 是分区中每条消息的顺序编号，Kafka 按消费者组记录其当前消费到的 Offset。",
   "k": "",
   "id": 95
  },
  {
   "ch": "dc4",
   "t": "s",
   "q": "在 Kafka 中，查看消费者组状态时发现某分区 LAG = 12，这说明（　）",
   "o": [
    "该分区最多只能存 12 条消息",
    "该消费者组在该分区还有 12 条消息尚未消费",
    "该主题有 12 个消费者",
    "已经丢弃了 12 条消息"
   ],
   "a": [
    1
   ],
   "e": "LAG = LOG-END-OFFSET - CURRENT-OFFSET，表示积压未读的消息条数。",
   "k": "",
   "id": 96
  },
  {
   "ch": "dc4",
   "t": "s",
   "q": "在 Kafka 中，两个不同的消费者组（例如入库组和清洗组）同时订阅同一个主题时，下列说法正确的是（　）",
   "o": [
    "每个组都能独立收到该主题的全部消息，互不影响",
    "两个组平分消息，每组只能拿到一半",
    "只有一个组能收到消息",
    "Kafka 不允许多个消费者组订阅同一主题"
   ],
   "a": [
    0
   ],
   "e": "不同消费者组各自维护消费位移，实现“一份数据、多方使用”。",
   "k": "",
   "id": 97
  },
  {
   "ch": "dc4",
   "t": "s",
   "q": "下列关于 Kafka 特性的描述，错误的是（　）",
   "o": [
    "能够实现生产者与消费者的解耦",
    "下游消费者短暂停机期间，消息暂存在 Kafka 中不会丢失",
    "同一消费者组内的多个消费者可以分工消费不同分区",
    "消息只要被消费过一次就会立刻从磁盘彻底删除，无法再读"
   ],
   "a": [
    3
   ],
   "e": "Kafka 消息消费后不立即删除（默认保留 7 天），新组或重置位移后可重新读取。",
   "k": "",
   "id": 98
  },
  {
   "ch": "dc4",
   "t": "s",
   "q": "在 Kafka 中，若有一个全新的消费者组希望从头读取主题中以前发过的历史消息，启动消费者时应添加（　）",
   "o": [
    "--from-beginning",
    "--delete",
    "--list",
    "--daemon"
   ],
   "a": [
    0
   ],
   "e": "--from-beginning 对尚未记录消费位移的新消费者组有效。",
   "k": "",
   "id": 99
  },
  {
   "ch": "dc4",
   "t": "s",
   "q": "日志采集系统 Flume 的一个 Agent 由三大核心组件构成，其中负责临时缓存数据、连接源与汇的是（　）",
   "o": [
    "Source",
    "Channel",
    "Sink",
    "Topic"
   ],
   "a": [
    1
   ],
   "e": "Flume 数据流向为 Source（采集）→ Channel（缓存）→ Sink（输出）。",
   "k": "",
   "id": 100
  },
  {
   "ch": "dc4",
   "t": "s",
   "q": "在 Flume 中，一条日志行经过采集封装成的最小数据传输单元称为（　）",
   "o": [
    "Broker",
    "Offset",
    "Event（事件）",
    "Series"
   ],
   "a": [
    2
   ],
   "e": "Flume 中每条流转的数据都是一个 Event（由 headers 和 body 组成）。",
   "k": "",
   "id": 101
  },
  {
   "ch": "dc4",
   "t": "s",
   "q": "在 Flume 常用组件中，通过执行 Linux 命令（如 tail -F /root/access.log）来实时采集文件新增日志的 Source 类型是（　）",
   "o": [
    "memory",
    "logger",
    "exec",
    "kafka"
   ],
   "a": [
    2
   ],
   "e": "exec Source 执行指定命令并把每行输出转为 Event；memory 是常用 Channel，logger 和 Kafka Sink 是常用 Sink。",
   "k": "",
   "id": 102
  },
  {
   "ch": "dc4",
   "t": "j",
   "q": "（　）Kafka 中的消息被消费后不会立即删除（默认保留 7 天），因此支持新消费者组从头读取或已有组重置位移重读。",
   "o": [],
   "a": true,
   "e": "Kafka 默认按保留策略保留消息（通常 7 天），消费后不会立即删除，因此新消费者组可从头上读、已有组也可重置位移重读。",
   "k": "",
   "id": 103
  },
  {
   "ch": "dc4",
   "t": "j",
   "q": "（　）在 Flume 配置文件中，一个 Source 只能连接一个 Channel，且配置项必须写成单数 channel。",
   "o": [],
   "a": false,
   "e": "Source 可以连多个 Channel，配置项为复数 channels；Sink 只能连一个 Channel，配置项为单数 channel。",
   "k": "",
   "id": 104
  },
  {
   "ch": "dc4",
   "t": "j",
   "q": "（　）在采集链路中引入 Kafka 后，即便下游处理程序短暂停机，上游发出的消息也不会丢失，恢复后可接着消费。",
   "o": [],
   "a": true,
   "e": "Kafka 在采集端与处理端之间提供缓冲，下游短暂停机时消息仍保存在 Kafka 中，恢复后从上次位移继续消费，不会丢失。",
   "k": "",
   "id": 105
  },
  {
   "ch": "dc4",
   "t": "j",
   "q": "（　）Flume 专门用于解析静态网页 HTML 标签并提取网页图片。",
   "o": [],
   "a": false,
   "e": "Flume 专门用于实时采集、聚合和传输日志数据；解析 HTML 通常用 BeautifulSoup 等爬虫库。",
   "k": "",
   "id": 106
  },
  {
   "ch": "dc4",
   "t": "j",
   "q": "（　）在 Kafka 中，同一个消费者组内启动多个消费者时，主题的多个分区会自动分给它们并行消费，不会重复处理同一条消息。",
   "o": [],
   "a": true,
   "e": "同一消费者组内，主题的每个分区只会分配给组内一个消费者，因此多个消费者可并行消费且不会重复处理同一条消息。",
   "k": "",
   "id": 107
  },
  {
   "ch": "dc4",
   "t": "j",
   "q": "（　）在 Kafka 中，不同消费者组订阅同一个主题时，每条消息只能被其中一个组消费，另一个组收不到。",
   "o": [],
   "a": false,
   "e": "不同消费者组互不影响，每个组都能收到主题中的全部消息。",
   "k": "",
   "id": 108
  },
  {
   "ch": "dc4",
   "t": "j",
   "q": "（　）在 Flume 的配置文件中，启动命令 -n 后指定的 Agent 名称必须与配置文件每行开头的 Agent 名称一致。",
   "o": [],
   "a": true,
   "e": "启动 Flume Agent 时用 -n <agent名> 指定名称，该名称必须与配置文件中 Agent 的名称一致。",
   "k": "",
   "id": 109
  },
  {
   "ch": "dc4",
   "t": "j",
   "q": "（　）在 Kafka 中，当消费者组的 LAG 值为 0 时，表示该组一条消息都没有成功消费。",
   "o": [],
   "a": false,
   "e": "LAG = 0 表示该组已经把当前所有消息全部消费完毕，没有积压。",
   "k": "",
   "id": 110
  },
  {
   "ch": "dc4",
   "t": "f",
   "q": "在 Kafka 中，发送消息的程序称为生产者（Producer），接收消息的程序称为 ____________。",
   "o": [],
   "a": "消费者（或 Consumer）",
   "e": "消费者（Consumer）从 Kafka 主题订阅并读取消息；生产者（Producer）负责发送消息。",
   "k": "",
   "id": 111
  },
  {
   "ch": "dc4",
   "t": "f",
   "q": "在 Kafka 中，用来对消息进行逻辑分类的概念称为 ____________（中文或英文均可）。",
   "o": [],
   "a": "主题（或 Topic）",
   "e": "主题（Topic）是 Kafka 对消息进行逻辑分类的频道，生产者发到 Topic，消费者按 Topic 订阅。",
   "k": "",
   "id": 112
  },
  {
   "ch": "dc4",
   "t": "f",
   "q": "在 Kafka 中，衡量某消费者组还有多少条消息未读取的指标称为 ____________。",
   "o": [],
   "a": "LAG",
   "e": "LAG（积压量）= 分区末端位移 - 消费者组已提交位移，表示该消费者组还有多少条消息未消费。",
   "k": "",
   "id": 113
  },
  {
   "ch": "dc4",
   "t": "f",
   "q": "在 Flume 中，负责从外部数据源采集数据的组件称为 ____________。",
   "o": [],
   "a": "Source（或“源”）",
   "e": "Source（源）负责从外部数据源（如日志文件、命令输出）采集数据并封装成 Event。",
   "k": "",
   "id": 114
  },
  {
   "ch": "dc4",
   "t": "f",
   "q": "在 Flume 中，位于 Source 和 Sink 之间、负责临时缓存数据的组件称为 ____________。",
   "o": [],
   "a": "Channel（或“通道”）",
   "e": "Channel（通道）位于 Source 与 Sink 之间，临时缓存 Event，起到缓冲和解耦作用。",
   "k": "",
   "id": 115
  },
  {
   "ch": "dc4",
   "t": "f",
   "q": "在 Flume 中，负责将 Channel 中的数据输出到目的地（如 Kafka、日志终端）的组件称为 ____________。",
   "o": [],
   "a": "Sink（或“汇”）",
   "e": "Sink（汇）从 Channel 取出 Event，并输出到目的地（如 HDFS、Kafka、控制台）。",
   "k": "",
   "id": 116
  },
  {
   "ch": "dc4",
   "t": "short",
   "q": "Flume 三大核心组件与数据流向\n问题：简述日志采集工具 Flume 的三大核心组件名称、各自作用以及数据在三者之间的流动方向。",
   "o": [],
   "a": "• Source（源）：从外部数据源采集数据并封装为 Event；\n• Channel（通道）：位于 Source 与 Sink 之间，临时缓存 Event 起到缓冲作用；\n• Sink（汇）：从 Channel 取出 Event 并发送到目的地（如 Kafka、HDFS 或控制台）。\n• 数据流向：Source → Channel → Sink。",
   "e": "按数据流方向记忆：Source（采集并封装 Event）→ Channel（临时缓存、缓冲解耦）→ Sink（取出并输出到目的地）。三者的顺序和各自职责是得分点。",
   "k": "",
   "id": 117
  },
  {
   "ch": "dc4",
   "t": "short",
   "q": "Kafka 在数据采集架构中的核心作用\n问题：在数据采集架构中引入分布式消息系统 Kafka 有哪些主要作用？（答出至少 3 点并简要说明）",
   "o": [],
   "a": "1. 解耦：生产者只管发到主题，无需关心消费者是谁、是否在线；\n2. 缓冲（削峰）：下游处理程序停机或处理不过来时，数据先暂存在 Kafka 中不丢失，恢复后接着读；\n3. 一份数据多方使用：不同消费者组互不影响，每个系统都能拿到全部消息；\n4. 分工容错与可重读：同组多消费者分工处理不同分区；消息消费后不删除，支持重新读取。",
   "e": "Kafka 的核心作用可从四方面答：解耦生产者与消费者；缓冲/削峰，下游短暂停机不丢消息；一份数据可被多个消费者组独立消费；同组消费者按分区并行分工，且消息不因消费立即删除，可重读。题目要求至少 3 点，答满并简要说明即可。",
   "k": "",
   "id": 118
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "在 pandas 中，关于 Series 和 DataFrame 的说法，正确的是（　）",
   "o": [
    "Series 是一维带索引数据结构，DataFrame 是二维表格数据结构",
    "Series 是二维表格，DataFrame 是一维数组",
    "DataFrame 每列必须存放完全相同的数据类型",
    "pandas 无法处理中文列名"
   ],
   "a": [
    0
   ],
   "e": "DataFrame 可理解为多个共用行索引的 Series 拼成的二维表格，不同列可有不同类型。",
   "k": "",
   "id": 119
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "在 pandas 中，读取 Excel 文件 data.xlsx 应使用的函数是（　）",
   "o": [
    "pd.read_csv(\"data.xlsx\")",
    "pd.read_excel(\"data.xlsx\")",
    "pd.to_excel(\"data.xlsx\")",
    "pd.load_excel(\"data.xlsx\")"
   ],
   "a": [
    1
   ],
   "e": "读取 CSV 用 pd.read_csv()，读取 Excel 用 pd.read_excel()。",
   "k": "",
   "id": 120
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "初步查看 DataFrame 数据时，若要一次性查看行数、列名、每列非空值数量及各列数据类型，应调用（　）",
   "o": [
    "df.head()",
    "df.tail()",
    "df.info()",
    "df.dropna()"
   ],
   "a": [
    2
   ],
   "e": "df.info() 输出表结构摘要，含总行数、各列非空计数（可一眼看出缺失）与 dtype。",
   "k": "",
   "id": 121
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "若要查看 DataFrame 对象 df 的最后 5 行数据，应调用（　）",
   "o": [
    "df.head()",
    "df.tail()",
    "df.shape",
    "df.columns"
   ],
   "a": [
    1
   ],
   "e": "head() 默认看前 5 行，tail() 默认看后 5 行。",
   "k": "",
   "id": 122
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "要从 DataFrame 对象 df 中同时选取 `\"姓名\"` 和 `\"成绩\"` 两列，正确的写法是（　）",
   "o": [
    "df[\"姓名\", \"成绩\"]",
    "df[[\"姓名\", \"成绩\"]]",
    "df(\"姓名\", \"成绩\")",
    "df.select(\"姓名\", \"成绩\")"
   ],
   "a": [
    1
   ],
   "e": "选取多列时必须传入列表，因此是双层中括号 df[[\"列1\", \"列2\"]]。",
   "k": "",
   "id": 123
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "关于 df.loc 和 df.iloc 的区别，下列说法正确的是（　）",
   "o": [
    "loc 按行列名称标签选取，iloc 按行列整数位置下标选取",
    "loc 按位置下标选取，iloc 按名称标签选取",
    "iloc[0:3] 包含位置 3 的行",
    "loc[0:3] 不包含标签 3 的行"
   ],
   "a": [
    0
   ],
   "e": "loc 按标签（切片两端都包含），iloc 按 0 开始的位置下标（左闭右开）。",
   "k": "",
   "id": 124
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "在 pandas 中，使用布尔条件筛选“年龄大于等于 18 且小于等于 30”的记录，正确写法是（　）",
   "o": [
    "df[df[\"年龄\"] >= 18 and df[\"年龄\"] <= 30]",
    "df[(df[\"年龄\"] >= 18) & (df[\"年龄\"] <= 30)]",
    "df[df[\"年龄\"] >= 18 & df[\"年龄\"] <= 30]",
    "df[18 <= df[\"年龄\"] <= 30]"
   ],
   "a": [
    1
   ],
   "e": "pandas 多条件布尔组合必须用 &（且）、|（或），且每个条件必须用圆括号括起来。",
   "k": "",
   "id": 125
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "在 pandas 中，要统计 DataFrame 对象 df 中每一列各有多少个缺失值，正确的写法是（　）",
   "o": [
    "df.shape",
    "df.columns",
    "df.duplicated().sum()",
    "df.isnull().sum()"
   ],
   "a": [
    3
   ],
   "e": "df.isnull()（等价于 df.isna()）返回布尔表，.sum() 按列统计 True（缺失值）数量。",
   "k": "",
   "id": 126
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "在 pandas 中，df.dropna(how=\"all\") 的作用是（　）",
   "o": [
    "只要某行有一个缺失值就删除该行",
    "只有当某行所有列全为空值时才删除该行",
    "把所有空值替换为 0",
    "删除所有重复行"
   ],
   "a": [
    1
   ],
   "e": "how=\"any\"（默认）有空即删，how=\"all\" 整行全空才删。",
   "k": "",
   "id": 127
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "在 pandas 中，若希望仅当 \"成绩\" 列为空时才删除对应行，正确写法是（　）",
   "o": [
    "df.dropna(subset=[\"成绩\"])",
    "df.fillna(subset=[\"成绩\"])",
    "df.drop_duplicates(subset=[\"成绩\"])",
    "df.dropna(axis=1)"
   ],
   "a": [
    0
   ],
   "e": "subset 参数指定只检查哪些列是否缺失。",
   "k": "",
   "id": 128
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "在 pandas 中，如果某一列几乎全部是缺失值（无分析价值），要按列删除含缺失值的列，应为 dropna() 设置参数（　）",
   "o": [
    "axis=0",
    "axis=1",
    "index=False",
    "ascending=False"
   ],
   "a": [
    1
   ],
   "e": "axis=0 表示按行操作（默认），axis=1 表示按列操作。",
   "k": "",
   "id": 129
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "当某数值列存在极少数极端异常高值时，若要用统计量填充该列的缺失值，为避免受极端值拉高影响，通常优先选用（　）",
   "o": [
    "最大值 max()",
    "求和 sum()",
    "中位数 median()",
    "最小值 min()"
   ],
   "a": [
    2
   ],
   "e": "均值易受极端异常值影响，中位数对异常值更稳健。",
   "k": "",
   "id": 130
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "若想用固定文字 \"未知\" 填充 df[\"来源\"] 列中的所有缺失值，正确写法是（　）",
   "o": [
    "df[\"来源\"].dropna(\"未知\")",
    "df[\"来源\"].fillna(\"未知\")",
    "df[\"来源\"].replace(\"未知\")",
    "df[\"来源\"].astype(\"未知\")"
   ],
   "a": [
    1
   ],
   "e": "fillna(值) 可使用固定值、均值、中位数等填充缺失值。",
   "k": "",
   "id": 131
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "要依据 \"学号\" 列去除 DataFrame 中的重复学生记录，正确写法是（　）",
   "o": [
    "df.dropna(subset=[\"学号\"])",
    "df.duplicated(subset=[\"学号\"])",
    "df.drop_duplicates(subset=[\"学号\"])",
    "df.groupby(\"学号\")"
   ],
   "a": [
    2
   ],
   "e": "duplicated() 仅返回是否重复的布尔序列，drop_duplicates() 才真正执行去重。",
   "k": "",
   "id": 132
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "调用 df.drop_duplicates(subset=[\"学号\"], keep=\"last\") 时，参数 keep=\"last\" 表示（　）",
   "o": [
    "删除所有重复记录，一条不留",
    "保留重复记录中最后出现的那一条",
    "只保留第一次出现的那一条",
    "按学号降序排列"
   ],
   "a": [
    1
   ],
   "e": "默认 keep=\"first\" 保留首次出现，keep=\"last\" 保留最后一次出现，keep=False 全部删除。",
   "k": "",
   "id": 133
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "在清洗学生信息表时，想快速检查数值列（如年龄、成绩）是否存在 -10、200 等明显异常极值，最常用的初步查看方法是（　）",
   "o": [
    "df.describe()",
    "df.columns",
    "df.to_csv()",
    "df.dtypes"
   ],
   "a": [
    0
   ],
   "e": "df.describe() 输出计数、均值、标准差、最小值 min、分位数和最大值 max，极易发现异常极值。",
   "k": "",
   "id": 134
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "若 df[\"价格\"] 列的值形如 \"89元\"、\"199元\"，想要把 \"元\" 去掉并转换为浮点型数值，正确的是（　）",
   "o": [
    "df[\"价格\"].astype(float)",
    "df[\"价格\"].str.strip(\"元\")",
    "df[\"价格\"].str.replace(\"元\", \"\").astype(float)",
    "df[\"价格\"].fillna(0)"
   ],
   "a": [
    2
   ],
   "e": "先用 str.replace(\"元\", \"\") 去掉非数字字符，再用 astype(float) 转换类型（直接 astype 会报 ValueError）。",
   "k": "",
   "id": 135
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "在 pandas 中，查看 df.dtypes 时，文本字符串列通常显示为哪种类型（　）",
   "o": [
    "int64",
    "float64",
    "bool",
    "object（或 string）"
   ],
   "a": [
    3
   ],
   "e": "在常见 pandas 版本中，字符串列默认显示为 object。",
   "k": "",
   "id": 136
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "当某列数值中混有少量 \"缺考\" 文本，希望将其安全转为数值并把无法转换的文本自动变成 NaN 而不是直接报错崩溃，应使用（　）",
   "o": [
    "pd.to_numeric(df[\"成绩\"], errors=\"coerce\")",
    "df[\"成绩\"].astype(int)",
    "df[\"成绩\"].str.strip()",
    "df[\"成绩\"].drop_duplicates()"
   ],
   "a": [
    0
   ],
   "e": "pd.to_numeric(..., errors=\"coerce\") 会把无法解析为数字的值强制转为 NaN，便于后续统一清洗。",
   "k": "",
   "id": 137
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "要筛选出 df[\"标题\"] 中包含关键词 `\"考试\"` 的所有行，应使用的字符串方法是（　）",
   "o": [
    "df[\"标题\"].str.contains(\"考试\", na=False)",
    "df[\"标题\"].str.strip(\"考试\")",
    "df[\"标题\"].str.len(\"考试\")",
    "df[\"标题\"].astype(\"考试\")"
   ],
   "a": [
    0
   ],
   "e": "str.contains(\"关键词\") 返回是否包含子串的布尔序列，na=False 防止空值报错。",
   "k": "",
   "id": 138
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "要将 DataFrame 按 \"销量\" 列从大到小降序排列，正确写法是（　）",
   "o": [
    "df.sort_values(by=\"销量\", ascending=False)",
    "df.sort_values(by=\"销量\", ascending=True)",
    "df.groupby(\"销量\")",
    "df.value_counts(\"销量\")"
   ],
   "a": [
    0
   ],
   "e": "ascending=True 为升序（默认），ascending=False 为降序。",
   "k": "",
   "id": 139
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "若要统计商品表 df 中每个类别（`\"类别\"`）的平均价格（`\"价格\"`），正确写法是（　）",
   "o": [
    "df.groupby(\"价格\")[\"类别\"].mean()",
    "df.groupby(\"类别\")[\"价格\"].mean()",
    "df.sort_values(\"类别\")[\"价格\"].mean()",
    "df[\"类别\"].mean()"
   ],
   "a": [
    1
   ],
   "e": "groupby(\"分组列\")[\"统计列\"].聚合函数() 是标准分组统计语法。",
   "k": "",
   "id": 140
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "若要统计各班（\"班级\"）学生的人数或总分，以下关于 groupby 常用聚合函数的说法，错误的是（　）",
   "o": [
    ".sum() 用于求和",
    ".mean() 用于求平均值",
    ".count() 用于统计非空记录个数",
    ".strip() 用于求分组最大值"
   ],
   "a": [
    3
   ],
   "e": "求最大值是 .max()，.strip() 是去字符串首尾空格的方法。",
   "k": "",
   "id": 141
  },
  {
   "ch": "dc5",
   "t": "s",
   "q": "要快速统计某列（如 df[\"班级\"]）中每个取值分别出现多少次，最简洁的方法是（　）",
   "o": [
    "df[\"班级\"].mean()",
    "df[\"班级\"].sum()",
    "df[\"班级\"].value_counts()",
    "df[\"班级\"].astype(int)"
   ],
   "a": [
    2
   ],
   "e": "value_counts() 按频次降序返回各唯一值的出现次数。",
   "k": "",
   "id": 142
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）在 pandas 中，df.dropna() 默认只要某行包含任意一个缺失值就会删除整行。",
   "o": [],
   "a": true,
   "e": "df.dropna() 默认 how=\"any\"、axis=0，即某行只要有任意一个缺失值就删除整行。",
   "k": "",
   "id": 143
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）无论什么业务场景，遇到数值列缺失值都应该直接统一填充为 0。",
   "o": [],
   "a": false,
   "e": "如身高、温度、成绩等填 0 会严重扭曲均值和分布，须结合业务选择删除、均值、中位数等策略。",
   "k": "",
   "id": 144
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）若某列混有 \"缺考\"、\"89分\" 等文字，直接调用 .astype(int) 会报 ValueError。",
   "o": [],
   "a": true,
   "e": "含“缺考”“89分”等非纯数字文本的列直接 astype(int) 无法解析，会抛出 ValueError，需先清洗或改用 pd.to_numeric()。",
   "k": "",
   "id": 145
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）df.shape 返回一个 (行数, 列数) 元组，可用于快速核对清洗前后的数据量变化。",
   "o": [],
   "a": true,
   "e": "df.shape 返回 (行数, 列数) 元组，常用来核对清洗前后的数据量变化。",
   "k": "",
   "id": 146
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）调用 df.drop_duplicates() 时，若不重新赋值给 df（且未设 inplace=True），原 df 保持不变。",
   "o": [],
   "a": true,
   "e": "pandas 的 drop_duplicates() 默认返回删除重复后的新对象，不重新赋值且未设 inplace=True 时原 df 不变。",
   "k": "",
   "id": 147
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）在 pandas 中，df.loc[0:2] 切片不包含标签为 2 的那一行。",
   "o": [],
   "a": false,
   "e": "loc 按标签切片是双端闭区间，包含 2；iloc[0:2] 才是左闭右开，不包含位置 2。",
   "k": "",
   "id": 148
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）在 pandas 中，数据清洗发现的异常值一定是错误数据，发现后必须全部无条件删除。",
   "o": [],
   "a": false,
   "e": "异常值需结合业务判断（如真实的大额消费订单不是错误），不能一概盲删，有时需核实、保留或修正。",
   "k": "",
   "id": 149
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）使用 df.to_csv(\"out.csv\", index=False, encoding=\"utf-8-sig\") 导出文件，既能去掉多余行索引，也能避免 Excel 打开中文乱码。",
   "o": [],
   "a": true,
   "e": "to_csv() 设置 index=False 可去掉多余的行索引列；encoding=\"utf-8-sig\" 写入 BOM，可避免 Windows Excel 打开中文乱码。",
   "k": "",
   "id": 150
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）pandas 中的 Series 是二维表格结构，DataFrame 是一维带索引序列。",
   "o": [],
   "a": false,
   "e": "恰好相反，Series 是一维，DataFrame 是二维表格。",
   "k": "",
   "id": 151
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）用 df.isnull().sum() 可以快速查看 DataFrame 中每一列的缺失值个数。",
   "o": [],
   "a": true,
   "e": "df.isnull()（或 df.isna()）生成布尔表，再调用 .sum() 会按列统计缺失值个数。",
   "k": "",
   "id": 152
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）在 pandas 中，使用 str.replace(\",\", \"\") 去掉数字字符串中的千分位逗号（如 \"2,365\"）后，该列的数据类型会自动变为 int64。",
   "o": [],
   "a": false,
   "e": "str.replace() 返回的仍是字符串（object），还需再用 .astype(int) 或 .astype(float) 转换类型。",
   "k": "",
   "id": 153
  },
  {
   "ch": "dc5",
   "t": "j",
   "q": "（　）df.groupby(\"类别\")[\"销量\"].sum() 可以按商品类别分组并计算每个类别的总销量。",
   "o": [],
   "a": true,
   "e": "groupby(\"类别\") 按商品类别分组，再取 [\"销量\"].sum() 即得每个类别的总销量。",
   "k": "",
   "id": 154
  },
  {
   "ch": "dc5",
   "t": "f",
   "q": "在 pandas 中，二维表格型数据结构称为 ____________。",
   "o": [],
   "a": "DataFrame",
   "e": "DataFrame 是 pandas 的二维表格型数据结构，含行索引和列名，每列可为不同类型。",
   "k": "",
   "id": 155
  },
  {
   "ch": "dc5",
   "t": "f",
   "q": "在 pandas 中，查看 DataFrame 前 5 行数据的默认方法是 df.____________()。",
   "o": [],
   "a": "head",
   "e": "df.head() 默认查看前 5 行数据（也可传入行数参数）。",
   "k": "",
   "id": 156
  },
  {
   "ch": "dc5",
   "t": "f",
   "q": "在 pandas 中，查看 DataFrame 各列数据类型的属性是 df.____________。",
   "o": [],
   "a": "dtypes",
   "e": "df.dtypes 返回各列的数据类型；查看表结构摘要用 df.info()。",
   "k": "",
   "id": 157
  },
  {
   "ch": "dc5",
   "t": "f",
   "q": "在 pandas 中，删除含缺失值的行或列应调用方法 df.____________()。",
   "o": [],
   "a": "dropna",
   "e": "df.dropna() 默认删除包含缺失值的行；也可通过 axis、how、subset 控制范围。",
   "k": "",
   "id": 158
  },
  {
   "ch": "dc5",
   "t": "f",
   "q": "在 pandas 中，使用指定值或均值填充缺失值应调用方法 df.____________()。",
   "o": [],
   "a": "fillna",
   "e": "df.fillna() 用指定值、均值、中位数等填充缺失值。",
   "k": "",
   "id": 159
  },
  {
   "ch": "dc5",
   "t": "f",
   "q": "在 pandas 中，判断每一行是否与前面行重复的方法是 df.____________()。",
   "o": [],
   "a": "duplicated",
   "e": "df.duplicated() 返回每行是否与前面行重复的布尔 Series，本身不删除数据。",
   "k": "",
   "id": 160
  },
  {
   "ch": "dc5",
   "t": "f",
   "q": "在 pandas 中，删除重复行的方法是 df.____________()。",
   "o": [],
   "a": "drop_duplicates",
   "e": "df.drop_duplicates() 删除重复行，默认保留第一次出现的记录（keep=\"first\"）。",
   "k": "",
   "id": 161
  },
  {
   "ch": "dc5",
   "t": "f",
   "q": "在 pandas 中，去除字符串列首尾多余空格应调用 df[\"列\"].str.____________()。",
   "o": [],
   "a": "strip",
   "e": "str.strip() 去除字符串首尾的空格、制表符和换行符。",
   "k": "",
   "id": 162
  },
  {
   "ch": "dc5",
   "t": "f",
   "q": "在 pandas 中，将日期字符串列转换为标准日期时间类型的常用函数是 pd.____________()。",
   "o": [],
   "a": "to_datetime",
   "e": "pd.to_datetime() 将日期字符串列解析为 pandas 标准日期时间类型（datetime64）。",
   "k": "",
   "id": 163
  },
  {
   "ch": "dc5",
   "t": "f",
   "q": "在 pandas 中，按某列分组并进行汇总统计应调用方法 df.____________()。",
   "o": [],
   "a": "groupby",
   "e": "df.groupby() 按指定列分组，之后可接 sum()、mean()、count() 等聚合函数统计。",
   "k": "",
   "id": 164
  },
  {
   "ch": "dc5",
   "t": "f",
   "q": "在 pandas 中，调用 df.to_csv() 导出文件且不保存左侧行索引时，需设置参数 ____________=False。",
   "o": [],
   "a": "index",
   "e": "df.to_csv(..., index=False) 导出 CSV 时不保存左侧行索引列。",
   "k": "",
   "id": 165
  },
  {
   "ch": "dc5",
   "t": "short",
   "q": "缺失值与异常值的业务策略选择\n问题：在 pandas 数据清洗中：（1）遇到缺失值时，什么时候适合用 dropna() 删除，什么时候适合用 fillna() 填充？（2）数值列缺失值填充时，均值 mean() 和中位数 median() 如何选择？",
   "o": [],
   "a": "• （1）若缺失比例很小、或缺失发生在不可估算的关键字段（如学号、核心标签），适合用 dropna() 删除；若数据量宝贵或数值/分类特征可合理估算，适合用 fillna() 填充（固定值、均值、中位数等）。\n• （2）数据分布均匀无极端值时可用均值 mean()；若存在极个别极大/极小异常值（如收入、房价），均值会被拉偏，应优先用中位数 median()。",
   "e": "缺失值策略取决于缺失比例、字段重要性及能否合理估算：缺失少或关键字段无法估算时用 dropna() 删除；数据宝贵或可估算时用 fillna() 填充。均值易受极端值影响，数据偏态或有异常值时中位数 median() 更稳健。",
   "k": "",
   "id": 166
  },
  {
   "ch": "dc5",
   "t": "short",
   "q": "脏数据表清洗与分组统计分析（商品销售表）\n背景：原始商品销售表 sales_raw.csv 共 6 行数据如下：\n商品编号 | 商品名称 | 类别 | 价格 | 销量\nP001 | 无线鼠标 | 数码 | 89元 | 120\nP002 | 机械键盘 | 数码 | 299元 | 85\nP002 | 机械键盘 | 数码 | 299元 | 85\nP003 | 笔记本 | 文具 | NaN | 300\nP004 | 中性笔 | 文具 | 15元 | -20\nP005 | 蓝牙耳机 | 数码 | 199元 | 150\n问题：\n• （1）指出表中存在的 4 类数据质量问题；\n• （2）分别说明合理清洗策略及对应的 pandas 方法；\n• （3）清洗后如何统计各类别商品的总销量？",
   "o": [],
   "a": "• （1）① 字符串格式/多余空格与带单位文本（P001 前后空格、价格带“元”字）；② 重复值（P002 重复 2 次）；③ 缺失值（P003 价格 NaN）；④ 异常值（P004 销量 -20）。\n• （2）去空格与去“元”转浮点：str.strip()、str.replace(\"元\", \"\")、astype(float)；去重：drop_duplicates()；缺失值：用均值/中位数 fillna() 或 dropna()；异常值：按条件 df[df[\"销量\"] >= 0] 过滤。\n• （3）按 \"类别\" 分组对 \"销量\" 求和：df.groupby(\"类别\")[\"销量\"].sum()。",
   "e": "表中同时存在 4 类问题：格式问题（字符串多余空格、价格带“元”）、重复值（P002 整行重复）、缺失值（P003 价格为 NaN）、异常值（P004 销量为 -20）。清洗时分别用 str.strip()/str.replace()/astype()、drop_duplicates()、fillna() 或 dropna()、布尔条件过滤；最后 df.groupby(\"类别\")[\"销量\"].sum() 统计各类别总销量。按过滤负销量计算，文具类总销量为 300，数码类为 355。",
   "k": "",
   "id": 167
  },
  {
   "ch": "dc5",
   "t": "short",
   "q": "脏数据表清洗与分组统计分析（学员成绩表）\n背景：原始成绩表 score_raw.csv 包含列：学号、姓名、班级、年龄、成绩。存在：姓名首尾空格、学号重复记录、个别学生成绩为 NaN、个别学生年龄登记为 195。\n问题：\n• （1）说明对“成绩缺失”为什么不宜直接填 0，应如何处理？\n• （2）写出去除重复、去空格、剔除异常年龄并按班级统计平均成绩的核心步骤与 pandas 方法。",
   "o": [],
   "a": "• （1）直接填 0 会严重拉低班级平均分，并把“缺考/漏登”误记为 0 分；应结合业务决定：若为缺考可直接 dropna(subset=[\"成绩\"]) 删除，若需保留记录可用同班/全表均值或中位数 fillna()。\n• （2）按学号去重 drop_duplicates(subset=[\"学号\"]) → 姓名去空格 str.strip() → 过滤合理年龄区间 df[(df[\"年龄\"] >= 15) & (df[\"年龄\"] <= 40)] → 按班级分组求均值 df.groupby(\"班级\")[\"成绩\"].mean()。",
   "e": "成绩缺失直接填 0 会把“缺考/漏登”误记为 0 分，拉低班级平均分，需先判断缺失原因再决定删除或按同班均值/中位数填充。清洗步骤依次为：drop_duplicates(subset=[\"学号\"]) 去重、str.strip() 去姓名空格、按 15≤年龄≤40 过滤异常年龄、groupby(\"班级\")[\"成绩\"].mean() 统计平均分。",
   "k": "",
   "id": 168
  },
  {
   "ch": "dc5",
   "t": "code",
   "title": "第 4 组：第 8 章——商品销售表清洗与分组均价（①～⑤）",
   "q": "请补全代码中 ①～⑤ 处的内容，点击“查看答案”后进行自评。",
   "o": [],
   "code": [
    "import pandas as pd",
    "",
    "# 1. 读取 CSV 文件",
    "df = pd.①(\"sales_raw.csv\", encoding=\"utf-8\")",
    "",
    "# 2. 删除完全重复的行",
    "df = df.②()",
    "",
    "# 3. 去掉价格中的“元”并转为浮点型",
    "df[\"价格\"] = df[\"价格\"].str.replace(\"元\", \"\").③(float)",
    "",
    "# 4. 用价格均值填充缺失值",
    "df[\"价格\"] = df[\"价格\"].④(df[\"价格\"].mean())",
    "",
    "# 过滤异常销量",
    "df = df[df[\"销量\"] >= 0]",
    "",
    "# 5. 按“类别”分组计算平均价格",
    "avg_price = df.⑤(\"类别\")[\"价格\"].mean()",
    "print(avg_price)"
   ],
   "a": [
    "read_csv",
    "drop_duplicates",
    "astype",
    "fillna",
    "groupby"
   ],
   "e": "① pd.read_csv()：读取 CSV 文件生成 DataFrame。\n② df.drop_duplicates()：删除完全重复的行（本题重复的是 P002 整行）。\n③ astype(float)：把去掉“元”后的字符串列转换为浮点型数值；直接 astype 会因含“元”报错。\n④ fillna()：用价格列均值填充缺失值，均值计算会自动忽略 NaN。\n⑤ df.groupby(\"类别\")[\"价格\"].mean()：按类别分组后计算平均价格。",
   "k": "",
   "id": 169
  },
  {
   "ch": "dc5",
   "t": "code",
   "title": "第 5 组：第 8 章——订单数据清洗与分组总销量（①～⑤）",
   "q": "请补全代码中 ①～⑤ 处的内容，点击“查看答案”后进行自评。",
   "o": [],
   "code": [
    "import pandas as pd",
    "",
    "# 1. 读取 CSV 文件",
    "df = pd.①(\"orders_raw.csv\", encoding=\"utf-8\")",
    "",
    "# 按“订单号”去重",
    "df = df.drop_duplicates(subset=[\"订单号\"])",
    "",
    "# 2. 去除“书名”列首尾空格",
    "df[\"书名\"] = df[\"书名\"].str.②()",
    "",
    "# 3. 去掉“单价”列中的“元”字并转为浮点型",
    "df[\"单价\"] = df[\"单价\"].str.③(\"元\", \"\").astype(float)",
    "",
    "# 4. 删除“单价”列为空值的行",
    "df = df.④(subset=[\"单价\"])",
    "",
    "# 过滤负销量异常值",
    "df = df[df[\"销量\"] >= 0]",
    "",
    "# 5. 按“分类”分组统计各类图书的总销量",
    "total_sales = df.⑤(\"分类\")[\"销量\"].sum()",
    "print(total_sales)"
   ],
   "a": [
    "read_csv",
    "strip",
    "replace",
    "dropna",
    "groupby"
   ],
   "e": "① pd.read_csv()：读取 orders_raw.csv 生成 DataFrame。\n② str.strip()：去除“书名”列字符串首尾多余空格。\n③ str.replace(\"元\", \"\")：去掉“单价”中的“元”字，随后 astype(float) 才能成功转数值。\n④ df.dropna(subset=[\"单价\"])：只检查“单价”列，删除该列为空的行。\n⑤ df.groupby(\"分类\")[\"销量\"].sum()：按“分类”分组并统计每组销量总和。",
   "k": "",
   "id": 170
  },
  {
   "ch": "dc5",
   "t": "code",
   "title": "第 6 组：第 8 章——成绩表（Excel）清洗、排序与导出（①～⑤）",
   "q": "请补全代码中 ①～⑤ 处的内容，点击“查看答案”后进行自评。",
   "o": [],
   "code": [
    "import pandas as pd",
    "",
    "# 1. 读取 Excel 文件",
    "df = pd.①(\"score_raw.xlsx\")",
    "",
    "# 2. 统计各列缺失值个数并打印",
    "print(df.②().sum())",
    "",
    "# 去除重复学号与成绩为空的记录",
    "df = df.drop_duplicates(subset=[\"学号\"])",
    "df = df.dropna(subset=[\"成绩\"])",
    "",
    "# 过滤年龄异常值",
    "df = df[(df[\"年龄\"] >= 15) & (df[\"年龄\"] <= 40)]",
    "",
    "# 3. 按“成绩”列从高到低降序排列",
    "df = df.③(by=\"成绩\", ascending=False)",
    "",
    "# 4. 按“班级”分组计算各班平均成绩",
    "class_avg = df.④(\"班级\")[\"成绩\"].mean()",
    "print(class_avg)",
    "",
    "# 5. 将清洗结果导出为 CSV 文件（不保存行索引）",
    "df.⑤(\"score_clean.csv\", index=False, encoding=\"utf-8-sig\")"
   ],
   "a": [
    "read_excel",
    "isnull（或 isna）",
    "sort_values",
    "groupby",
    "to_csv"
   ],
   "e": "① pd.read_excel()：读取 Excel 文件 score_raw.xlsx。\n② df.isnull().sum()（或 df.isna().sum()）：按列统计缺失值个数并打印。\n③ df.sort_values(by=\"成绩\", ascending=False)：按成绩列从高到低降序排列。\n④ df.groupby(\"班级\")[\"成绩\"].mean()：按班级分组计算各班平均成绩。\n⑤ df.to_csv(..., index=False, encoding=\"utf-8-sig\")：导出 CSV，不保存行索引并避免 Excel 中文乱码。",
   "k": "",
   "id": 171
  }
 ]
};
