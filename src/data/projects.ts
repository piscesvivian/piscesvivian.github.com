export type Shot = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type Feature = {
  title: string;
  body: string;
  bullets?: string[];
  shot?: Shot;
  /** 媒体与文字换边：偶数条反过来 */
  flip?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  tag: string;
  blurb: string;
  points: string[];
  headline: string;
  links: { label: string; href: string; primary?: boolean }[];
  /** 首页卡片用的静态图或视频 */
  image?: string;
  imageAlt: string;
  video?: string;
  poster?: string;
  videoNote?: string;
  cover?: Shot;
  meta: { k: string; v: string }[];
  intro: string[];
  features: Feature[];
  gallery?: Shot[];
  notes?: { title: string; items: string[] };
};

export const projects: Project[] = [
  {
    slug: 'solishadow',
    name: 'SoliShadow 孤影',
    tag: '桌面工具 · 在用',
    blurb:
      '本地图片去重。选几个文件夹，它把字节相同、肉眼一样的照片分成组，留一份，其余走回收站——全程不联网。',
    points: [
      'Rust + GPUI 原生窗口，百万级文件也能边扫边看结果',
      '190 个样张实测：31 组重复、41 份可清、18.6 MB 可回收',
      '删除只进回收站，每一次移除都写进日志',
    ],
    headline: '一盘重复的照片，最后只留一份。',
    links: [
      { label: '源码', href: 'https://github.com/piscesvivian/SoliShadow' },
      {
        label: '下载 0.2.5',
        href: 'https://github.com/piscesvivian/SoliShadow/releases/latest',
        primary: true,
      },
    ],
    image: '/solishadow.jpg',
    imageAlt: 'SoliShadow 的结果页：左边重复组列表，中间同一个场景的四份副本，右边是预览面板',
    cover: {
      src: '/projects/solishadow/results.webp',
      alt: '结果页：一组四份副本，1 号留着，2–4 号标为删除；右侧写着判定与保留原因',
      caption: '同一组里的四份副本：1 号留下，2–4 号标为删除；右边写着这一张为什么留。',
      width: 1920,
      height: 1200,
    },
    meta: [
      { k: '平台', v: 'Windows 10 / 11（x64）' },
      { k: '技术', v: 'Rust · GPUI · BLAKE3' },
      { k: '版本', v: '0.2.5 · 2026-12-25' },
      { k: '许可', v: 'MIT' },
      { k: '体积', v: '22.5 MB · 单文件 exe' },
      { k: '联网', v: '不需要，全程本地' },
      { k: '语言', v: '中文 / English' },
    ],
    intro: [
      '移动硬盘、手机备份、下载目录、修图导出——同一张照片常常躺着三四份，名字各不一样，肉眼看不出区别。孤影只干一件事：把「其实是同一张」的文件认出来，按组摊开，留一份，剩下的交给你处理。',
      '整个程序是一个原生窗口，前端不是网页；发行版就是一个 exe，双击是界面，带参数是命令行。扫描时能同时看结果，删之前能逐张对比，删完还能按记录从回收站还原。',
    ],
    features: [
      {
        title: '选位置、定档位，再开扫',
        body:
          '要扫的文件夹直接拖进来，可以一次加好几个位置，移动硬盘和本地盘一起扫。每行写着盘符、介质类型和实测读取速度；右栏的「预计开销」用上一轮的真实字节量估候选数与耗时。',
        bullets: [
          '确认级别三档：采样（只读文件头）/ 全量（BLAKE3）/ 全量 + 逐字节',
          '最小文件 0–10 MB 四档，采样窗口 8–64 KB 四档',
          '只比图片、NTFS 直读 MFT、慢盘自动降级，三个开关各自独立',
        ],
        shot: {
          src: '/projects/solishadow/setup.webp',
          alt: '扫描设置页：扫描位置只有一个 E:\\Photos，比对选项里确认级别选中「全量确认」',
          caption: '扫描设置：一个位置、全量确认、只比图片；右栏是上一轮的真实字节量。',
          width: 1920,
          height: 1200,
        },
      },
      {
        title: '四段流水，各算各的账',
        body:
          '枚举 → 前缀哈希 → 全量校验 → 逐字节复核，每段有自己的分母和计时，不写死成一整根进度条。慢盘单独排队，不抢快盘的带宽。扫描途中就能切去结果页，结果边上边出。',
        bullets: [
          '读吞吐、队列深度、跳过与失败分开统计',
          '文件流水按「全部 / 候选 / 唯一 / 跳过 / 错误」分栏，滚到底自动跟随最新一行',
          '随时暂停，或「停止并查看已有结果」',
        ],
        flip: true,
        shot: {
          src: '/projects/solishadow/progress.webp',
          alt: '扫描进度页：阶段一至四的分段进度，右栏是读取吞吐与产出统计，下方是文件流水',
          caption: '扫描进度：四段流水与文件流水；这一轮 190 个文件，确认级别全量。',
          width: 1920,
          height: 1200,
        },
      },
      {
        title: '谁留下、谁让位，写清楚理由',
        body:
          '保留规则一共五条，按「先满足者胜」的顺序判定：① 无副本标记 ② 文件名更短 ③ 受保护文件夹 ④ 像素更高 ⑤ 创建更早。前三条默认开着，后两条需要时点一下。',
        bullets: [
          '规则栏随时改：开哪条、关哪条，改完立刻重排整页判定',
          '预览面板直接写出「保留原因：规则① 无副本标记」，而不是只给一个「保留」',
          '单张卡片可以手动改判，底部槽位记着「手动改判 N 处」，一键恢复规则结果',
        ],
        shot: {
          src: '/projects/solishadow/reason.webp',
          alt: '预览面板的判定区：判定「保留」，保留原因「规则① 无副本标记」，下面是大小、分辨率、修改时间与 BLAKE3',
          caption: '预览面板里写的不是「保留」，而是「保留原因：规则① 无副本标记」。',
          width: 790,
          height: 600,
        },
      },
      {
        title: '扫过一遍，第二遍不再重读',
        body:
          '每个文件的路径、大小、修改时间和全量哈希都记在本地 index.db 里——只存哈希，不存内容、不上传。同一批文件再扫一次，哈希直接复用，只有新增、改过、上次没跑全量的文件才重读。',
        bullets: [
          '一次真实全盘扫描：索引 620809 个文件，命中 583912 条，免读 18.9 GB，实读 2.5 GB',
          'SAM 撤销会把记录标成已删除，删过的文件不会因为「还在索引里」被漏掉',
          '索引、缩略图都能一键清理或重建，删了只是下次变慢',
        ],
        flip: true,
        shot: {
          src: '/projects/solishadow/cache.webp',
          alt: '缓存与索引页：索引 620809 个文件，本轮命中 583912，免读 18.9 GB，实读 2.5 GB',
          caption: '缓存与索引：62 万文件的索引、100% 命中时省下的字节与时间。',
          width: 1920,
          height: 1032,
        },
      },
      {
        title: '删得下去，也捞得回来',
        body:
          '删除走系统回收站，不是直接抹掉；而且每一次移除都写进 ops.log（JSON Lines），下次启动还能按这批记录把文件从回收站搬回原处。',
        bullets: [
          '结果页工具条的撤销 / 重做，只回退判定，不动磁盘',
          '保护区是「目录前缀」级别的，命中就永远不进待删',
          '回收站被清空、被存储感知清理过，就真的没了——它不是备份',
        ],
      },
      {
        title: '一个 exe，两种用法',
        body:
          '双击就是图形界面；同一个文件加子命令就是命令行，适合塞进脚本或定时任务。',
        bullets: [
          'scan D:\\Photos --min-size 64k --csv dups.csv',
          '--confirm sample|full|byte、--window 8k…64k、--images-only、--no-mft、--follow',
          '正常结束退出码 0，参数不认识退出码 2 并打印用法',
        ],
      },
    ],
    gallery: [
      {
        src: '/projects/solishadow/results-dark.webp',
        alt: '深色主题下的同一张结果页：组列表、副本卡片与预览面板',
        caption: '深色主题：同一组、同一套判定。',
        width: 1920,
        height: 1200,
      },
      {
        src: '/projects/solishadow/settings.webp',
        alt: '设置页：外观跟随系统、语言中文、保护区目录列表',
        caption: '设置页：外观、语言、保护区，都写回一份 config.toml。',
        width: 1920,
        height: 1032,
      },
    ],
    notes: {
      title: '注意事项',
      items: [
        '它真的会删文件：第一次用先在子目录上跑采样确认，翻一遍判定再放开。',
        '采样确认只读文件头若干 KB，理论上会把「前缀相同、后半段不同」的两张图判成重复；要严格就选全量或逐字节。',
        '回收站不是备份。网络盘和一些可移动介质上未必有可用的回收站。',
      ],
    },
  },
  {
    slug: 'dsh-mini-egg',
    name: 'dsh-mini-egg',
    tag: '插件 · 在用',
    blurb:
      'DeepSeek Harness 的插件。在对话里发一句「你好mini」，页面正中升起一块 MINI 车机风格的圆屏桌面：弧仪表、圆形应用窗口、会说话的圆环。',
    points: [
      '唤醒词与确认词在宿主侧就拦住了，不进模型、不占 token',
      '「明白了」念完再停一秒才放视频，视频从仪器层背后流过去，播完淡回桌面',
      '上下文占用、缓存命中、累计 token 都是当前会话的真实事件',
    ],
    headline: '在对话里叫一声，桌面就升起一块圆屏。',
    links: [{ label: '源码', href: 'https://github.com/piscesvivian/dsh-mini-egg' }],
    video: '/dsh-mini-egg.mp4',
    poster: '/dsh-mini-egg-poster.jpg',
    videoNote: '真实录屏：发一句「你好mini」，圆屏升起来。',
    imageAlt: '圆屏桌面在 DeepSeek Harness 里升起：中间是圆环与视频，周围是上下文、缓存、风扇三条弧仪表',
    cover: {
      src: '/projects/dsh-mini-egg/ring.webp',
      alt: '真实录屏中的一帧：圆屏在页面正中，屏内是猫的视频，ON 灯亮，右侧弧显示缓存 68%',
      caption: '真实录屏里的一帧：屏内放着视频，右侧弧写着缓存命中 68%，鼠标停在累计消耗上。',
      width: 1600,
      height: 900,
    },
    meta: [
      { k: '形态', v: 'DeepSeek Harness 插件' },
      { k: '装载', v: 'cordis.patch.yml 插一节 + npm run build' },
      { k: '触发', v: '你好mini → 就是现在' },
      { k: '读数', v: '上下文 / 缓存 / 风扇 / 累计 token' },
      { k: '应用', v: '时钟 · 统计 · 地图（高德）' },
      { k: '冷却', v: '唤醒词 30 秒（可配）' },
    ],
    intro: [
      'DeepSeek Harness 是个聊天界面。这个插件给它加了一层「车机」：说一句唤醒词，界面正中升起一块圆形桌面——沿圆心排布的弧仪表、中间的圆环、底部的时钟与读数；再说一句确认词，它回一句「明白了」，然后放一段视频，播完淡回对话。',
      '好玩的地方在于所有数字都是真的：上下文占用、缓存命中率、累计 token 都来自当前这场会话的事件，不是贴上去的装饰。而这些来回在宿主侧就被拦下了，根本不会发给模型。',
    ],
    features: [
      {
        title: '一句话把它叫出来',
        body:
          '打「你好mini」升屏，它回一句「请说」；打「你好mini，就是现在」一步到位，直接回「明白了」。唤醒词有 30 秒冷却，确认词不受限制。只认你亲手打的字：历史回放、注入消息一律不弹。',
        bullets: [
          '唤醒词、确认词都在配置里改，两句话术（「请说」「明白了」）也能改',
          '被拦下的那条消息会在聊天流里留一行回显，标明「未发送给模型」，免得像插件吞了输入',
          '语音朗读可关，冷却时间可调',
        ],
      },
      {
        title: '一枚圆屏，三条弧',
        body:
          '右下弧是上下文窗口占用（最新 totalTokens ÷ contextLimit），右上弧是缓存命中率（ΣcacheReadTokens ÷ ΣinputTokens），左侧弧是风扇档位，能滚能拖，1–5 档。超阈值时弧会转红。',
        bullets: [
          '底部一行：累计 token、时钟、温度、OFF/P 与 ON/D 状态、手刹灯',
          '圆环下方是当前模型名；换个 viewMode，四个读数会沿半径排成一圈',
          '弧的起止角度、颜色、范围都在 config 里，可以按自己的仪表盘口味调',
        ],
        shot: {
          src: '/projects/dsh-mini-egg/desktop.webp',
          alt: '待机状态的圆屏：中央一枚浅色光球，上方 OFF，左上 FAN 2档，右上 CACHE 80%，右下上下文 68%',
          caption: '待机时中央是一枚会呼吸的光球，三条弧各守一角。',
          width: 1280,
          height: 857,
        },
      },
      {
        title: '视频从仪器层背后流过去',
        body:
          '念完「明白了」会先静一拍，视频才起来——这一拍是故意的，不然语音和画面抢着出声。视频铺在圆环后面，仪器层压在上面；播完淡回桌面，不打断对话。',
        bullets: [
          '可以静音、可以循环，遮罩强度（veilStrength）决定背景压多暗',
          '视频和壁纸路径都在配置里，换素材不用改代码',
          '播放时控制条只在需要时浮出来',
        ],
        flip: true,
        shot: {
          src: '/projects/dsh-mini-egg/video.webp',
          alt: '视频铺满圆环的一帧：屏内是猫的画面，底部浮着播放控制条，四周弧仪表仍可见',
          caption: '视频铺满圆环，控制条浮在底部，弧仪表照旧压在画面上。',
          width: 1280,
          height: 857,
        },
      },
      {
        title: '圆屏里还能开小窗',
        body:
          '点圆心可以展开一个圆形应用窗口，半径可调。内置时钟和会话统计，也可以塞白名单网页——默认那张是地图。',
        bullets: [
          'apps[] 里配 builtin 组件或 url 网页，dockItems[] 决定底部排哪几个按钮',
          '小窗有独立的关闭与返回，不会把整块屏顶掉',
        ],
      },
      {
        title: '都在一个 patch 里',
        body:
          '仓库是一个标准 dsh 插件：cordis.patch.yml 往 bundle 里 insert 一节 dsh-mini-egg 配置，package.json 的 dsh.client 声明它注入到会话界面。装好之后插件页里还有一张设置卡片可以直接改。',
        bullets: [
          'npm install（只有一个 devDependency：esbuild）→ node build.mjs，产出 client bundle',
          '视频、壁纸、唤醒词、确认词、冷却、弧、应用清单，全在 config 一段里',
          'docs/DETAIL.md 记着六层模型、状态机与读数映射',
        ],
      },
    ],
    notes: {
      title: '要知道的',
      items: [
        '仓库暂未附许可证文件，代码与素材版权归作者。',
        '视频与壁纸需要自备；默认那张地图是高德，属于白名单网页。',
        '它依赖 DeepSeek Harness 的宿主事件，单独跑不起来。',
      ],
    },
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
