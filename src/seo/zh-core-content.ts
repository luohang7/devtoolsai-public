import type { ToolSeoContent } from './types';
import { zhAiToolSeo } from './zh-ai-tools-content';
import { zhTopToolSeo } from './zh-top-tools-content';

const baseZhCoreToolSeo: Record<string, ToolSeoContent> = {
  '/json-prettify': {
    seoTitle: 'JSON 格式化与查看 — 美化、校验并检查 JSON',
    metaDescription: '在线格式化、校验并检查 JSON。把压缩后的载荷整理成易读文本，发现语法错误，并复制可读结果，无需安装编辑器插件。',
    whatIsHeading: 'JSON 格式化与查看工具是什么？',
    whatIs: [
      'JSON 格式化工具会把紧凑或混乱的 JSON 整理成带缩进、便于阅读的文档。接口、日志、浏览器存储和配置文件经常把 JSON 输出成一行。这对机器高效，对人却很难读。这个查看器会美化对象和数组，突出结构，并帮助你在把内容贴进代码、工单或测试夹具之前确认载荷是否有效。',
      'JSON 看起来简单，但多一个逗号、少一个引号，或响应被截断，都会让解析失败。专用格式化工具比打开 IDE 只为看一条响应更快。你可以粘贴 webhook 正文、软件包清单或嵌套的功能开关文档，立刻看到键、层级和值类型。如果文档无效，你会得到明确失败，而不是含糊猜测。',
      '开发者在调试 REST 或 GraphQL 响应、查看 CI 产物、比较环境配置，或为文档准备示例时，都会用到 JSON 美化。学生可以用它理解对象和数组的差别，支持工程师也可以在不安装额外软件的情况下阅读客户载荷。因为格式化在浏览器中完成，你也可以在受限电脑或临时设备上检查数据。',
      '可读的 JSON 也能减少失误。缩进一致时，更容易发现本该是字符串的位置出现了 null、本该是对象的位置出现了数组，或下游服务会忽略的重复键。格式化之后，你可以把结果复制到对比工具、YAML 转换器，或在数据适合表格时导出为 CSV。',
    ],
    howToHeading: '三步格式化 JSON',
    howToSteps: [
      '把原始 JSON 粘贴到输入区。压缩后的接口响应、日志行或已经美化过的文档都可以作为起点。',
      '让查看器解析文档。如果 JSON 有效，格式化后的树或缩进文本会立即出现；如果无效，先修正提示的语法问题再重新粘贴。',
      '复制美化后的 JSON。如果还需要 YAML、CSV 或用于生产的压缩结果，可以继续使用相关转换工具。',
    ],
    faqs: [
      { question: 'JSON 格式化和 JSON 校验有什么区别？', answer: '格式化改变空白和缩进，方便人阅读。校验检查文本是否符合 JSON 语法。好的格式化工具会同时做这两件事：拒绝无效输入，并美化有效输入。' },
      { question: '这个 JSON 查看器能处理很大的载荷吗？', answer: '可以，但受浏览器内存限制。特别大的文档会因为整份内容都在本地解析而变慢。面对超大转储时，建议先格式化有代表性的一段。' },
      { question: '美化会改变数据本身吗？', answer: '不会。JSON 中的缩进和换行没有语义。键、值、数组和对象保持不变，变化的只是展示方式。' },
      { question: '为什么看起来正确的 JSON 仍然失败？', answer: '常见原因包括尾随逗号、单引号、未转义换行、注释，以及从聊天软件复制来的弯引号。JSON 要求键和字符串使用双引号。' },
      { question: '读完之后应该再压缩 JSON 吗？', answer: '需要紧凑传输或存储时再压缩。评审、文档和调试时保留美化版本更合适。' },
    ],
    relatedPaths: ['/json-minify', '/json-to-yaml-converter', '/json-to-csv', '/json-diff'],
  },

  '/json-minify': {
    seoTitle: 'JSON 压缩 — 删除空白以缩小 JSON',
    metaDescription: '在线压缩 JSON，删除不必要的空白。在保持数据不变的前提下，为接口、配置和测试夹具生成更紧凑的载荷。',
    whatIsHeading: '压缩 JSON 是什么意思？',
    whatIs: [
      'JSON 压缩会删除字符串之外的空格、制表符和换行。结果更小，并且仍然是合法 JSON。当你要把 JSON 放进 URL、存成紧凑夹具，或粘贴到按体积计费的系统时，压缩很有用。它是美化的反向操作：数据不变，只去掉无意义空白。',
      '人们常常在编辑完美化文件后再压缩。配置片段、模拟响应和翻译目录更适合带缩进编写，再以单行形式发布会更省空间。专用压缩器比手工删空白更安全，因为字符串值里的空格必须保留。',
      '前端开发者打包静态 JSON、后端工程师准备请求体、技术写作者准备紧凑示例时，都会用到这个工具。如果输入无效，压缩器无法猜测原本结构，因此会报错，而不是产出损坏结果。',
      '压缩之后，你可以把结果复制到 HTTP 客户端、测试或部署变量中。如果之后还要阅读这份载荷，再交给 JSON 格式化工具即可。如果其他团队更喜欢 YAML 或 CSV，也可以用下方相关工具转换同一份数据。',
    ],
    howToHeading: '如何压缩 JSON',
    howToSteps: [
      '把美化后或混合格式的 JSON 粘贴到输入区。',
      '确认文档可以解析。压缩结果会删除无意义空白，并保留字符串内容。',
      '把紧凑 JSON 复制到请求、配置或夹具中。之后如需再次检查，可重新打开格式化工具。',
    ],
    faqs: [
      { question: '压缩 JSON 会改变键顺序或值吗？', answer: '不会。压缩器只删除字符串之外的空白。对象键、数组顺序、数字、布尔值和 null 都保持不变。' },
      { question: '压缩会删掉字符串里的空格吗？', answer: '不会。属于字符串值的空格是数据，不是格式，因此会保留在输出中。' },
      { question: '压缩后的 JSON 解析会更快吗？', answer: '体积变小可能缩短传输时间。解析速度通常取决于载荷大小和解析器实现，而不是缩进本身。' },
      { question: '包含 Unicode 的 JSON 可以压缩吗？', answer: '可以。字符串中的 Unicode 字符会被保留，只有无意义空白会被删除。' },
    ],
    relatedPaths: ['/json-prettify', '/json-to-yaml-converter', '/json-to-csv', '/json-diff'],
  },

  '/json-to-yaml-converter': {
    seoTitle: 'JSON 转 YAML — 把 JSON 转成易读的 YAML',
    metaDescription: '在线将 JSON 转换为 YAML。把接口载荷和配置整理成适合 Kubernetes、CI 流水线和文档的干净 YAML。',
    whatIsHeading: 'JSON 转 YAML 转换器是什么？',
    whatIs: [
      'JSON 转 YAML 转换器会把 JSON 文档改写成 YAML。两种格式都能描述对象、数组、字符串、数字、布尔值和 null。YAML 常用缩进代替花括号和引号，因此往往更易读。团队在把接口示例搬进 Kubernetes 清单、GitHub Actions 工作流、Ansible playbook 或 Helm values 时，经常需要这种转换。',
      'JSON 是 HTTP 接口的默认语言，YAML 则是许多基础设施工具的默认语言。手工把 JSON 抄进 YAML 文件又慢又容易出错，尤其是遇到嵌套数组时。自动转换会保留结构，让你把注意力放在配置含义而不是标点上。',
      '当你导出服务响应并需要写入文档、根据现有 JSON 配置起草 CI 任务，或比较两个生态如何序列化同一模型时，这个转换器都很有用。如果 JSON 无效，转换会停止，避免生成误导性的 YAML。',
      'YAML 也有自己的陷阱，包括对缩进敏感和隐式类型转换。转换后，提交前请复查布尔值、数字和多行字符串。如果同事发回 YAML，可以用 YAML 转 JSON 工具回到应用已经能解析的格式。',
    ],
    howToHeading: '如何把 JSON 转为 YAML',
    howToSteps: [
      '把合法 JSON 粘贴到转换器中。对象、数组和嵌套文档都受支持。',
      '检查生成的 YAML，确认缩进、列表，以及可能被 YAML 解释为布尔值或数字的字段。',
      '把 YAML 复制到清单、工作流或笔记中。如果后续工具要求严格 JSON，可以再转回去。',
    ],
    faqs: [
      { question: 'YAML 是 JSON 的超集吗？', answer: '大多数 JSON 文档也是合法 YAML，但两者在实践中并不完全相同。转换会把 JSON 改写成常见 YAML，方便人工编辑。' },
      { question: 'YAML 注释能在 JSON 往返后保留吗？', answer: '不能。JSON 没有注释。如果先把 YAML 转成 JSON 再转回来，注释和部分风格会丢失。' },
      { question: '可以把 JSON 数组转成 YAML 吗？', answer: '可以。顶层数组会变成 YAML 列表，嵌套数组和对象也会保留。' },
      { question: '为什么转换后字符串变成了布尔值？', answer: 'YAML 可能把未加引号的 yes、no、on、off 当作布尔值。如果必须保留原文，请给这些字符串加上引号。' },
    ],
    relatedPaths: ['/yaml-to-json-converter', '/yaml-prettify', '/json-prettify', '/json-to-toml'],
  },

  '/yaml-to-json-converter': {
    seoTitle: 'YAML 转 JSON — 解析 YAML 并导出 JSON',
    metaDescription: '在线将 YAML 转换为 JSON。把 Kubernetes、CI 和应用配置解析成可供接口、脚本和校验器使用的 JSON。',
    whatIsHeading: 'YAML 转 JSON 转换器是什么？',
    whatIs: [
      'YAML 转 JSON 转换器会解析 YAML 文档并输出等价 JSON。当工具、接口或脚本只接受 JSON，而你的真实来源是 YAML 配置时，这就很有用。Kubernetes 清单、Docker Compose 文件、OpenAPI 文档和 CI 流水线常常以 YAML 保存，之后再交给基于 JSON 的校验器或看板使用。',
      'YAML 便于编辑，也容易写错一点。缩进错误、制表符和不一致的列表都会让解析失败。转成 JSON 后，你会得到更严格的表示，许多语言都能用标准库解析。如果转换失败，说明 YAML 需要先修好，才能进入生产。',
      '开发者在调试 Helm values、把配置交给 JSON Schema 检查，或把工作流粘贴到只展示 JSON 的系统时，会用到这个工具。它也适合教学：学生可以看到同一份数据在两种语法中的样子。',
      '请记住，YAML 的锚点、别名和注释在 JSON 中并不存在。锚点会被展开成重复值，注释会消失。转换后，如果需要检查可以再格式化 JSON；如果需要紧凑载荷，也可以再压缩。',
    ],
    howToHeading: '如何把 YAML 转为 JSON',
    howToSteps: [
      '把 YAML 文档粘贴到输入区，包括嵌套映射和列表。',
      '等待解析器生成 JSON。如果 YAML 无效，先修正缩进或引号再重试。',
      '把 JSON 复制到脚本、接口客户端或校验器中。如果需要更易读的视图，可继续使用 JSON 格式化工具。',
    ],
    faqs: [
      { question: 'YAML 转 JSON 会保留注释吗？', answer: '不会。JSON 无法表示注释，因此输出中会省略它们。' },
      { question: 'YAML 锚点和别名会怎样处理？', answer: '它们会被解析成具体值。JSON 输出会重复展开后的数据，而不是保留别名语法。' },
      { question: '可以转换多文档 YAML 文件吗？', answer: '这个转换器面向单个 YAML 文档。请拆分多文档文件，再分别转换。' },
      { question: '为什么我的 YAML 解析失败？', answer: '用制表符缩进、冒号后缺少空格，以及列表标记不一致，都是常见原因。YAML 要求使用空格缩进。' },
    ],
    relatedPaths: ['/json-to-yaml-converter', '/yaml-prettify', '/json-prettify', '/toml-to-json'],
  },

  '/json-to-csv': {
    seoTitle: 'JSON 转 CSV — 把 JSON 数组导出为表格',
    metaDescription: '在线将 JSON 转换为 CSV，并自动识别表头。把对象数组变成可供 Excel、Sheets 和数据清洗使用的 CSV。',
    whatIsHeading: 'JSON 转 CSV 转换器是什么？',
    whatIs: [
      'JSON 转 CSV 转换器会把结构化 JSON 展平成逗号分隔的行，方便表格工具打开。JSON 适合嵌套的应用数据，CSV 适合 Excel、Google Sheets、数据导入和快速核对。当接口返回对象数组时，转成 CSV 后就可以排序、筛选，并分享给不阅读 JSON 的同事。',
      '转换器会检查对象键，并把它们用作列名。每个对象变成一行。当数组中的记录形状相近时效果最好，例如用户、发票、日志事件或商品导出。嵌套对象可能会被序列化进一个单元格；如果需要每个字段单独成列，请先展平深层载荷。',
      '分析师、支持团队和开发者在导出搜索结果、准备一次性报告，或检查接口是否漏字段时，会用到 JSON 转 CSV。它比为一时检查写一次性脚本更快，并且原始 JSON 仍然保留，方便你换一种流程再转一次。',
      'CSV 对值中的逗号、引号和换行有引用规则。正确的转换器会处理这些情况，让文件能在表格中干净打开。导出之后，如果还需要校验源载荷，或转成 YAML 做配置评审，仍然可以回到 JSON 工具。',
    ],
    howToHeading: '如何把 JSON 转为 CSV',
    howToSteps: [
      '粘贴对象数组，或包含表格记录的对象。',
      '检查生成的 CSV 表头和行，确认嵌套值出现在你预期的列中。',
      '复制或下载 CSV，并在 Excel、Google Sheets 或数据流水线中打开。',
    ],
    faqs: [
      { question: '什么样的 JSON 最适合转成 CSV？', answer: '键比较一致的对象数组效果最好。每个键成为一列，每个对象成为一行。' },
      { question: '嵌套对象如何处理？', answer: '嵌套值通常会被序列化进单个单元格。如果需要每个嵌套字段单独成列，请先展平 JSON。' },
      { question: '值里的逗号会破坏 CSV 吗？', answer: '正确的转换器会给包含逗号、引号或换行的字段加上引号，以便表格应用解析。' },
      { question: '这个工具能把 CSV 转回 JSON 吗？', answer: '这个页面专注于 JSON 转 CSV。如果需要反向转换，请使用专门的 CSV 流程或脚本。' },
    ],
    relatedPaths: ['/json-prettify', '/json-to-yaml-converter', '/list-converter', '/json-diff'],
  },

  '/yaml-prettify': {
    seoTitle: 'YAML 格式化 — 在线美化并校验 YAML',
    metaDescription: '在线格式化和美化 YAML。整理缩进，检查 Kubernetes 与 CI 配置，并在部署前发现 YAML 语法错误。',
    whatIsHeading: 'YAML 格式化工具是什么？',
    whatIs: [
      'YAML 格式化工具也叫 YAML 美化器，会用一致的缩进和结构重写 YAML 文档。YAML 对空白敏感，一份“看起来差不多”的文件仍可能在 CI 中失败。格式化后，列表、映射和嵌套块更容易浏览，也更容易发现落在错误层级的键。',
      '当 Kubernetes apply 失败、GitHub Actions 工作流无法启动，或聊天里复制的片段丢失缩进时，团队会把 YAML 贴进格式化工具。格式化器会先解析文档。如果 YAML 无效，你就有机会在集群或流水线拒绝它之前修好。',
      '整齐的 YAML 也更容易在拉取请求中评审。一致缩进能减少因混用空格造成的嘈杂差异。格式化之后，如果校验器或脚本需要更严格语法，可以再转成 JSON；如果起点是接口示例，也可以把 JSON 转回 YAML。',
      '格式化不能替代模式校验。一份文档可以是合法 YAML，却不是合法的 Kubernetes 资源。先用格式化工具清理语法和可读性，再运行平台对应的模式检查或 linter。',
    ],
    howToHeading: '如何美化 YAML',
    howToSteps: [
      '把 YAML 配置、清单或片段粘贴到输入区。',
      '让格式化器解析文档，并用一致缩进重写。',
      '把整理后的 YAML 复制回仓库，再运行平台专用的校验或部署步骤。',
    ],
    faqs: [
      { question: 'YAML 格式化工具会校验 Kubernetes 模式吗？', answer: '不会。它检查 YAML 语法并提升可读性。模式检查请使用 kubeconform、kubeval 或平台自带的 linter。' },
      { question: '为什么 YAML 对空格这么敏感？', answer: 'YAML 用缩进表达嵌套。缩进错误的键会变成错误父节点的子项，或者导致文件无法解析。' },
      { question: '包含注释的 YAML 可以格式化吗？', answer: '许多 YAML 文件都包含注释。格式化后请检查输出，确认注释仍在你预期的位置。' },
      { question: '格式化前应该先把 YAML 转成 JSON 吗？', answer: '只有下一步工具要求 JSON 时才需要。编辑清单和工作流时，直接保留 YAML 并格式化即可。' },
    ],
    relatedPaths: ['/yaml-to-json-converter', '/json-to-yaml-converter', '/json-prettify', '/docker-run-to-docker-compose-converter'],
  },

  '/jwt-parser': {
    seoTitle: 'JWT 解析与解码 — 检查 JSON Web Token 的头部和载荷',
    metaDescription: '在线解码 JWT，检查头部、载荷以及 exp、iat、iss、aud 等声明。在浏览器本地解析 JSON Web Token。',
    whatIsHeading: 'JWT 解析器是什么？',
    whatIs: [
      'JWT 解析器会把 JSON Web Token 拆成三段 Base64URL，并把头部和载荷解码成可读 JSON。JWT 通常长这样：`xxxxx.yyyyy.zzzzz`，分别是头部、载荷和签名。头部描述算法，载荷携带主题、签发者、受众、签发时间和过期时间等声明。签名用于保护完整性，但解码前两段并不需要密钥。',
      '登录失败、接口返回 401，或令牌比预期更早过期时，开发者会解码 JWT。直接看到原始声明比猜测更快。你可以确认 `exp` 是否以秒为单位、`aud` 是否匹配你的接口，以及自定义角色声明是否存在。这个解析器是诊断工具，不能替代服务端的签名校验。',
      '不要因为载荷可读就把它当作可信数据。任何人都可以伪造未签名或错误签名的令牌。生产系统必须用可信库校验签名、算法、签发者、受众和过期时间。这个页面适合在开发、支持和故障响应中检查令牌。',
      'JWT 经常出现在 Authorization 头、Cookie 和 OAuth 回调中。解码之后，你可能还需要用日期时间转换器处理时间戳，或用 Base64 解码相关值。不要把密钥和生产令牌放进共享截图；如果令牌已经暴露，请立即轮换凭据。',
    ],
    howToHeading: '如何解码 JWT',
    howToSteps: [
      '把完整 JWT 粘贴到解析器中，包含两个点号。除非工具会自动去掉，否则不要带上 `Bearer ` 前缀。',
      '阅读解码后的头部和载荷，检查 `alg`、`typ`、`exp`、`iat`、`iss`、`sub` 以及任何自定义声明。',
      '如有需要先转换 Unix 时间戳，再在应用中用正确的密钥或公钥校验签名。不要仅凭解码结果信任声明。',
    ],
    faqs: [
      { question: '解码 JWT 会校验签名吗？', answer: '不会。解码只会展示头部和载荷。签名校验需要密钥或公钥，并且必须在可信服务端完成。' },
      { question: '把生产 JWT 粘贴到在线解析器安全吗？', answer: '请把令牌当作凭据。优先在本地或可信环境中处理，不要把有效令牌粘贴到你无法控制的页面。如果已经暴露，请轮换令牌。' },
      { question: '为什么我的令牌有三段？', answer: '标准 JWT 包含由点号分隔的头部、载荷和签名。如果缺少某一段，这个值可能被截断，或者根本不是 JWT。' },
      { question: 'exp 声明是什么意思？', answer: '`exp` 是过期时间，通常是以秒为单位的 Unix 时间戳。超过该时刻后，正确实现的校验器会拒绝这个令牌。' },
      { question: '这个工具能创建或签发 JWT 吗？', answer: '这个页面只做解析和解码。签发应放在身份提供方或后端，并使用经过验证的 JWT 库。' },
    ],
    relatedPaths: ['/base64-string-converter', '/date-converter', '/encryption', '/token-generator'],
  },

  '/base64-string-converter': {
    seoTitle: 'Base64 编码与解码 — 在线转换字符串',
    metaDescription: '在线编码或解码 Base64 字符串。为接口、Data URL、Basic Auth 和调试在文本与 Base64 之间互相转换。',
    whatIsHeading: 'Base64 编码是什么？',
    whatIs: [
      'Base64 编码用字母、数字、加号和斜杠组成的安全字母表表示二进制或文本数据，并可选填充。它不是加密，任何人都能解码 Base64 字符串。当协议要求文本、需要在 HTML 或 CSS 中嵌入小资源，或检查从请求头、JWT 和配置文件复制来的值时，开发者会用到 Base64。',
      'Base64 字符串编码和解码是最常见的开发工具之一，因为这种格式到处都是：HTTP Basic 认证、邮件附件、Data URL、Kubernetes Secret 和浏览器存储转储。当一个值看起来像以 `=` 结尾的随机字符时，解码后常常会露出 JSON、用户名密码组合或纯文本。',
      '这个工具支持双向转换。接口或夹具需要 Base64 时进行编码；需要阅读系统保存的内容时进行解码。如果输入不是合法 Base64，解码器会报错，而不是返回乱码。处理文件和图片时，请使用 Base64 文件转换器。',
      '请记住，Base64 大约会让体积增加三分之一。它是传输编码，不是压缩方案，也不是安全控制。如果需要保密，请使用真正的加密。如果需要 URL 安全变体，请确认接收方是否期望 Base64URL，它会替换 `+` 和 `/`。',
    ],
    howToHeading: '如何编码或解码 Base64',
    howToSteps: [
      '选择编码或解码，然后把文本或 Base64 字符串粘贴到输入区。',
      '阅读转换结果。如果解码失败，检查是否缺少填充、是否使用了 URL 安全字符，或复制内容是否被截断。',
      '把结果复制到请求头、夹具或调试器中。如果来源是图片或二进制文件，请改用文件转换器。',
    ],
    faqs: [
      { question: 'Base64 是一种加密吗？', answer: '不是。Base64 是可逆编码，对能读到字符串的人没有任何隐藏作用。' },
      { question: '为什么我的 Base64 字符串以等号结尾？', answer: '填充使用 `=`，让编码后的长度成为 4 的倍数。有些系统会省略填充，尤其是 Base64URL。' },
      { question: 'Base64 和 Base64URL 有什么区别？', answer: 'Base64URL 把 `+` 换成 `-`、把 `/` 换成 `_`，以便更安全地用于 URL 和文件名。JWT 使用 Base64URL。' },
      { question: '可以用这个工具解码 Kubernetes Secret 吗？', answer: 'Kubernetes 以 Base64 保存 Secret 值。解码会露出原文，因此请把输出当作敏感数据处理。' },
    ],
    relatedPaths: ['/base64-file-converter', '/url-encoder', '/jwt-parser', '/basic-auth-generator'],
  },

  '/base64-file-converter': {
    seoTitle: 'Base64 文件转换器 — 把文件和图片编码为 Base64',
    metaDescription: '将文件和图片转换为 Base64，或把 Base64 解码回文件。适用于 Data URL、测试夹具和嵌入小型资源。',
    whatIsHeading: 'Base64 文件转换器是什么？',
    whatIs: [
      'Base64 文件转换器可以把文件变成 Base64 字符串，也可以把 Base64 字符串还原成可下载文件。当你需要小图片的 Data URL、测试夹具，或二进制资源的文本安全表示时，这就很有用。与字符串转换器不同，这个工具可以处理上传文件，并重建原始字节。',
      '前端开发者在没有 CDN 的情况下做原型时，会编码图标或示例图片。测试工程师会解码接口响应中的 Base64 块，确认文件类型。支持团队有时会在工单里收到 Base64 载荷，需要把它打开成 PDF 或图片。基于浏览器的转换器可以避免为这些一次性任务安装本地工具。',
      '大文件会产生很长的 Base64 字符串，因此这个流程更适合中小型资源。把巨大文件嵌进 HTML 或 JSON 会增加载荷体积和内存占用。生产媒体通常更适合普通文件 URL。只有周围系统要求文本时，才使用 Base64。',
      '编码文件之后，你可以把它包成 `data:image/png;base64,...` 这样的 Data URL。解码之后，打开文件并确认它与原件一致。如果只需要转换文本，Base64 字符串转换器更简单。',
    ],
    howToHeading: '如何把文件转为 Base64',
    howToSteps: [
      '根据转换方向上传文件，或粘贴 Base64 字符串。',
      '等待转换完成，然后检查 Base64 输出或重建后的文件信息。',
      '复制 Base64 文本，或下载解码后的文件。不要在共享电脑上处理敏感文档。',
    ],
    faqs: [
      { question: '可以把图片转成 Data URL 吗？', answer: '可以。先编码图片，再在结果前加上正确的 MIME 类型，例如 `data:image/png;base64,`。' },
      { question: '有文件大小限制吗？', answer: '实际限制取决于浏览器内存。特别大的文件会生成特别长的 Base64 字符串，并可能卡住标签页。' },
      { question: 'Base64 能保留原始文件字节吗？', answer: '在正确编码和解码的情况下可以。解码后下载的文件应与原文件一致。' },
      { question: '应该把生产文件以 Base64 存进数据库吗？', answer: '通常不应该。对象存储或文件路径更高效。Base64 更适合传输、夹具和小型嵌入。' },
    ],
    relatedPaths: ['/base64-string-converter', '/url-encoder', '/svg-placeholder-generator', '/mime-types'],
  },

  '/url-encoder': {
    seoTitle: 'URL 编码与解码 — 对查询字符串做百分号编码',
    metaDescription: '在线编码或解码 URL 格式字符串。安全地对查询参数、路径和表单值进行百分号编码。',
    whatIsHeading: 'URL 编码是什么？',
    whatIs: [
      'URL 编码也叫百分号编码，会把不安全字符替换成百分号加两位十六进制数字。空格变成 `%20`；当 `&`、`=`、`?` 属于值而不是 URL 语法时，也需要转义。如果不编码，包含 `&` 的查询参数可能被拆成两个参数，从而破坏接口调用。',
      '开发者在构造搜索链接、OAuth 回调地址、webhook 回调和签名请求时会编码 URL。当日志或地址栏显示 `%3A%2F%2F` 而不是 `://` 时，则需要解码。专用编码器比手工替换更可靠，因为它能一致处理 Unicode 和保留字符。',
      '这个工具支持双向转换。粘贴纯文本即可编码成查询字符串，或粘贴已编码值以阅读原文。它适合排查重定向失败、加号变成空格，或非英文路径乱码等问题。',
      'URL 编码不同于 Base64。编码让字符串能安全放进 URL，Base64 让二进制数据能安全表示为文本。如果你在构造完整 URL，应对每个组成部分分别编码，而不是编码整个地址，否则可能会把 URL 需要的 `://` 和 `/` 也转义掉。',
    ],
    howToHeading: '如何编码或解码 URL 字符串',
    howToSteps: [
      '把原始值或百分号编码字符串粘贴到工具中。',
      '选择编码或解码并检查输出，确认只转换了目标组成部分。',
      '把结果复制到链接、请求或日志分析中。如果需要查看协议、主机和查询参数，请使用 URL 解析器。',
    ],
    faqs: [
      { question: '应该编码整个 URL，还是只编码查询值？', answer: '应编码各个组成部分，尤其是查询值。编码整个 URL 可能会转义必须保持原样的字符，例如 `://`。' },
      { question: '空格用 %20 和 + 有什么区别？', answer: '`%20` 是标准百分号编码。`+` 在 `application/x-www-form-urlencoded` 正文中常常表示空格。请按上下文解码。' },
      { question: 'URL 编码能处理 Unicode 吗？', answer: '可以。非 ASCII 字符会先按 UTF-8 字节编码，再做百分号编码。' },
      { question: '为什么解码后的字符串里还有百分号？', answer: '这个值可能被编码了两次。如果结果看起来仍像百分号编码，请再解码一次。' },
    ],
    relatedPaths: ['/url-parser', '/base64-string-converter', '/html-entities', '/slugify-string'],
  },

  '/url-parser': {
    seoTitle: 'URL 解析器 — 拆分协议、主机、路径、查询和哈希',
    metaDescription: '把 URL 解析为协议、来源、主机、端口、路径、查询参数、用户名和哈希。快速排查重定向和接口地址问题。',
    whatIsHeading: 'URL 解析器是什么？',
    whatIs: [
      'URL 解析器会把网址拆成协议、用户名、密码、主机、端口、路径、查询字符串和哈希。URL 看起来简单，但少一个斜杠、多一个意外端口，或查询值编码不正确，都可能导致重定向错误。解析之后，这些部分会变得可见，方便你比较原本想要的地址和浏览器实际请求的地址。',
      '开发者在调试 OAuth 回调、CORS 来源、反向代理路径和跟踪参数时会用到 URL 解析器。把 `origin` 和 `pathname` 分开查看，有助于确认两个地址是否共享协议、主机和端口。把查询参数列成键值，也比面对一整段编码字符串更容易核对。',
      '支持工程师收到损坏链接时，以及学生学习 URL 结构时，这个工具都很有用。粘贴示例地址，检查每个字段，并复制你需要的部分。如果某个参数是百分号编码，先把它单独拿出来，再用 URL 编码工具解码。',
      '解析器不会请求这个 URL，也不会检查服务器是否在线，它只解释字符串。因此你可以在本地检查内部地址，只要不要把凭据粘贴到不可信环境。解析之后，你可以重建清理后的 URL，或为身份提供方记录预期回调地址。',
    ],
    howToHeading: '如何解析 URL',
    howToSteps: [
      '粘贴完整 URL，包括 `https://` 这样的协议。',
      '检查提取出的协议、主机、端口、路径、查询参数和哈希。',
      '复制你需要的字段；如果某个查询值是百分号编码，再单独解码它。',
    ],
    faqs: [
      { question: 'host 和 origin 有什么区别？', answer: 'host 是主机名加可选端口。origin 是协议、主机和端口的组合，浏览器会用它做同源检查。' },
      { question: '解析器能读取查询参数吗？', answer: '可以。它会把查询字符串拆成键和值，方便逐项检查。' },
      { question: '解析器会跟随重定向吗？', answer: '不会。它只分析 URL 文本。如果需要查看重定向链，请使用 HTTP 客户端。' },
      { question: '为什么解析失败？', answer: '字符串可能缺少协议、包含空格，或被截断。请粘贴完整的绝对 URL 后重试。' },
    ],
    relatedPaths: ['/url-encoder', '/basic-auth-generator', '/user-agent-parser', '/safelink-decoder'],
  },

  '/crontab-generator': {
    seoTitle: 'Cron 表达式生成器 — 创建并校验 Crontab 调度',
    metaDescription: '在线生成并校验 cron 表达式。为 Linux、CI 和 Kubernetes CronJob 提供人类可读的 crontab 说明。',
    whatIsHeading: 'Cron 表达式生成器是什么？',
    whatIs: [
      'Cron 表达式用五个或六个字段描述重复调度，例如分钟、小时、日期、月份和星期。Linux crontab、CI 流水线、Kubernetes CronJob 和许多 SaaS 调度器都会用到 cron。这种语法很紧凑，也很容易读错：`0 9 * * 1-5` 表示工作日 09:00，而字段放错位置可能让任务每分钟都跑一次。',
      'Cron 生成和校验工具能帮你写出表达式，并用白话读回来。这个反馈循环可以避免昂贵错误，例如备份从不执行，或报告在夜里每小时触发。你可以从已知模式出发，调整一个字段，并在把调度贴进生产之前确认人类可读说明。',
      '这个工具适合并不每天写 cron 的开发者、SRE 和分析师，也适合需要确认拉取请求会安排什么任务的评审者。不同平台会扩展秒、年，或 `@daily` 这类特殊标记。请始终核对运行环境期望的方言。',
      '生成表达式之后，请先在预发环境测试，并观察最初几次运行。时区很重要：按 UTC 写的调度不会自动匹配本地办公时间，除非主机或 CronJob 就是这样配置的。排查漏跑时，可以用日期时间转换器翻译时间戳。',
    ],
    howToHeading: '如何生成 cron 表达式',
    howToSteps: [
      '输入或调整分钟、小时、日期、月份和星期字段。',
      '阅读人类可读说明，确认它符合预期调度。',
      '把表达式复制到 crontab、CI 或 Kubernetes CronJob，并核对运行器的时区。',
    ],
    faqs: [
      { question: 'cron 表达式有几个字段？', answer: '经典 crontab 使用五个字段。有些系统会增加秒或年。粘贴表达式前请先查看调度器文档。' },
      { question: 'cron 里的 * 是什么意思？', answer: '星号表示该字段的每一个可能值。例如小时字段中的 `*` 表示每小时。' },
      { question: '为什么我的 cron 任务在错误时间运行？', answer: '主机时区、夏令时变化，或六字段方言都是常见原因。请同时确认表达式和调度器时区。' },
      { question: '这个工具能替代生产监控吗？', answer: '不能。它帮助你编写和阅读表达式。你仍然需要日志和告警来确认任务确实运行了。' },
    ],
    relatedPaths: ['/date-converter', '/docker-run-to-docker-compose-converter', '/random-port-generator', '/chmod-calculator'],
  },

  '/regex-tester': {
    seoTitle: '正则表达式测试 — 用实时匹配调试 Regex',
    metaDescription: '在线用示例文本测试正则表达式。在上线前调试 JavaScript 正则、捕获组和标志位。',
    whatIsHeading: '正则表达式测试工具是什么？',
    whatIs: [
      '正则测试工具让你编写正则表达式，把它应用到示例文本，并立即看到匹配结果。正则很强大，也很不宽容。少一个转义、量词过于贪婪，或标志位选错，都可能匹配过多、过少，或完全匹配不到。用真实样例测试，比先上线再等缺陷报告更快。',
      '开发者在校验邮箱、从日志提取 ID、改写 URL 或解析配置行时，会用到正则测试。捕获组会显示匹配中可复用的部分。全局、忽略大小写和多行等标志会改变结果，因此好的测试工具会把这些选项明确展示出来。',
      '这个工具面向 JavaScript 正则，它们出现在浏览器、Node.js 和许多前端校验器中。其他语言语法相近，但有重要差异，因此把模式复制到 Python、Go 或 PCRE 之前，请先确认方言。先用小样例，再补充空字符串、Unicode 和意外标点等边界情况。',
      '正则并不总是正确工具。解析 JSON、HTML 和编程语言时，真正的解析器更安全。正则适合局部文本模式，并把表达式和测试放在一起记录。如果需要回顾 `\\d`、`+` 或前瞻等记号，可以打开下方链接的正则速查表。',
    ],
    howToHeading: '如何测试正则表达式',
    howToSteps: [
      '输入模式，并选择需要的标志，例如全局匹配或忽略大小写。',
      '粘贴同时包含应匹配和不应匹配内容的示例文本。',
      '检查匹配结果和捕获组，持续调整模式，直到边界情况表现正确。',
    ],
    faqs: [
      { question: '这个测试工具使用哪种正则方言？', answer: '它使用浏览器中的 JavaScript 正则引擎。其他语言对后行断言、Unicode 或命名分组的处理可能不同。' },
      { question: '全局标志有什么作用？', answer: '全局标志会找出全部匹配，而不是在第一次匹配后停止。扫描整份文档时必须打开它。' },
      { question: '为什么我的模式匹配得比预期更多？', answer: '量词默认是贪婪的，未转义的点号几乎匹配任意字符。请收紧模式，或把量词改成懒惰匹配。' },
      { question: '正则能可靠解析 HTML 或 JSON 吗？', answer: '不能可靠做到。嵌套语言请使用真正的解析器。正则最适合扁平文本模式。' },
    ],
    relatedPaths: ['/regex-memo', '/slugify-string', '/text-diff', '/case-converter'],
  },

  '/uuid-generator': {
    seoTitle: 'UUID 生成器 — 在线创建随机 UUID v4 标识',
    metaDescription: '在线生成 UUID v4 标识。为数据库、接口、测试和分布式系统创建一个或多个通用唯一 ID。',
    whatIsHeading: 'UUID 生成器是什么？',
    whatIs: [
      'UUID 是 128 位标识，写成带连字符的 32 个十六进制数字，例如 `550e8400-e29b-41d4-a716-446655440000`。第 4 版 UUID 由随机值生成，广泛用作主键、请求 ID 和关联 ID。UUID 生成器可以快速创建这些值，不必手工编造标识。',
      '当多个服务独立创建记录、无法共享自增计数器时，UUID 很有用。对实际工作负载来说，碰撞概率极低。开发者会为数据库种子、测试夹具、幂等键和示例接口载荷生成 UUID。',
      '这个工具可以生成一个标识，也可以批量生成。你可以复制单个 UUID 到配置中，或把列表复制到表格或种子脚本。如果需要可排序标识，可以考虑 ULID。如果需要自定义字母表的短随机字符串，请使用令牌生成器。',
      'UUID 是标识，不是密钥。除非你的安全模型把它当作不可猜测并保持私密，否则不要把 UUID 当作密码或 API 密钥。认证令牌应使用专用令牌工具生成高熵秘密，并以哈希形式保存。',
    ],
    howToHeading: '如何生成 UUID',
    howToSteps: [
      '选择需要的 UUID 数量，以及工具提供的格式选项。',
      '生成标识并检查输出列表。',
      '把单个 UUID 或整批结果复制到数据库种子、测试或接口请求中。',
    ],
    faqs: [
      { question: 'UUID v4 能保证唯一吗？', answer: '对实际用途来说它们足够唯一，因为随机空间非常大。需要硬性保证的系统仍应在数据库中强制唯一约束。' },
      { question: 'UUID 和 ULID 有什么区别？', answer: 'UUID 支持更广泛。ULID 可按时间做字典序排序，有助于索引和日志排序。' },
      { question: '可以把 UUID 当作密钥吗？', answer: 'UUID 是标识。密钥请使用专用令牌生成器，并且不要把凭据写入日志。' },
      { question: '为什么有些 UUID 使用大写字母？', answer: '十六进制数字可以用大写或小写书写。许多系统两者都接受，但小写是常见约定。' },
    ],
    relatedPaths: ['/ulid-generator', '/token-generator', '/mac-address-generator', '/password-strength-analyser'],
  },

  '/date-converter': {
    seoTitle: '时间戳转换器 — Unix 时间与日期、ISO 8601 互转',
    metaDescription: '在线将 Unix 时间戳转换为可读日期，或反向转换。支持秒、毫秒、ISO 8601 和本地时区。',
    whatIsHeading: '时间戳转换器是什么？',
    whatIs: [
      '时间戳转换器在 Unix 时间和人类可读日期之间互转。Unix 时间统计从 1970 年 1 月 1 日 UTC 起经过的秒数或毫秒数。日志、JWT、数据库和接口常常保存这个数字，因为它紧凑且与时区无关。人们需要转换器来判断 `1710000000` 是合理的过期时间，还是被当成秒处理的毫秒值。',
      '调试令牌过期、比较不同系统的日志，或为测试准备夹具时，这个日期时间转换器都很有用。你可以粘贴时间戳，阅读 UTC 和本地解释，并复制 ISO 8601 字符串用于文档。反向也很常见：选择一个日期，得到接口期望的 Unix 值。',
      '时区错误是常见的生产缺陷来源。时间戳表示一个瞬间，本地时钟读数则不是。请始终确认系统保存的是秒还是毫秒，以及显示时间是 UTC 还是本地时间。JWT 的 `exp` 和 `iat` 通常是秒，而 JavaScript 的 `Date.now()` 返回毫秒。',
      '转换之后，你可以把结果粘贴到 JWT 解析器、cron 评审或缺陷报告中。如果要比较两个事件，请先把它们转换到同一时区，再判断先后。',
    ],
    howToHeading: '如何转换时间戳',
    howToSteps: [
      '粘贴 Unix 时间戳，或输入日历日期和时间。',
      '确认该值是秒还是毫秒，然后阅读 UTC 和本地结果。',
      '把转换后的日期、ISO 字符串或时间戳复制到日志、令牌调试或测试夹具中。',
    ],
    faqs: [
      { question: '如何区分秒和毫秒？', answer: '当前以秒为单位的 Unix 时间戳是 10 位，毫秒时间戳是 13 位。如果日期落在 1970 年或遥远的未来，单位很可能错了。' },
      { question: '什么是 ISO 8601？', answer: 'ISO 8601 是标准日期时间格式，例如 `2026-12-20T08:15:00Z`。末尾的 `Z` 表示 UTC。' },
      { question: '转换器会使用我的本地时区吗？', answer: '它可以同时显示 UTC 和本地时间。比较系统时用 UTC，与用户沟通时用本地时间。' },
      { question: '为什么 JWT 过期时间看起来不对？', answer: 'JWT 的 `exp` 通常以秒为单位。如果把它当成毫秒，日期会显示在 1970 年附近。' },
    ],
    relatedPaths: ['/jwt-parser', '/crontab-generator', '/chronometer', '/eta-calculator'],
  },

  '/docker-run-to-docker-compose-converter': {
    seoTitle: 'Docker Run 转 Compose — 把 docker run 转成 Compose YAML',
    metaDescription: '将 docker run 命令转换为 docker-compose.yml。把端口、卷、环境变量和重启标志翻译成 Compose YAML。',
    whatIsHeading: 'Docker Run 转 Compose 转换器是什么？',
    whatIs: [
      'Docker Run 转 Compose 转换器会把 `docker run` 命令改写成 `docker-compose.yml` 服务。很长的 run 命令会把端口、卷、环境变量、网络和重启策略堆在一行里。Compose 用 YAML 表达同样的设置，更便于评审、提交和团队复用。',
      '当 README 只提供 `docker run`、需要把本地实验提升为可重复技术栈，或之后还要加入第二个服务时，开发者会用到这个转换器。与其手工翻译每个标志，不如粘贴命令，从生成的 Compose YAML 开始。',
      '转换器会映射 `-p`、`-v`、`-e`、`--name`、`--restart` 和 `--network` 等常见标志。不常见或厂商专用标志可能需要手工补全。运行 `docker compose up` 之前，请务必阅读生成文件，尤其是绑定挂载、特权模式和对外端口。',
      'Compose 也更适合文档和代码评审。YAML 服务块比折行的 shell 命令更能表达意图。转换之后，你可以格式化 YAML、添加健康检查，并固定镜像标签。如果之后收到同事发来的 Compose 文件，请把它留在版本控制中，而不是再转回一次性 run 命令。',
    ],
    howToHeading: '如何把 docker run 转为 Compose',
    howToSteps: [
      '粘贴完整的 `docker run` 命令，包括镜像名和标志。',
      '检查生成的 Compose YAML 中的端口、卷、环境变量和重启策略。',
      '将文件保存为 `docker-compose.yml`，补上转换器无法映射的部分，再用 Docker Compose 启动。',
    ],
    faqs: [
      { question: '转换器支持所有 docker run 标志吗？', answer: '它支持日常命令中的常见标志。少见或自定义标志可能需要手工加入 Compose 文件。' },
      { question: '使用环境文件的命令可以转换吗？', answer: '内联 `-e` 变量通常能干净映射。如果命令依赖本地 env 文件，转换后请在 Compose 服务中补充 `env_file`。' },
      { question: '生成的 Compose 文件应该提交吗？', answer: '评审之后可以提交。请固定镜像标签、去掉密钥，并把凭据放在环境变量或密钥存储中。' },
      { question: 'Docker Compose 和 docker compose 是一回事吗？', answer: '现代 Docker 以 `docker compose` 插件提供 Compose。旧安装使用独立的 `docker-compose` 二进制。YAML 格式的思路相同。' },
    ],
    relatedPaths: ['/yaml-prettify', '/crontab-generator', '/random-port-generator', '/chmod-calculator'],
  },

  '/llm-token-counter': {
    seoTitle: 'LLM Token 计数与成本估算 — 比较 GPT-6、Claude 5、Gemini 4、DeepSeek V4 和 Grok 4.7',
    metaDescription: '估算提示词 token，并比较 OpenAI GPT-6、Anthropic Claude 5、Google Gemini 4、DeepSeek V4 和 xAI Grok 4.7 的请求成本。计算在浏览器本地完成，并提供明确的估算方法和自定义单价。',
    whatIsHeading: 'LLM Token 计数与成本估算工具是什么？',
    whatIs: [
      'LLM Token 计数器会估算一段提示词或补全会消耗多少 token，再把估算结果换算成费用。服务商按 token 计费，而不是按字符或单词，因此看起来很短的提示词，如果包含代码、标点或很长的标识符，仍然可能很贵。这个页面会统计字符、单词和行数，再应用有说明的本地启发式方法，方便你在花费 API 额度之前比较模型。',
      '估算器会按空白和标点切分文本，再用类似常见 GPT 风格分词器的四字符规则近似子词。页面会标明这不是官方分词器。OpenAI、Anthropic、Google、DeepSeek 或 xAI 的官方计数可能不同，尤其是非英文文本、表情符号或密集源代码。规划时可以使用估算，发票必须精确时再以服务商分词器为准。',
      '得到 token 估算后，成本表会并排比较主要系列：OpenAI GPT-6.3 Astra、GPT-6.2 Sol 和 GPT-6 Luna；Anthropic Claude Opus 5.6、Claude Sonnet 5.6 和 Claude Haiku 5.5；Google Gemini Carbon 和 Gemini Hydrogen；DeepSeek-V4-Pro 和 DeepSeek-V4.1-Flash；以及 xAI Grok 4.7。每一行显示输入成本、输出成本、单次请求总成本和每 1000 次请求成本。你可以输入预期输出 token，或按提示词估算的倍数推导。自定义每百万 token 的输入和输出单价，可以模拟内部价目表。',
      '价格是参考快照，不是实时报价。页面会显示参考日期，并提醒牌价会变化、部分模型采用分档、高峰或长上下文价格，且批量或缓存输入折扣未计入。因为计算留在浏览器中，你可以粘贴内部提示词，而不必发给第三方估算服务。需要说明模型选择时，可以把摘要复制到工单、预算说明或设计文档中。',
    ],
    howToHeading: '三步估算 token 和成本',
    howToSteps: [
      '粘贴提示词或加载示例。查看字符、单词、行数和估算 token，并阅读估算方法说明。',
      '设置预期输出 token，或启用倍数。如有需要，可补充每百万 token 的自定义输入和输出单价。',
      '比较成本表，并复制摘要用于预算。在确定花费前，请再次核对服务商官方价格。',
    ],
    faqs: [
      { question: '这里的 token 数和 ChatGPT 或 Claude 完全一样吗？', answer: '不一样。这个工具使用有标明的本地启发式方法。官方分词器可能给出不同结果，尤其是代码、Unicode 或非英文文本。' },
      { question: '估算器会把我的提示词发给 API 吗？', answer: '不会。计数和成本计算完全在浏览器中进行，不会上传到 DevToolsAI，也不会发给模型服务商。' },
      { question: '为什么长提示词或高峰时段的实际账单可能和表格不同？', answer: '部分服务商公布分档、高峰或长上下文价格。本表使用 OpenAI 在 272K 输入 token 以内的标准价、Claude Haiku 5.5 在 100K token 及以内提示词的基础价、Grok 4.7 在 200K token 以下提示词的基础价，以及 DeepSeek V4 的高峰未命中缓存价（非高峰低 50%）。请求超过这些门槛时，请再核对服务商页面。' },
      { question: '可以模拟谈下来的企业单价吗？', answer: '可以。输入每百万 token 的自定义输入和输出价格后，表格会用相同 token 数增加一行自定义单价。' },
      { question: '成本包含缓存 token 或批量折扣吗？', answer: '不包含。比较使用表中列出的标准价、基础价或高峰未命中缓存价。缓存、批量和承诺用量折扣需要另行计算。' },
    ],
    relatedPaths: ['/prompt-template-editor', '/llm-json-fixer', '/llm-schema-generator', '/sse-stream-parser'],
  },

  '/json-to-types': {
    seoTitle: 'JSON 转 TypeScript、Go、Pydantic 和 Zod — 从 JSON 生成类型',
    metaDescription: '粘贴 JSON，生成 TypeScript 接口、Go 结构体、Pydantic 模型或 Zod schema。嵌套对象、可选字段和校验错误都留在浏览器中处理。',
    whatIsHeading: 'JSON 转类型工具是什么？',
    whatIs: [
      'JSON 转类型工具会读取示例对象或数组，并写出代码所需的类型定义。接口载荷、测试夹具和 webhook 正文常常先于 TypeScript 接口、Go 结构体、Pydantic 模型或 Zod schema 出现。根据真实 JSON 生成这些定义，比手工输入每个字段更快，也能减少文档和实现之间的偏差。',
      '这个工具接受 JSON 对象或数组，在文档无效时给出明确错误，并允许你在同一页面切换输出目标。TypeScript 可以生成 interface 或 type 别名。Go 输出包含 json 标签。Python 输出使用带类型标注的 Pydantic v2 BaseModel。Zod 输出会构建 z.object schema 以及推断出的 TypeScript 类型。你可以重命名根类型、把数组中缺失字段标为可选、把 null 保留为可空，并把嵌套对象提取成独立类型。',
      '示例预设覆盖嵌套对象和一组相似记录。数组很有用，因为真实接口常常在部分条目上省略可选键。打开可选字段处理后，只在部分对象中出现的键会在生成类型中变成可选。嵌套提取能让大型载荷更易读：profile 对象会变成独立类型，而不是内联一团。生成之后，把结果复制到编辑器，再按需要收紧名称或更严格的约束。',
      '转换在本地运行，因此你可以在受限电脑上检查私有载荷。它只能根据你粘贴的样例推断类型，无法知道 JSON 中没有体现的业务规则。把输出当作契约之前，请复查联合类型、以字符串保存的日期，以及数字 ID。如果之后还需要检查或压缩同一份文档，可以使用下方相关 JSON 工具。',
    ],
    howToHeading: '如何从 JSON 生成类型',
    howToSteps: [
      '粘贴合法 JSON，或加载示例对象/数组。先修正校验器提示的语法错误。',
      '选择 TypeScript、Go、Pydantic 或 Zod，然后设置根名称以及可选、可空或嵌套提取选项。',
      '把生成的类型复制到项目中，并调整样例无法推断的名称或更严格约束。',
    ],
    faqs: [
      { question: '如果 JSON 无效会怎样？', answer: '工具会显示校验错误，并且不会生成类型。请修正引号、逗号或括号后重新粘贴。' },
      { question: '对象数组如何处理？', answer: '转换器会合并各条目的键。打开相应选项后，部分条目缺失的字段可以标记为可选。' },
      { question: 'Go 输出会为可选字段使用指针吗？', answer: '打开可空或可选处理后，可选或可能为 null 的字段会生成为指针，以便区分缺失的 JSON 值。' },
      { question: '支持 Pydantic v1 吗？', answer: '生成器面向带标准类型标注的 Pydantic v2 BaseModel。如果仍在使用 v1，请自行调整校验器或 Config 类。' },
      { question: '可以从 JSON 数组根生成类型吗？', answer: '可以。数组根会根据所选目标生成条目类型，以及根别名或集合类型。' },
    ],
    relatedPaths: ['/json-prettify', '/json-to-csv', '/json-to-yaml-converter', '/json-diff'],
  },

  '/curl-to-code': {
    seoTitle: 'cURL 转 Fetch、Axios 和 Python Requests',
    metaDescription: '粘贴 curl 命令，生成 JavaScript fetch、Axios 或 Python requests 代码。支持请求头、JSON 正文、Basic Auth、查询标志和表单数据。',
    whatIsHeading: 'cURL 转代码工具是什么？',
    whatIs: [
      'cURL 转代码工具会把 shell 请求转换成应用代码。文档、浏览器导出和支持工单常常分享 curl 命令，因为它紧凑且容易粘贴。应用代码则需要把同样的方法、URL、请求头和正文表达成 fetch、Axios 或 Python requests。手工翻译标志很慢，尤其是涉及引号、续行或 JSON 载荷时。',
      '这个转换器会分词解析 curl 命令，包括使用反斜杠续行的多行命令。它理解 -X 或 --request、-H 或 --header、-d 及常见 --data 变体、-u 或 --user、-G 或 --get、查询字符串、JSON 正文和 -F 表单字段。示例预设覆盖带请求头的 GET，以及带 JSON 和授权信息的 POST。如果命令缺少 URL 或引号未闭合，页面会显示错误，而不是生成损坏代码。',
      '生成的片段是可读的起点。Fetch 输出包含基本的 ok 检查和 JSON 解析。Axios 输出使用单个配置对象。Python 输出使用 requests，并根据正文选择 json= 或 data=。重试、超时和密钥处理仍应放在你的应用中，而不是照搬 shell 命令。',
      '转换在浏览器中完成。当 curl 命令包含你不想贴到远程转换器的临时令牌时，这一点很有用。请把生成的 Authorization 头当作敏感信息。代码可用之后，可以用 JSON 工具格式化相关正文；如果请求属于营销流程，也可以用 UTM 生成器构造带标记的活动链接。',
    ],
    howToHeading: '如何把 curl 转为代码',
    howToSteps: [
      '粘贴 curl 命令，或加载 GET / POST 示例。请保留引号和续行。',
      '选择 fetch、Axios 或 Python requests，并检查生成的方法、请求头和正文。',
      '把片段复制到项目中，用环境变量替换密钥，并补上应用所需的错误处理。',
    ],
    faqs: [
      { question: '转换器会真正发出 HTTP 请求吗？', answer: '不会。它只把命令翻译成源代码。真正的请求仍由你的应用或 HTTP 客户端发出。' },
      { question: '支持 Windows 的 curl.exe 命令吗？', answer: '大多数标志相同。如果命令使用 caret 续行或 cmd 特有引号，请先整理成 POSIX 风格的 curl 命令。' },
      { question: 'HTTP Basic Auth 如何处理？', answer: '`-u user:password` 会在生成代码中变成 Authorization Basic 头，与 curl 的默认行为一致。' },
      { question: '如果 curl 命令使用了不常见标志怎么办？', answer: '常见请求标志会被映射。冷门或仅用于传输的标志可能被忽略，因此运行前请检查输出。' },
    ],
    relatedPaths: ['/json-prettify', '/basic-auth-generator', '/url-parser', '/http-status-codes'],
  },

  '/prompt-template-editor': {
    seoTitle: '提示词模板编辑与压缩 — 填写 {{变量}} 并缩短提示词',
    metaDescription: '用 {{variable}} 占位符编写提示词模板，预览渲染结果，并压缩空白或套话，同时查看实时 token 节省。',
    whatIsHeading: '提示词模板编辑器是什么？',
    whatIs: [
      '提示词模板编辑器让你先写一次可复用说明，之后再填入变化的部分。`{{language}}` 或 `{{customer_name}}` 这类占位符能保持结构稳定，同时替换细节。它适合代码评审提示、支持回复、SEO 简报，以及每天多次复用同一骨架的工作流。',
      '编辑器会检测唯一的 {{variable}} 名称，并为每个变量生成输入框。你输入值时，渲染后的提示词会立即更新。示例预设覆盖代码评审、支持回复和 SEO 简报，方便你在空白页之外看到占位符写法。未知占位符会继续显示在预览中，这样在把提示词复制给模型之前，缺失值会很明显。',
      '压缩是另一步，并且同样在本地完成。你可以合并重复空格、去掉行尾空白、减少多余空行、规范 Markdown 列表，并可选地去掉 please、kindly 这类常见套话。节省标记会显示压缩前后的字符数和估算 token，方便判断压缩是否真的有帮助。默认压缩比较保守：除非你打开套话清理，否则不会改写提示词含义。',
      '因为渲染和压缩都留在你的设备上，你可以起草包含内部产品名或客户上下文的提示词，而不必发给远程编辑器。你可以复制渲染结果或压缩结果。如果还需要成本估算，把最终文本粘贴到 LLM Token 计数器即可。如果提示词包含 JSON 示例，先用 JSON 工具格式化这些片段，让模型看到干净结构。',
    ],
    howToHeading: '如何编辑并压缩提示词模板',
    howToSteps: [
      '编写带 {{variable}} 占位符的模板，或加载示例预设。',
      '填写自动生成的变量输入，并检查实时渲染的提示词。',
      '选择压缩选项，查看节省标记，然后复制渲染结果或压缩结果。',
    ],
    faqs: [
      { question: '支持哪种占位符语法？', answer: '编辑器查找以字母或下划线开头、可包含数字的 {{variable}} 名称。花括号内的空格会被忽略。' },
      { question: '压缩会改变提示词含义吗？', answer: '空白和 Markdown 清理通常会保留原意。套话清理是可选的，可能去掉礼貌措辞，发送前请先检查结果。' },
      { question: 'token 节省是精确值吗？', answer: '不是。标记使用与 token 计数器同类的本地估算。官方分词结果可能不同。' },
      { question: '可以用不同值复用同一模板吗？', answer: '可以。修改变量输入后复制新的渲染提示词，模板本身保持不变。' },
    ],
    relatedPaths: ['/llm-token-counter', '/llm-json-fixer', '/sse-stream-parser', '/json-prettify'],
  },

  '/utm-link-builder': {
    seoTitle: '批量 UTM 链接生成器 — 带预设和 CSV 导出的活动链接',
    metaDescription: '为 Google Ads、邮件通讯、X、Product Hunt 和 Reddit 生成单条或批量 UTM 链接。保留查询参数和哈希，并可复制 URL 或导出 CSV。',
    whatIsHeading: 'UTM 链接生成器是什么？',
    whatIs: [
      'UTM 链接生成器会给 URL 加上活动参数，让分析工具能把访问归因到 source、medium 和 campaign。标准字段是 utm_source、utm_medium、utm_campaign、utm_term 和 utm_content。如果没有一致的生成器，团队常常会打错参数、丢掉已有查询字符串，或丢失落地页需要的哈希片段。',
      '这个工具支持单条 URL 或批量模式。批量模式下，你可以粘贴多个基础 URL，并定义多行活动参数；生成器会输出每一种组合。快捷预设会填入 Google Ads、邮件通讯、X / Twitter、Product Hunt 和 Reddit 的常见模式。小写和 slug 化开关能让活动名称保持一致。已有查询参数和哈希片段会被保留；无效 URL 会给出明确错误，而不是生成损坏链接。',
      '生成之后，你可以复制单条 URL、复制全部成功 URL，或导出包含基础 URL、活动、生成 URL 和错误信息的 CSV。当一次发布需要为合作方、广告和社交帖准备几十条带标记链接时，这份 CSV 很有用。因为工作在浏览器中完成，尚未发布的活动名称会留在你的电脑上，直到你决定分享。',
      'UTM 参数不能替代干净的落地页或正确的分析配置。请使用小写值、避免空格，并在整份报告周期内保持活动名称稳定。如果需要检查生成的 URL，可以打开 URL 解析器。如果某个值已经包含保留字符，可以先用 URL 编码工具处理，再粘贴到其他系统。',
    ],
    howToHeading: '如何生成 UTM 链接',
    howToSteps: [
      '输入一个基础 URL，或打开批量模式并粘贴多个 URL 和活动行。',
      '填写 UTM 字段或应用预设。可选地对值做 slug 化，并确认 URL 有效。',
      '复制单条链接、复制全部生成 URL，或导出 CSV 到活动表格。',
    ],
    faqs: [
      { question: '生成器会覆盖已有查询参数吗？', answer: '已有的非 UTM 参数会保留。如果某个 UTM 键已经存在，新值会替换它，以保持活动标记一致。' },
      { question: '哈希片段会保留吗？', answer: '会。例如 https://example.com/page#pricing 在添加 UTM 参数后仍会保留片段。' },
      { question: '批量模式会生成什么？', answer: '批量模式会生成基础 URL 与活动行的笛卡尔积，因此两个 URL 和两个活动会得到四条带标记链接。' },
      { question: 'UTM 值应该用小写吗？', answer: '小写 slug 值更容易在分析中归组。slug 化开关会自动应用这一约定。' },
    ],
    relatedPaths: ['/url-parser', '/url-encoder', '/slugify-string', '/og-meta-generator'],
  },

  '/svg-optimizer-converter': {
    seoTitle: 'SVG 优化与 JSX 转换 — 压缩 SVG、React 组件和 Data URI',
    metaDescription: '在浏览器中优化 SVG 标记，在浅色、深色或棋盘背景上预览，并复制带体积节省信息的 React JSX 或 Data URI 输出。',
    whatIsHeading: 'SVG 优化与转换工具是什么？',
    whatIs: [
      'SVG 优化器会删除不影响图形的标记：注释、XML 声明、编辑器元数据、专有属性和多余空白。设计工具经常导出冗长的 SVG。把这些多余文本发出去会增加页面体积，也会让差异对比变得嘈杂。谨慎的优化器会缩小文件，同时保持仍能渲染的合法 SVG。',
      '这个工具可以粘贴原始 SVG，显示经过净化的实时预览，并报告优化前后的字节大小以及节省百分比。预览背景包括浅色、深色和棋盘格，方便检查透明图标。优化选项可以单独开关，其中包括可选清理：根据宽高推导 viewBox，并在已有 viewBox 时移除这些尺寸属性。',
      '优化之后可以切换输出。优化后的 SVG 可直接用于 HTML 或雪碧图。React JSX 或 TSX 会把 stroke-width、fill-rule 等属性转成驼峰，把 class 映射为 className，并可添加 TypeScript SVG props。Data URI 输出同时提供 URL 编码和 Base64 的 data:image/svg+xml 值，以及 CSS background-image 片段。一键复制能让所选格式直接用于组件文件或样式表。',
      '优化器有意保持保守。它不会改写路径数据，也不会删除动画或无障碍可能需要的未知属性。无效标记会报错，而不是猜测修复。预览会先做净化，避免执行意外的可脚本内容。如果你需要的是简单占位图而不是优化后的图标，可以使用下方链接的 SVG 占位图生成器。',
    ],
    howToHeading: '如何优化并转换 SVG',
    howToSteps: [
      '粘贴 SVG 标记或加载示例图标，并确认预览在你偏好的背景上正常渲染。',
      '切换优化选项，比较原始大小和优化后大小。',
      '选择优化后的 SVG、React JSX / TSX 或 Data URI，然后把输出复制到项目中。',
    ],
    faqs: [
      { question: '优化会破坏我的 SVG 吗？', answer: '默认清理会删除注释、元数据和编辑器属性，不会改写路径几何。替换生产资源前，请务必先预览结果。' },
      { question: '为什么要把 width 和 height 转成 viewBox？', answer: 'viewBox 能让 CSS 干净地缩放图标。如果宽高是数字且没有 viewBox，工具可以创建一个，然后去掉固定尺寸属性。' },
      { question: 'JSX 输出能用于 React 吗？', answer: '可以。带连字符的 SVG 属性会变成驼峰，class 会变成 className，可选的 TypeScript props 使用 SVGProps。' },
      { question: '什么时候该用 Data URI？', answer: '小型图标希望避免额外网络请求时，适合在 CSS 或 HTML 中使用 Data URI。大型插画通常更适合作为独立文件。' },
      { question: '预览安全吗？', answer: '预览会在渲染前净化 SVG。即便如此，对待不可信 SVG 仍应像对待任何粘贴标记一样谨慎。' },
    ],
    relatedPaths: ['/svg-placeholder-generator', '/html-entities', '/base64-file-converter', '/html-wysiwyg-editor'],
  },
};

export const zhCoreToolSeo: Record<string, ToolSeoContent> = {
  ...baseZhCoreToolSeo,
  ...zhAiToolSeo,
  ...zhTopToolSeo,
};
