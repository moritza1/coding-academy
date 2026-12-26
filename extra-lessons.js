window.EXTRA_LESSONS = (window.EXTRA_LESSONS || []).concat([
  {
    title: "مقایسه دو عدد و انتخاب بزرگ‌تر",
    explain: 'با دستور <code>if/else</code> می‌توانیم دو عدد را مقایسه کنیم. مثلاً <code>if a > b:</code> یعنی «اگر a بزرگ‌تر از b بود».',
    tip: 'عملگرهای مقایسه: <code>></code> بزرگ‌تر، <code><</code> کوچک‌تر، <code>>=</code> بزرگ‌تر یا مساوی، <code><=</code> کوچک‌تر یا مساوی.',
    task: 'دو متغیر عددی دلخواه (مثلاً a و b) بساز و عدد بزرگ‌تر را چاپ کن. اگر برابر بودند، پیام «برابر» چاپ کن.',
    starter: '# مقایسه دو عدد\na = 12\nb = 7\n',
    hint: 'از if استفاده کن و شرط مقایسه (مانند >) بگذار. می‌توانی از else هم استفاده کنی. مقدار بزرگ‌تر را داخل print قرار بده.',
    answer: 'a = 12\nb = 7\nif a > b:\n    print(a)\nelif b > a:\n    print(b)\nelse:\n    print("برابر")',
    answerNote: 'اگر a بزرگ‌تر از b باشد a چاپ می‌شود، اگر b بزرگ‌تر بود b چاپ می‌شود و در غیر این صورت «برابر».',
    expected: '12',
    check(m){
      if(m.error) return 'کد خطا داد.';
      if(!(m.nodes || []).includes('If')) return 'از دستور if برای مقایسه استفاده کن.';
      if(!(m.compares || []).some(c => ['Gt','Lt','GtE','LtE','Eq','NotEq'].includes(c))) return 'داخل شرط باید عملگر مقایسه مثل > یا < داشته باشی.';
      if((m.assigned_names || []).length < 2) return 'دو متغیر عددی (مثل a و b) تعریف کن.';
      const lines = String(m.output || '').replace(/\r/g,'').split('\n').map(s => s.trim()).filter(Boolean);
      if(lines.length < 1) return 'باید عدد بزرگ‌تر یا پیام مناسب چاپ شود.';
      return true;
    }
  },
  {
    title: "حلقه تو در تو: جدول ضرب",
    explain: 'می‌توانیم داخل یک حلقه، حلقهٔ دیگری بگذاریم. به این «حلقه تو در تو» می‌گویند و برای جدول‌ها و ماتریس‌ها کاربرد دارد.',
    tip: 'هر بار که حلقه بیرونی یک دور می‌زند، حلقه داخلی کامل اجرا می‌شود.',
    task: 'با دو حلقهٔ for تو در تو، جدول ضرب اعداد ۱ تا ۳ را چاپ کن (حاصل ضرب هر جفت عدد در یک خط).',
    starter: '# جدول ضرب با حلقه تو در تو\n',
    hint: 'یک حلقه <code>for i in range(1, 4):</code> بساز و داخلش حلقهٔ دیگری <code>for j in range(1, 4):</code> قرار بده. داخل حلقه داخلی <code>print(i * j)</code> را بگذار.',
    answer: 'for i in range(1, 4):\n    for j in range(1, 4):\n        print(i * j)',
    answerNote: 'حلقه بیرونی i را از 1 تا 3 می‌برد. برای هر i، حلقه داخلی j را از 1 تا 3 می‌برد و ضرب i*j چاپ می‌شود.',
    expected: '1\n2\n3\n2\n4\n6\n3\n6\n9',
    check(m){
      if(m.error) return 'کد خطا داد.';
      const forCount = (m.nodes || []).filter(n => n === 'For').length;
      if(forCount < 2) return 'باید از دو حلقهٔ for تو در تو استفاده کنی.';
      if(!(m.binops || []).includes('Mult')) return 'حاصل ضرب را با عملگر * حساب کن.';
      const lines = String(m.output || '').replace(/\r/g,'').split('\n').map(s => s.trim()).filter(Boolean);
      if(lines.length < 4) return 'خروجی باید چند خط عدد داشته باشد.';
      return true;
    }
  },
  {
    title: "ساخت لیست با append",
    explain: 'با <code>list.append(x)</code> می‌توانیم یک عضو جدید به انتهای لیست اضافه کنیم. این روش برای ساختن لیست جدید در حلقه بسیار رایج است.',
    tip: 'لیست خالی را با <code>[]</code> می‌سازیم.',
    task: 'یک لیست از اعداد بساز، یک لیست خالی جدید بساز و در یک حلقه فقط اعداد زوج را به لیست جدید اضافه کن. سپس لیست جدید را چاپ کن.',
    starter: '# فیلتر اعداد زوج\nnums = [1, 2, 3, 4, 5, 6]\nevens = []\n',
    hint: 'روی لیست اول حلقه بزن. داخل حلقه با <code>if n % 2 == 0:</code> بررسی کن زوج است یا نه، سپس با <code>evens.append(n)</code> به لیست جدید اضافه کن. در پایان <code>print(evens)</code>.',
    answer: 'nums = [1, 2, 3, 4, 5, 6]\nevens = []\nfor n in nums:\n    if n % 2 == 0:\n        evens.append(n)\nprint(evens)',
    answerNote: 'nums شامل 1 تا 6 است. حلقه هر عدد را بررسی می‌کند؛ اگر زوج بود با append به evens اضافه می‌شود. نتیجه [2, 4, 6] چاپ می‌شود.',
    expected: '[2, 4, 6]',
    check(m){
      if(m.error) return 'کد خطا داد.';
      if(!m.has_list) return 'باید یک لیست با [ ] بسازی.';
      if(!(m.called_attrs || []).includes('append')) return 'از متد append برای اضافه کردن به لیست استفاده کن.';
      if(!(m.nodes || []).includes('For')) return 'از حلقه for برای پیمایش لیست استفاده کن.';
      if(!(m.nodes || []).includes('If')) return 'برای فیلتر کردن (مثلاً زوج‌ها) از if استفاده کن.';
      if(!String(m.output || '').includes('[')) return 'در پایان لیست جدید را چاپ کن.';
      return true;
    }
  },
  {
    title: "جستجو در لیست",
    explain: 'با عملگر <code>in</code> می‌توان بررسی کرد آیا یک عضو در لیست وجود دارد یا نه: <code>if "apple" in fruits:</code>.',
    tip: 'نتیجهٔ <code>in</code> درست یا نادرست (True/False) است و در if قابل استفاده است.',
    task: 'لیستی از میوه‌ها بساز و بررسی کن آیا «apple» در آن هست یا نه؛ اگر بود «پیدا شد» و وگرنه «پیدا نشد» چاپ کن.',
    starter: '# جستجو در لیست\nfruits = ["banana", "apple", "cherry"]\n',
    hint: 'از <code>if "apple" in fruits:</code> استفاده کن و بعد بخش <code>else:</code> را برای حالت پیدا نشدن بنویس.',
    answer: 'fruits = ["banana", "apple", "cherry"]\nif "apple" in fruits:\n    print("پیدا شد")\nelse:\n    print("پیدا نشد")',
    answerNote: 'چون apple در لیست هست، شرط in درست است و «پیدا شد» چاپ می‌شود.',
    expected: 'پیدا شد',
    check(m){
      if(m.error) return 'کد خطا داد.';
      if(!m.has_list) return 'یک لیست با [ ] بساز.';
      if(!(m.nodes || []).includes('If')) return 'از if برای بررسی وجود عضو استفاده کن.';
      if(!m.if_has_else) return 'باید بخش else هم داشته باشی (حالت پیدا نشدن).';
      if(!(m.compares || []).some(c => ['In','NotIn'].includes(c))) return 'از عملگر in برای جستجو در لیست استفاده کن.';
      if(!String(m.output || '').trim()) return 'باید پیام مناسب چاپ شود.';
      return true;
    }
  },
  {
    title: "معکوس کردن رشته",
    explain: 'در پایتون می‌توان با برش‌زنی (slicing) رشته را معکوس کرد: <code>text[::-1]</code>. راه دیگر استفاده از حلقه و ساختن رشته جدید است.',
    tip: '<code>[::-1]</code> یعنی از ابتدا تا انتها با گام منفی یک، یعنی برعکس.',
    task: 'یک کلمه در متغیر text بگذار و نسخهٔ معکوس آن را چاپ کن.',
    starter: '# معکوس کردن رشته\ntext = "python"\n',
    hint: 'می‌توانی از <code>text[::-1]</code> استفاده کنی، یا با حلقه روی کاراکترهای رشته بگردی و از انتها به ابتدا چاپ کنی.',
    answer: 'text = "python"\nprint(text[::-1])',
    answerNote: 'text[::-1] رشته را از آخر به اول برمی‌گرداند؛ نتیجه "nohtyp" چاپ می‌شود.',
    expected: 'nohtyp',
    check(m){
      if(m.error) return 'کد خطا داد.';
      const okMethod = m.has_subscript || (m.nodes || []).includes('For') ||
        (m.called_names || []).includes('reversed') || (m.called_attrs || []).includes('join');
      if(!okMethod) return 'رشته را با slicing (مثل [::-1]) یا حلقه معکوس کن.';
      const lines = String(m.output || '').replace(/\r/g,'').split('\n').map(s => s.trim()).filter(Boolean);
      if(lines.length < 1) return 'رشته معکوس‌شده را چاپ کن.';
      return true;
    }
  },
  {
    title: "شمارش کلمات یک جمله",
    explain: 'متد <code>split()</code> یک رشته را بر اساس فاصله به لیستی از کلمات تبدیل می‌کند. با <code>len()</code> می‌توان تعداد کلمات را شمرد.',
    tip: 'اگر داخل پرانتز split چیزی نگذاری، بر اساس فاصله‌ها تقسیم می‌کند.',
    task: 'یک جمله در متغیر sentence بگذار، آن را به کلمات تقسیم کن و تعداد کلمات را چاپ کن.',
    starter: '# شمارش کلمات\nsentence = "Python is very fun"\n',
    hint: 'از <code>sentence.split()</code> برای گرفتن لیست کلمات و از <code>len(...)</code> برای تعدادشان استفاده کن.',
    answer: 'sentence = "Python is very fun"\nwords = sentence.split()\nprint(len(words))',
    answerNote: 'split() جمله را به ["Python", "is", "very", "fun"] تبدیل می‌کند. len(words) برابر 4 است و چاپ می‌شود.',
    expected: '4',
    check(m){
      if(m.error) return 'کد خطا داد.';
      if(!(m.called_attrs || []).includes('split')) return 'از متد split() برای تقسیم جمله به کلمات استفاده کن.';
      if((m.len_calls || 0) < 1) return 'تعداد کلمات را با len() حساب کن.';
      const lines = String(m.output || '').replace(/\r/g,'').split('\n').map(s => s.trim()).filter(Boolean);
      if(!lines.some(s => /^\d+$/.test(s))) return 'تعداد کلمات باید به صورت عدد چاپ شود.';
      return true;
    }
  },
  {
    title: "شمارش تکرار با دیکشنری",
    explain: 'دیکشنری می‌تواند برای شمارش تکرار استفاده شود. <code>counts.get(ch, 0) + 1</code> یعنی «اگر کلید بود یک به مقدارش اضافه کن، وگرنه از صفر شروع کن».',
    tip: 'متد <code>get(key, default)</code> اگر کلید نبود مقدار پیش‌فرض را برمی‌گرداند.',
    task: 'رشته‌ای در متغیر text بگذار و تعداد تکرار هر حرف را با دیکشنری بشمار و دیکشنری را چاپ کن.',
    starter: '# شمارش حروف با دیکشنری\ntext = "hello"\ncounts = {}\n',
    hint: 'روی کاراکترهای text حلقه بزن. داخل حلقه بنویس <code>counts[ch] = counts.get(ch, 0) + 1</code>. در پایان <code>print(counts)</code>.',
    answer: 'text = "hello"\ncounts = {}\nfor ch in text:\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts)',
    answerNote: 'حلقه هر حرف را بررسی می‌کند و شمارنده‌اش را در دیکشنری نگه می‌دارد. نتیجه چیزی شبیه {\'h\': 1, \'e\': 1, \'l\': 2, \'o\': 1} است.',
    expected: "{'h': 1, 'e': 1, 'l': 2, 'o': 1}",
    check(m){
      if(m.error) return 'کد خطا داد.';
      if(!m.has_dict) return 'باید یک دیکشنری با { } بسازی.';
      if(!(m.nodes || []).includes('For') && !(m.nodes || []).includes('While')) return 'برای پیمایش حروف از حلقه استفاده کن.';
      if(!m.has_subscript) return 'برای ذخیره در دیکشنری از counts[key] استفاده کن.';
      if(!String(m.output || '').includes('{')) return 'در پایان دیکشنری شمارش‌ها را چاپ کن.';
      return true;
    }
  },
  {
    title: "تابع فاکتوریل",
    explain: 'فاکتوریل عدد n یعنی حاصل‌ضرب اعداد ۱ تا n. مثلاً 5! = 1×2×3×4×5 = 120. می‌توان با حلقه و return آن را در تابع نوشت.',
    tip: 'برای ضرب متوالی از متغیر نتیجه که از ۱ شروع می‌شود استفاده کن.',
    task: 'تابعی به نام fact بساز که یک عدد بگیرد و فاکتوریل آن را برگرداند. سپس fact(5) را چاپ کن.',
    starter: '# تابع فاکتوریل\n',
    hint: 'داخل تابع یک متغیر مثل result = 1 بساز. با حلقه از 1 تا n ضرب کن و در پایان return کن. نتیجه را با print چاپ کن.',
    answer: 'def fact(n):\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result\n\nprint(fact(5))',
    answerNote: 'result از 1 شروع می‌شود و در حلقه در 1،2،3،4،5 ضرب می‌شود. در نهایت 120 برگردانده و چاپ می‌شود.',
    expected: '120',
    check(m){
      if(m.error) return 'کد خطا داد.';
      if((m.funcs || []).length < 1) return 'باید یک تابع با def تعریف کنی.';
      const hasArg = Object.values(m.func_args || {}).some(v => v >= 1);
      if(!hasArg) return 'تابع باید حداقل یک پارامتر بگیرد.';
      if(!m.has_return) return 'تابع باید نتیجه را با return برگرداند.';
      if(!(m.called_names || []).some(n => (m.funcs || []).includes(n))) return 'تابع را بعد از تعریف صدا بزن.';
      const lines = String(m.output || '').replace(/\r/g,'').split('\n').map(s => s.trim()).filter(Boolean);
      if(!lines.some(s => /^\d+$/.test(s))) return 'خروجی تابع باید عدد باشد و چاپ شود.';
      return true;
    }
  },
  {
    title: "تابع تشخیص عدد اول",
    explain: 'عدد اول عددی بزرگ‌تر از ۱ است که فقط بر ۱ و خودش بخش‌پذیر است. می‌توان با حلقه بررسی کرد که بر هیچ عددی از ۲ تا n-1 بخش‌پذیر نباشد.',
    tip: 'عملگر <code>%</code> باقیمانده را می‌دهد؛ <code>n % i == 0</code> یعنی بخش‌پذیر است.',
    task: 'تابعی به نام is_prime بساز که یک عدد بگیرد و True یا False برگرداند. سپس is_prime(7) را چاپ کن.',
    starter: '# تشخیص عدد اول\n',
    hint: 'اگر n کمتر از 2 بود return False. با حلقه از 2 تا n بررسی کن اگر بخش‌پذیر بود return False. در پایان return True.',
    answer: 'def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\n\nprint(is_prime(7))',
    answerNote: 'برای 7 هیچ مقسومی بین 2 و 6 پیدا نمی‌شود، پس True برگردانده و چاپ می‌شود.',
    expected: 'True',
    check(m){
      if(m.error) return 'کد خطا داد.';
      if((m.funcs || []).length < 1) return 'یک تابع با def تعریف کن.';
      const hasArg = Object.values(m.func_args || {}).some(v => v >= 1);
      if(!hasArg) return 'تابع باید یک پارامتر عدد بگیرد.';
      if(!(m.nodes || []).includes('For') && !(m.nodes || []).includes('While')) return 'برای بررسی بخش‌پذیری از حلقه استفاده کن.';
      if(!m.has_modulo) return 'برای بررسی باقیمانده از عملگر % استفاده کن.';
      if(!m.has_return && (m.print_calls || 0) < 1) return 'تابع باید نتیجه را برگرداند یا چاپ کند.';
      if(!String(m.output || '').trim()) return 'نتیجه را چاپ کن.';
      return true;
    }
  },
  {
    title: "مدیریت خطای تبدیل عدد",
    explain: 'اگر بخواهیم متنی مثل "abc" را با <code>int()</code> به عدد تبدیل کنیم، خطای ValueError رخ می‌دهد. با try/except می‌توانیم خطا را مدیریت کنیم.',
    tip: 'می‌توان نوع خطا را مشخص کرد: <code>except ValueError:</code>.',
    task: 'متنی غیرعددی (مثلاً "abc") را در try با int تبدیل کن و در except ValueError پیام «عدد نامعتبر» را چاپ کن.',
    starter: '# مدیریت خطای ValueError\ntext = "abc"\n',
    hint: 'کد int(text) را داخل try قرار بده و در except ValueError پیام مناسب را print کن.',
    answer: 'text = "abc"\ntry:\n    num = int(text)\n    print(num)\nexcept ValueError:\n    print("عدد نامعتبر")',
    answerNote: 'int("abc") خطای ValueError می‌دهد. except آن را می‌گیرد و پیام «عدد نامعتبر» چاپ می‌شود.',
    expected: 'عدد نامعتبر',
    check(m){
      if(m.error) return 'کد خطا داد؛ خطا باید با try/except مدیریت شود.';
      if(!m.has_try) return 'از try و except استفاده کن.';
      if(!(m.nodes || []).includes('ExceptHandler')) return 'بخش except را فراموش نکرده‌ای؟';
      if(!String(m.output || '').trim()) return 'داخل except پیامی چاپ کن.';
      return true;
    }
  },
  {
    title: "کلاس و شیء: مقدمه OOP",
    explain: 'کلاس قالب‌ساز اشیاء است. با <code>class Name:</code> کلاس می‌سازیم. متد <code>__init__</code> سازنده است که ویژگی‌های اولیه را تنظیم می‌کند.',
    tip: 'در متدهای کلاس، <code>self</code> به خود شیء اشاره می‌کند. برای ساختن شیء، کلاس را مثل تابع صدا بزن.',
    task: 'کلاسی به نام Student بساز که در __init__ نام را بگیرد و متدی به نام greet داشته باشد که سلام کند. یک شیء بساز و greet را صدا بزن.',
    starter: '# کلاس دانش‌آموز\n',
    hint: 'تعریف کلاس با class Student: شروع می‌شود. داخلش def __init__(self, name): و def greet(self): بنویس. سپس s = Student("Ali") و s.greet().',
    answer: 'class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def greet(self):\n        print("سلام " + self.name)\n\ns = Student("Ali")\ns.greet()',
    answerNote: 'Student("Ali") یک شیء می‌سازد و name را "Ali" می‌کند. s.greet() متد را صدا می‌زند و «سلام Ali» چاپ می‌شود.',
    expected: 'سلام Ali',
    check(m){
      if(m.error) return 'کد خطا داد.';
      if(!(m.nodes || []).includes('ClassDef')) return 'باید یک کلاس با class تعریف کنی.';
      if((m.funcs || []).length < 1) return 'کلاس باید حداقل یک متد (تابع داخل کلاس) داشته باشد.';
      if((m.called_attrs || []).length < 1) return 'باید متد کلاس را روی یک شیء صدا بزنی (مثل s.greet()).';
      if(!String(m.output || '').trim()) return 'متد باید چیزی چاپ کند.';
      return true;
    }
  },
  {
    title: "پروژه: میانگین نمرات با دیکشنری",
    explain: 'می‌توانیم نمرات چند نفر را در دیکشنری ذخیره کنیم. متد <code>values()</code> مقادیر را می‌دهد و با <code>sum()</code> و <code>len()</code> میانگین را حساب می‌کنیم.',
    tip: 'میانگین = جمع مقادیر ÷ تعداد افراد.',
    task: 'دیکشنری‌ای از نام و نمره چند دانش‌آموز بساز و میانگین نمرات را محاسبه و چاپ کن.',
    starter: '# میانگین نمرات\nscores = {"Ali": 18, "Sara": 20, "Reza": 16}\n',
    hint: 'جمع نمرات را با <code>sum(scores.values())</code> و تعداد را با <code>len(scores)</code> بگیر، تقسیم کن و چاپ کن.',
    answer: 'scores = {"Ali": 18, "Sara": 20, "Reza": 16}\naverage = sum(scores.values()) / len(scores)\nprint(average)',
    answerNote: 'sum(values)=54 و len=3. تقسیم 54/3 = 18.0 چاپ می‌شود.',
    expected: '18.0',
    check(m){
      if(m.error) return 'کد خطا داد.';
      if(!m.has_dict) return 'باید یک دیکشنری از نام به نمره بسازی.';
      const lines = String(m.output || '').replace(/\r/g,'').split('\n').map(s => s.trim()).filter(Boolean);
      if(!lines.some(s => /^[-+]?\d+(\.\d+)?$/.test(s))) return 'میانگین باید به صورت عدد چاپ شود.';
      const hasDiv = (m.binops || []).includes('Div') || (m.called_attrs || []).includes('mean');
      if(!hasDiv) return 'برای میانگین باید جمع را بر تعداد تقسیم کنی (/)';
      const hasAgg = (m.sum_calls || 0) > 0 || (m.nodes || []).includes('For');
      if(!hasAgg) return 'جمع نمرات را با sum() یا حلقه حساب کن.';
      return true;
    }
  },
  {
    title: "پروژه نهایی: دنباله فیبوناچی",
    explain: 'دنباله فیبوناچی از 0 و 1 شروع می‌شود و هر عدد بعدی برابر جمع دو عدد قبلی است: 0, 1, 1, 2, 3, 5, ...',
    tip: 'می‌توان با دو متغیر a و b و به‌روزرسانی هم‌زمان <code>a, b = b, a + b</code> دنباله را ساخت.',
    task: 'با حلقه، ۶ عدد اول دنباله فیبوناچی را در خطوط جداگانه چاپ کن.',
    starter: '# دنباله فیبوناچی\nn = 6\na, b = 0, 1\n',
    hint: 'یک حلقه برای n بار تکرار بساز. در هر دور a را چاپ کن و مقادیر a و b را به‌روزرسانی کن.',
    answer: 'n = 6\na, b = 0, 1\nfor i in range(n):\n    print(a)\n    a, b = b, a + b',
    answerNote: 'در هر دور a چاپ و سپس a=b و b=a+b انجام می‌شود. خروجی: 0، 1، 1، 2، 3، 5.',
    expected: '0\n1\n1\n2\n3\n5',
    check(m){
      if(m.error) return 'کد خطا داد.';
      if(!(m.nodes || []).includes('For') && !(m.nodes || []).includes('While')) return 'برای ساخت دنباله از حلقه استفاده کن.';
      if(!(m.binops || []).includes('Add') && !(m.aug_assigns || []).includes('Add')) return 'برای محاسبه عدد بعدی از جمع (+) استفاده کن.';
      const lines = String(m.output || '').replace(/\r/g,'').split('\n').map(s => s.trim()).filter(Boolean);
      const numLines = lines.filter(s => /^[-+]?\d+$/.test(s));
      if(numLines.length < 3) return 'باید حداقل چند عدد از دنباله چاپ شود.';
      return true;
    }
  }
]);




..........

 // window.EXTRA_LESSONS = (window.EXTRA_LESSONS || []).concat([
//  {
//    title: "عنوان درس جدید",
//    explain: 'توضیح مفهوم با <code>کد</code>',
 //   tip: 'نکته کوتاه',
 //   task: 'مأموریت تمرین',
 //   starter: '# شروع کد\n',
  //  hint: 'راهنمای مفهومی',
  //  answer: 'کد کامل پاسخ',
  //  answerNote: 'توضیح خط‌به‌خط پاسخ',
   // expected: 'خروجی مورد انتظار'
 // }
//]);
