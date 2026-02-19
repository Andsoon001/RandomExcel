// ============================================================
//  Data Pools - 高仿真数据源
// ============================================================
const DATA = {
  surnames: '王李张刘陈杨黄赵周吴徐孙马胡朱郭何林罗高梁郑谢宋唐韩曹许邓萧冯曾程蔡彭潘袁于董余苏叶吕魏蒋田杜丁沈姜范江傅钟卢汪戴崔任陆廖姚方金邱夏谭贾邹石熊孟秦阎薛侯雷白龙段郝孔邵史毛常万顾赖武康贺严尹钱施牛洪龚'.split(''),
  maleNames: ['伟','强','磊','军','勇','杰','涛','明','辉','鑫','斌','波','亮','俊','峰','超','浩','志','文','博','宇','鹏','飞','林','刚','毅','松','洋','昊','然','天','宁','成','建','国','华','平','东','海','春','世','晨','朝','阳','旭','光','嘉','铭','轩','睿'],
  femaleNames: ['芳','娜','敏','静','丽','艳','婷','玲','慧','洁','琳','雪','蕾','颖','欣','佳','莹','倩','琪','瑶','露','薇','雅','晶','梅','萍','璐','怡','凤','茜','彤','菲','妍','媛','莉','蓓','岚','珊','悦','瑾','霞','晗','梦','诗','思','萌','月','云','兰','秀'],
  departments: ['人事部','财务部','技术部','市场部','销售部','运营部','行政部','法务部','采购部','客服部','产品部','研发部','质量部','设计部','公关部'],
  positions: {
    '人事部':['人事总监','人事经理','招聘主管','培训专员','薪酬专员','HRBP'],
    '财务部':['财务总监','财务经理','会计主管','出纳','税务专员','审计专员'],
    '技术部':['技术总监','开发经理','高级工程师','中级工程师','初级工程师','测试工程师'],
    '市场部':['市场总监','市场经理','品牌主管','策划专员','推广专员','新媒体运营'],
    '销售部':['销售总监','销售经理','大客户经理','销售主管','销售代表','商务专员'],
    '运营部':['运营总监','运营经理','运营主管','内容运营','用户运营','数据分析师'],
    '行政部':['行政总监','行政经理','前台主管','行政专员','后勤专员','司机'],
    '法务部':['法务总监','法务经理','法务主管','法务专员','合规专员','知识产权专员'],
    '采购部':['采购总监','采购经理','采购主管','采购专员','供应商管理专员','成本分析师'],
    '客服部':['客服总监','客服经理','客服主管','客服专员','投诉处理专员','回访专员'],
    '产品部':['产品总监','产品经理','高级产品经理','产品助理','需求分析师','产品运营'],
    '研发部':['研发总监','研发经理','架构师','高级研发','中级研发','初级研发'],
    '质量部':['质量总监','质量经理','质检主管','质检员','体系专员','SQE工程师'],
    '设计部':['设计总监','设计经理','高级设计师','UI设计师','平面设计师','动效设计师'],
    '公关部':['公关总监','公关经理','媒介主管','公关专员','活动策划','舆情监控专员'],
  },
  education: ['博士','硕士','本科','大专'],
  educationWeights: [0.03, 0.15, 0.6, 0.22],
  provinces: ['北京','上海','广州','深圳','杭州','南京','成都','武汉','重庆','西安','苏州','天津','长沙','郑州','东莞','青岛','合肥','佛山','宁波','昆明','大连','厦门','福州','沈阳','济南','哈尔滨','无锡','温州','石家庄','南昌'],
  districts: ['朝阳区','海淀区','浦东新区','南山区','西湖区','武侯区','江汉区','雁塔区','天河区','鼓楼区','高新区','经开区','新城区','滨江区','余杭区','龙岗区','宝安区','闵行区','徐汇区','番禺区'],
  roads: ['中山路','解放路','人民路','建设路','长安街','科技路','创业路','和平路','文化路','学院路','金融街','滨河路','湖滨路','民主路','光明路','兴华路','新华路','复兴路','团结路','幸福路'],
  companies: {
    prefix: ['华','中','恒','嘉','鑫','盛','信','诚','正','博','瑞','新','天','金','万','国','利','安','远','宏'],
    middle: ['泰','达','通','源','合','创','丰','恒','联','邦','科','德','福','顺','宝','晟','益','翔','辉','腾'],
    suffix: ['科技','信息','电子','网络','软件','贸易','商贸','实业','建材','机械','新材料','生物','医药','食品','服装','家居','物流','传媒','教育','咨询'],
    type: ['有限公司','股份有限公司','集团有限公司'],
  },
  industries: ['信息技术','金融','教育','医疗健康','电子商务','制造业','房地产','文化传媒','物流运输','农业','能源','零售','餐饮','旅游','咨询服务'],
  expenseTypes: ['差旅费','办公用品','招待费','交通费','通讯费','培训费','会议费','快递费','维修费','打印费','水电费','物业费','广告费','咨询费','软件服务费'],
  budgetItems: ['人员薪酬','办公费用','差旅费用','营销推广','设备采购','培训教育','研发投入','外包服务','物料采购','场地租赁'],
  products: [
    {name:'笔记本电脑',spec:'14英寸/i7/16G/512G',price:[4500,12000],cat:'电子设备'},
    {name:'办公桌椅套装',spec:'1.4m/人体工学',price:[800,3500],cat:'办公家具'},
    {name:'A4打印纸',spec:'80g/500张/包',price:[20,35],cat:'办公耗材'},
    {name:'激光打印机',spec:'黑白/双面打印',price:[1200,4500],cat:'电子设备'},
    {name:'无线鼠标',spec:'蓝牙5.0/静音',price:[49,299],cat:'电子配件'},
    {name:'机械键盘',spec:'87键/青轴',price:[150,800],cat:'电子配件'},
    {name:'液晶显示器',spec:'27英寸/4K/IPS',price:[1200,4000],cat:'电子设备'},
    {name:'文件柜',spec:'三层/带锁',price:[300,1200],cat:'办公家具'},
    {name:'投影仪',spec:'1080P/4000流明',price:[2000,6000],cat:'电子设备'},
    {name:'碎纸机',spec:'4级保密/15L',price:[300,1500],cat:'办公设备'},
    {name:'白板',spec:'120x90cm/磁性',price:[80,350],cat:'办公用品'},
    {name:'签字笔',spec:'0.5mm/黑色/盒装',price:[15,45],cat:'办公耗材'},
    {name:'订书机',spec:'12号/省力型',price:[10,50],cat:'办公用品'},
    {name:'U盘',spec:'64GB/USB3.0',price:[30,120],cat:'电子配件'},
    {name:'网线',spec:'CAT6/3米',price:[8,25],cat:'网络设备'},
    {name:'路由器',spec:'WiFi6/千兆',price:[150,600],cat:'网络设备'},
    {name:'硒鼓',spec:'通用型/黑色',price:[120,400],cat:'办公耗材'},
    {name:'插线板',spec:'5位/带USB/1.8米',price:[30,80],cat:'电气设备'},
    {name:'台灯',spec:'LED/护眼/可调光',price:[60,300],cat:'办公用品'},
    {name:'移动硬盘',spec:'1TB/USB3.0',price:[280,500],cat:'电子配件'},
  ],
  offices: ['A栋301','A栋502','B栋201','B栋403','C栋101','C栋305','行政楼1层','行政楼3层','研发楼2层','研发楼5层'],
  meetingRooms: ['101会议室','201会议室','302会议室','大会议室','小会议室','多功能厅','VIP会议室','培训教室A','培训教室B','视频会议室'],
  trainingTopics: ['新员工入职培训','安全生产培训','职业技能提升','领导力发展','项目管理实战','Excel高级应用','沟通技巧','时间管理','团队协作','商务礼仪','质量管理体系','信息安全意识','客户服务技巧','数据分析入门','PPT制作技巧'],
  kpiItems: ['销售额完成率','客户满意度','项目交付及时率','代码质量评分','客户拜访数','新客户开发数','工单处理量','文档完成率','出勤率','团队协作评分','流程优化数','成本节约率','市场占有率','响应及时率','bug修复率'],
  meetingTopics: ['Q{q}季度经营分析会','月度销售复盘会','产品需求评审会','技术方案评审','年度预算讨论会','部门周例会','项目启动会','客户需求对接会','供应商评审会','安全生产工作会','战略规划研讨会','员工座谈会','制度修订讨论会','跨部门协调会','年度总结大会'],
  returnReasons: ['产品质量问题','规格不符','数量错误','运输损坏','客户取消订单','重复下单','价格变动','产品过期','包装破损','功能不满足需求'],
  projectNames: ['ERP系统升级','官网改版','移动端APP开发','数据中台建设','智能客服系统','供应链优化','CRM系统实施','安全等保测评','办公自动化','品牌形象升级','新品上市推广','年度审计项目','仓库管理系统','员工培训体系','数字化营销平台'],
  officeSupplies: [
    {name:'A4打印纸',spec:'80g/包',unit:'包'},{name:'签字笔',spec:'0.5mm黑色',unit:'支'},
    {name:'文件夹',spec:'A4/蓝色',unit:'个'},{name:'订书钉',spec:'12号/盒',unit:'盒'},
    {name:'便利贴',spec:'76x76mm',unit:'本'},{name:'回形针',spec:'29mm/盒',unit:'盒'},
    {name:'笔记本',spec:'A5/80页',unit:'本'},{name:'胶带',spec:'透明/卷',unit:'卷'},
    {name:'剪刀',spec:'不锈钢/把',unit:'把'},{name:'计算器',spec:'12位/台',unit:'台'},
    {name:'白板笔',spec:'黑色/支',unit:'支'},{name:'档案袋',spec:'A4/牛皮纸',unit:'个'},
    {name:'橡皮擦',spec:'4B/块',unit:'块'},{name:'铅笔',spec:'2B/支',unit:'支'},
    {name:'长尾夹',spec:'25mm/盒',unit:'盒'},{name:'荧光笔',spec:'黄色/支',unit:'支'},
    {name:'墨盒',spec:'黑色/个',unit:'个'},{name:'鼠标垫',spec:'大号/个',unit:'个'},
  ],
  emailDomains: ['163.com','qq.com','gmail.com','126.com','sina.com','foxmail.com','outlook.com','company.com'],
  pinyinSurnames: ['wang','li','zhang','liu','chen','yang','huang','zhao','zhou','wu','xu','sun','ma','hu','zhu','guo','he','lin','luo','gao','liang','zheng','xie','song','tang','han','cao','xu','deng','xiao'],
  pinyinNames: ['wei','qiang','lei','jun','yong','jie','tao','ming','hui','xin','bin','bo','liang','jun','feng','chao','hao','zhi','wen','bo','fang','na','min','jing','li','yan','ting','ling','hui','jie','lin','xue','lei','ying','xin','jia','ying','qian','qi','yao'],
};

