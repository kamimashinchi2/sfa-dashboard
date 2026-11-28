/** Homework copy. No quiz answers. */
export const V3_HOMEWORK = {
  "L01": {
    "level": "L01",
    "dailyTask": {
      "fa": "از دوشنبه تا جمعه (حداقل ۳ روز معاملاتی)، یک چرخه کامل معامله آزمایشی (Demo) در MetaTrader 5 را بدون بازنویسی طرح اولیه اجرا و در دفتر ثبت معاملات (ژورنال) ثبت کنید: پیش از ارسال سفارش، مشخصات قرارداد را از پنجره Specification استخراج کرده، بودجه ریسک و حجم گردشده به پایین را محاسبه کنید، فرم سفارش (Symbol، Volume، Stop Loss و Take Profit) را کنترل نمایید و پس از اجرا و خروج، گزارش سربرگ‌های Trade و History را با برگه پیش از ورود تطبیق دهید.",
      "en": "From Monday to Friday (at least 3 trading days), execute and log a complete Demo trade cycle in MetaTrader 5 in your trading journal without rewriting the initial plan: before submitting the order, extract contract specifications from the Specification window, calculate the Risk Budget and rounded-down volume, verify the order form (Symbol, Volume, Stop Loss, and Take Profit), and after execution and exit, reconcile the Trade and History tabs with your pre-entry sheet."
    },
    "groundingChapters": [
      "MCFX-L01-C01",
      "MCFX-L01-C02",
      "MCFX-L01-C03",
      "MCFX-L01-C04",
      "MCFX-L01-C05",
      "MCFX-L01-C06"
    ],
    "checklist": [
      {
        "fa": "هویت حساب آزمایشی (Demo)، سرور، ارز حساب، نام دقیق شرکت طرف قرارداد و مشخصات نماد از پنجره Specification (اندازه قرارداد، حداقل حجم، گام تغییر حجم و هزینه‌ها) ثبت شده باشد.",
        "en": "Demo account identity, server, account currency, exact counterparty company name, and symbol details from the Specification window (contract size, minimum volume, volume step, and costs) are recorded."
      },
      {
        "fa": "بودجه ریسک، زیان برنامه‌ریزی‌شده شامل کمیسیون و حجم گردشده به پایین (مطابق گام مجاز نماد) پیش از ارسال سفارش محاسبه و بدون تغییر ثبت شده باشد.",
        "en": "Risk Budget, planned loss including commission, and rounded-down volume (per the symbol's allowed step) are calculated and logged unaltered prior to order submission."
      },
      {
        "fa": "نام فصل مرجع (مانند MCFX-L01-C03 یا MCFX-L01-C06) و قاعده درصد ریسک و حد خروج به‌کاررفته ذکر شده باشد، همراه با توضیح اینکه چرا این انتخاب برای محیط تمرین اجرا، پیشگیری از روایت‌سازی پس از معامله یا کنترل سناریوی فشار مناسب است (بدون ادعای وضعیت خاص بازار یا نسبت R:R که در منابع این هفته نیامده است).",
        "en": "The reference chapter (such as MCFX-L01-C03 or MCFX-L01-C06) and the applied risk percentage and exit limit rule are named, along with why that choice fits execution practice, preventing post-trade narrative bias, or managing stress scenarios (without inventing market conditions or R:R floors not stated in this week's sources)."
      },
      {
        "fa": "در فرم سفارش پیش از ارسال، تطابق Symbol، رقم اعشار Volume و واحد Stop Loss و Take Profit (قیمت یا فاصله پوینتی) کنترل شده و Stop Loss پیش از رها کردن موقعیت ثبت شده باشد.",
        "en": "In the pre-submission order form, Symbol match, Volume decimal places, and Stop Loss/Take Profit units (price or point distance) are verified, and Stop Loss is set before leaving the position unattended."
      },
      {
        "fa": "پس از اجرا و خروج، Order، Deal و Position تفکیک شده، قیمت اجرای واقعی، کارمزد و Spread واقعی از سربرگ History و صفر شدن حجم باز از سربرگ Trade بررسی شده، ضریب R بر مبنای ریسک اولیه طرح محاسبه شده و بدون افشای رمز عبور یا شماره کامل حساب ثبت شده باشد.",
        "en": "After execution and exit, Order, Deal, and Position are separated, actual execution price, commission, and Spread from History and zero open volume from Trade are verified, the R multiple is calculated on initial planned risk, and the log is saved without disclosing passwords or full account numbers."
      }
    ],
    "fridayPlanRequired": false,
    "riskDrill": {
      "fa": "تمرین عددی بر پایه پرونده GOLD-B (فصل ششم): در حساب آزمایشی دلاری با موجودی و ارزش لحظه‌ای اولیه ۳٬۰۰۰ دلار، بودجه ریسک ۱ درصد (۳۰ دلار)، اندازه قرارداد ۵۰ اونس، گام حجم 0.01 لات، فروش در Bid = 2500.00، حد خروج برنامه‌ریزی‌شده در Ask = 2508.00 (فاصله ۸ دلار) و کمیسیون رفت‌وبرگشت ۸ دلار به ازای هر لات، زیان هر لات برابر ۴۰۸ دلار و حجم گردشده به پایین برابر 0.07 لات (زیان برنامه‌ریزی‌شده ۲۸.۵۶ دلار) است. سپس خروج واقعی در Ask = 2494.00 (سود خالص ۲۰.۴۴ دلار و ضریب +0.72R) و سناریوی فشار در 2510.00 (زیان ۳۵.۵۶ دلار) را محاسبه و با موجودی تطبیق دهید.",
      "en": "Numeric drill based on the GOLD-B case (Chapter 6): in a USD Demo account with $3,000 initial Balance and Equity, a 1 percent Risk Budget ($30), 50-ounce contract size, 0.01 lot volume step, Sell at Bid = 2500.00, planned exit at Ask = 2508.00 ($8 distance), and $8 round-trip commission per lot, loss per lot is $408 and rounded-down volume is 0.07 lots ($28.56 planned loss). Then calculate and reconcile the realized exit at Ask = 2494.00 ($20.44 net profit and +0.72R) and the stress scenario at 2510.00 ($35.56 loss)."
    },
    "gaps": [
      "NOT IN SOURCES: None of MCFX-L01-C01 through MCFX-L01-C06 defines a specific market regime/situation or a minimum R:R ratio floor; homework checklist reflections must stay grounded in execution mechanics, post-trade narrative control, and stress-scenario risk rather than invented market conditions or R:R rules."
    ]
  },
  "L02": {
    "level": "L02",
    "dailyTask": {
      "fa": "از دوشنبه تا جمعه (حداقل ۳ روز معاملاتی)، روال استاندارد پیش و پس از ارسال سفارش را با تمرکز بر نقدینگی، انتخاب نوع سفارش (Market، Limit، Stop یا Stop Limit)، سیاست پر شدن حجم (FOK، IOC یا Return)، اعتبار زمانی (GTC، Day یا Specified)، حد ضرر (Stop Loss) و کنترل سه‌گانه سربرگ‌های Orders، Deals و Positions اجرا و ثبت کنید.",
      "en": "From Monday to Friday (at least 3 trading days), execute and log the standard pre- and post-order procedure focusing on liquidity, order type selection (Market, Limit, Stop, or Stop Limit), filling policy (FOK, IOC, or Return), time-in-force validity (GTC, Day, or Specified), Stop Loss, and the triple check across the Orders, Deals, and Positions tabs."
    },
    "groundingChapters": [
      "MCFX-L02-C01",
      "MCFX-L02-C02",
      "MCFX-L02-C03",
      "MCFX-L02-C04",
      "MCFX-L02-C05",
      "MCFX-L02-C06"
    ],
    "checklist": [
      {
        "fa": "نرخ‌های مرجع Bid و Ask، ساعت ثبت، عمق یا لغزش احتمالی (Slippage) و تفکیک مشاهده عینی قیمت از تفسیر یا فرضیه درباره قصد بازیگران ثبت شده باشد.",
        "en": "Reference Bid and Ask quotes, timestamp, possible Slippage, and the separation of objective price observation from interpretation or hypothesis about participant intent are recorded."
      },
      {
        "fa": "نام فصل مرجع (مانند MCFX-L02-C02، MCFX-L02-C04، MCFX-L02-C05 یا MCFX-L02-C06) و قاعده حد ضرر، ریسک یا نسبت R:R به‌کاررفته در همان فصل ذکر شده باشد (و برای فصل‌هایی که درصد ریسک یا نسبت R:R را مشخص نکرده‌اند، این موارد از منابع این هفته ابداع نشود)، همراه با توضیح اینکه چرا این انتخاب با وضعیت پرنوسان/اخبار/بازگشایی یا سناریوی اجرای جزئی و ذهنیت کنترل ریسک و پرهیز از جابه‌جایی بی‌قاعده حد ضرر یا ارسال خودکار سفارش جایگزین سازگار است.",
        "en": "The reference chapter (such as MCFX-L02-C02, MCFX-L02-C04, MCFX-L02-C05, or MCFX-L02-C06) and the applied Stop Loss, risk, or R:R rule from that chapter are named (without inventing risk percentages or R:R floors where a chapter does not state them), along with why that choice fits volatile/news/market-open conditions or a partial-fill scenario and a mindset of risk control and avoiding arbitrary Stop Loss movement or automatic replacement orders."
      },
      {
        "fa": "انتخاب نوع سفارش متناسب با شرط ورود، Filling Policy مجاز (FOK، IOC یا Return)، اعتبار زمانی (GTC، Day طبق ساعت سرور، یا Specified) و تنظیم Stop Loss (با آگاهی از اینکه بر پایه Bid برای خرید و Ask برای فروش فعال می‌شود و سقف تضمینی در شکاف قیمتی نیست) ثبت شده باشد.",
        "en": "Order type matching the entry condition, permitted Filling Policy (FOK, IOC, or Return), time-in-force validity (GTC, Day per server time, or Specified), and Stop Loss placement (recognizing activation on Bid for Long and Ask for Short, and no guaranteed ceiling in price gaps) are recorded."
      },
      {
        "fa": "پس از ارسال، سربرگ‌های Orders، Deals و Positions به‌صورت مجزا تطبیق داده شده و در صورت اجرای جزئی یا سفارش مکمل، حجم کل باز، میانگین موزون قیمت ورود و کل زیان برنامه‌ریزی‌شده تا حد ضرر (با در نظر گرفتن کارمزد و بدون کسر دوباره لغزش محاسبه‌شده توسط نرم‌افزار) بررسی شده باشد.",
        "en": "After submission, the Orders, Deals, and Positions tabs are reconciled separately, and if a partial fill or follow-up order occurs, total open volume, weighted average entry price, and total planned loss to the Stop Loss (including commission and without double-deducting slippage already calculated by the software) are checked."
      }
    ],
    "fridayPlanRequired": false,
    "riskDrill": {
      "fa": "تمرین عددی بر پایه پرونده GOLD-C (فصل ششم) و سناریوهای خروج فصل چهارم: با بودجه ریسک ۱۲ دلار، قرارداد GOLD-C (۱۰۰ اونس، گام 0.01 لات، کارمزد رفت‌وبرگشت ۶ دلار/لات)، Buy Limit در 2395.00 و حد ضرر در Bid = 2390.00، حجم مجاز گردشده به پایین 0.02 لات است. اگر 0.01 لات در 2395.00 با سیاست IOC اجرا شود و یک سفارش مکمل 0.01 لات در 2395.20 پر شود، میانگین موزون ورود 2395.10 و کل زیان برنامه‌ریزی‌شده تا حد ضرر 2390.00 برابر 10.32 USD است. همچنین برای خرید 0.02 لات در 2400.00 با حد ضرر 2395.00 و کارمزد 0.12 دلار، زیان خالص در خروج دقیق (2395.00) برابر 10.12 USD، در لغزش جزئی (2393.50) برابر 13.12 USD و در شکاف قیمتی (2391.80) برابر 16.52 USD را مقایسه کنید.",
      "en": "Numeric drill based on the GOLD-C case (Chapter 6) and Chapter 4 exit scenarios: with a $12 Risk Budget, GOLD-C contract (100 ounces, 0.01 lot step, $6/lot round-trip commission), Buy Limit at 2395.00, and Stop Loss at Bid = 2390.00, rounded-down allowed volume is 0.02 lots. If 0.01 lot fills at 2395.00 under IOC and a follow-up 0.01 lot order fills at 2395.20, weighted average entry is 2395.10 and total planned loss to Stop Loss 2390.00 is 10.32 USD. Also compare, for a 0.02-lot Long entered at 2400.00 with Stop Loss at 2395.00 and $0.12 commission, net loss on exact execution (2395.00) at 10.12 USD, minor slippage (2393.50) at 13.12 USD, and price gap (2391.80) at 16.52 USD."
    },
    "gaps": [
      "NOT IN SOURCES: None of MCFX-L02-C01 through MCFX-L02-C06 states a chapter-wide risk-per-trade percentage cap or a minimum R:R ratio floor; only MCFX-L02-C06 provides a worked dollar Risk Budget ($12 in the GOLD-C case)."
    ]
  },
  "L03": {
    "level": "L03",
    "dailyTask": {
      "fa": "از دوشنبه تا جمعه (حداقل ۳ روز معاملاتی)، با ذخیره تصویر نمودار و مهر زمانی پیش از حرکت قیمت، ساختار چرخشی، نواحی و خطوط روند را با معیار ثابت بخوانید، یک سناریوی شرطی و قانون نسخه‌بندی‌شده با ذکر زمینه بازار، محدودیت‌ها، بودجه ریسک، قواعد خروج دوگانه و کنترل مواجهه مشترک (Shared Exposure) بنویسید و تمام نمونه‌ها—بدون حذف موارد ناموفق—را در دفتر ثبت نمونه‌ها ثبت کنید.",
      "en": "From Monday to Friday (at least 3 trading days), saving the chart image and timestamp before price moves, read swing structure, zones, and trendlines under fixed criteria, write a conditional scenario and versioned rule specifying market context, limitations, Risk Budget, dual exit rules, and Shared Exposure control, and record all samples—without deleting unsuccessful cases—in your sample log."
    },
    "groundingChapters": [
      "MCFX-L03-C01",
      "MCFX-L03-C02",
      "MCFX-L03-C03",
      "MCFX-L03-C04",
      "MCFX-L03-C05",
      "MCFX-L03-C06",
      "MCFX-L03-C07",
      "MCFX-L03-C08",
      "MCFX-L03-C09",
      "MCFX-L03-C10",
      "MCFX-L03-C11",
      "MCFX-L03-C12"
    ],
    "checklist": [
      {
        "fa": "نماد، منبع قیمت، تایم‌فریم، منطقه زمانی، بسته بودن کندل مبنای تصمیم، داده‌های OHLC (بدنه و دامنه کل)، نقاط چرخش تأییدشده با قاعده ثابت، تفکیک مشاهده خام از تفسیر/فرضیه و ذخیره تصویر و زمان پیش از حرکت قیمت ثبت شده باشد.",
        "en": "Symbol, price source, timeframe, time zone, closure of the decision-basis candle, OHLC data (Body and total Range), confirmed turning points under a fixed rule, separation of raw observation from interpretation/hypothesis, and pre-move chart image and timestamp are recorded."
      },
      {
        "fa": "نام فصل مرجع (به‌ویژه MCFX-L03-C11 که مفاهیم بودجه ریسک ثابت، قواعد خروج دوگانه و کنترل مواجهه مشترک را مطرح می‌کند، یا سایر فصل‌های این هفته که درصد ریسک ثابت یا نسبت R:R را مشخص نکرده‌اند) و قاعده ریسک، حد ضرر یا خروج و نسبت R:R به‌کاررفته ذکر شده باشد (بدون اختراع عدد یا نسبت R:R که در منابع این فصل‌ها نیامده است)، همراه با توضیح اینکه چرا این انتخاب با زمینه بازار (روندی، دامنه‌ای، جلسات خاص یا شرایط توقف اجرا مانند اخبار پرنوسان/کم‌نقدینگی) و ذهنیت پرهیز از Hindsight Bias، Look-Ahead Bias، Overfitting و حذف موارد ناموفق هم‌خوانی دارد.",
        "en": "The reference chapter (especially MCFX-L03-C11, which introduces Fixed Risk Budget, dual exit rules, and Shared Exposure control, or other chapters this week that do not specify a fixed risk percentage or R:R ratio) and the applied risk, stop/exit, or R:R rule are named (without inventing numbers or R:R floors not stated in these chapters), along with why that choice fits the market context (trending, range-bound, specific sessions, or execution-stop conditions such as high-volatility news or low liquidity) and a mindset of avoiding hindsight bias, look-ahead bias, overfitting, and deleting unsuccessful cases."
      },
      {
        "fa": "مرزهای ناحیه و خط روند (با نسخه و تاریخ بدون پاک کردن نسخه قبلی و بدون تغییر مقیاس/بزرگ‌نمایی غیرهمسان یا جابه‌جایی پسینی)، شرط فعال‌سازی (Trigger) دقیق (قیمت، بازه، زمان بسته شدن کندل و مرز) و شرط ابطال پیش از حرکت بازار، و وضعیت «نامشخص / انتظار» در صورت ناکافی بودن داده ثبت شده باشد.",
        "en": "Zone and trendline boundaries (with version and date without deleting prior versions or shifting retroactively or across mismatched zoom/scale), precise Trigger condition (price, timeframe/scope, candle-close timing, and boundary) and pre-move invalidation condition, and the \"Unclear / Wait\" status when data is insufficient are recorded."
      },
      {
        "fa": "هر نمونه با شناسه نمونه، نام و نسخه قانون، نماد، منبع داده، تایم‌فریم، زمان و شرط فعال‌سازی، شرط ابطال و خروج، هزینه‌های فرضی اجرا و وضعیت نهایی (فعال‌شده و سودده، فعال‌شده و زیان‌ده، یا ابطال‌شده پیش از فعال‌سازی) بدون حذف نمونه‌های ناموفق ثبت شده باشد.",
        "en": "Each sample is logged with sample ID, rule name and version, symbol, data source, timeframe, activation time and condition, invalidation and exit condition, assumed execution costs, and final status (triggered and profitable, triggered and losing, or invalidated before activation) without deleting unsuccessful samples."
      }
    ],
    "fridayPlanRequired": false,
    "riskDrill": {
      "fa": "تمرین عددی بر پایه فصل پنجم: در نموداری که مقدار خط روند در زمان کندل برابر ۲۰۰.۰۰ و آستانه تحمل عددی (Tolerance) برابر ۰.۲۵ واحد است، فاصله مطلق قیمت تا خط ( Observed Price - Line Value at Same Time ) را برای کندلی با Low = 199.70 محاسبه کنید ( 199.70 - 200.00 = 0.30 که از ۰.۲۵ بیشتر است و برخورد ثبت نمی‌شود) و آن را با کندلی با فاصله کمتر از یا مساوی ۰.۲۵ مقایسه کنید؛ همچنین توضیح دهید چرا هنگام شکل‌گیری کف سوم نباید نسخه قبلی خط روند را پاک کرد.",
      "en": "Numeric drill based on Chapter 5: on a chart where the trendline value at the candle's time is 200.00 and the numerical Tolerance threshold is 0.25 units, calculate the absolute distance from price to the line ( Observed Price - Line Value at Same Time ) for a candle with Low = 199.70 ( 199.70 - 200.00 = 0.30, which exceeds 0.25 so no touch is recorded) and compare it with a candle within 0.25; also explain why the previous trendline version must not be deleted when a third low forms."
    },
    "gaps": [
      "NOT IN SOURCES: None of MCFX-L03-C01 through MCFX-L03-C12 states a numeric risk-per-trade percentage cap or a minimum R:R ratio floor; MCFX-L03-C11 states conceptual rules for Fixed Risk Budget, dual exit rules, and Shared Exposure control without numeric caps."
    ]
  },
  "L04": {
    "level": "L04",
    "dailyTask": {
      "fa": "از دوشنبه تا جمعه (حداقل ۳ روز معاملاتی)، یک گزارش تحلیل کلان و سناریونویسی بنیادی بر پایه داده‌های تقویم اقتصادی، تورم (CPI، PCE و PPI)، بازار کار (NFP، نرخ بیکاری، نرخ مشارکت و دستمزدها)، رشد اقتصادی (GDP و شاخص‌های پیش‌رو/هم‌زمان/پس‌رو) و سیاست بانک مرکزی / FOMC / Forward Guidance تنظیم و ثبت کنید؛ شامل رژیم کلان، Previous/Forecast/Actual، Revisions و Pre-pricing، تفکیک واکنش لحظه‌ای (۱۰ تا ۳۰ دقیقه اول) از فاز هضم اطلاعات نهادی، سناریوی اصلی و جایگزین، و شرط ابطال بنیادی (Fundamental Invalidation) پیش از هر موضع معاملاتی.",
      "en": "From Monday to Friday (at least 3 trading days), prepare and log a macro analysis and fundamental scenario report grounded in economic calendar data, inflation (CPI, PCE, and PPI), labor market (NFP, unemployment rate, participation rate, and wages), economic growth (GDP and leading/coincident/lagging indicators), and central bank / FOMC / Forward Guidance policy; include macro regime, Previous/Forecast/Actual, Revisions, and Pre-pricing, distinguish the initial 10- to 30-minute impulse response from institutional information digestion, and state Base Case, Alternative Scenario, and Fundamental Invalidation before any trading position."
    },
    "groundingChapters": [
      "MCFX-L04-C01",
      "MCFX-L04-C02",
      "MCFX-L04-C03",
      "MCFX-L04-C04",
      "MCFX-L04-C05",
      "MCFX-L04-C06",
      "MCFX-L04-C07",
      "MCFX-L04-C08"
    ],
    "checklist": [
      {
        "fa": "رژیم کلان (مانند رشد قوی/ضعیف و تورم بالا/پایین یا رکود تورمی)، داده قبلی (Previous)، پیش‌بینی اجماع (Forecast)، داده واقعی (Actual)، غافلگیری (Surprise)، بازنگری داده‌های گذشته (Revisions) و میزان قیمت‌گذاری قبلی بازار (Pre-pricing) ثبت شده باشد.",
        "en": "Macro regime (such as strong/weak growth and high/low inflation or stagflation), Previous data, consensus Forecast, Actual release, Surprise, prior-data Revisions, and prior market pricing (Pre-pricing) are recorded."
      },
      {
        "fa": "نام فصل مرجع (به‌ویژه MCFX-L04-C07 و MCFX-L04-C08 که پرهیز از معامله مستقیم در ۱۰ دقیقه اول انتشار داده‌های رتبه یک و اقدام خروج فوری در صورت تحقق شرط ابطال بنیادی را مطرح می‌کنند، در حالی که سایر فصل‌های این هفته درصد ریسک ثابت، حد ضرر نقطه‌ای/قیمتی یا نسبت R:R را مشخص نکرده‌اند) و قاعده ریسک یا خروج به‌کاررفته ذکر شده باشد (بدون اختراع عدد یا نسبت R:R که در منابع این فصل‌ها نیامده است)، همراه با توضیح اینکه چرا این انتخاب با وضعیت رژیم کلان/انتشار داده رتبه یک/تله نقدینگی و ذهنیت پرهیز از واکنش هیجانی به داده خام یا متأخر، جداسازی داده از اجماع، و توجه به بازنگری‌ها و شرط ابطال هم‌خوانی دارد.",
        "en": "The reference chapter (especially MCFX-L04-C07 and MCFX-L04-C08, which note avoiding direct trading in the first 10 minutes after Tier-1 releases and immediate exit upon Fundamental Invalidation, whereas other chapters this week do not state a fixed risk percentage, price/point Stop Loss, or R:R ratio) and the applied risk or exit rule are named (without inventing numbers or R:R ratios not stated in these chapters), along with why that choice fits the macro regime/Tier-1 release/liquidity trap situation and a mindset of avoiding emotional reactions to headline or lagging data, not isolating data from consensus, and accounting for revisions and invalidation."
      },
      {
        "fa": "تحلیل لایه‌ای شاخص‌های کلان (CPI، PCE، PPI، Core و Disinflation در برابر Deflation؛ NFP، نرخ بیکاری، نرخ مشارکت و میانگین دستمزد ساعتی؛ GDP، اجزای آن و شاخص‌های پیش‌رو/هم‌زمان/پس‌رو؛ و لحن Hawkish/Dovish و Forward Guidance/Dot Plot/FOMC همراه با اثر بر بازده اوراق، DXY و نرخ واقعی/طلا) انجام شده باشد.",
        "en": "Layered macro analysis is completed across CPI, PCE, PPI, Core, and Disinflation versus Deflation; NFP, unemployment rate, participation rate, and average hourly earnings; GDP, its components, and leading/coincident/lagging indicators; and Hawkish/Dovish tone and Forward Guidance/Dot Plot/FOMC along with effects on bond yields, DXY, and real rates/gold."
      },
      {
        "fa": "واکنش لحظه‌ای (تله نقدینگی و بازه ۱۰ تا ۳۰ دقیقه اول با گسترش اسپرد و نوسان شلاقی HFTها) از روند پایدار (فاز هضم اطلاعات نهادی از ۴ ساعت به بعد) جدا شده و سناریوی اصلی، سناریوی جایگزین و شرط ابطال بنیادی پیش از معامله نوشته شده باشد.",
        "en": "The impulse response (liquidity trap and first 10 to 30 minutes with widened spreads and HFT whipsaws) is separated from a sustained trend (institutional information digestion phase from 4 hours onward), and Base Case, Alternative Scenario, and Fundamental Invalidation are written before trading."
      }
    ],
    "fridayPlanRequired": false,
    "riskDrill": {
      "fa": "تمرین عددی بر پایه فصل چهارم (سناریوی ۱ و تمرین گزارش اشتغال) و فصل ششم (کشور فرضی Alpha): (۱) با NFP پیش‌بینی‌شده ۱۷۰ هزار، NFP واقعی ۱۹۵ هزار و مجموع بازنگری‌های دو ماه گذشته منفی ۴۰ هزار، تعدیل خالص NFP برابر ۱۵۵ هزار شغل است (و در سناریوی ۱ فصل چهارم، با پیش‌بینی ۱۸۰ هزار، NFP اعلامی ۲۱۰ هزار و بازنگری‌های منفی ۳۵ هزار و ۱۵ هزار، مجموع بازنگری‌ها منفی ۵۰ هزار و تعدیل واقعی ۱۶۰ هزار شغل است). (۲) در کشور Alpha با رشد GDP اسمی سالانه 7.5% و GDP Deflator برابر 5.0%، نرخ رشد واقعی GDP برابر 7.5% - 5.0% = 2.5% است که در کنار افت فروش نهایی (-0.8%)، انباشت موجودی انبار، افت ISM Manufacturing PMI به 47.3 و CPI هسته 4.8% تحلیل می‌شود.",
      "en": "Numeric drill based on Chapter 4 (Scenario 1 and the employment report exercise) and Chapter 6 (hypothetical country Alpha): (1) with forecast NFP of 170,000, actual NFP of 195,000, and prior two months' revisions totaling negative 40,000, net NFP adjustment is 155,000 jobs (and in Chapter 4 Scenario 1, with 180,000 forecast, 210,000 released NFP, and negative revisions of 35,000 and 15,000, total revisions are negative 50,000 and true adjustment is 160,000 jobs). (2) In country Alpha with annual nominal GDP growth of 7.5% and GDP Deflator of 5.0%, real GDP growth is 7.5% - 5.0% = 2.5%, analyzed alongside falling final sales (-0.8%), inventory buildup, ISM Manufacturing PMI falling to 47.3, and Core CPI at 4.8%."
    },
    "gaps": [
      "NOT IN SOURCES: None of MCFX-L04-C01 through MCFX-L04-C08 defines a chapter-specific risk-per-trade percentage cap, a price/point Stop Loss rule, or a minimum R:R ratio floor; MCFX-L04-C07 and MCFX-L04-C08 state behavioral/risk cautions (avoiding direct trading in the first 10 minutes after Tier-1 releases and immediate exit upon Fundamental Invalidation)."
    ]
  },
  "L05": {
    "level": "L05",
    "dailyTask": {
      "fa": "از دوشنبه تا جمعه (حداقل ۳ روز معاملاتی)، چرخه سه‌مرحله‌ای معامله‌گری (پیش از معامله، هنگام اجرا و پس از معامله)، روابط بین‌بازاری (بازده اسمی و واقعی، DXY و طلا)، چک‌لیست پیش از ورود، مدیریت تغییرات مشروط در برابر هیجانی، ثبت نمونه‌ها (از جمله نمونه‌های ارزی، طلا یا BTCUSDT در صورت استفاده در ثبت نمونه‌ها) و بازبینی اصلاحی تک‌متغیره را اجرا و در دفتر ثبت معاملات / پروژه فرایند مستند کنید.",
      "en": "From Monday to Friday (at least 3 trading days), execute and document in your trading journal / process project the three-stage trading process (pre-trade, at-execution, and post-trade), intermarket relationships (nominal and real yields, DXY, and gold), pre-entry checklist, conditional versus emotional change management, sample logging (including currency pairs, gold, or BTCUSDT where used in logging samples), and single-variable corrective review."
    },
    "groundingChapters": [
      "MCFX-L05-C01",
      "MCFX-L05-C02",
      "MCFX-L05-C03",
      "MCFX-L05-C04",
      "MCFX-L05-C05",
      "MCFX-L05-C06"
    ],
    "checklist": [
      {
        "fa": "بازده اسمی و واقعی (Real Yield = بازده اسمی − انتظارات تورمی)، همبستگی با طلا و DXY و احتمال تغییر همبستگی در بحران‌های نقدینگی، و سه بخش ژورنال (پیش از معامله، هنگام اجرا و بازبینی پس از خروج) ثبت شده باشد.",
        "en": "Nominal and real yields (Real Yield = nominal yield − inflation expectations), correlation with gold and DXY and potential correlation shifts during liquidity crises, and the three journal sections (pre-trade, at-execution, and post-exit review) are recorded."
      },
      {
        "fa": "نام فصل مرجع و قاعده درصد ریسک، حد زیان یا خروج و نسبت R:R به‌کاررفته ذکر شده باشد—به‌تفکیک هر فصل همان‌طور که در منابع آمده است: در MCFX-L05-C04 «ریسک مجاز استاندارد: ۲٪ در هر معامله» (و در تمرین آن فصل ۱.۵٪ ریسک مجاز، حد زیان در پشت سطح ساختاری معتبر، نسبت ریسک به ریوارد پتانسیل حداقل ۱ به ۲، سقف ریسک روزانه، و تغییرات مشروط از پیش‌نوشته‌شده مانند انتقال به نقطه ورود در 1.5R در برابر گشاد کردن هیجانی حد زیان یا مارتینگل)؛ در MCFX-L05-C03 تغییر هم‌زمان چند متغیر از جمله «حد خروج» و «حجم» ممنوع و تدوین «بودجه ریسک» و جدول حداقل ۲۰ نمونه با گزارش شواهد مخالف الزامی است؛ در MCFX-L05-C05 میانگین زیان در تمرین ماهانه -1R و -1.2R، تغییر هم‌زمان حد زیان با سایر متغیرها ممنوع و حجم نمونه ساختاری ۳۰ تا ۵۰ معامله مطرح است؛ در MCFX-L05-C06 تعیین بودجه ریسک، حد زیان و حد سود و حداقل ۲۰ نمونه در پروژه مطرح است و ارقام ۱٪ در هر معامله و حداکثر ۳٪ مواجهه شناور فقط به‌صورت مثال (مثلاً) آمده‌اند، نه به‌عنوان سقف الزامی آن فصل؛ سقف ریسک فعال روزانه همان حدی است که دانشجو از پیش اعلام کرده (عدد پیش‌فرض در فصل نیامده) و در نرخ پایبندی هفتگی C04، بازه ۷۵٪ تا ۸۹٪ کاهش ۲۵٪ حجم هفته بعد و کمتر از ۷۵٪ توقف ۳ روزه معاملات زنده را به‌دنبال دارد؛ و در MCFX-L05-C01 و MCFX-L05-C02 درصد ریسک ثابت یا نسبت R:R نیامده است—همراه با توضیح اینکه چرا این انتخاب با وضعیت بازار (رونددار، رنج، پرنوسان/خبری، بحران نقدینگی یا جلسات آسیا/لندن/نیویورک) و ذهنیت تفکیک خطای فرایندی از عدم قطعیت بازار، پرهیز از تقویت عادت غلط در «خارج از قانون + سودده»، پرهیز از خطای حجم نمونه کوچک، اصلاح تک‌متغیره با اقدام SMART و ثبت شواهد مخالف هم‌خوانی دارد.",
        "en": "The reference chapter and applied risk percentage, stop/exit rule, and R:R ratio are named—per chapter as stated in the sources: in MCFX-L05-C04 \"standard permitted risk: 2% per trade\" (and in that chapter's exercise 1.5% permitted risk, Stop Loss behind a valid structural level, potential risk-to-reward ratio of at least 1 to 2, daily risk cap, and pre-written conditional changes such as moving to Break-Even at 1.5R versus emotionally widening Stop Loss or martingale); in MCFX-L05-C03 changing multiple variables including \"exit limit\" and \"volume\" at once is prohibited and setting a \"Risk Budget\" plus a table of at least 20 samples with a contradicting evidence report is required; in MCFX-L05-C05 average loss in the monthly exercise is -1R and -1.2R, changing Stop Loss simultaneously with other variables is prohibited, and a structural sample size of 30 to 50 trades is noted; in MCFX-L05-C06 setting Risk Budget, Stop Loss, and Take Profit and at least 20 samples in the project is noted, and the 1% per-trade and maximum 3% aggregate floating-risk figures appear only as examples (\"for example\"), not as a mandatory cap for that chapter; the daily active-risk cap is the limit the student has pre-stated (no default number is given in the chapter), and under C04's weekly Compliance Rate a 75–89% band cuts next week's volume by 25% and a rate below 75% pauses live trading for 3 days; and MCFX-L05-C01 and MCFX-L05-C02 state no fixed risk percentage or R:R ratio—along with why that choice fits the market situation (trending, ranging, volatile/news, liquidity crisis, or Asian/London/New York sessions) and a mindset of separating process error from market uncertainty, avoiding reinforcing bad habits in \"off-rule + profitable,\" avoiding the Small Sample Size Fallacy, single-variable SMART adjustment, and logging contradicting evidence."
      },
      {
        "fa": "چک‌لیست پیش از سفارش (شامل نماد، تایم‌فریم مرجع، سناریوی اصلی و جایگزین، شرط فعال‌سازی، نقطه ابطال، بودجه ریسک، هزینه اجرا و همبستگی با معاملات باز و نیز موارد چک‌لیست ده‌موردی فصل چهارم)، قیمت درخواستی و اجراشده، لغزش ( Executed Price - Requested Price )، دسته‌بندی پنج‌گانه هفتگی (شامل عدم معامله به دلیل نبود شرط) و نرخ پایبندی هفتگی (Compliance Rate) ثبت شده باشد.",
        "en": "Pre-order checklist items (including symbol, reference timeframe, base and alternative scenarios, activation condition, invalidation point, Risk Budget, execution cost, and correlation with open trades, as well as the Chapter 4 ten-item checklist), requested and executed prices, slippage ( Executed Price - Requested Price ), the weekly five-category classification (including no trade due to lack of setup), and weekly Compliance Rate are recorded."
      },
      {
        "fa": "پروژه جمع‌بندی فرایند (شامل تعریف دامنه، طبقه‌بندی وضعیت بازار، سناریوی اصلی و جایگزین، بودجه ریسک، جدول حداقل ۲۰ نمونه معاملاتی بدون حذف موارد ناموفق و گزارش شواهد مخالف) و اصل اصلاح تک‌متغیره با اقدام SMART ثبت شده باشد.",
        "en": "The process capstone project (including scope definition, market state classification, base and alternative scenarios, Risk Budget, a table of at least 20 trade samples without deleting unsuccessful cases, and contradicting evidence report) and the single-variable adjustment principle with a SMART action are recorded."
      }
    ],
    "fridayPlanRequired": false,
    "riskDrill": {
      "fa": "تمرین عددی بر پایه فصل چهارم و فصل پنجم: (۱) در حساب $10,000 با ریسک مجاز استاندارد ۲٪، در ۳ زیان متوالی با ریسک ثابت ۲٪ ($200، $196 و $192) افت حساب به $588 (5.88%) و با رفتار مارتینگل ۲٪، ۴٪ و ۸٪ ($200، $392 و $752.64) افت حساب به $1,344.64 (13.45%) می‌رسد؛ و در تمرین $5,000 با ریسک ۱.۵٪ ($75) روی EURUSD (ورود 1.0800، حد زیان 1.0770 معادل ۳۰ پیپ، $10/پیپ)، حجم اولیه 0.25 لات است و انتقال هیجانی حد زیان به 1.0760 (۴۰ پیپ) زیان را به $100 (+$25 اضافه زیان) می‌رساند. (۲) در کارنامه ماهانه ۴۰ معامله فصل پنجم (۳۰ معامله طبق طرح: ۲۰ برنده با میانگین +2R و ۱۰ بازنده با میانگین -1R؛ ۱۰ معامله خارج از طرح: ۳ برنده با میانگین +1.5R و ۷ بازنده با میانگین -1.2R)، بازده کل +26.1R (+30.0R سود سیستم و -3.9R اثر بی‌نظمی) و امید ریاضی (EV) سیستم اصیل +1.001R ((0.667 × 2R) - (0.333 × 1R)) است.",
      "en": "Numeric drill based on Chapter 4 and Chapter 5: (1) on a $10,000 account with 2% standard permitted risk, across 3 consecutive losses with fixed 2% risk ($200, $196, and $192) drawdown reaches $588 (5.88%), whereas with martingale at 2%, 4%, and 8% ($200, $392, and $752.64) drawdown reaches $1,344.64 (13.45%); and in the $5,000 exercise at 1.5% risk ($75) on EURUSD (entry 1.0800, Stop Loss 1.0770 or 30 pips, $10/pip), initial volume is 0.25 lots and emotionally moving Stop Loss to 1.0760 (40 pips) raises loss to $100 (+$25 extra loss). (2) In the Chapter 5 40-trade monthly record (30 on-plan trades: 20 wins averaging +2R and 10 losses averaging -1R; 10 off-strategy trades: 3 wins averaging +1.5R and 7 losses averaging -1.2R), total return is +26.1R (+30.0R system profit and -3.9R indiscipline impact) and the core system's Expected Value (EV) is +1.001R ((0.667 × 2R) - (0.333 × 1R))."
    },
    "gaps": [
      "NOT IN SOURCES: Chapters MCFX-L05-C01 through MCFX-L05-C06 do not state a single uniform academy-wide risk cap. MCFX-L05-C04 states a 2% per-trade standard in its worked example and 1.5% in its exercise, a checklist item of at least 1:2 potential R:R, a student-prestated daily active-risk cap (no default number), and weekly compliance pauses (75–89% cut next week's volume 25%; below 75% pause live trading for 3 days). MCFX-L05-C06's 1% per-trade and 3% aggregate floating-risk figures are illustrative only (introduced with «مثلاً»)."
    ]
  },
  "L06": {
    "level": "L06",
    "dailyTask": {
      "fa": "از دوشنبه تا جمعه (حداقل ۳ روز معاملاتی)، یک چرخه پژوهش و آزمون کمی قابل بازتولید را اجرا و مستند کنید: داده خام (OHLCV همراه با UTC و منبع داده) را پاک‌سازی و به بخش‌های آموزش/آزمون/خارج از نمونه (یا پنجره‌های Walk-Forward) تقسیم کنید، با مدل واقعی هزینه‌ها (اسپرد، کمیسیون و Slippage) و بدون دستکاری یا حذف نمونه‌های ناموفق یا ناقص ارزیابی نمایید، و معیارهای توزیع، افت سرمایه و استحکام را در گزارش روزانه ثبت کنید.",
      "en": "From Monday to Friday (at least 3 trading days), execute and document a reproducible quantitative research and testing cycle: clean raw data (OHLCV with UTC and data source) and split it into training/test/out-of-sample segments (or Walk-Forward windows), evaluate with a realistic cost model (spread, commission, and Slippage) without tampering with or deleting unsuccessful or incomplete samples, and log distribution, drawdown, and robustness metrics in your daily report."
    },
    "groundingChapters": [
      "MCFX-L06-C01",
      "MCFX-L06-C02",
      "MCFX-L06-C03",
      "MCFX-L06-C04",
      "MCFX-L06-C05",
      "MCFX-L06-C06",
      "MCFX-L06-C07",
      "MCFX-L06-C08"
    ],
    "checklist": [
      {
        "fa": "نسخه اصلی داده خام (Open, High, Low, Close, Volume) همراه با نماد، منبع داده و UTC حفظ شده، پاک‌سازی ردیف‌های تکراری، کندل‌های ناقص، High < Low و شکاف‌های زمانی غیرعادی انجام شده و پروتکل تقسیم داده (In-Sample، Validation / Out-of-Sample، Holdout یا Walk-Forward) بدون نشت اطلاعات آینده (Look-Ahead Bias) و اجرای تک‌نبش (Strict Single-Run) رعایت شده باشد.",
        "en": "Original raw data (Open, High, Low, Close, Volume) with symbol, data source, and UTC is preserved, cleaning for duplicate rows, incomplete candles, High < Low, and abnormal time gaps is completed, and data-splitting protocol (In-Sample, Validation / Out-of-Sample, Holdout, or Walk-Forward) without Look-Ahead Bias and with Strict Single-Run execution is followed."
      },
      {
        "fa": "نام فصل مرجع و قاعده درصد ریسک، حد زیان یا خروج و نسبت R:R به‌کاررفته ذکر شده باشد—به‌تفکیک هر فصل همان‌طور که در منابع آمده است: در MCFX-L06-C08 «مدیریت ریسک ثابت ۱٪ از کل ارزش حساب در هر معامله»، Stop Loss در فاصله «۱.۵ پیپ پایین‌تر از پایین‌ترین قیمت کندل نفوذکننده» (در ورود Long)، Take Profit بر اساس «نسبت ریسک به ریوارد ثابت ۱:۲ نسبت به حد زیان» (یا ثبت سیگنال معکوس به‌عنوان شرط خروج استراتژی)، و هزینه‌های واقعی/مفروض (اسپرد شناور میانگین ۰.۶ پیپ، کمیسیون ۳.۵ دلار هر لات رفت‌وبرگشت، Slippage مفروض ۰.۵ پیپ مارکت و ۱.۰ پیپ اخبار، با ثبت Slippage واقعی تا ۳.۲ پیپ و Max Drawdown برون‌نمونه ۸.۶٪)؛ در MCFX-L06-C04 آزمون حساسیت حد خروج سود با حد زیان ثابت ($1R = $100) در سناریوهای $1R، $2R و $3R و جهش Max Drawdown از 8.5% به 34.2% در تمرین IS/OOS مطرح است؛ در MCFX-L06-C05 نسبت سود به افت (Net Profit / Max Drawdown)، Max Drawdown، طولانی‌ترین زیان پیاپی، زمان بازیابی و استقلال معاملات (پرهیز از مارتینگل) و در MCFX-L06-C06 کرانه پایین بازه اطمینان، Bootstrap، Robust Plateau در برابر Parameter Cliff، سطوح هزینه و Worst-Case Scenario مطرح است؛ در حالی که MCFX-L06-C01، MCFX-L06-C02، MCFX-L06-C03 و MCFX-L06-C07 درصد ریسک ثابت حساب یا نسبت R:R عددی مشخص نکرده‌اند—همراه با توضیح اینکه چرا این انتخاب با وضعیت بازار (تغییر رژیم بازار / Market Regime Shift، بازارهای بدون روند / Ranging، انتشار اخبار پرنوسان مانند نرخ بهره فدرال رزرو و NFP، یا قطعی داده و پر شدن ناقص) و ذهنیت پرهیز از Overfitting، Data Snooping، Survivorship Bias، Selection Bias و دستکاری پسینی هم‌خوانی دارد.",
        "en": "The reference chapter and applied risk percentage, stop/exit rule, and R:R ratio are named—per chapter as stated in the sources: in MCFX-L06-C08 \"fixed risk management of 1% of total account equity per trade,\" Stop Loss \"1.5 pips below the lowest price of the penetrating candle\" (on Long entry), Take Profit based on a \"fixed 1:2 risk-to-reward ratio relative to the Stop Loss\" (or recording a reversal signal as a strategy exit condition), and real/assumed costs (floating spread averaging 0.6 pips, $3.5 round-trip commission per lot, assumed Slippage of 0.5 pips on market entries and 1.0 pip on news, with actual Slippage up to 3.2 pips and Out-of-Sample Max Drawdown of 8.6%); MCFX-L06-C04 covers a profit-exit sensitivity test with fixed Stop Loss ($1R = $100) across $1R, $2R, and $3R scenarios and a Max Drawdown jump from 8.5% to 34.2% in the IS/OOS exercise; MCFX-L06-C05 covers Return to Drawdown (Net Profit / Max Drawdown), Max Drawdown, max consecutive losses, recovery period, and trade independence (avoiding martingale); and MCFX-L06-C06 covers confidence interval lower bound, Bootstrap, Robust Plateau versus Parameter Cliff, cost levels, and Worst-Case Scenario; whereas MCFX-L06-C01, MCFX-L06-C02, MCFX-L06-C03, and MCFX-L06-C07 state no fixed account risk percentage or numeric R:R ratio—along with why that choice fits the market situation (Market Regime Shift, Ranging markets, high-volatility news releases such as Federal Reserve interest rates and NFP, or data outages and partial fills) and a mindset of avoiding Overfitting, Data Snooping, Survivorship Bias, Selection Bias, and post-outcome tampering."
      },
      {
        "fa": "معیارهای توزیع و ارزیابی (ضریب R، میانگین و میانه، صدک‌های دهم و نودم، انحراف معیار، بازه اطمینان، Bootstrap / Block Bootstrap، سود خالص، Profit Factor، Max Drawdown، نسبت سود به افت، توالی زیان، زمان بازیابی و سهم معاملات بزرگ) با لحاظ هزینه‌های اجرا ثبت شده باشد.",
        "en": "Distribution and evaluation metrics (R multiple, mean and median, 10th and 90th percentiles, standard deviation, confidence interval, Bootstrap / Block Bootstrap, net profit, Profit Factor, Max Drawdown, return to drawdown, losing streak, recovery time, and share of top trades) are recorded with execution costs included."
      },
      {
        "fa": "همه سیگنال‌های فعال‌شده و نمونه‌های خام—از جمله نمونه‌های زیان‌ده، پنجره‌های ناموفق Walk-Forward و ردیف‌های ناقص مانند قطعی ارتباط سرور یا خروج نامشخص—بدون حذف یا سانسور ثبت شده و محدودیت‌های واقعی و قابلیت تکرارپذیری برای شخص ثالث مستند شده باشد.",
        "en": "All triggered signals and raw samples—including losing trades, unsuccessful Walk-Forward windows, and incomplete rows such as server disconnection or unclear exit—are logged without deletion or censorship, and real-world limitations and third-party reproducibility are documented."
      }
    ],
    "fridayPlanRequired": false,
    "riskDrill": {
      "fa": "تمرین عددی بر پایه فصل‌های چهارم، پنجم، ششم و هفتم: (۱) در تمرین IS/OOS فصل چهارم، با گذار از دوره آموزش (نرخ برد ۷۸٪، R/R برابر ۱.۸، Max Drawdown برابر ۸.۵٪، Sharpe Ratio برابر ۲.۶) به دوره آزمون (نرخ برد ۴۲٪، R/R برابر ۱.۱، Max Drawdown برابر ۳۴.۲٪، Sharpe Ratio برابر ۰.۳)، افت کارایی و جهش Max Drawdown بررسی می‌شود؛ و در آزمون حد خروج با حد زیان ثابت (\\$1R = \\$100) روی ۱۰۰ معامله، سناریوی \\$2R (\\$200، ۴۸٪ برد و ۵۲٪ باخت) عایدی خالص \\$4,400 می‌دهد در حالی که \\$3R (\\$300، ۲۵٪ برد و ۷۵٪ باخت) به عایدی خالص \\$0 می‌رسد. (۲) در کارنامه ۱۲۰ معامله‌ای فصل پنجم با سود خالص \\$12,400 و Max DD برابر \\$3,100، نسبت سود به افت برابر `4.0` است و سهم ۳ معامله برتر `42%` سود کل است. (۳) در آزمون ترکیبی ۱۵۰ معامله‌ای فصل ششم روی EUR/USD (رقم ۱۰ پیپ فقط امید ریاضی بک‌تست اولیه است، نه مبنای محاسباتی سلول‌های جدول)، در حد خروج نزدیک (SL: 10 / TP: 15) امید ریاضی خالص از `+2.2` پیپ (هزینه ۱ پیپ) به `-0.5` پیپ (هزینه ۲.۵ پیپ) و `-2.5` پیپ (هزینه ۴.۵ پیپ) می‌رسد، در حالی که در حد خروج دور (SL: 40 / TP: 60) به ترتیب `+6.5`، `+4.8` و `+2.5` پیپ است. (۴) در تمرین ۲۴ماهه Walk-Forward فصل هفتم با آموزش ۱۲ ماه، آزمون ۴ ماه و پنجره غلتان، تعداد کل گام‌ها `3` گام (گام ۱: آموزش ۱–۱۲ و آزمون ۱۳–۱۶؛ گام ۲: آموزش ۵–۱۶ و آزمون ۱۷–۲۰؛ گام ۳: آموزش ۹–۲۰ و آزمون ۲۱–۲۴) است.",
      "en": "Numeric drill based on Chapters 4, 5, 6, and 7: (1) in the Chapter 4 IS/OOS exercise, moving from training (78% win rate, 1.8 R/R, 8.5% Max Drawdown, 2.6 Sharpe Ratio) to testing (42% win rate, 1.1 R/R, 34.2% Max Drawdown, 0.3 Sharpe Ratio) illustrates performance drop and surging Max Drawdown; and in the profit-exit test with fixed Stop Loss (\\$1R = \\$100) over 100 trades, Scenario B at \\$2R (\\$200, 48% wins and 52% losses) yields \\$4,400 net profit whereas \\$3R (\\$300, 25% wins and 75% losses) yields \\$0 net profit. (2) In the Chapter 5 120-trade record with \\$12,400 net profit and \\$3,100 Max DD, return to drawdown is `4.0` and the top 3 trades account for `42%` of total profit. (3) In the Chapter 6 150-trade EUR/USD combined test (the 10-pip figure is the initial backtest expectancy only, not the arithmetic parent of the table cells), with a near exit (SL: 10 / TP: 15) net expectancy goes from `+2.2` pips (1-pip cost) to `-0.5` pips (2.5-pip cost) and `-2.5` pips (4.5-pip cost), whereas with a far exit (SL: 40 / TP: 60) it is `+6.5`, `+4.8`, and `+2.5` pips respectively. (4) In the Chapter 7 24-month Walk-Forward exercise with 12-month training, 4-month test, and Rolling window, total steps equal `3` steps (Step 1: train 1–12 and test 13–16; Step 2: train 5–16 and test 17–20; Step 3: train 9–20 and test 21–24)."
    },
    "gaps": [
      "NOT IN SOURCES: Chapters MCFX-L06-C01 through MCFX-L06-C07 do not state a fixed account risk percentage cap per trade; MCFX-L06-C08 specifies fixed 1% account risk per trade, Stop Loss 1.5 pips below the penetrating candle's low (on Long), and fixed 1:2 R:R Take Profit within its sample project specification."
    ]
  },
  "L07": {
    "level": "L07",
    "dailyTask": {
      "fa": "از دوشنبه تا جمعه (حداقل ۳ روز معاملاتی)، مفاهیم مدل‌سازی احتمال و امید ریاضی، همبستگی پرتفوی و قاعده ریسک ثابت، شبیه‌سازی مسیر سرمایه و توزیع افت‌ها، تحلیل حساسیت پارامترها و فلات پایداری، و اجزای مدل کمی هشت‌بخشی را در یادداشت‌های روزانه و سند پروژه خود پیاده‌سازی و مستند کنید.",
      "en": "From Monday to Friday (at least 3 trading days), implement and document in your daily logs and project document probability modeling and expectancy, portfolio correlation and fixed-risk rules, equity-path simulation and drawdown distributions, parameter sensitivity and stability plateaus, and components of the eight-part quantitative model."
    },
    "groundingChapters": [
      "MCFX-L07-C01",
      "MCFX-L07-C02",
      "MCFX-L07-C03",
      "MCFX-L07-C04",
      "MCFX-L07-C05",
      "MCFX-L07-C06"
    ],
    "checklist": [
      {
        "fa": "امید ریاضی (Expectancy = (Win Rate × Average Win) - (Loss Rate × Average Loss) یا $E = (P_w \\times W) - (P_l \\times L)$)، غیرنرمال بودن بازده، دنباله‌های سنگین (Fat Tails)، چولگی و صدک دهم در کنار میانگین ثبت شده باشد.",
        "en": "Expectancy (Expectancy = (Win Rate × Average Win) - (Loss Rate × Average Loss) or $E = (P_w \\times W) - (P_l \\times L)$), non-normality of returns, Fat Tails, skewness, and the tenth percentile alongside the mean are recorded."
      },
      {
        "fa": "نام فصل مرجع و قاعده ریسک، حد خروج/حد زیان یا نسبت R:R به‌کاررفته ذکر شده باشد—به‌تفکیک هر فصل همان‌طور که در منابع آمده است: در MCFX-L07-C02 پایبندی به قاعده ریسک ثابت، پرهیز از افزایش حجم پس از زیان‌های پیاپی (مارتینگل) بدون پشتوانه آماری و آزمون خارج از نمونه، و بررسی همبستگی پویا و عامل کلان مشترک در پرتفوی؛ در MCFX-L07-C04 گزارش سود نهایی، Max Drawdown، طولانی‌ترین توالی زیان و احتمال رسیدن به آستانه زیان یا توقف و بازچینش ۲۰ نتیجه بر حسب R؛ در MCFX-L07-C05 مقادیر 1.0%، 2.0% و 3.0% به‌عنوان آستانه خروج (Exit Threshold) در ماتریس حساسیت (نه درصد ریسک ثابت حساب) و ثبت Rule Versioning و Total Run Count؛ و در MCFX-L07-C06 بخش چهارم (Position Sizing با Fixed Risk % یا Fractional Kelly Criterion بر اساس فاصله حد زیان و انحراف معیار دارایی)، بخش پنجم (ماتریس‌های همبستگی $R$ و کوواریانس $\\Sigma$ و افت سرمایه همزمان)، بخش ششم (Monte Carlo برای Maximum Drawdown و Ruin Probability)، بخش هفتم (حساسیت روی $P_w$، R/R و اسپرد/کارمزد) و کنترل دستی فرمول‌ها؛ در حالی که MCFX-L07-C01 درصد ریسک ثابت، حد زیان یا حداقل R:R عددی ندارد—همراه با توضیح اینکه چرا این انتخاب با وضعیت بازار (مانند وابستگی به عامل کلان مشترک یا افت بازده اوراق خزانه، توالی زیان‌ها، تغییر رژیم یا نقدشوندگی پایین/بحران سیستماتیک) و ذهنیت پرهیز از اتکا به معامله بعدی، مارتینگل، سوگیری انتخاب، Random Best-Point Trap و Confirmation Bias هم‌خوانی دارد.",
        "en": "The reference chapter and applied risk, exit/stop-loss, or R:R rule are named—per chapter as stated in the sources: in MCFX-L07-C02 adhering to the fixed risk rule, avoiding increasing size after consecutive losses (martingale) without statistical backing and out-of-sample testing, and checking dynamic correlation and common macro factors in a portfolio; in MCFX-L07-C04 reporting final profit, Max Drawdown, longest losing streak, and probability of reaching a loss or stop threshold and reshuffling 20 results in R; in MCFX-L07-C05 the 1.0%, 2.0%, and 3.0% figures as Exit Threshold parameters in the sensitivity matrix (not account-risk percentages) and recording Rule Versioning and Total Run Count; and in MCFX-L07-C06 Part Four (Position Sizing via Fixed Risk % or Fractional Kelly Criterion based on stop-loss distance and asset standard deviation), Part Five (correlation matrix $R$, covariance matrix $\\Sigma$, and simultaneous drawdown), Part Six (Monte Carlo for Maximum Drawdown and Ruin Probability), Part Seven (sensitivity on $P_w$, R/R, and spread/commission), and manual formula verification; whereas MCFX-L07-C01 states no fixed risk percentage, stop-loss rule, or numeric R:R floor—along with why that choice fits the market situation (such as dependence on a common macro factor or falling Treasury yields, loss sequences, regime shifts, or very low liquidity/systemic crises) and a mindset of avoiding reliance on the next trade, martingale, selection bias, Random Best-Point Trap, and Confirmation Bias."
      },
      {
        "fa": "شبیه‌سازی مسیر سرمایه (Monte Carlo / Bootstrap یا بازچینش ترتیبی)، تحلیل حساسیت و فلات پایداری (Plateau of Stability) در برابر قله تیز / Random Best-Point Trap، و مرزهای اعتبار شبیه‌سازی (وابستگی به کیفیت داده خام در نمونه‌های کوچک، هم‌بسته یا گزینش‌شده به‌صورت سلیقه‌ای) ثبت شده باشد.",
        "en": "Equity-path simulation (Monte Carlo / Bootstrap or sequential reshuffling), sensitivity analysis and stability plateau (Plateau of Stability) versus sharp peak / Random Best-Point Trap, and simulation validity boundaries (dependence on raw data quality when samples are small, correlated, or arbitrarily selected) are recorded."
      },
      {
        "fa": "معماری مدل کمی هشت‌بخشی (تعریف داده و واحد، پراکندگی و مرکزیت، امید ریاضی، تعیین ریسک، ریسک پرتفوی و همبستگی، شبیه‌سازی مسیر سرمایه، تحلیل حساسیت، و گزارش شواهد مخالف) همراه با کنترل دستی داده آزمایشی کوچک، بازتولیدپذیری کامل و گزارش عدم‌قطعیت (بازه اطمینان) مستند شده باشد.",
        "en": "The eight-part quantitative model architecture (input data and unit, dispersion and centrality, expectancy, per-trade risk, portfolio risk and correlation, equity-path simulation, sensitivity analysis, and disconfirming evidence report) is documented along with manual checking on a small test sample, full reproducibility, and uncertainty reporting (confidence interval)."
      }
    ],
    "fridayPlanRequired": false,
    "riskDrill": {
      "fa": "تمرین عددی بر پایه فصل‌های اول، پنجم و ششم: (۱) در مثال فصل اول با نرخ برد 40% (0.40) و میانگین سود 2R در برابر نرخ باخت 60% (0.60) و میانگین زیان 1R، امید ریاضی برابر +0.2R است. (۲) در ماتریس حساسیت فصل پنجم برای حد خروج (1.0%، 2.0%، 3.0%) و فیلتر زمانی (2، 5، 10 کندل)، بهترین بازده کل در ترکیب حد خروج 2.0% و فیلتر 5 کندل برابر 28.4% است که در همسایگی آن، تغییر حد خروج به 1.0% یا 3.0% بازده را به 14.2% و 15.6% و تغییر فیلتر زمانی به 2 یا 10 کندل بازده را به 12.1% و 16.5% می‌رساند (در حالی که میانه نتایج 12.1% است)؛ این الگو یک قله تیز و ایزوله است و باید همسایگی استوار را بر خود قله ترجیح داد. (۳) در کنترل دستی ۵ معامله نمونه فصل ششم (+\\$250، -\\$100، +\\$150، -\\$100، +\\$200 با حجم 1.0 لات)، $P_w = 0.60$ (60%)، $P_l = 0.40$ (40%)، میانگین سود $W = \\$200$، میانگین زیان $L = \\$100$ و امید ریاضی $E = +\\$80$ به ازای هر معامله است.",
      "en": "Numeric drill based on Chapters 1, 5, and 6: (1) in the Chapter 1 example with a 40% (0.40) win rate and 2R average win versus a 60% (0.60) loss rate and 1R average loss, expectancy is +0.2R. (2) In the Chapter 5 sensitivity matrix for Exit Threshold (1.0%, 2.0%, 3.0%) and Time Filter (2, 5, 10 candles), the best total return at the 2.0% exit threshold and 5-candle filter is 28.4%, around which changing exit threshold to 1.0% or 3.0% yields 14.2% and 15.6% and changing time filter to 2 or 10 candles yields 12.1% and 16.5% (while the median of results is 12.1%); this pattern is a sharp, isolated peak, so a robust neighborhood should be preferred over the peak itself. (3) In the Chapter 6 manual check of 5 sample trades (+\\$250, -\\$100, +\\$150, -\\$100, +\\$200 at 1.0 lot), $P_w = 0.60$ (60%), $P_l = 0.40$ (40%), average win $W = \\$200$, average loss $L = \\$100$, and expectancy $E = +\\$80$ per trade."
    },
    "gaps": [
      "NOT IN SOURCES: None of MCFX-L07-C01 through MCFX-L07-C06 states a fixed account-wide risk percentage cap or a numeric Stop Loss distance / R:R floor; MCFX-L07-C05 uses 1.0%, 2.0%, and 3.0% as Exit Threshold parameters in a sensitivity grid, and MCFX-L07-C06 references Fixed Risk % and Fractional Kelly Criterion conceptually within its eight-part model."
    ]
  },
  "L08": {
    "level": "L08",
    "dailyTask": {
      "fa": "از دوشنبه تا جمعه (حداقل ۳ روز معاملاتی)، یک گام پژوهش مستقل، آماده‌سازی داده و مهندسی ویژگی بدون نشت داده با تقسیم زمانی، پرامپت ساختاریافته (با تفکیک داده، محاسبه، تفسیر یا فرضیه)، تمایز رگرسیون و طبقه‌بندی از تصمیم معاملاتی، اعتبارسنجی Walk-Forward و تحلیل حساسیت بدون حذف دوره‌های ناموفق، و مستندسازی بخش‌های پژوهش مستقل / Cross-Asset Capstone و پروژه نهایی (شامل ثبت نتایج منفی یا بی‌نتیجه و برنامه روز جمعه) را اجرا و ثبت کنید.",
      "en": "From Monday to Friday (at least 3 trading days), execute and log an independent research step, leak-free data preparation and feature engineering with chronological splitting, structured prompting (separating data, calculation, interpretation, or hypothesis), distinguishing regression and classification from the trading decision, Walk-Forward validation and sensitivity analysis without deleting unsuccessful periods, and documenting independent research / Cross-Asset Capstone and final project sections (including negative or inconclusive results and the Friday plan)."
    },
    "groundingChapters": [
      "MCFX-L08-C01",
      "MCFX-L08-C02",
      "MCFX-L08-C03",
      "MCFX-L08-C04",
      "MCFX-L08-C05",
      "MCFX-L08-C06"
    ],
    "checklist": [
      {
        "fa": "تنظیمات پاک‌سازی و مقیاس‌بندی (Scaling / Normalization) صرفاً روی داده آموزش (Train) محاسبه و سپس روی داده آزمون اعمال شده، ویژگی‌ها تنها از اطلاعات در دسترس لحظه تصمیم ساخته شده، تقسیم داده منحصراً بر پایه ترتیب زمانی (نه Random Split) انجام شده و پرامپت تحلیلی شامل نقش، هدف، داده ورودی، محدودیت‌ها، قالب خروجی و شرط ابطال همراه با تفکیک هر گزاره به داده، محاسبه، تفسیر یا فرضیه باشد.",
        "en": "Cleaning and scaling (Scaling / Normalization) settings are computed strictly on training data (Train) and applied to test data, features are built only from information available at the decision moment, data splitting is performed exclusively by chronological order (not Random Split), and the analytical prompt includes role, objective, input data, constraints, output format, and invalidation condition with each statement separated into data, calculation, interpretation, or hypothesis."
      },
      {
        "fa": "نام فصل مرجع و قاعده ریسک، بودجه ریسک، حد خروج/توقف یا معیار تصمیم معاملاتی به‌کاررفته ذکر شده باشد—به‌تفکیک هر فصل همان‌طور که در منابع آمده است: در MCFX-L08-C03 تدوین «بودجه ریسک»، ثبت تمامی پنجره‌های Walk-Forward بدون حذف دوره‌های ناموفق و گزارش نتایج مخالف و محدودیت‌های اجرا؛ در MCFX-L08-C04 عبور پیش‌بینی مدل (رگرسیون یا طبقه‌بندی) از فیلتر هزینه اجرا، اندازه موقعیت، آستانه تصمیم و افت سرمایه در گام تصمیم معاملاتی؛ در MCFX-L08-C05 اعتبارسنجی در داده جدید، ثبت همه پنجره‌های Walk-Forward بدون حذف دوره‌های ناموفق، بررسی اثر تغییر هزینه‌ها و جابه‌جایی آستانه‌ها در تحلیل حساسیت و تعیین معیار توقف یا اصلاح مدل؛ و در MCFX-L08-C06 لحاظ هزینه، تقسیم زمانی، آزمون مخالف، ثبت دست‌کم یک نتیجه منفی یا بی‌نتیجه و بیان صریح آنچه هنوز نامعلوم است؛ در حالی که MCFX-L08-C01، MCFX-L08-C02، MCFX-L08-C04، MCFX-L08-C05 و MCFX-L08-C06 درصد ریسک ثابت حساب، حد زیان نقطه‌ای/قیمتی یا حداقل نسبت R:R عددی مشخص نکرده‌اند—همراه با توضیح اینکه چرا این انتخاب با وضعیت پژوهش/بازار (مانند سری زمانی نیازمند ترتیب زمانی، مسئله رگرسیون یا طبقه‌بندی، پنجره‌های Walk-Forward، تغییر هزینه‌ها و آستانه‌ها، یا پرسش دقیق و قابل آزمون بر روی XAUUSD پس از کسر هزینه) و ذهنیت پرهیز از نشت داده، جایگزین کردن مدیریت ریسک با مدل، اتکا به دقت آماری صرف، حذف دوره‌های ناموفق یا گزینش‌گری غیرعلمی هم‌خوانی دارد.",
        "en": "The reference chapter and applied risk rule, risk budget, exit/stop rule, or trading decision criterion are named—per chapter as stated in the sources: in MCFX-L08-C03 setting a \"risk budget,\" recording all Walk-Forward windows without deleting unsuccessful periods, and reporting contradicting results and execution limitations; in MCFX-L08-C04 passing model predictions (regression or classification) through the filter of execution cost, position size, decision threshold, and drawdown at the trading decision step; in MCFX-L08-C05 validating on new data, recording all Walk-Forward windows without deleting unsuccessful periods, checking the impact of changing costs and shifting thresholds in sensitivity analysis, and setting stop or adjustment criteria for the model; and in MCFX-L08-C06 accounting for cost, temporal split, disconfirming test, recording at least one negative or inconclusive result, and explicitly stating what remains unknown; whereas MCFX-L08-C01, MCFX-L08-C02, MCFX-L08-C04, MCFX-L08-C05, and MCFX-L08-C06 state no fixed account risk percentage, price/point Stop Loss, or numeric minimum R:R ratio—along with why that choice fits the research/market situation (such as time series requiring chronological order, regression or classification tasks, Walk-Forward windows, changing costs and thresholds, or a precise testable question on XAUUSD after deducting cost) and a mindset of avoiding data leakage, replacing risk management with a model, relying on statistical accuracy alone, deleting unsuccessful periods, or unscientific cherry-picking."
      },
      {
        "fa": "پنجره‌های Walk-Forward و آزمون خارج از نمونه بدون حذف دوره‌های ناموفق ثبت شده، تحلیل حساسیت روی هزینه‌ها، آستانه‌ها و دوره‌ها انجام شده و گزارش پژوهش مستقل / Cross-Asset Capstone / پروژه نهایی شامل پرسش دقیق، فرضیه، داده و منبع، روش پاک‌سازی، ویژگی‌ها، قانون یا مدل، نسخه کد یا پرامپت، تقسیم زمانی، هزینه، معیار ارزیابی، آزمون مخالف، و نتیجه و محدودیت (شامل دست‌کم یک نتیجه منفی یا بی‌نتیجه و موارد نامعلوم) و همچنین طرح/جمع‌بندی روز جمعه ثبت شده باشد.",
        "en": "Walk-Forward windows and out-of-sample tests are recorded without deleting unsuccessful periods, sensitivity analysis is conducted across costs, thresholds, and periods, and the independent research report / Cross-Asset Capstone / final project includes precise question, hypothesis, data and source, cleaning method, features, rule or model, code or prompt version, temporal split, cost, evaluation metric, disconfirming test, and result and limitation (including at least one negative or inconclusive result and unknowns) as well as the Friday plan/summary."
      }
    ],
    "fridayPlanRequired": true,
    "riskDrill": null,
    "gaps": [
      "NOT IN SOURCES: Chapters MCFX-L08-C01 through MCFX-L08-C06 do not state a fixed per-trade account risk percentage cap, a price/point Stop Loss rule, a numeric R:R floor, or illustrative numeric risk drill figures."
    ]
  }
} as const;
