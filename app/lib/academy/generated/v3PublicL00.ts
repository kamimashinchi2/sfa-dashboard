/** Public readiness chapters only. */
export const L00_CHAPTERS = [
  {
    "code": "MCFX-L00-C01",
    "level": "L00",
    "order": 1,
    "title": {
      "fa": "معامله در بازار مالی دقیقاً چیست؟",
      "en": "What Exactly Is a Trade in the Financial Market?"
    },
    "objectives": [
      {
        "fa": "تشخیص موضوع هر معامله (دارایی واقعی یا قرارداد مالی)",
        "en": "Identify the subject of any trade (physical asset or financial contract)"
      },
      {
        "fa": "تحلیل جهت موقعیت (Long و Short) و اثر تغییر قیمت بر نتیجه مالی",
        "en": "Analyze position direction (Long and **Short**) and the impact of price changes on financial results"
      },
      {
        "fa": "تفکیک هزینه‌های اجرا (Spread و کارمزد صریح) از سود ناخالص",
        "en": "Separate execution costs (Spread and explicit commission) from gross profit"
      },
      {
        "fa": "جداسازی نتیجه مالی یک معامله از کیفیت تصمیم‌گیری",
        "en": "Separate the financial outcome of a trade from the quality of the decision"
      }
    ],
    "body": {
      "fa": "وقتی در یک نرم‌افزار معاملاتی روی دکمه «خرید طلا» کلیک می‌کنید، دقیقاً مالک چه چیزی شده‌اید؟ آیا شمش یا قطعه‌ای از طلای واقعی به دارایی‌های شما اضافه شده، یا صرفاً وارد یک قرارداد مالی بر سر تغییرات قیمت شده‌اید؟ تا زمانی که پاسخ این پرسش روشن نباشد، حتی محاسبه سود و زیان یک معامله نیز می‌تواند بر پایه‌ای نادرست شکل بگیرد.\n\n### ۱. معامله چگونه شکل می‌گیرد؟\nفرض کنید سارا دوچرخه‌ای دارد و آن را به قیمت ۱۰۰ واحد پول به رضا می‌فروشد. در این مبادله، دو طرف بر سر موضوع معامله، مقدار و قیمت به توافق رسیده‌اند؛ دوچرخه به رضا تحویل داده می‌شود و وجه آن در جهت مخالف جابه‌جا می‌گردد.\n\nانجام این معامله الزاماً به این معنا نیست که سارا منتظر کاهش قیمت دوچرخه را دارد و رضا بر افزایش قیمت آن حساب کرده است. ممکن است سارا برای پرداخت یک هزینه فوری به وجه نقد نیاز داشته باشد و رضا دوچرخه را برای رفت‌وآمد روزانه خریداری کند. در بازارهای مالی نیز دقیقاً همین تنوع انگیزه‌ها وجود دارد؛ بنابراین مشاهده یک خرید و فروش در بازار انگیزه دقیق طرفین را آشکار نمی‌کند و تنها نشان می‌دهد دو طرف بر سر یک قیمت مشخص به توافق رسیده‌اند.\n\nدر زبان دقیق و کاربردی، معامله توافقی است که بر پایه آن حق یا تعهدی برای مبادله یک دارایی تحت شرایط معین ایجاد می‌شود. برای شناخت هر معامله باید چهار پرسش پایه را پاسخ داد:\n- موضوع معامله چیست؟\n- چه مقداری مبادله می‌شود؟\n- با چه قیمتی انجام می‌گیرد؟\n- تحت چه قواعدی تسویه می‌شود؟\n\n### ۲. موضوع معامله: خرید دارایی یا ورود به قرارداد؟\nدر موقعیت نخست، شما یک قطعه طلای واقعی خریداری می‌کنید و مالک آن می‌شوید. در موقعیت دوم، قراردادی می‌بندید که نتیجه مالی آن به تغییر قیمت طلا وابسته است. هر دو موقعیت می‌توانند از افزایش قیمت طلا سود ببرند، اما حقوق، تعهدات و هزینه‌های آن‌ها یکسان نیست.\n\n| **معیار مقایسه** | **خرید طلای واقعی** | **قرارداد فرضی بر روی قیمت طلا** |\n| --- | --- | --- |\n| **آنچه در اختیار دارید** | خود دارایی و حقوق ناشی از مالکیت | حقوق و تعهدات تعریف‌شده در قرارداد |\n| **نحوه خروج از معامله** | فروش دارایی طبق شرایط بازار | بستن یا تسویه قرارداد طبق قواعد آن |\n| **موارد نیازمند بررسی پیش از اجرا** | اصالت، مقدار، قیمت و هزینه خرید | اندازه قرارداد، شیوه تسویه، هزینه و شرایط |\n\n### ۳. جهت موقعیت و هزینه معامله\n- **موقعیت خرید (Long):** موقعیتی که از افزایش قیمت سود می‌برد و از کاهش قیمت زیان می‌بیند.\n- **موقعیت فروش (Short):** موقعیتی که از کاهش قیمت سود می‌برد و از افزایش قیمت زیان می‌بیند.\n- **اسپرد (Spread):** فاصله میان قیمت قابل خرید (Ask)** و قیمت قابل فروش (**Bid**) هم‌زمان. اگر قیمت خرید ۱۰۱ و قیمت فروش ۹۹ باشد، خرید و فروش فوری بدون تغییر بازار ۲ واحد زیان ایجاد می‌کند.\n- **کارمزد صریح:** هزینه‌ای که کارگزار برای ورود و خروج دریافت می‌کند و باید جداگانه از سود ناخالص کسر شود (بدون شمارش دوباره Spread).",
      "en": "When you click the \"Buy Gold\" button in trading software, what exactly do you own? Has a physical bar or piece of gold been added to your assets, or have you simply entered into a financial contract over price changes? Until the answer to this question is clear, even calculating the profit and loss of a trade can rest on a false foundation.\n\n### 1. How Does a Trade Form?\nSuppose Sara has a bicycle and sells it to Reza for 100 currency units. In this exchange, the two parties have agreed on the subject of the trade, the quantity, and the price; the bicycle is delivered to Reza and the money moves in the opposite direction.\n\nExecuting this trade does not necessarily mean Sara expects the bicycle's price to fall and Reza is counting on its price to rise. Sara may need cash to pay an urgent expense, while Reza buys the bicycle for daily commuting. In financial markets, this exact same diversity of motives exists; therefore, observing a purchase and sale in the market does not reveal the exact motive of the parties and only shows that two parties agreed on a specific price.\n\nIn precise, practical terms, a trade is an agreement upon which a right or obligation is created to exchange an asset under specified conditions. To understand any trade, four basic questions must be answered:\n- What is the subject of the trade?\n- What quantity is being exchanged?\n- At what price is it executed?\n- Under what rules is it settled?\n\n### 2. Subject of the Trade: Buying an Asset or Entering a Contract?\nIn the first situation, you purchase a physical piece of gold and become its owner. In the second situation, you enter into a contract whose financial outcome depends on changes in the price of gold. Both positions can profit from a rise in the price of gold, but their rights, obligations, and costs are not the same.\n\n| Comparison Criterion | Buying Physical Gold | Hypothetical Contract on Gold Price |\n| --- | --- | --- |\n| What you hold | The asset itself and ownership rights | Rights and obligations defined in the contract |\n| How to exit the trade | Selling the asset according to market conditions | Closing or settling the contract according to its rules |\n| Items requiring pre-execution check | Authenticity, quantity, price, and purchase cost | Contract size, settlement method, cost, and terms |\n\n### 3. Position Direction and Trade Cost\n- Long Position: A position that profits from a price increase and loses from a price decrease.\n- Short Position: A position that profits from a price decrease and loses from a price increase.\n- Spread: The gap between the simultaneous buy price (**Ask**) and sell price (Bid)**. If the buy price is 101 and the sell price is 99, an immediate buy and sell with no market change creates a 2-unit loss.\n- Explicit Commission: The fee charged by the broker for entry and exit, which must be deducted separately from gross profit (without double-counting the **Spread**)."
    },
    "exercises": [
      {
        "prompt": {
          "fa": "یک قرارداد خطی تک‌واحدی با جهت فروش تعریف کنید که قیمت آغاز آن ۱۵۰، قیمت بستن آن ۱۴۲ و کارمزد کل آن ۳ واحد پول باشد. نتیجه ناخالص و نتیجه خالص را محاسبه کنید.",
          "en": "Define a single-unit linear contract in the Short direction with an opening price of 150, a closing price of 142, and a total commission of 3 currency units. Calculate the gross result and the net result."
        },
        "selfCheck": {
          "fa": "نتیجه پیش از کارمزد برابر ۸ واحد سود (۱۵۰ منهای ۱۴۲) و نتیجه خالص پس از کسر ۳ واحد کارمزد برابر ۵ واحد سود است.",
          "en": "The result before commission is 8 units of profit (150 minus 142), and the net result after deducting 3 units of commission is 5 units of profit."
        }
      }
    ],
    "summary": {
      "fa": "پیش از ورود به نمودارها و ابزارهای تحلیلی، باید تشخیص دهید که موضوع معامله شما دارایی واقعی است یا قرارداد مالی، جهت موقعیت (Long یا Short) چگونه از تغییر قیمت اثر می‌پذیرد، و هزینه‌های اجرا (Spread و کارمزد صریح) چگونه بدون شمارش دوباره از نتیجه ناخالص کسر می‌شوند.",
      "en": "Before moving to charts and analytical tools, you must identify whether the subject of your trade is a physical asset or a financial contract, how position direction (Long or **Short**) is affected by price changes, and how execution costs (Spread and explicit commission) are deducted from the gross result without double-counting."
    },
    "question": {
      "fa": "چرا مشاهده انجام یک معامله در بازار به تنهایی انگیزه خریدار و فروشنده را مشخص نمی‌کند، و پیش از کلیک روی دکمه خرید یا فروش در نرم‌افزار معاملاتی چه چهار پرسش پایه‌ای را باید درباره آن معامله روشن کنید؟",
      "en": "Why does observing a trade take place in the market not by itself reveal the motives of the buyer and seller, and what four basic questions must you clarify about a trade before clicking buy or sell in trading software?"
    },
    "selfReviewRubric": [
      {
        "fa": "تفاوت میان خرید دارایی واقعی و ورود به قرارداد مالی بر سر تغییرات قیمت را از نظر حقوق، نحوه خروج و موارد نیازمند بررسی تشخیص می‌دهم.",
        "en": "I can distinguish between buying a physical asset and entering a financial contract on price changes in terms of rights, exit method, and pre-execution checks."
      },
      {
        "fa": "اثر تغییر قیمت بر موقعیت‌های Long و Short را به درستی توضیح می‌دهم.",
        "en": "I can accurately explain the effect of price changes on Long and Short positions."
      },
      {
        "fa": "تفاوت Spread و کارمزد صریح را می‌شناسم و کارمزد را بدون شمارش دوباره از نتیجه ناخالص کسر می‌کنم.",
        "en": "I understand the difference between Spread and explicit commission and deduct commission from the gross result without double-counting."
      }
    ],
    "sourceRefs": [
      "md/MCFX-L00-C01.md"
    ],
    "gaps": [
      "NOT IN SOURCES: No chapter-specific risk-per-trade percentage cap, Stop Loss placement rule, or R:R ratio rule is stated in MCFX-L00-C01; riskExample omitted."
    ],
    "enReviewed": true
  },
  {
    "code": "MCFX-L00-C02",
    "level": "L00",
    "order": 2,
    "title": {
      "fa": "نقشه بازارهای مالی و جایگاه هر ابزار",
      "en": "Map of Financial Markets and the Place of Each Instrument"
    },
    "body": {
      "fa": "بازار مالی یک تابلوی واحد با قوانین یکسان نیست؛ بلکه مجموعه‌ای از بازارهای به‌هم‌پیوسته است که هر یک دارایی پایه، شیوه قیمت‌گذاری، ساعت فعالیت و ساختار تسویه متفاوتی دارند.\n\n### ۱. گروه‌های اصلی دارایی در بازارهای مالی\n- **بازار ارز (Forex):** مبادله نرخ برابری یک ارز در برابر ارز دیگر (مانند EUR/USD). این بازار عمدتاً به‌صورت خارج از بورس (OTC) و در شبکه بانک‌ها و کارگزاران فعال است.\n- **سهام و شاخص‌های سهام:** سهام بیانگر مالکیت بخشی از یک شرکت است، در حالی که شاخص‌ها (مانند US30 یا GER40) میانگین وزنی عملکرد مجموعه‌ای از شرکت‌ها را نمایش می‌دهند.\n- **اوراق بدهی و نرخ بهره:** اوراق خزانه و دولتی که بازده آن‌ها مستقیماً بازتاب‌دهنده انتظارات تورمی و سیاست‌های بانک مرکزی است.\n- **کالاها (Commodities):** دارایی‌های فیزیکی مانند طلا (XAU/USD)، نقره و نفت که هم در بازار نقدی و هم در قراردادهای آتی معامله می‌شوند.\n- **دارایی‌های دیجیتال:** شبکه‌های مبتنی بر دفترکل توزیع‌شده که ساختار تسویه و نوسان خاص خود را دارند.\n\n### ۲. تفاوت ساختار متمرکز (بورس) و خارج از بورس (OTC)\n\n| **ویژگی** | **بازار متمرکز (Exchange)** | **بازار خارج از بورس (OTC)** |\n| --- | --- | --- |\n| **محل تطبیق سفارش** | دفتر سفارش مرکزی واحد | شبکه کارگزاران و تأمین‌کنندگان نقدینگی |\n| **شفافیت عمق بازار** | حجم کل سفارش‌های ثبت‌شده قابل مشاهده است | عمق بازار محدود به نقدینگی همان کارگزار است |\n| **یکسان بودن مشخصات قرارداد** | استانداردشده برای همه معامله‌گران | وابسته به مشخصات قرارداد هر کارگزار |",
      "en": "The financial market is not a single board with uniform rules; rather, it is a set of interconnected markets, each with its own underlying asset, pricing method, operating hours, and settlement structure.\n\n### 1. Major Asset Classes in Financial Markets\n- Foreign Exchange Market (**Forex**): Exchanging the parity rate of one currency against another (such as EUR/USD). This market operates primarily over-the-counter (**OTC**) across a network of banks and brokers.\n- Equities and Equity Indices: Equities represent ownership of a share in a company, whereas indices (such as US30 or GER40) display the weighted average performance of a group of companies.\n- Debt Securities and Interest Rates: Treasury and government bonds whose yields directly reflect inflation expectations and central bank policies.\n- Commodities: Physical assets such as gold (XAU/USD), silver, and oil that are traded both in the spot market and in futures contracts.\n- Digital Assets: Distributed-ledger-based networks that have their own specific settlement structure and volatility.\n\n### 2. Differences Between Centralized (**Exchange**) and Over-the-Counter (OTC)** Structures\n\n| Feature | Centralized Market (**Exchange**) | Over-the-Counter Market (OTC)** |\n| --- | --- | --- |\n| Order matching venue | Single central order book | Network of brokers and liquidity providers |\n| Market depth transparency | Total volume of registered orders is visible | Market depth is limited to that broker's liquidity |\n| Uniformity of contract specifications | Standardized for all traders | Dependent on each broker's contract specifications |"
    },
    "summary": {
      "fa": "پیش از تحلیل هر نماد در پلتفرم معاملاتی، باید مشخصات قرارداد آن را در بخش Specification بررسی کنید تا بدانید با دارایی نقدی، قرارداد آتی یا قرارداد مابه‌تفاوت (CFD) طرف هستید.",
      "en": "Before analyzing any symbol on a trading platform, you must check its contract specifications in the Specification section so you know whether you are dealing with a spot asset, a futures contract, or a Contract for Difference (CFD)."
    },
    "question": {
      "fa": "چرا در یک **بازار خارج از بورس (OTC)** بررسی بخش Specification هر نماد پیش از تحلیل ضروری است، در حالی که در یک **بازار متمرکز (Exchange)** مشخصات قرارداد برای همه یکسان است؟",
      "en": "Why is checking the Specification section of each symbol before analysis essential in an over-the-counter (**OTC**) market, whereas in a centralized market (Exchange)** contract specifications are identical for everyone?"
    },
    "selfReviewRubric": [
      {
        "fa": "پنج گروه اصلی دارایی در بازارهای مالی (ارز، سهام و شاخص‌ها، اوراق بدهی، کالاها و دارایی‌های دیجیتال) و **ویژگی** پایه هر یک را تشخیص می‌دهم.",
        "en": "I can identify the five major asset classes in financial markets (Forex, equities and indices, debt securities, commodities, and digital assets) and the basic feature of each."
      },
      {
        "fa": "تفاوت **بازار متمرکز (Exchange)** و خارج از بورس (OTC) را از نظر **محل تطبیق سفارش**، **شفافیت عمق بازار** و **یکسان بودن مشخصات قرارداد** توضیح می‌دهم.",
        "en": "I can explain the differences between centralized (**Exchange**) and over-the-counter (OTC)** markets in terms of order matching venue, market depth transparency, and contract specification uniformity."
      }
    ],
    "sourceRefs": [
      "md/MCFX-L00-C02.md"
    ],
    "gaps": [
      "NOT IN SOURCES: No explicit learning objectives block in MCFX-L00-C02; objectives omitted.",
      "NOT IN SOURCES: No exercise prompt under section 3 (جمع‌بندی و تمرین) in MCFX-L00-C02; exercises omitted.",
      "NOT IN SOURCES: No chapter-specific risk-per-trade percentage cap, Stop Loss rule, or R:R rule in MCFX-L00-C02; riskExample omitted."
    ],
    "enReviewed": true
  },
  {
    "code": "MCFX-L00-C03",
    "level": "L00",
    "order": 3,
    "title": {
      "fa": "چگونه قیمت را درست بخوانیم؟",
      "en": "How to Read Price Correctly?"
    },
    "body": {
      "fa": "عدد ثبت‌شده روی نمودار بدون شناخت واحد اندازه‌گیری و ارز قیمت‌گذاری معنای کاملی ندارد. قیمت یک اونس طلا با قیمت یک یورو و قیمت یک سهم سه کمیت متفاوت هستند.\n\n### ۱. **ارز پایه** و **ارز مظنه** در جفت‌ارزها\nدر هر جفت‌ارز، ارز اول **ارز پایه** **(Base Currency)** و ارز دوم **ارز مظنه** **(Quote Currency)** است. نرخ نمایش‌داده‌شده نشان می‌دهد یک واحد از **ارز پایه** برابر چند واحد از **ارز مظنه** است.\n\n**مثال:** عبارت EUR/USD = 1.20 یعنی هر ۱ یورو برابر با ۱.۲۰ دلار آمریکا است. اگر این نرخ از ۱.۱۰ به ۱.۲۰ افزایش یابد، یورو در برابر دلار تقویت شده و دلار تضعیف شده است.\n\nدر مقابل، در USD/JPY = 150 دلار **ارز پایه** است؛ پس کاهش نرخ به ۱۴۵ به معنای تضعیف دلار در برابر ین ژاپن است.\n\n### ۲. واحد قیمت‌گذاری طلا و قیمت دوطرفه (**Bid** / **Ask**)\nدر بازارهای بین‌المللی، طلا (XAU/USD) معمولاً بر حسب **دلار آمریکا به ازای هر اونس تروی** **(Troy Ounce)** قیمت‌گذاری می‌شود.\n\n- **قیمت **Ask**:** قیمتی که شما می‌توانید در آن بخرید (ورود به خرید یا بستن موقعیت فروش).\n- **قیمت **Bid**:** قیمتی که شما می‌توانید در آن بفروشید (ورود به فروش یا بستن موقعیت خرید).\n\nنمودارهای استاندارد در MetaTrader معمولاً بر پایه قیمت **Bid** رسم می‌شوند؛ بنابراین در موقعیت‌های خرید هنگام ورود و در موقعیت‌های فروش هنگام خروج، باید فاصله **Ask** را در نظر بگیرید.",
      "en": "A number displayed on a chart has no complete meaning without knowing the unit of measurement and the pricing currency. The price of an ounce of gold, the price of a euro, and the price of a share are three different quantities.\n\n### 1. Base Currency and Quote Currency in Currency Pairs\nIn every currency pair, the first currency is the Base Currency and the second currency is the Quote Currency. The displayed rate shows how many units of the quote currency equal one unit of the base currency.\n\nExample: The expression EUR/USD = 1.20 means each 1 euro equals 1.20 US dollars. If this rate increases from 1.10 to 1.20, the euro has strengthened against the dollar and the dollar has weakened.\n\nConversely, in USD/JPY = 150, the dollar is the base currency; thus, a drop in the rate to 145 means the dollar has weakened against the Japanese yen.\n\n### 2. Gold Pricing Unit and Two-Way Pricing (**Bid** / **Ask**)\nIn international markets, gold (XAU/USD) is typically quoted in US dollars per Troy Ounce.\n\n- **Ask** Price: The price at which you can buy (entering a Long position or closing a Short position).\n- **Bid** Price: The price at which you can sell (entering a Short position or closing a Long position).\n\nStandard charts in MetaTrader are typically drawn based on the **Bid** price; therefore, you must account for the **Ask** gap when entering Long positions and when exiting Short positions."
    },
    "workedExample": {
      "fa": "در نرخ EUR/USD = 1.20، یورو **ارز پایه** **(Base Currency)** و دلار آمریکا **ارز مظنه** **(Quote Currency)** است؛ یعنی هر ۱ یورو برابر با ۱.۲۰ دلار آمریکا است. اگر این نرخ از ۱.۱۰ به ۱.۲۰ افزایش یابد، یورو در برابر دلار تقویت شده و دلار تضعیف شده است. در مقابل، در USD/JPY = 150 دلار **ارز پایه** است؛ بنابراین کاهش نرخ به ۱۴۵ نشان‌دهنده تضعیف دلار در برابر ین ژاپن است.",
      "en": "At the rate EUR/USD = 1.20, the euro is the Base Currency and the US dollar is the Quote Currency—meaning each 1 euro equals 1.20 US dollars. If this rate rises from 1.10 to 1.20, the euro has strengthened against the dollar and the dollar has weakened. Conversely, in USD/JPY = 150, the dollar is the Base Currency; therefore, a decrease in the rate to 145 indicates that the dollar has weakened against the Japanese yen."
    },
    "exercises": [
      {
        "prompt": {
          "fa": "اگر نرخ EUR/USD = 1.25 باشد، هر ۱ دلار برابر چند یورو است؟",
          "en": "If the rate EUR/USD = 1.25, how many euros equal 1 dollar?"
        },
        "selfCheck": {
          "fa": "با تقسیم عدد ۱ بر ۱.۲۵، نرخ معکوس برابر ۰.۸۰ یورو به ازای هر دلار به دست می‌آید.",
          "en": "By dividing 1 by 1.25, the inverse rate is obtained as 0.80 euros per dollar."
        }
      }
    ],
    "question": {
      "fa": "از آنجا که نمودارهای استاندارد در MetaTrader بر پایه قیمت **Bid** رسم می‌شوند، در کدام مرحله از یک موقعیت خرید (Long) و در کدام مرحله از یک موقعیت فروش (Short) باید فاصله قیمت **Ask** را در نظر بگیرید؟",
      "en": "Since standard charts in MetaTrader are drawn based on the **Bid** price, at which stage of a Long position and at which stage of a Short position must you account for the **Ask** price gap?"
    },
    "selfReviewRubric": [
      {
        "fa": "**ارز پایه** **(Base Currency)** و **ارز مظنه** **(Quote Currency)** را در هر جفت‌ارز تشخیص می‌دهم و اثر افزایش یا کاهش نرخ را بر تقویت یا تضعیف هر ارز تفسیر می‌کنم.",
        "en": "I can identify the Base Currency and Quote Currency in any pair and interpret the effect of a rate increase or decrease on the strengthening or weakening of each currency."
      },
      {
        "fa": "واحد قیمت‌گذاری طلا (دلار به ازای هر اونس تروی) و تفاوت قیمت **Bid** و **Ask** را در ورود و خروج موقعیت‌های خرید و فروش به‌کار می‌برم.",
        "en": "I can apply the pricing unit of gold (US dollars per **Troy Ounce)** and the difference between **Bid** and **Ask** prices when entering and exiting Long and Short positions."
      }
    ],
    "sourceRefs": [
      "md/MCFX-L00-C03.md"
    ],
    "gaps": [
      "NOT IN SOURCES: No explicit learning objectives block in MCFX-L00-C03; objectives omitted.",
      "NOT IN SOURCES: No standalone summary prose under section 3 (جمع‌بندی و تمرین) in MCFX-L00-C03; summary omitted.",
      "NOT IN SOURCES: No chapter-specific risk-per-trade percentage cap, Stop Loss rule, or R:R rule in MCFX-L00-C03; riskExample omitted."
    ],
    "enReviewed": true
  },
  {
    "code": "MCFX-L00-C04",
    "level": "L00",
    "order": 4,
    "title": {
      "fa": "حساب ضروری برای معامله‌گر",
      "en": "Essential Arithmetic for the Trader"
    },
    "body": {
      "fa": "هدف ریاضیات در معامله‌گری حفظ فرمول‌های پیچیده نیست، بلکه درک دقیق معنا، مبنا و واحد هر عدد پیش از ثبت سفارش است.\n\n### ۱. ترتیب عملیات و اعداد علامت‌دار\nدر محاسبات مالی، ابتدا پرانتز، سپس ضرب و تقسیم و در پایان جمع و تفریق انجام می‌شود.\n\n**مثال:** خرید ۲ واحد به قیمت ۱۰۰ و فروش به قیمت ۱۰۴ با کارمزد کل ۳ واحد پول:\n((104 - 100) × 2) - 3 = 8 - 3 = +5\n\nاگر ۳ واحد کارمزد اشتباهاً داخل پرانتز قرار گیرد، به ازای هر واحد تکرار شده و نتیجه اشتباه به دست می‌آید.\n\n### ۲. چرا ۲۰ درصد سود، ۲۰ درصد زیان را جبران نمی‌کند؟\nدرصد بدون مشخص کردن **مبنای محاسبه** بی‌معناست. پس از هر زیان، سرمایه مبنا کوچک‌تر می‌شود و برای بازگشت به نقطه اول به درصد رشد بزرگ‌تری نیاز است.\n\n- اگر سرمایه ۱٬۰۰۰ دلار ابتدا ۲۰ درصد زیان ببیند، به ۸۰۰ دلار می‌رسد (1000 × 0.80 = 800).\n- اگر همین ۸۰۰ دلار در مرحله بعد ۲۰ درصد سود کند، تنها ۱۶۰ دلار افزایش می‌یابد و به ۹۶۰ دلار می‌رسد (800 × 1.20 = 960)؛ یعنی حساب همچنان ۴ درصد در زیان است.\n- برای جبران ۲۰ درصد زیان و بازگشت از ۸۰۰ به ۱٬۰۰۰ دلار، به **۲۵ درصد رشد** نیاز است (200 ÷ 800 = 0.25).\n\n### ۳. نسبت، تناسب و گرد کردن آگاهانه\nدر محاسبه حجم معامله، گرد کردن رو به بالا می‌تواند ریسک را از بودجه مجاز عبور دهد؛ بنابراین در مدیریت ریسک همیشه حجم محاسبه‌شده را مطابق گام مجاز نماد به سمت پایین گرد می‌کنیم.",
      "en": "The goal of mathematics in trading is not memorizing complex formulas, but accurately understanding the meaning, base, and unit of every number before placing an order.\n\n### 1. Order of Operations and Signed Numbers\nIn financial calculations, parentheses are evaluated first, followed by multiplication and division, and finally addition and subtraction.\n\nExample: Buying 2 units at a price of 100 and selling at 104 with a total commission of 3 currency units:\n((104 - 100) × 2) - 3 = 8 - 3 = +5\n\nIf the 3 units of commission are mistakenly placed inside the parentheses, the fee is repeated per unit and an incorrect result is obtained.\n\n### 2. Why a 20 Percent Gain Does Not Recover a 20 Percent Loss\nA percentage without specifying the calculation base is meaningless. After every loss, the base capital shrinks, and a larger percentage growth is required to return to the starting point.\n\n- If a capital of $1,000 first suffers a 20 percent loss, it drops to $800 (1000 × 0.80 = 800).\n- If that same $800 then makes a 20 percent profit, it increases by only $160 and reaches $960 (800 × 1.20 = 960); meaning the account is still at a 4 percent loss.\n- To recover from a 20 percent loss and return from $800 to $1,000, 25 percent growth is required (200 ÷ 800 = 0.25).\n\n### 3. Ratio, Proportion, and Conscious Rounding\nIn calculating trade volume, rounding up can push risk beyond the permitted budget; therefore, in risk management we always round the calculated volume down in accordance with the symbol's allowed volume step."
    },
    "workedExample": {
      "fa": "1. ترتیب عملیات در محاسبه سود و کارمزد: در خرید ۲ واحد به قیمت ۱۰۰ و فروش به قیمت ۱۰۴ با کارمزد کل ۳ واحد پول، محاسبه صحیح ((104 - 100) × 2) - 3 = 8 - 3 = +5 است. قرار دادن کارمزد داخل پرانتز باعث تکرار آن به ازای هر واحد و ایجاد خطا می‌شود.\n2. عدم تقارن درصد زیان و جبران: اگر سرمایه ۱٬۰۰۰ دلار ابتدا ۲۰ درصد زیان ببیند، به ۸۰۰ دلار می‌رسد (1000 × 0.80 = 800). رشد ۲۰ درصدی روی مبنای جدید ۸۰۰ دلار تنها ۱۶۰ دلار سود می‌سازد و سرمایه را به ۹۶۰ دلار می‌رساند (800 × 1.20 = 960؛ ۴ درصد زیان باقی‌مانده). بازگشت از ۸۰۰ دلار به ۱٬۰۰۰ دلار نیازمند **۲۵ درصد رشد** است (200 ÷ 800 = 0.25).",
      "en": "1. Order of operations in profit and commission calculation: When buying 2 units at 100 and selling at 104 with a total commission of 3 currency units, the correct calculation is ((104 - 100) × 2) - 3 = 8 - 3 = +5. Placing commission inside the parentheses repeats it per unit and produces an error.\n2. Asymmetry of percentage loss and recovery: If $1,000 capital first takes a 20 percent loss, it becomes $800 (1000 × 0.80 = 800). A 20 percent gain on the new $800 base produces only $160 profit, bringing capital to $960 (800 × 1.20 = 960; a remaining 4 percent loss). Returning from $800 to $1,000 requires 25 percent growth (200 ÷ 800 = 0.25)."
    },
    "riskExample": {
      "fa": "در محاسبه حجم معامله، گرد کردن رو به بالا می‌تواند ریسک را از بودجه مجاز عبور دهد؛ بنابراین در مدیریت ریسک همیشه حجم محاسبه‌شده را مطابق گام مجاز نماد به سمت پایین گرد می‌کنیم.",
      "en": "In calculating trade volume, rounding up can push risk beyond the permitted budget; therefore, in risk management we always round the calculated volume down in accordance with the symbol's allowed volume step."
    },
    "question": {
      "fa": "چرا پس از یک زیان درصدی، کسب همان درصد سود روی سرمایه باقی‌مانده حساب را به نقطه آغاز بازنمی‌گرداند، و چگونه تغییر «**مبنای محاسبه**» این تفاوت را توضیح می‌دهد؟",
      "en": "Why does earning the same percentage gain on remaining capital after a percentage loss fail to return the account to its starting point, and how does the change in the \"calculation base\" explain this difference?"
    },
    "selfReviewRubric": [
      {
        "fa": "ترتیب عملیات مالی (پرانتز، ضرب و تقسیم، جمع و تفریق) را به درستی اجرا می‌کنم تا کارمزد کل در تعداد واحدها تکرار نشود.",
        "en": "I execute financial order of operations (parentheses, multiplication and division, addition and subtraction) properly so total commission is not repeated across units."
      },
      {
        "fa": "تفاوت **مبنای محاسبه** در درصد زیان و درصد بازگشت (مانند نیاز به **۲۵ درصد رشد** برای جبران ۲۰ درصد زیان) را توضیح می‌دهم.",
        "en": "I can explain the difference in calculation base between percentage loss and recovery percentage (such as needing 25 percent growth to recover a 20 percent loss)."
      },
      {
        "fa": "می‌دانم در محاسبه حجم معامله باید حجم محاسبه‌شده را مطابق گام مجاز نماد به سمت پایین گرد کنم تا ریسک از بودجه مجاز عبور نکند.",
        "en": "I know that when calculating trade volume, I must round the calculated volume down according to the symbol's permitted step so risk does not exceed the allowed budget."
      }
    ],
    "sourceRefs": [
      "md/MCFX-L00-C04.md"
    ],
    "gaps": [
      "NOT IN SOURCES: No explicit learning objectives block in MCFX-L00-C04; objectives omitted.",
      "NOT IN SOURCES: No labeled exercise or summary section in MCFX-L00-C04; exercises and summary omitted.",
      "NOT IN SOURCES: No specific risk-per-trade percentage cap, Stop Loss rule, or R:R ratio floor is stated in MCFX-L00-C04 beyond the volume round-down rule."
    ],
    "enReviewed": true
  },
  {
    "code": "MCFX-L00-C05",
    "level": "L00",
    "order": 5,
    "title": {
      "fa": "سود، بازده، زیان و زمان",
      "en": "Profit, Return, Loss, and Time"
    },
    "body": {
      "fa": "گزارش «۵۰۰ دلار سود» بدون دانستن سرمایه اولیه، مدت زمان، هزینه‌ها، معاملات باز و واریز و برداشت‌های حساب برای ارزیابی عملکرد کافی نیست.\n\n### ۱. تفاوت سود پولی با بازده درصدی و ارزش لحظه‌ای (Equity)\n- **بازده درصدی:** تقسیم تغییر ارزش حساب در یک دوره (بدون واریز و برداشت) بر ارزش آغاز دوره. سود ۱۰۰ دلاری روی حساب ۱٬۰۰۰ دلاری (۱۰ درصد بازده) عملکرد نسبی بالاتری نسبت به سود ۵۰۰ دلاری روی حساب ۱۰٬۰۰۰ دلاری (۵ درصد بازده) دارد.\n- **موجودی (Balance) در برابر ارزش لحظه‌ای (Equity):** حذف زیان معاملات باز تصویر غیرواقعی از حساب می‌سازد. اگر موجودی ۱٬۱۰۰ دلار باشد اما یک معامله باز ۱۵۰ دلار زیان شناور داشته باشد، ارزش واقعی حساب ۹۵۰ دلار است.\n\n### ۲. رشد ساده در برابر رشد مرکب و افت سرمایه (Drawdown)\n- **رشد مرکب:** در دوره چندمرحله‌ای، ضرایب رشد در هم ضرب می‌شوند نه اینکه درصدها جمع شوند. رشد ۲۰ درصدی (1.20) و افت ۱۰ درصدی (0.90) بازده کل ۸ درصد می‌سازد (1.20 × 0.90 - 1 = 0.08).\n- **افت سرمایه (Drawdown):** بیشترین کاهش ارزش حساب از یک قله تاریخی تا کف بعدی پیش از ثبت قله جدید. حسابی که از ۱٬۰۰۰ به ۱٬۵۰۰ برسد، سپس تا ۹۰۰ افت کند و در پایان به ۱٬۱۰۰ برگردد، ۱۰ درصد بازده پایانی دارد اما **۴۰ درصد افت سرمایه** را تجربه کرده است ((1500 - 900) ÷ 1500).\n\n### ۳. تفکیک جریان نقدی (واریز و برداشت)\nبرای محاسبه سود و زیان خالص دوره، اثر واریز و برداشت باید جدا شود:\n\nسود/زیان خالص = ارزش پایان دوره - ارزش آغاز دوره - واریزها + برداشت‌ها\n\nواریز پول جدید سود معامله‌گری نیست و برداشت وجه از حساب نیز به معنای زیان معاملاتی نخواهد بود.",
      "en": "Reporting \"$500 profit\" without knowing the initial capital, time period, costs, open trades, and account deposits and withdrawals is insufficient for evaluating performance.\n\n### 1. Difference Between Monetary Profit, Percentage Return, and Real-Time Value (**Equity**)\n- Percentage Return: Dividing the change in account value over a period (excluding deposits and withdrawals) by the starting value of the period. A $100 profit on a $1,000 account (10 percent return) has higher relative performance than a $500 profit on a $10,000 account (5 percent return).\n- Balance vs. Equity: Excluding the loss of open trades creates an unrealistic picture of the account. If Balance is $1,100 but an open trade has $150 in floating loss, the true value of the account (**Equity**) is $950.\n\n### 2. Simple Growth vs. Compound Growth and Drawdown\n- Compound Growth: In a multi-stage period, growth factors are multiplied together rather than adding percentages. A 20 percent gain (1.20) and a 10 percent drop (0.90) produce a total return of 8 percent (1.20 × 0.90 - 1 = 0.08).\n- Drawdown: The largest drop in account value from a historical peak to a subsequent trough before a new peak is recorded. An account that rises from $1,000 to $1,500, then drops to $900, and finally returns to $1,100 has a 10 percent ending return, yet experienced a 40 percent Drawdown ((1500 - 900) ÷ 1500).\n\n### 3. Separating Cash Flow (Deposits and Withdrawals)\nTo calculate the net profit and loss of a period, the effect of deposits and withdrawals must be separated:\n\nNet Profit/Loss = Ending Value - Starting Value - Deposits + Withdrawals\n\nDepositing new money is not trading profit, and withdrawing funds from the account is not a trading loss."
    },
    "workedExample": {
      "fa": "1. مقایسه سود پولی و **بازده درصدی:** سود ۱۰۰ دلاری روی حساب ۱٬۰۰۰ دلاری برابر ۱۰ درصد بازده است (100 ÷ 1000) که عملکرد نسبی بالاتری نسبت به سود ۵۰۰ دلاری روی حساب ۱۰٬۰۰۰ دلاری (۵ درصد بازده؛ 500 ÷ 10000) دارد.\n2. محاسبه ارزش لحظه‌ای (Equity): اگر موجودی (Balance) ۱٬۱۰۰ دلار باشد و یک معامله باز ۱۵۰ دلار زیان شناور داشته باشد، ارزش واقعی حساب (Equity) برابر 1100 - 150 = 950 دلار است.\n3. رشد مرکب چندمرحله‌ای: رشد ۲۰ درصدی (1.20) و افت ۱۰ درصدی (0.90) برابر بازده کل ۸ درصد است (1.20 × 0.90 - 1 = 0.08)، نه ۱۰ درصد.\n4. محاسبه **افت سرمایه (Drawdown):** حسابی که از ۱٬۰۰۰ دلار به ۱٬۵۰۰ دلار صعود کند، سپس تا ۹۰۰ دلار افت کند و در پایان به ۱٬۱۰۰ دلار برگردد، ۱۰ درصد بازده پایانی دارد اما بیشترین افت از قله ۱٬۵۰۰ دلار تا کف ۹۰۰ دلار برابر ۴۰ درصد Drawdown است ((1500 - 900) ÷ 1500 = 0.40).",
      "en": "1. Comparing monetary profit and percentage return: A $100 profit on a $1,000 account equals a 10 percent return (100 ÷ 1000), which is higher relative performance than a $500 profit on a $10,000 account (5 percent return; 500 ÷ 10000).\n2. Calculating Equity: If Balance is $1,100 and an open trade has $150 in floating loss, the true account value (**Equity**) is 1100 - 150 = $950.\n3. Multi-stage compound growth: A 20 percent gain (1.20) followed by a 10 percent drop (0.90) equals an 8 percent total return (1.20 × 0.90 - 1 = 0.08), not 10 percent.\n4. Calculating Drawdown: An account that climbs from $1,000 to $1,500, drops to $900, and ends at $1,100 has a 10 percent ending return, but its peak-to-trough decline from $1,500 to $900 is a 40 percent Drawdown ((1500 - 900) ÷ 1500 = 0.40)."
    },
    "question": {
      "fa": "چگونه ممکن است یک حساب در پایان دوره ۱۰ درصد بازده مثبت نشان دهد اما در میانه مسیر **۴۰ درصد افت سرمایه** (Drawdown) را تجربه کرده باشد، و چرا نادیده گرفتن معاملات باز یا واریز و برداشت‌ها تصویر واقعی عملکرد را مخدوش می‌کند؟",
      "en": "How can an account show a positive 10 percent return at the end of a period while having experienced a 40 percent Drawdown along the way, and why does ignoring open trades or deposits and withdrawals distort the true picture of performance?"
    },
    "selfReviewRubric": [
      {
        "fa": "بازده درصدی را با تقسیم تغییر خالص ارزش حساب (بدون واریز و برداشت) بر سرمایه آغاز دوره محاسبه می‌کنم.",
        "en": "I calculate percentage return by dividing the net change in account value (excluding deposits and withdrawals) by the starting capital of the period."
      },
      {
        "fa": "تفاوت Balance و Equity (در نظر گرفتن سود و زیان شناور معاملات باز) را در ارزیابی ارزش واقعی حساب اعمال می‌کنم.",
        "en": "I apply the difference between Balance and Equity (accounting for floating profit and loss of open trades) when evaluating true account value."
      },
      {
        "fa": "رشد مرکب (ضرب ضرایب رشد) و افت سرمایه (Drawdown از قله تاریخی تا کف بعدی) را بدون خطای جمع کردن درصدها محاسبه می‌کنم.",
        "en": "I calculate compound growth (multiplying growth factors) and Drawdown (from historical peak to subsequent trough) without mistakenly adding percentages."
      }
    ],
    "sourceRefs": [
      "md/MCFX-L00-C05.md"
    ],
    "gaps": [
      "NOT IN SOURCES: No explicit learning objectives block in MCFX-L00-C05; objectives omitted.",
      "NOT IN SOURCES: No labeled exercise or summary section in MCFX-L00-C05; exercises and summary omitted.",
      "NOT IN SOURCES: No chapter-specific risk-per-trade percentage cap, Stop Loss rule, or R:R ratio rule is stated in MCFX-L00-C05; riskExample omitted."
    ],
    "enReviewed": true
  },
  {
    "code": "MCFX-L00-C06",
    "level": "L00",
    "order": 6,
    "title": {
      "fa": "تشخیص اطلاعات معتبر و مسیر یادگیری",
      "en": "Identifying Reliable Information and the Learning Path"
    },
    "body": {
      "fa": "پیش از ورود به اجرای عملی در پلتفرم معاملاتی، دانشجو باید بتواند در مواجهه با گزارش‌های عملکرد، تحلیل‌ها و ادعاهای بازار، واقعیت قابل راستی‌آزمایی را از فرض و تبلیغ جدا کند.\n\n### ۱. تفکیک چهار لایه در هر متن تحلیلی\n- **داده (Data):** عدد یا رویداد ثبت‌شده با منبع، تاریخ و واحد مشخص (مانند ثبت عدد ۵۰ در گزارش اولیه شاخص).\n- **برداشت یا تفسیر (Interpretation):** معنای اقتصادی یا تحلیلی که از داده استنباط می‌شود و نیازمند شواهد پشتیبان است.\n- **فرض (Assumption):** شرط محاسباتی یا تحلیلی (مانند ثابت ماندن هزینه اجرا در یک مثال).\n- **سناریو (Scenario):** بیان شرطی مسیرهای احتمالی آینده («اگر شرط الف رخ دهد، وضعیت ب بررسی می‌شود»)، نه پیش‌بینی قطعی.\n\n### ۲. راستی‌آزمایی زمان و نسخه داده‌ها (جلوگیری از خطای نگاه به آینده)\nدر تحلیل داده‌های اقتصادی و قیمتی باید سه زمان را از هم جدا کرد:\n1. **دوره مرجع داده**\n2. **زمان انتشار اولیه**\n3. **زمان بازنگری** **(Revision)**\n\nاستفاده از داده‌های بازنگری‌شده بعدی برای توجیه تصمیم‌های گذشته، خطای نگاه به آینده ایجاد می‌کند.\n\n### ۳. اصول محیط تمرین و قرارداد یادگیری\nتمرین‌های عملی در محیط حساب آزمایشی (**Demo**) با هدف یادگیری اجرا، ثبت دقیق سفارش و کنترل ریسک انجام می‌شود؛ سود یک روز در حساب آزمایشی معیار آمادگی برای سرمایه واقعی نیست.\n\nدر دفتر خطاهای یادگیری، هر اشتباه با سه ستون ثبت می‌شود:\n- چه اشتباهی رخ داد؟\n- علت آن چه بود؟\n- در تمرین بعدی چگونه اصلاح شد؟",
      "en": "Before entering practical execution on a trading platform, the student must be able to separate verifiable fact from assumption and promotion when encountering performance reports, analyses, and market claims.\n\n### 1. Separating Four Layers in Every Analytical Text\n- Data: A recorded number or event with a specific source, date, and unit (such as the recording of the number 50 in an initial index release).\n- Interpretation: The economic or analytical meaning inferred from the data, which requires supporting evidence.\n- Assumption: A computational or analytical condition (such as execution cost remaining constant in an example).\n- Scenario: A conditional statement of possible future paths (\"if condition A occurs, situation B is examined\"), not a certain prediction.\n\n### 2. Verifying Data Timing and Versions (Preventing Look-Ahead Bias)\nIn analyzing economic and price data, three timestamps must be kept distinct:\n1. Data reference period\n2. Initial release time\n3. Revision time\n\nUsing later revised data to justify past decisions creates look-ahead bias.\n\n### 3. Practice Environment Principles and Learning Contract\nPractical exercises in the **Demo** account environment are carried out with the goal of learning execution, accurate order entry, and risk control; a single day's profit in a **Demo** account is not a criterion of readiness for real capital.\n\nIn the learning error log, every mistake is recorded across three columns:\n- What mistake occurred?\n- What was its cause?\n- How was it corrected in the next exercise?"
    },
    "question": {
      "fa": "چرا استفاده از داده‌های بازنگری‌شده بعدی برای توجیه تصمیم‌های گذشته خطای نگاه به آینده ایجاد می‌کند، و چگونه ثبت سه ستون در دفتر خطاهای یادگیری به اصلاح تمرین‌های بعدی کمک می‌کند؟",
      "en": "Why does using later revised data to justify past decisions create look-ahead bias, and how does recording three columns in the learning error log help improve subsequent exercises?"
    },
    "selfReviewRubric": [
      {
        "fa": "در هر متن تحلیلی چهار لایه داده (Data)، برداشت (Interpretation)، فرض (Assumption) و سناریوی شرطی (Scenario) را از یکدیگر تفکیک می‌کنم.",
        "en": "In any analytical text, I can separate the four layers of Data, Interpretation, Assumption, and conditional Scenario."
      },
      {
        "fa": "سه زمان **دوره مرجع داده**، **زمان انتشار اولیه** و **زمان بازنگری** **(Revision)** را برای جلوگیری از خطای نگاه به آینده از هم جدا می‌کنم.",
        "en": "I distinguish between data reference period, initial release time, and revision time to avoid look-ahead bias."
      },
      {
        "fa": "هدف محیط حساب آزمایشی (**Demo**) را یادگیری اجرا، ثبت دقیق سفارش و کنترل ریسک می‌دانم و اشتباهات را با سه ستون در دفتر خطاها ثبت می‌کنم.",
        "en": "I recognize the purpose of the **Demo** environment as learning execution, accurate order entry, and risk control, and log mistakes across three columns in the error log."
      }
    ],
    "sourceRefs": [
      "md/MCFX-L00-C06.md"
    ],
    "gaps": [
      "NOT IN SOURCES: No explicit learning objectives block in MCFX-L00-C06; objectives omitted.",
      "NOT IN SOURCES: No labeled exercise or summary section in MCFX-L00-C06; exercises and summary omitted.",
      "NOT IN SOURCES: No chapter-specific risk-per-trade percentage cap, Stop Loss rule, or R:R ratio rule is stated in MCFX-L00-C06; riskExample omitted."
    ],
    "enReviewed": true
  }
] as const;