// ============================================================
//  Random Generators
// ============================================================
const R = {
  int(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; },
  float(min, max, dec = 2) { return +(Math.random() * (max - min) + min).toFixed(dec); },
  pick(arr) { return arr[R.int(0, arr.length - 1)]; },
  picks(arr, n) {
    const s = [...arr];
    for (let i = s.length - 1; i > 0; i--) { const j = R.int(0, i); [s[i], s[j]] = [s[j], s[i]]; }
    return s.slice(0, n);
  },
  weighted(items, weights) {
    const r = Math.random(), cum = []; let s = 0;
    for (const w of weights) { s += w; cum.push(s); }
    for (let i = 0; i < cum.length; i++) if (r <= cum[i]) return items[i];
    return items[items.length - 1];
  },
  gender() { return Math.random() < 0.52 ? '男' : '女'; },
  name(g) {
    const gender = g || R.gender();
    const surname = R.pick(DATA.surnames);
    const pool = gender === '男' ? DATA.maleNames : DATA.femaleNames;
    const given = Math.random() < 0.4 ? R.pick(pool) : R.pick(pool) + R.pick(pool);
    return { full: surname + given, surname, gender };
  },
  phone() {
    const prefixes = ['130','131','132','133','134','135','136','137','138','139','150','151','152','153','155','156','157','158','159','170','171','172','173','175','176','177','178','180','181','182','183','184','185','186','187','188','189','191','193','195','198','199'];
    return R.pick(prefixes) + String(R.int(10000000, 99999999));
  },
  email() {
    const s = R.pick(DATA.pinyinSurnames);
    const n = R.pick(DATA.pinyinNames);
    const num = R.int(1, 999);
    return `${s}${n}${num}@${R.pick(DATA.emailDomains)}`;
  },
  date(startY, startM, endY, endM) {
    const start = new Date(startY, (startM || 1) - 1, 1);
    const end = new Date(endY, (endM || 12) - 1, 28);
    const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  },
  recentDate(months = 12) {
    const now = new Date();
    const past = new Date(now.getTime() - months * 30 * 86400000);
    const d = new Date(past.getTime() + Math.random() * (now.getTime() - past.getTime()));
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  },
  time(h1, m1, h2, m2) {
    const totalMin1 = h1 * 60 + m1, totalMin2 = h2 * 60 + m2;
    const t = R.int(totalMin1, totalMin2);
    return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  },
  money(min, max) { return +((Math.random() * (max - min) + min)).toFixed(2); },
  dept() { return R.pick(DATA.departments); },
  position(dept) { return R.pick(DATA.positions[dept] || ['专员']); },
  edu() { return R.weighted(DATA.education, DATA.educationWeights); },
  company() {
    const c = DATA.companies;
    return R.pick(c.prefix) + R.pick(c.middle) + R.pick(c.suffix) + R.pick(c.type);
  },
  address() {
    return R.pick(DATA.provinces) + '市' + R.pick(DATA.districts) + R.pick(DATA.roads) + R.int(1, 300) + '号';
  },
  product() { return R.pick(DATA.products); },
  empId(i) { return 'EMP' + String(i).padStart(4, '0'); },
  orderId() { return 'SO' + new Date().getFullYear() + String(R.int(100000, 999999)); },
  returnId() { return 'RT' + new Date().getFullYear() + String(R.int(100000, 999999)); },
  invoiceCode() { return String(R.int(1000, 9999)) + String(R.int(100000, 999999)); },
  invoiceNo() { return String(R.int(10000000, 99999999)); },
  assetId(i) { return 'FA' + String(i).padStart(5, '0'); },
  projectId(i) { return 'PRJ-' + new Date().getFullYear() + '-' + String(i).padStart(3, '0'); },
  supplyId() { return 'LY' + String(new Date().getFullYear()).slice(2) + String(R.int(1000, 9999)); },
  custId(i) { return 'C' + String(i).padStart(5, '0'); },
  grade(score) { return score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'E'; },
  approvalStatus() { return R.pick(['已通过', '待审批', '已驳回', '审批中']); },
  customerLevel() { return R.pick(['A级(战略)', 'B级(重要)', 'C级(普通)', 'D级(潜在)']); },
  orderStatus() { return R.pick(['已完成', '进行中', '待发货', '已取消', '部分交付']); },
  priority() { return R.pick(['高', '中', '低']); },
  assetStatus() { return R.pick(['在用', '闲置', '维修中', '已报废']); },
  processStatus() { return R.pick(['已处理', '处理中', '待处理', '已关闭']); },
  month(year) { return `${year || 2024}-${String(R.int(1, 12)).padStart(2, '0')}`; },
};

// ============================================================
//  Table Templates (20 types)
// ============================================================
const CATEGORIES = [
  { id: 'hr', name: '人力资源类', icon: 'hr', emoji: '&#128101;' },
  { id: 'finance', name: '财务类', icon: 'finance', emoji: '&#128176;' },
  { id: 'sales', name: '销售类', icon: 'sales', emoji: '&#128200;' },
  { id: 'admin', name: '行政/运营类', icon: 'admin', emoji: '&#128203;' },
];

const TEMPLATES = [
  // ---- HR ----
  {
    id: 'employee_roster', name: '员工花名册', cat: 'hr',
    gen(n) {
      const rows = [];
      for (let i = 1; i <= n; i++) {
        const nm = R.name(), dept = R.dept();
        rows.push({ '工号': R.empId(i), '姓名': nm.full, '性别': nm.gender, '年龄': R.int(22, 55), '部门': dept, '职位': R.position(dept), '学历': R.edu(), '入职日期': R.date(2015, 1, 2024, 12), '手机号': R.phone(), '邮箱': R.email() });
      }
      return rows;
    }
  },
  {
    id: 'attendance', name: '考勤记录表', cat: 'hr',
    gen(n) {
      const rows = [];
      const poolSize = Math.max(1, Math.min(n, 30));
      const names = Array.from({ length: poolSize }, (_, i) => ({ name: R.name().full, id: R.empId(i + 1), dept: R.dept() }));
      for (let i = 0; i < n; i++) {
        const emp = names[i % names.length], date = R.recentDate(3);
        const late = Math.random() < 0.1, early = Math.random() < 0.05;
        const clockIn = late ? R.time(9, 1, 9, 45) : R.time(8, 20, 9, 0);
        const clockOut = early ? R.time(17, 0, 17, 29) : R.time(17, 30, 20, 0);
        const overtime = !early && parseInt(clockOut) >= 19 ? R.float(0.5, 3, 1) : 0;
        rows.push({ '工号': emp.id, '姓名': emp.name, '部门': emp.dept, '日期': date, '上班打卡': clockIn, '下班打卡': clockOut, '是否迟到': late ? '是' : '否', '是否早退': early ? '是' : '否', '加班时长(h)': overtime });
      }
      return rows;
    }
  },
  {
    id: 'salary', name: '薪资明细表', cat: 'hr',
    gen(n) {
      const rows = [];
      for (let i = 1; i <= n; i++) {
        const nm = R.name(), dept = R.dept(), base = R.int(5, 30) * 1000;
        const allowance = R.int(5, 20) * 100, bonus = R.int(0, base * 0.5);
        const social = +(base * 0.105).toFixed(2), fund = +(base * 0.12).toFixed(2);
        const preTax = base + allowance + bonus - social - fund;
        const tax = preTax <= 5000 ? 0 : preTax <= 8000 ? +((preTax - 5000) * 0.03).toFixed(2) : preTax <= 17000 ? +((preTax - 5000) * 0.1 - 210).toFixed(2) : +((preTax - 5000) * 0.2 - 1410).toFixed(2);
        const actual = +(base + allowance + bonus - social - fund - Math.max(0, tax)).toFixed(2);
        rows.push({ '工号': R.empId(i), '姓名': nm.full, '部门': dept, '基本工资': base, '岗位津贴': allowance, '绩效奖金': bonus, '社保扣除': social, '公积金扣除': fund, '个税': Math.max(0, tax), '实发工资': actual });
      }
      return rows;
    }
  },
  {
    id: 'recruitment', name: '招聘记录表', cat: 'hr',
    gen(n) {
      const rows = [], allPos = Object.values(DATA.positions).flat();
      for (let i = 0; i < n; i++) {
        const nm = R.name(), score = R.int(40, 100);
        rows.push({ '岗位名称': R.pick(allPos), '应聘者': nm.full, '性别': nm.gender, '学历': R.edu(), '面试日期': R.recentDate(6), '面试官': R.name().full, '面试评分': score, '录用状态': score >= 75 ? '录用' : score >= 60 ? '待定' : '淘汰' });
      }
      return rows;
    }
  },
  {
    id: 'training', name: '培训记录表', cat: 'hr',
    gen(n) {
      const rows = [];
      for (let i = 0; i < n; i++) {
        const dept = R.dept(), score = R.int(50, 100);
        rows.push({ '培训主题': R.pick(DATA.trainingTopics), '培训讲师': R.name().full, '参训人员': R.name().full, '部门': dept, '培训日期': R.recentDate(6), '培训时长(h)': R.pick([2, 4, 6, 8, 16]), '考核成绩': score, '是否合格': score >= 60 ? '合格' : '不合格' });
      }
      return rows;
    }
  },
  {
    id: 'performance', name: '员工绩效考核表', cat: 'hr',
    gen(n) {
      const rows = [], quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
      for (let i = 0; i < n; i++) {
        const nm = R.name(), dept = R.dept(), weight = R.pick([10, 15, 20, 25, 30]), score = R.int(50, 100);
        const weighted = +(score * weight / 100).toFixed(1);
        rows.push({ '工号': R.empId(i + 1), '姓名': nm.full, '部门': dept, '考核周期': '2024年' + R.pick(quarters), 'KPI指标': R.pick(DATA.kpiItems), '权重(%)': weight, '得分': score, '加权得分': weighted, '等级': R.grade(score) });
      }
      return rows;
    }
  },
  // ---- Finance ----
  {
    id: 'expense', name: '费用报销单', cat: 'finance',
    gen(n) {
      const rows = [];
      for (let i = 0; i < n; i++) {
        const nm = R.name(), dept = R.dept();
        rows.push({ '报销单号': 'BX' + R.int(202400001, 202499999), '报销人': nm.full, '部门': dept, '费用类型': R.pick(DATA.expenseTypes), '金额': R.money(50, 15000), '报销日期': R.recentDate(6), '审批人': R.name().full, '审批状态': R.approvalStatus() });
      }
      return rows;
    }
  },
  {
    id: 'income_expense', name: '收支明细表', cat: 'finance',
    gen(n) {
      const rows = [];
      let balance = R.int(50, 200) * 10000;
      const summaries = ['销售回款', '采购付款', '工资发放', '办公费用', '广告支出', '服务费收入', '租金支出', '设备采购', '客户退款', '投资收益', '水电费', '物业费', '快递费', '咨询费', '利息收入'];
      for (let i = 0; i < n; i++) {
        const isIncome = Math.random() < 0.4;
        const amount = isIncome ? R.money(5000, 500000) : R.money(500, 200000);
        const income = isIncome ? amount : 0, expense = isIncome ? 0 : amount;
        balance = +(balance + income - expense).toFixed(2);
        rows.push({ '日期': R.recentDate(12), '凭证号': 'PZ-' + R.int(20240001, 20249999), '摘要': R.pick(summaries), '收入': income, '支出': expense, '余额': balance });
      }
      rows.sort((a, b) => a['日期'].localeCompare(b['日期']));
      balance = R.int(50, 200) * 10000;
      rows.forEach(r => { balance = +(balance + r['收入'] - r['支出']).toFixed(2); r['余额'] = balance; });
      return rows;
    }
  },
  {
    id: 'budget', name: '部门预算表', cat: 'finance',
    gen(n) {
      const rows = [];
      for (let i = 0; i < n; i++) {
        const dept = R.dept(), budget = R.float(5, 100, 1), used = R.float(0, budget, 1);
        const remaining = +(budget - used).toFixed(1), rate = budget > 0 ? +(used / budget * 100).toFixed(1) : 0;
        rows.push({ '部门': dept, '预算科目': R.pick(DATA.budgetItems), '年度预算(万元)': budget, '已使用(万元)': used, '剩余(万元)': remaining, '执行率(%)': rate });
      }
      return rows;
    }
  },
  {
    id: 'invoice', name: '发票登记表', cat: 'finance',
    gen(n) {
      const rows = [];
      for (let i = 0; i < n; i++) {
        const amount = R.money(200, 200000), taxRate = R.pick([1, 3, 6, 9, 13]), tax = +(amount * taxRate / 100).toFixed(2);
        rows.push({ '发票代码': R.invoiceCode(), '发票号码': R.invoiceNo(), '开票日期': R.recentDate(12), '购方名称': R.company(), '销方名称': R.company(), '金额': amount, '税率(%)': taxRate, '税额': tax, '价税合计': +(amount + tax).toFixed(2) });
      }
      return rows;
    }
  },
  {
    id: 'receivable_payable', name: '应收应付账款表', cat: 'finance',
    gen(n) {
      const rows = [];
      for (let i = 0; i < n; i++) {
        const isReceivable = Math.random() < 0.5, total = R.money(5000, 500000);
        const paid = R.money(0, total), unpaid = +(total - paid).toFixed(2);
        const startDate = R.recentDate(12);
        const dueDate = (() => { const d = new Date(startDate); d.setDate(d.getDate() + R.pick([30, 60, 90, 180])); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
        const aging = Math.max(0, Math.floor((Date.now() - new Date(startDate).getTime()) / 86400000));
        rows.push({ '单据类型': isReceivable ? '应收' : '应付', '客户/供应商': R.company(), '单据编号': (isReceivable ? 'AR' : 'AP') + R.int(20240001, 20249999), '发生日期': startDate, '到期日期': dueDate, '金额': total, '已收付金额': paid, '未收付金额': unpaid, '账龄(天)': aging, '状态': unpaid <= 0 ? '已结清' : aging > 90 ? '已逾期' : '正常' });
      }
      return rows;
    }
  },
  // ---- Sales ----
  {
    id: 'sales_order', name: '销售订单表', cat: 'sales',
    gen(n) {
      const rows = [];
      for (let i = 0; i < n; i++) {
        const p = R.product(), qty = R.int(1, 100), price = R.money(p.price[0], p.price[1]), total = +(qty * price).toFixed(2);
        const orderDate = R.recentDate(6);
        const deliveryDate = (() => { const d = new Date(orderDate); d.setDate(d.getDate() + R.int(3, 30)); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
        rows.push({ '订单号': R.orderId(), '客户名称': R.company(), '产品名称': p.name, '规格型号': p.spec, '数量': qty, '单价': price, '总金额': total, '下单日期': orderDate, '交货日期': deliveryDate, '订单状态': R.orderStatus() });
      }
      return rows;
    }
  },
  {
    id: 'customer', name: '客户信息表', cat: 'sales',
    gen(n) {
      const rows = [];
      for (let i = 1; i <= n; i++) {
        const nm = R.name();
        rows.push({ '客户编号': R.custId(i), '公司名称': R.company(), '联系人': nm.full, '联系电话': R.phone(), '所在城市': R.pick(DATA.provinces), '详细地址': R.address(), '客户等级': R.customerLevel(), '所属行业': R.pick(DATA.industries), '首次合作日期': R.date(2018, 1, 2024, 12) });
      }
      return rows;
    }
  },
  {
    id: 'inventory', name: '产品库存表', cat: 'sales',
    gen(n) {
      const rows = [];
      for (let i = 0; i < n; i++) {
        const p = R.product(), stock = R.int(0, 2000), price = R.money(p.price[0], p.price[1]);
        rows.push({ '产品编码': 'SKU' + String(i + 1).padStart(5, '0'), '产品名称': p.name, '规格型号': p.spec, '类别': p.cat, '库存数量': stock, '单价': price, '库存金额': +(stock * price).toFixed(2), '安全库存': R.int(10, 200), '仓库': R.pick(['主仓库', '分仓A', '分仓B', '电商仓', '临时仓']) });
      }
      return rows;
    }
  },
  {
    id: 'sales_performance', name: '销售业绩表', cat: 'sales',
    gen(n) {
      const rows = [];
      for (let i = 0; i < n; i++) {
        const target = R.float(10, 200, 1), actual = R.float(5, target * 1.3, 1);
        const rate = target > 0 ? +(actual / target * 100).toFixed(1) : 0;
        rows.push({ '销售员': R.name().full, '部门': '销售' + R.pick(['一', '二', '三']) + '部', '月份': R.month(2024), '销售目标(万元)': target, '实际完成(万元)': actual, '达成率(%)': rate, '新客户数': R.int(0, 15), '回款金额(万元)': R.float(3, actual, 1) });
      }
      return rows;
    }
  },
  {
    id: 'return_record', name: '退货记录表', cat: 'sales',
    gen(n) {
      const rows = [];
      for (let i = 0; i < n; i++) {
        const p = R.product(), qty = R.int(1, 50), refund = R.money(qty * p.price[0] * 0.5, qty * p.price[1]);
        rows.push({ '退货单号': R.returnId(), '原订单号': R.orderId(), '客户名称': R.company(), '产品名称': p.name, '退货数量': qty, '退货原因': R.pick(DATA.returnReasons), '退货日期': R.recentDate(6), '退款金额': refund, '处理状态': R.processStatus() });
      }
      return rows;
    }
  },
  // ---- Admin ----
  {
    id: 'fixed_asset', name: '固定资产表', cat: 'admin',
    gen(n) {
      const rows = [];
      for (let i = 1; i <= n; i++) {
        const p = R.product(), origVal = R.money(p.price[0] * 2, p.price[1] * 5);
        const depreciation = R.money(0, origVal * 0.6), netVal = +(origVal - depreciation).toFixed(2);
        rows.push({ '资产编号': R.assetId(i), '资产名称': p.name, '规格型号': p.spec, '购入日期': R.date(2018, 1, 2024, 6), '原值': origVal, '累计折旧': depreciation, '净值': netVal, '使用部门': R.dept(), '存放地点': R.pick(DATA.offices), '状态': R.assetStatus() });
      }
      return rows;
    }
  },
  {
    id: 'meeting', name: '会议记录表', cat: 'admin',
    gen(n) {
      const rows = [];
      const resolutions = ['明确下阶段目标', '各部门提交整改方案', '通过XX方案', '成立专项小组', '会后提交书面材料', '下周前完成整改', '通过预算调整', '各部门加强协作', '制定详细执行计划', '启动试点工作'];
      for (let i = 0; i < n; i++) {
        const q = R.int(1, 4);
        const topic = R.pick(DATA.meetingTopics).replace('{q}', q);
        const startH = R.int(9, 16), startM = R.pick([0, 0, 30, 30]);
        const durH = R.pick([1, 1, 1.5, 2, 2, 3]);
        const endMin = startH * 60 + startM + durH * 60;
        rows.push({ '会议主题': topic, '会议日期': R.recentDate(6), '开始时间': `${String(startH).padStart(2, '0')}:${String(startM).padStart(2, '0')}`, '结束时间': `${String(Math.floor(endMin / 60)).padStart(2, '0')}:${String(endMin % 60).padStart(2, '0')}`, '会议室': R.pick(DATA.meetingRooms), '主持人': R.name().full, '参会人数': R.int(3, 25), '决议事项': R.pick(resolutions) });
      }
      return rows;
    }
  },
  {
    id: 'project', name: '项目进度表', cat: 'admin',
    gen(n) {
      const rows = [];
      for (let i = 1; i <= n; i++) {
        const progress = R.int(0, 100), status = progress >= 100 ? '已完成' : progress > 80 ? '收尾阶段' : progress > 0 ? '进行中' : '待启动';
        const startDate = R.date(2024, 1, 2024, 9);
        const deadline = (() => { const d = new Date(startDate); d.setDate(d.getDate() + R.int(30, 365)); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
        rows.push({ '项目编号': R.projectId(i), '项目名称': R.pick(DATA.projectNames), '负责人': R.name().full, '部门': R.dept(), '开始日期': startDate, '截止日期': deadline, '完成进度(%)': progress, '状态': status, '优先级': R.priority() });
      }
      return rows;
    }
  },
  {
    id: 'office_supply', name: '办公用品领用表', cat: 'admin',
    gen(n) {
      const rows = [];
      for (let i = 0; i < n; i++) {
        const item = R.pick(DATA.officeSupplies);
        rows.push({ '领用编号': R.supplyId(), '物品名称': item.name, '规格': item.spec, '数量': R.int(1, 20), '单位': item.unit, '领用人': R.name().full, '部门': R.dept(), '领用日期': R.recentDate(3), '备注': R.pick(['日常办公', '项目专用', '部门补充', '新员工领用', '临时需求', '']) });
      }
      return rows;
    }
  },
];

// ============================================================
//  App State & Logic
// ============================================================
const TEMPLATE_MAP = new Map(TEMPLATES.map(t => [t.id, t]));
const CATEGORY_TEMPLATE_MAP = new Map(
  CATEGORIES.map(cat => [cat.id, TEMPLATES.filter(t => t.cat === cat.id)])
);

const SCENARIO_PRESETS = {
  general: {
    label: '通用练习（综合）',
    templates: ['employee_roster', 'expense', 'sales_order', 'inventory', 'project'],
  },
  student: {
    label: '学生作业场景',
    templates: ['employee_roster', 'attendance', 'customer', 'inventory'],
  },
  operations: {
    label: '运营分析场景',
    templates: ['sales_performance', 'customer', 'inventory', 'meeting', 'project'],
  },
  finance: {
    label: '财务对账场景',
    templates: ['expense', 'income_expense', 'invoice', 'receivable_payable', 'budget'],
  },
  developer: {
    label: '开发测试场景',
    templates: ['employee_roster', 'sales_order', 'return_record', 'fixed_asset', 'office_supply'],
  },
};

const DIFFICULTY_PROFILES = {
  basic: { label: '初级', rowCount: 30, fileCount: 1 },
  intermediate: { label: '中级', rowCount: 80, fileCount: 1 },
  advanced: { label: '高级', rowCount: 200, fileCount: 2 },
};

const PRACTICE_TASKS = {
  general: ['筛选出金额前 10 的记录', '做透视表统计各部门记录数量', '按日期升序排序并高亮异常值'],
  student: ['用 XLOOKUP/VLOOKUP 做跨表查询', '统计各字段空值数量', '用条件格式标出重复值'],
  operations: ['按月份汇总核心指标趋势', '计算环比和同比字段', '构建“部门-指标-月份”透视图'],
  finance: ['核对收支平衡并找出差异项', '按单据状态分组统计金额', '标记逾期账款并计算逾期天数'],
  developer: ['验证主键唯一性与外键完整性', '模拟接口分页读取（按 ID/日期）', '抽样校验字段格式和边界值'],
};

const ADVANCED_TASKS = ['构建数据校验规则并输出错误清单', '写 3 条可复用统计公式并验证结果'];

const state = {
  selected: new Set(),
  format: 'xlsx',
  generatedData: {},
  activePreview: null,
  isGenerating: false,
  lastGenerationKey: '',
  scenario: 'general',
  difficulty: 'intermediate',
};

/**
 * 读取用户配置，直接从 DOM 取原始字符串再 parseInt，
 * 避免 type="number" 的 step 校验导致 value 为空
 */
function getConfig() {
  const rowEl = document.getElementById('rowCount');
  const fileEl = document.getElementById('fileCount');
  // 用 getAttribute 绕过浏览器 validity 检查，确保任意输入值都能被读取
  const rawRow = rowEl.value !== '' ? rowEl.value : rowEl.getAttribute('value');
  const rawFile = fileEl.value !== '' ? fileEl.value : fileEl.getAttribute('value');
  return {
    rowCount: Math.max(1, Math.min(5000, parseInt(rawRow, 10) || 50)),
    fileCount: Math.max(1, Math.min(20, parseInt(rawFile, 10) || 1)),
    format: state.format,
  };
}

function createGenerationKey(cfg) {
  const selected = [...state.selected].sort().join(',');
  return `${cfg.rowCount}|${cfg.fileCount}|${cfg.format}|${state.scenario}|${state.difficulty}|${selected}`;
}

function nextFrame() {
  return new Promise(resolve => requestAnimationFrame(resolve));
}

async function generateAll(onProgress) {
  const cfg = getConfig();
  const selectedTemplates = TEMPLATES.filter(t => state.selected.has(t.id));
  const generationKey = createGenerationKey(cfg);
  if (state.lastGenerationKey === generationKey && Object.keys(state.generatedData).length > 0) {
    return selectedTemplates;
  }

  state.generatedData = {};
  let completed = 0;
  const total = selectedTemplates.length * cfg.fileCount;
  for (const tpl of selectedTemplates) {
    const files = [];
    for (let f = 0; f < cfg.fileCount; f++) {
      files.push(tpl.gen(cfg.rowCount));
      completed += 1;
      if (typeof onProgress === 'function') onProgress(completed, total, tpl.name);
      await nextFrame();
    }
    state.generatedData[tpl.id] = files;
  }
  state.lastGenerationKey = generationKey;
  return selectedTemplates;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2500);
}

// ============================================================
//  Export Functions
// ============================================================
function dataToSheet(rows) {
  return XLSX.utils.json_to_sheet(rows);
}

function autoColWidths(rows) {
  const cols = Object.keys(rows[0]);
  const sampleSize = Math.min(rows.length, 50);
  return cols.map(k => {
    let maxLen = k.length;
    for (let i = 0; i < sampleSize; i++) {
      const len = String(rows[i][k]).length;
      if (len > maxLen) maxLen = len;
    }
    return { wch: Math.min(maxLen * 2 + 4, 40) };
  });
}

function downloadSingle(tplId, fileIdx, cfg) {
  const tpl = TEMPLATE_MAP.get(tplId);
  if (!tpl) return;
  const rows = state.generatedData[tplId][fileIdx];
  const ws = dataToSheet(rows);
  ws['!cols'] = autoColWidths(rows);
  const suffix = cfg.fileCount > 1 ? `_${String(fileIdx + 1).padStart(2, '0')}` : '';

  if (cfg.format === 'xlsx') {
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, tpl.name);
    XLSX.writeFile(wb, `${tpl.name}${suffix}.xlsx`);
  } else {
    const csv = XLSX.utils.sheet_to_csv(ws);
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    saveAs(blob, `${tpl.name}${suffix}.csv`);
  }
}

function downloadSelected() {
  if (Object.keys(state.generatedData).length === 0) {
    showToast('请先点击"预览数据"生成数据');
    return;
  }
  const cfg = getConfig();
  let count = 0;
  for (const tplId of state.selected) {
    const files = state.generatedData[tplId];
    if (!files) continue;
    files.forEach((_, idx) => { downloadSingle(tplId, idx, cfg); count++; });
  }
  if (count) showToast(`已下载 ${count} 个文件`);
}

async function downloadZip() {
  if (Object.keys(state.generatedData).length === 0) {
    showToast('请先点击"预览数据"生成数据');
    return;
  }
  const cfg = getConfig();
  const zip = new JSZip();
  for (const tplId of state.selected) {
    const tpl = TEMPLATE_MAP.get(tplId);
    if (!tpl) continue;
    const files = state.generatedData[tplId];
    if (!files) continue;
    files.forEach((rows, idx) => {
      const ws = dataToSheet(rows);
      ws['!cols'] = autoColWidths(rows);
      const suffix = cfg.fileCount > 1 ? `_${String(idx + 1).padStart(2, '0')}` : '';
      if (cfg.format === 'xlsx') {
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, tpl.name);
        const data = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        zip.file(`${tpl.name}${suffix}.xlsx`, data);
      } else {
        const csv = '\ufeff' + XLSX.utils.sheet_to_csv(ws);
        zip.file(`${tpl.name}${suffix}.csv`, csv);
      }
    });
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, 'Excel练习数据.zip');
  showToast('ZIP 文件已下载');
}

// ============================================================
//  UI Rendering
// ============================================================
function syncCategoryToggleText(catId) {
  const btn = document.querySelector(`.category-toggle[data-cat="${catId}"]`);
  if (!btn) return;
  const tpls = CATEGORY_TEMPLATE_MAP.get(catId) || [];
  const allChecked = tpls.length > 0 && tpls.every(t => state.selected.has(t.id));
  btn.textContent = allChecked ? '取消全选' : '全选';
}

function syncCheckboxesFromState() {
  const container = document.getElementById('categories');
  container.querySelectorAll('.table-item input').forEach(cb => {
    cb.checked = state.selected.has(cb.value);
    cb.closest('.table-item').classList.toggle('checked', cb.checked);
  });
  CATEGORIES.forEach(cat => syncCategoryToggleText(cat.id));
  updateSelectedCount();
}

function applyScenarioPreset(silent = false) {
  const preset = SCENARIO_PRESETS[state.scenario] || SCENARIO_PRESETS.general;
  const level = DIFFICULTY_PROFILES[state.difficulty] || DIFFICULTY_PROFILES.intermediate;
  state.selected = new Set(preset.templates.filter(id => TEMPLATE_MAP.has(id)));

  const rowEl = document.getElementById('rowCount');
  const fileEl = document.getElementById('fileCount');
  rowEl.value = level.rowCount;
  fileEl.value = level.fileCount;
  state.lastGenerationKey = '';

  syncCheckboxesFromState();
  if (!silent) showToast(`已应用：${preset.label} / ${level.label}`);
}

function renderPracticeTasks() {
  const panel = document.getElementById('practicePanel');
  const tasksEl = document.getElementById('practiceTasks');
  if (!panel || !tasksEl) return;

  const base = PRACTICE_TASKS[state.scenario] || PRACTICE_TASKS.general;
  const tasks = state.difficulty === 'advanced' ? [...base, ...ADVANCED_TASKS] : base;

  tasksEl.innerHTML = tasks.map((task, idx) => {
    return `
      <div class="practice-task">
        <span class="practice-index">${idx + 1}</span>
        <span class="practice-text">${task}</span>
      </div>
    `;
  }).join('');
  panel.style.display = 'block';
}

function setActionsDisabled(disabled) {
  const lock = disabled || state.selected.size === 0;
  document.getElementById('btnPreview').disabled = lock;
  document.getElementById('btnDownload').disabled = lock;
  document.getElementById('btnDownloadZip').disabled = lock;
}

function renderCategories() {
  const container = document.getElementById('categories');
  container.innerHTML = CATEGORIES.map(cat => {
    const tpls = CATEGORY_TEMPLATE_MAP.get(cat.id) || [];
    return `
      <div class="category">
        <div class="category-header">
          <div class="category-icon ${cat.icon}">${cat.emoji}</div>
          <div class="category-title">${cat.name}（${tpls.length}种）</div>
          <span class="category-toggle" data-cat="${cat.id}">全选</span>
        </div>
        <div class="table-grid">
          ${tpls.map(t => `
            <label class="table-item" data-id="${t.id}">
              <input type="checkbox" value="${t.id}">
              <span>${t.name}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
  container.addEventListener('change', e => {
    if (!e.target.matches('.table-item input')) return;
    const cb = e.target;
    const id = cb.value;
    if (cb.checked) state.selected.add(id); else state.selected.delete(id);
    cb.closest('.table-item').classList.toggle('checked', cb.checked);
    const tpl = TEMPLATE_MAP.get(id);
    if (tpl) syncCategoryToggleText(tpl.cat);
    updateSelectedCount();
  });

  container.addEventListener('click', e => {
    const toggle = e.target.closest('.category-toggle');
    if (!toggle) return;
    const catId = toggle.dataset.cat;
    const tpls = CATEGORY_TEMPLATE_MAP.get(catId) || [];
    const allChecked = tpls.length > 0 && tpls.every(t => state.selected.has(t.id));
    tpls.forEach(t => {
      if (allChecked) state.selected.delete(t.id); else state.selected.add(t.id);
    });
    tpls.forEach(t => {
      const cb = container.querySelector(`.table-item input[value="${t.id}"]`);
      if (!cb) return;
      cb.checked = !allChecked;
      cb.closest('.table-item').classList.toggle('checked', cb.checked);
    });
    syncCategoryToggleText(catId);
    updateSelectedCount();
  });

  CATEGORIES.forEach(cat => syncCategoryToggleText(cat.id));
}

function updateSelectedCount() {
  const el = document.getElementById('selectedCount');
  const n = state.selected.size;
  el.textContent = n > 0 ? `已选择 ${n} 种表格` : '';
  setActionsDisabled(state.isGenerating);
}

function renderPreviewTable(table, cols, previewRows) {
  const thead = document.createElement('thead');
  const headTr = document.createElement('tr');
  cols.forEach(col => {
    const th = document.createElement('th');
    th.textContent = col;
    headTr.appendChild(th);
  });
  thead.appendChild(headTr);

  const tbody = document.createElement('tbody');
  const frag = document.createDocumentFragment();
  previewRows.forEach(row => {
    const tr = document.createElement('tr');
    cols.forEach(col => {
      const td = document.createElement('td');
      td.textContent = row[col];
      tr.appendChild(td);
    });
    frag.appendChild(tr);
  });
  tbody.appendChild(frag);
  table.replaceChildren(thead, tbody);
}

async function renderPreview() {
  if (state.selected.size === 0) {
    showToast('请至少选择一种表格类型');
    return;
  }

  if (state.isGenerating) return;
  state.isGenerating = true;
  setActionsDisabled(true);

  const cfg = getConfig();
  const total = state.selected.size * cfg.fileCount;

  let templates = [];
  try {
    showToast(`正在生成数据... 0/${total}`);
    templates = await generateAll(done => {
      if (done % Math.max(1, Math.floor(total / 10)) === 0 || done === total) {
        showToast(`正在生成数据... ${done}/${total}`);
      }
    });
  } finally {
    state.isGenerating = false;
    setActionsDisabled(false);
  }

  if (templates.length === 0) return;

  const section = document.getElementById('previewSection');
  section.style.display = 'block';
  renderPracticeTasks();

  const tabsEl = document.getElementById('previewTabs');
  tabsEl.innerHTML = templates.map((tpl, i) => {
    return state.generatedData[tpl.id].map((_, fi) => {
      const suffix = cfg.fileCount > 1 ? ` #${fi + 1}` : '';
      return `<div class="preview-tab${i === 0 && fi === 0 ? ' active' : ''}" data-tpl="${tpl.id}" data-fi="${fi}">${tpl.name}${suffix}</div>`;
    }).join('');
  }).join('');

  tabsEl.querySelectorAll('.preview-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tabsEl.querySelectorAll('.preview-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      showPreviewData(tab.dataset.tpl, parseInt(tab.dataset.fi, 10));
    });
  });

  showPreviewData(templates[0].id, 0);
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showPreviewData(tplId, fileIdx) {
  const rows = state.generatedData[tplId][fileIdx];
  const tpl = TEMPLATE_MAP.get(tplId);
  if (!tpl || !rows || rows.length === 0) return;
  const info = document.getElementById('previewInfo');
  info.textContent = `${tpl.name} — 共 ${rows.length} 行数据，下方预览前 ${Math.min(rows.length, 100)} 行`;

  const table = document.getElementById('previewTable');
  const cols = Object.keys(rows[0]);
  const previewRows = rows.slice(0, 100);
  renderPreviewTable(table, cols, previewRows);

  state.activePreview = { tplId, fileIdx };
}

// ============================================================
//  Init
// ============================================================
function init() {
  renderCategories();
  applyScenarioPreset(true);
  updateSelectedCount();

  // Format toggle
  document.querySelectorAll('.format-toggle button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.format-toggle button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.format = btn.dataset.fmt;
      state.lastGenerationKey = '';
    });
  });

  document.getElementById('rowCount').addEventListener('input', () => { state.lastGenerationKey = ''; });
  document.getElementById('fileCount').addEventListener('input', () => { state.lastGenerationKey = ''; });
  document.getElementById('scenarioPreset').addEventListener('change', e => {
    state.scenario = e.target.value;
  });
  document.getElementById('difficultyLevel').addEventListener('change', e => {
    state.difficulty = e.target.value;
  });
  document.getElementById('btnApplyPreset').addEventListener('click', applyScenarioPreset);

  // Action buttons
  document.getElementById('btnPreview').addEventListener('click', renderPreview);
  document.getElementById('btnDownload').addEventListener('click', downloadSelected);
  document.getElementById('btnDownloadZip').addEventListener('click', downloadZip);
}

document.addEventListener('DOMContentLoaded', init);
