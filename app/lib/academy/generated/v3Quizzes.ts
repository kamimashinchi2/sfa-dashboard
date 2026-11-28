/** Public quizzes. Answers are not in this module. */
export const V3_QUIZZES = {
  "L01": {
    "level": "L01",
    "items": [
      {
        "id": "L01-Q01",
        "kind": "mc",
        "prompt": {
          "fa": "در ساختار بازار FX، نقش کارگزار (Broker) در مقایسه با پلتفرم معاملاتی مانند MetaTrader 5 چیست؟",
          "en": "In the FX market structure, what is the role of the Broker compared to a trading platform such as MetaTrader 5?"
        },
        "options": [
          {
            "fa": "نرم‌افزاری است که صرفاً نمودارها را نمایش می‌دهد و دستورها را منتقل می‌کند.",
            "en": "Software that solely displays charts and transmits instructions."
          },
          {
            "fa": "نهاد واسطه‌ای است که حساب نزد آن نگهداری می‌شود و طرف قرارداد یا مجری سفارش‌هاست.",
            "en": "The intermediary entity with which the account is held and which acts as the counterparty or executor of orders."
          },
          {
            "fa": "زیرساخت فنی مشخصی است که اطلاعات قیمتی روی آن پردازش می‌شود.",
            "en": "The specific technical infrastructure on which price data is processed."
          },
          {
            "fa": "پنجره‌ای در نرم‌افزار است که اندازه قرارداد و حداقل حجم را تعیین می‌کند.",
            "en": "A window in the software that defines contract size and minimum volume."
          }
        ],
        "rationale": {
          "fa": "پلتفرم معاملاتی نرم‌افزار نمایش نمودار و انتقال دستور است و سرور زیرساخت فنی پردازش داده‌هاست؛ اما کارگزار نهاد واسطه‌ای است که حساب نزد آن نگهداری می‌شود و سفارش‌ها را اجرا می‌کند یا طرف قرارداد قرار می‌گیرد.",
          "en": "The trading platform is the software for chart display and order transmission, and the server is the technical processing infrastructure; the Broker, by contrast, is the intermediary entity holding the account and executing or acting as counterparty to orders."
        },
        "remediationTopic": "broker-platform-server-roles",
        "chapterRef": "MCFX-L01-C01"
      },
      {
        "id": "L01-Q02",
        "kind": "mc",
        "prompt": {
          "fa": "اگر هنگام اتصال به حساب آزمایشی در MetaTrader 5 به جای رمز اصلی معامله‌گری از رمز Investor استفاده کنید، چه محدودیتی ایجاد می‌شود؟",
          "en": "If you use the Investor password instead of the main trading password when logging into a Demo account in MetaTrader 5, what limitation occurs?"
        },
        "options": [
          {
            "fa": "تنها امکان مشاهده حساب وجود دارد و اجازه ثبت سفارش داده نمی‌شود.",
            "en": "Only viewing the account is possible, and placing orders is not permitted."
          },
          {
            "fa": "سربرگ History از پنجره Toolbox حذف می‌شود.",
            "en": "The History tab is removed from the Toolbox window."
          },
          {
            "fa": "نمودارها فقط در تایم‌فریم H1 نمایش داده می‌شوند.",
            "en": "Charts are displayed only in the H1 timeframe."
          },
          {
            "fa": "حساب به صورت خودکار به حساب واقعی تغییر وضعیت می‌دهد.",
            "en": "The account automatically switches status to a live account."
          }
        ],
        "rationale": {
          "fa": "در MetaTrader 5 رمز Investor سطح دسترسی فقط-خواندنی (مشاهده) فراهم می‌کند و برای ثبت یا مدیریت سفارش‌ها وارد کردن رمز اصلی معامله‌گری همراه با شماره حساب عددی و نام دقیق سرور الزامی است.",
          "en": "In MetaTrader 5, the Investor password provides read-only viewing access, whereas entering the main trading password along with the numeric Login ID and exact Server name is required to place or manage orders."
        },
        "remediationTopic": "mt5-demo-login-credentials",
        "chapterRef": "MCFX-L01-C02"
      },
      {
        "id": "L01-Q03",
        "kind": "mc",
        "prompt": {
          "fa": "در پنجره Toolbox پلتفرم MetaTrader 5، سوابق معاملات بسته‌شده در کدام سربرگ نگهداری می‌شود؟",
          "en": "In the Toolbox window of the MetaTrader 5 platform, in which tab are records of closed trades kept?"
        },
        "options": [
          {
            "fa": "Market Watch",
            "en": "Market Watch"
          },
          {
            "fa": "Trade",
            "en": "Trade"
          },
          {
            "fa": "History",
            "en": "History"
          },
          {
            "fa": "Journal",
            "en": "Journal"
          }
        ],
        "rationale": {
          "fa": "در پنجره Toolbox، سربرگ Trade موقعیت‌های باز و موجودی لحظه‌ای را نمایش می‌دهد و سربرگ Journal پیام‌های فنی اتصال و اجرا را ثبت می‌کند، در حالی که سوابق معاملات بسته‌شده در سربرگ History قرار دارد.",
          "en": "Within the Toolbox window, the Trade tab displays open positions and real-time account balance and the Journal tab logs technical connection and execution messages, while records of closed trades reside in the History tab."
        },
        "remediationTopic": "mt5-workspace-windows",
        "chapterRef": "MCFX-L01-C02"
      },
      {
        "id": "L01-Q04",
        "kind": "numeric",
        "prompt": {
          "fa": "با سرمایه ۲٬۰۰۰ دلار، ریسک مجاز ۱ درصد (۲۰ دلار)، قرارداد ۱۰۰ اونس، فاصله حد خروج ۵ دلار و کمیسیون رفت‌وبرگشت ۶ دلار به ازای هر لات، حداکثر حجم مجاز (بر حسب لات) پس از گرد کردن رو به پایین مطابق گام 0.01 چقدر است؟",
          "en": "With $2,000 capital, 1 percent allowed risk ($20), a 100-ounce contract, a $5 distance to the exit limit, and a $6 round-trip commission per lot, what is the maximum allowed volume (in lots) after rounding down according to the 0.01 step?"
        },
        "rationale": {
          "fa": "ابتدا زیان هر لات شامل کمیسیون محاسبه می‌شود: (5 × 100) + 6 = 506 دلار. سپس بودجه ریسک ۲۰ دلار بر ۵۰۶ تقسیم می‌شود (20 ÷ 506 ≈ 0.0395) و برای جلوگیری از عبور زیان برنامه‌ریزی‌شده از بودجه ریسک، عدد خام مطابق گام 0.01 به سمت پایین گرد می‌شود.",
          "en": "First, the loss per lot including commission is calculated: (5 × 100) + 6 = $506. Next, the $20 Risk Budget is divided by 506 (20 ÷ 506 ≈ 0.0395), and to prevent the planned loss from exceeding the Risk Budget, the raw figure is rounded down according to the 0.01 step."
        },
        "remediationTopic": "position-size-round-down",
        "chapterRef": "MCFX-L01-C03"
      },
      {
        "id": "L01-Q05",
        "kind": "mc",
        "prompt": {
          "fa": "در پنجره حساب معاملاتی، کدام گزینه تعریف دقیق ارزش لحظه‌ای (Equity) را نشان می‌دهد؟",
          "en": "In the trading account window, which option represents the exact definition of Equity?"
        },
        "options": [
          {
            "fa": "Balance − Margin",
            "en": "Balance − Margin"
          },
          {
            "fa": "(Equity ÷ Margin) × 100",
            "en": "(Equity ÷ Margin) × 100"
          },
          {
            "fa": "Equity − Margin",
            "en": "Equity − Margin"
          },
          {
            "fa": "Balance + Floating P/L",
            "en": "Balance + Floating P/L"
          }
        ],
        "rationale": {
          "fa": "موجودی (Balance) تنها حاصل معاملات بسته‌شده و واریز و برداشت‌هاست؛ برای به دست آوردن ارزش لحظه‌ای واقعی حساب (Equity)، سود و زیان شناور موقعیت‌های باز (Floating P/L) با Balance جمع می‌شود.",
          "en": "Balance reflects only closed trades plus deposits and withdrawals; to obtain the real-time account value (Equity), the floating profit and loss of open positions (Floating P/L) is added to Balance."
        },
        "remediationTopic": "account-metrics-equity",
        "chapterRef": "MCFX-L01-C03"
      },
      {
        "id": "L01-Q06",
        "kind": "mc",
        "prompt": {
          "fa": "طبق چک‌لیست فرم سفارش پیش از ارسال، هنگام وارد کردن Stop Loss و Take Profit چه نکته‌ای باید کنترل شود؟",
          "en": "According to the pre-submission order form checklist, what must be checked when entering Stop Loss and Take Profit?"
        },
        "options": [
          {
            "fa": "کنترل اینکه مقدار واردشده بر حسب قیمت است یا فاصله پوینتی، و ثبت قطعی Stop Loss پیش از رها کردن موقعیت.",
            "en": "Verifying whether the entered value is expressed as a price or as a point distance, and firmly setting the Stop Loss before leaving the position unattended."
          },
          {
            "fa": "حذف Stop Loss پس از ارسال سفارش تا از لغزش قیمتی جلوگیری شود.",
            "en": "Removing the Stop Loss after submitting the order to prevent price slippage."
          },
          {
            "fa": "وارد کردن Take Profit بدون ثبت Stop Loss در معاملات آزمایشی.",
            "en": "Entering Take Profit without setting a Stop Loss in Demo trades."
          },
          {
            "fa": "گرد کردن حجم سفارش به سمت بالا در صورت کوچک بودن فاصله Stop Loss.",
            "en": "Rounding order volume up when the Stop Loss distance is small."
          }
        ],
        "rationale": {
          "fa": "پیش از ارسال سفارش باید روشن باشد که مقادیر Stop Loss و Take Profit بر حسب سطح قیمت یا فاصله پوینتی وارد شده‌اند و Stop Loss پیش از رها کردن موقعیت به صورت قطعی ثبت شده است تا ریسک معامله کنترل‌شده باقی بماند.",
          "en": "Before submitting an order, it must be verified whether Stop Loss and Take Profit values are entered as price levels or point distances, and the Stop Loss must be firmly set before leaving the position unattended so trade risk stays controlled."
        },
        "remediationTopic": "pre-order-checklist-sl-tp",
        "chapterRef": "MCFX-L01-C04"
      },
      {
        "id": "L01-Q07",
        "kind": "order",
        "prompt": {
          "fa": "مراحل استاندارد ثبت و بازبینی یک معامله در دفتر ثبت معاملات (ژورنال) را به ترتیب زمانی مرتب کنید.",
          "en": "Arrange the standard stages of logging and reviewing a trade in the trading journal in chronological order."
        },
        "options": [
          {
            "fa": "بررسی بسته شدن کامل حجم، محاسبه نتیجه خالص و تطبیق با تغییر موجودی پس از کسر واریز و برداشت‌ها",
            "en": "Verifying full volume closure, calculating net P/L, and reconciling with the balance change after deducting deposits and withdrawals"
          },
          {
            "fa": "ثبت برگه زمان‌دار شامل نماد، قیمت مرجع، سطح خروج، هزینه‌ها، Equity، بودجه ریسک، حجم مجاز و دلیل تمرین",
            "en": "Recording a timestamped sheet including symbol, reference price, exit level, costs, Equity, Risk Budget, allowed volume, and practice reason"
          },
          {
            "fa": "تفکیک سفارش درخواستی (Order)، اجرای ثبت‌شده (Deal) و وضعیت موقعیت (Position) همراه با ثبت اختلاف قیمت اجرای واقعی",
            "en": "Separating the requested Order, recorded Deal, and Position status while logging any difference in actual execution price"
          }
        ],
        "rationale": {
          "fa": "ثبت حرفه‌ای هر معامله در ژورنال در سه گام پیاپی انجام می‌شود: نخست ثبت پارامترها و طرح پیش از ورود، سپس ثبت داده‌های واقعی هنگام اجرا با تفکیک Order، Deal و Position، و در پایان بررسی بسته شدن کامل و تطبیق خالص پس از خروج.",
          "en": "Professional trade journaling proceeds in three sequential stages: first recording parameters and the plan before entry, next logging actual execution data by separating Order, Deal, and Position, and finally verifying full closure and net reconciliation after exit."
        },
        "remediationTopic": "three-stage-journal-logging",
        "chapterRef": "MCFX-L01-C05"
      },
      {
        "id": "L01-Q08",
        "kind": "numeric",
        "prompt": {
          "fa": "با بودجه مجاز ۲۵ دلار، ریسک اولیه طرح ۱۲ دلار و سود خالص ۱۸ دلار، نتیجه معامله بر حسب واحد $R$ چقدر است؟ (فقط عدد اعشاری را بنویسید)",
          "en": "With an allowed Risk Budget of $25, an initial planned risk of $12, and a net profit of $18, what is the trade result in $R$ units? (Enter the decimal number only)"
        },
        "rationale": {
          "fa": "یک واحد ریسک اولیه ($1R$) برابر با زیان برنامه‌ریزی‌شده همان طرح ثبت‌شده پیش از ارسال سفارش است نه سقف کل بودجه مجاز حساب؛ بنابراین سود خالص ۱۸ دلار بر ریسک اولیه ۱۲ دلار تقسیم می‌شود (18 ÷ 12).",
          "en": "One unit of initial risk ($1R$) equals the planned loss of the specific pre-order plan rather than the account's total Risk Budget ceiling; therefore, the $18 net profit is divided by the $12 initial planned risk (18 ÷ 12)."
        },
        "remediationTopic": "r-multiple-calculation",
        "chapterRef": "MCFX-L01-C05"
      },
      {
        "id": "L01-Q09",
        "kind": "numeric",
        "prompt": {
          "fa": "موجودی آغاز دوره ۱٬۰۰۰ دلار، سود قیمتی معاملات بسته‌شده ۲۴ دلار، هزینه‌ها ۴ دلار، واریز ۱۰۰ دلار و برداشت ۵۰ دلار است. موجودی پایان دوره بر حسب دلار چقدر است؟",
          "en": "Starting balance for the period is $1,000, gross price profit of closed trades is $24, costs are $4, deposits are $100, and withdrawals are $50. What is the ending balance in dollars?"
        },
        "rationale": {
          "fa": "ابتدا سود خالص معاملات با کسر ۴ دلار هزینه از ۲۴ دلار سود قیمتی به دست می‌آید (24 − 4 = 20 دلار) و سپس جریان نقدی حساب شامل واریز ۱۰۰ دلار و برداشت ۵۰ دلار به موجودی آغاز دوره اضافه و کسر می‌شود (1000 + 20 + 100 − 50).",
          "en": "First, net trading profit is calculated by subtracting $4 in costs from $24 in gross price profit (24 − 4 = $20), and then account cash flows—adding the $100 deposit and subtracting the $50 withdrawal—are applied to the starting balance (1000 + 20 + 100 − 50)."
        },
        "remediationTopic": "net-pnl-cashflow-reconciliation",
        "chapterRef": "MCFX-L01-C05"
      },
      {
        "id": "L01-Q10",
        "kind": "mc",
        "prompt": {
          "fa": "در پرونده تمرینی GOLD-B، چرا زیان سناریوی فشار (خروج نامطلوب در 2510.00 به جای حد خروج برنامه‌ریزی‌شده 2508.00) به ۳۵.۵۶ دلار می‌رسد و از بودجه ریسک ۳۰ دلاری فراتر می‌رود؟",
          "en": "In the GOLD-B practice case, why does the stress-scenario loss (adverse exit at 2510.00 instead of the planned exit at 2508.00) reach $35.56 and exceed the $30 Risk Budget?"
        },
        "options": [
          {
            "fa": "زیرا حجم 0.07 لات به اشتباه به سمت بالا گرد شده است.",
            "en": "Because the 0.07 lot volume was mistakenly rounded up."
          },
          {
            "fa": "زیرا Margin برابر ۱۷۵ دلار بوده و تمام Margin در این خروج از بین رفته است.",
            "en": "Because Margin was $175 and the entire Margin was lost on this exit."
          },
          {
            "fa": "زیرا حد خروج برنامه‌ریزی‌شده سقف تضمینی زیان نیست و اجرای نامطلوب در قیمت بدتر زیان واقعی را افزایش می‌دهد.",
            "en": "Because a planned exit level is not a guaranteed loss ceiling, and adverse execution at a worse price increases the actual loss."
          },
          {
            "fa": "زیرا واریز ۲۰۰ دلاری به حساب باعث افزایش زیان معامله شده است.",
            "en": "Because the $200 deposit into the account increased the trade's loss."
          }
        ],
        "rationale": {
          "fa": "محاسبه حجم بر پایه حد خروج برنامه‌ریزی‌شده (فاصله ۸ دلار) زیان طرح را در ۲۸.۵۶ دلار نگه می‌دارد، اما حد خروج سقف تضمینی زیان نیست؛ در شرایط فشار و اجرای نامطلوب با فاصله ۱۰ دلار (0.07 × (50 × 10 + 8)), زیان محقق‌شده می‌تواند از بودجه ریسک اولیه عبور کند.",
          "en": "Sizing based on the planned exit ($8 distance) keeps planned loss at $28.56, yet an exit level is not a guaranteed loss ceiling; under stress conditions with adverse execution at a $10 distance (0.07 × (50 × 10 + 8)), the realized loss can exceed the initial Risk Budget."
        },
        "remediationTopic": "planned-risk-vs-stress-scenario",
        "chapterRef": "MCFX-L01-C06"
      }
    ]
  },
  "L02": {
    "level": "L02",
    "items": [
      {
        "id": "L02-Q01",
        "kind": "mc",
        "prompt": {
          "fa": "اگر در یک سفارش خرید، قیمت اجرای واقعی بالاتر از قیمت Ask مرجع هنگام تصمیم‌گیری باشد، چه پدیده‌ای رخ داده است؟",
          "en": "If in a buy order the actual execution price is higher than the reference Ask price at decision time, what phenomenon has occurred?"
        },
        "options": [
          {
            "fa": "لغزش نامطلوب (Slippage)",
            "en": "Adverse Slippage"
          },
          {
            "fa": "اعتبار زمانی GTC",
            "en": "GTC time-in-force validity"
          },
          {
            "fa": "تبدیل Position به Order",
            "en": "Conversion of Position into an Order"
          },
          {
            "fa": "تضمین اجرای بدون شکاف قیمتی",
            "en": "Guarantee of gap-free execution"
          }
        ],
        "rationale": {
          "fa": "وقتی حجم سفارش از حجم موجود در بهترین قیمت تابلو بیشتر باشد یا قیمت هنگام اجرا جابه‌جا شود، اختلاف میان قیمت مرجع هنگام تصمیم‌گیری و قیمت اجرای واقعی در خریدِ بالاتر از Ask مرجع یا فروشِ پایین‌تر از Bid مرجع نشان‌دهنده لغزش است.",
          "en": "When order volume exceeds the size available at the best quoted price or price shifts by execution, a discrepancy between the reference price at decision time and the actual execution price—above reference Ask on a buy or below reference Bid on a sell—indicates slippage."
        },
        "remediationTopic": "liquidity-and-slippage",
        "chapterRef": "MCFX-L02-C01"
      },
      {
        "id": "L02-Q02",
        "kind": "mc",
        "prompt": {
          "fa": "عبور قیمت از یک سقف یا کف قبلی و بازگشت آن بدون شواهد دفتر سفارش، در تحلیل رفتار قیمت چگونه طبقه‌بندی می‌شود؟",
          "en": "When price crosses above a prior high or below a prior low and reverses without order book evidence, how is that classified in price behavior analysis?"
        },
        "options": [
          {
            "fa": "اثبات قطعی قصد یک بازیگر خاص در بازار",
            "en": "Definitive proof of a specific market participant's intent"
          },
          {
            "fa": "تضمین نبود لغزش در سفارش‌های بعدی",
            "en": "A guarantee of zero slippage on subsequent orders"
          },
          {
            "fa": "مشاهده قابل ثبت، در حالی که نسبت دادن آن به قصد بازیگر خاص فرضیه یا تفسیر است",
            "en": "A recordable observation, whereas attributing it to a specific participant's intent is a hypothesis or interpretation"
          },
          {
            "fa": "بخش ثابتی از سیاست پر شدن حجم Return",
            "en": "A fixed part of the Return volume filling policy"
          }
        ],
        "rationale": {
          "fa": "بررسی دقیق رفتار قیمت نیازمند جدا کردن رویداد ثبت‌شده روی نمودار از استنباط درباره انگیزه بازیگران است؛ بدون شواهد دفتر سفارش، نسبت دادن عبور و بازگشت قیمت به قصد مشخص یک بازیگر فراتر از مشاهده خام می‌رود.",
          "en": "Rigorous analysis of price behavior requires separating a recorded chart event from inferences about participant motives; without order book evidence, attributing a cross-and-reversal to a specific actor's intent goes beyond raw observation."
        },
        "remediationTopic": "observation-vs-interpretation",
        "chapterRef": "MCFX-L02-C01"
      },
      {
        "id": "L02-Q03",
        "kind": "mc",
        "prompt": {
          "fa": "ریسک ذاتی سفارش‌های Buy Limit و Sell Limit چیست؟",
          "en": "What is the inherent risk of Buy Limit and Sell Limit orders?"
        },
        "options": [
          {
            "fa": "اجرای فوری بدون امکان تعیین قیمت دلخواه",
            "en": "Immediate execution without the ability to specify a desired price"
          },
          {
            "fa": "احتمال نرسیدن قیمت به سطح تعیین‌شده و جا ماندن از معامله",
            "en": "The possibility that price does not reach the specified level and the trade is missed"
          },
          {
            "fa": "تبدیل خودکار به سفارش خروج حفاظتی پس از فعال شدن",
            "en": "Automatic conversion into a protective exit order upon activation"
          },
          {
            "fa": "الزام به لغو فوری کل سفارش در صورت اجرای جزئی",
            "en": "Obligation to immediately cancel the entire order upon a partial fill"
          }
        ],
        "rationale": {
          "fa": "سفارش‌های Limit برای خرید در قیمت مشخص یا پایین‌تر و فروش در قیمت مشخص یا بالاتر طراحی می‌شوند تا قیمت اجرا کنترل شود، اما همین شرط قیمتی به این معناست که اگر بازار به آن سطح نرسد، ورود انجام نمی‌شود.",
          "en": "Limit orders buy at a specified price or lower and sell at a specified price or higher to control execution price, yet that price condition means entry does not occur if the market never reaches the level."
        },
        "remediationTopic": "limit-vs-stop-orders",
        "chapterRef": "MCFX-L02-C02"
      },
      {
        "id": "L02-Q04",
        "kind": "mc",
        "prompt": {
          "fa": "تفاوت بنیادی میان سفارش‌های Buy Stop / Sell Stop با Stop Loss چیست؟",
          "en": "What is the fundamental difference between Buy Stop / Sell Stop orders and a Stop Loss?"
        },
        "options": [
          {
            "fa": "Stop ورود فقط در حساب‌های واقعی کار می‌کند و Stop Loss فقط در حساب‌های آزمایشی",
            "en": "Entry Stops work only in live accounts and Stop Loss only in Demo accounts"
          },
          {
            "fa": "Stop Loss همواره زیان را در شکاف‌های قیمتی تضمین می‌کند اما Buy/Sell Stop تضمین نمی‌کند",
            "en": "Stop Loss always guarantees loss in price gaps whereas Buy/Sell Stop does not"
          },
          {
            "fa": "Buy Stop و Sell Stop دستور ورود به معامله جدید هستند، در حالی که Stop Loss دستور خروج حفاظتی برای بستن موقعیت باز است",
            "en": "Buy Stop and Sell Stop are orders to enter a new trade, whereas Stop Loss is a protective exit order to close an open position"
          },
          {
            "fa": "هیچ تفاوتی ندارند و هر دو صرفاً سفارش محدود (Limit) محسوب می‌شوند",
            "en": "There is no difference, and both are merely Limit orders"
          }
        ],
        "rationale": {
          "fa": "در ساختار سفارش‌ها باید نقش دستور را از هم تفکیک کرد: برخی سفارش‌های Stop برای فعال شدن پس از عبور قیمت جهت ورود به معامله جدید به کار می‌روند، در حالی که Stop Loss برای بستن یک موقعیت باز موجود عمل می‌کند و در برابر شکاف قیمتی تضمینی ندارد.",
          "en": "In order structure, order roles must be distinguished: certain Stop orders activate after price crosses a level to enter a new trade, whereas a Stop Loss closes an existing open position and is not guaranteed against price gaps."
        },
        "remediationTopic": "entry-stop-vs-stop-loss",
        "chapterRef": "MCFX-L02-C02"
      },
      {
        "id": "L02-Q05",
        "kind": "mc",
        "prompt": {
          "fa": "در گزارش‌های حساب، عبارت «Position» به چه معناست؟",
          "en": "In account reports, what does the term \"Position\" mean?"
        },
        "options": [
          {
            "fa": "درخواست ثبت‌شده برای خرید یا فروش که ممکن است فعال، لغوشده یا به چند اجرای جزئی تقسیم شود",
            "en": "A submitted request to buy or sell that may be active, canceled, or split into multiple partial executions"
          },
          {
            "fa": "برآیند خالص تعهدات باز حساب روی یک نماد",
            "en": "The net sum of the account's open obligations on a symbol"
          },
          {
            "fa": "تاریخ انقضای از پیش تعیین‌شده یک سفارش معلق",
            "en": "The predetermined expiration date of a pending order"
          },
          {
            "fa": "اختلاف میان قیمت Bid و Ask در لحظه ثبت سفارش",
            "en": "The difference between Bid and Ask prices at the moment of order submission"
          }
        ],
        "rationale": {
          "fa": "برای ردیابی چرخه تبدیل درخواست به معامله، باید درخواست ثبت‌شده، بخش‌های واقعی اجراشده در بازار و وضعیت خالص تعهدات باز روی یک نماد را از یکدیگر جدا نگه داشت.",
          "en": "To track the lifecycle of turning a request into a trade, one must separate the submitted request, the actual market executions, and the net open obligations on a symbol."
        },
        "remediationTopic": "order-deal-position",
        "chapterRef": "MCFX-L02-C03"
      },
      {
        "id": "L02-Q06",
        "kind": "order",
        "prompt": {
          "fa": "مراحل زیر از روال استاندارد هفت‌مرحله‌ای پیش و پس از ارسال سفارش را به ترتیب اجرا مرتب کنید.",
          "en": "Arrange the following steps from the standard seven-step pre- and post-order procedure in execution order."
        },
        "options": [
          {
            "fa": "محاسبه حجم بر پایه بودجه ریسک (با لحاظ فاصله حد ضرر، اندازه قرارداد و کارمزد، و گرد کردن رو به پایین)",
            "en": "Calculate volume based on Risk Budget (accounting for Stop Loss distance, contract size, and commission, and rounding down)"
          },
          {
            "fa": "بررسی حساب و سرور (تشخیص نوع حساب Netting یا Hedging و نام سرور فعال)",
            "en": "Check account and server (identify Netting or Hedging account type and active server name)"
          },
          {
            "fa": "تنظیم سیاست اجرا و اعتبار زمانی (انتخاب گزینه‌های مجاز نماد مانند FOK، IOC یا Return و تاریخ انقضا)",
            "en": "Set execution policy and expiration (choose symbol-permitted options such as FOK, IOC, or Return and expiration date)"
          },
          {
            "fa": "کنترل سه‌گانه پس از ارسال (تطبیق مجزای سربرگ‌های Orders، Deals و Positions)",
            "en": "Perform post-submission triple check (reconcile Orders, Deals, and Positions tabs separately)"
          }
        ],
        "rationale": {
          "fa": "اجرای منظم سفارش از زیرساخت حساب و سرور آغاز می‌شود، سپس با محاسبه حجم مجاز و تنظیم سیاست اجرا و اعتبار زمانی تکمیل می‌گردد و پس از ارسال با تطبیق گزارش‌های حساب پایان می‌یابد.",
          "en": "Disciplined order execution begins with account and server verification, proceeds through volume calculation and filling/expiration settings, and concludes after submission by reconciling account reports."
        },
        "remediationTopic": "seven-step-order-procedure",
        "chapterRef": "MCFX-L02-C06"
      },
      {
        "id": "L02-Q07",
        "kind": "numeric",
        "prompt": {
          "fa": "در سناریوی خروج یک موقعیت خرید به حجم 0.02 لات (۲ اونس در قرارداد ۱۰۰ اونسی) با ورود در 2400.00، حد ضرر در 2395.00 و کمیسیون رفت‌وبرگشت کل 0.12 دلار، اگر خروج واقعی بر اثر شکاف قیمتی (Gap) در 2391.80 انجام شود، زیان خالص با کارمزد بر حسب دلار چقدر است؟",
          "en": "In the exit scenario for a 0.02-lot Long position (2 ounces in a 100-ounce contract) entered at 2400.00, Stop Loss at 2395.00, and $0.12 total round-trip commission, if actual exit due to a price gap occurs at 2391.80, what is the net loss including commission in dollars?"
        },
        "rationale": {
          "fa": "اختلاف قیمت ورود 2400.00 و خروج واقعی 2391.80 برابر ۸.۲ دلار به ازای هر اونس است که برای ۲ اونس زیان قیمتی ۱۶.۴۰ دلار ایجاد می‌کند و با افزودن ۰.۱۲ دلار کمیسیون رفت‌وبرگشت به زیان خالص می‌رسد.",
          "en": "The difference between the 2400.00 entry price and the 2391.80 actual exit is $8.20 per ounce, producing a $16.40 price loss across 2 ounces, which together with the $0.12 round-trip commission gives the net loss."
        },
        "remediationTopic": "stop-loss-slippage-and-gap",
        "chapterRef": "MCFX-L02-C04"
      },
      {
        "id": "L02-Q08",
        "kind": "mc",
        "prompt": {
          "fa": "اگر در یک سفارش خرید محدود (Buy Limit) به حجم 5 واحد با سیاست IOC تنها 2 واحد اجرا شود، وضعیت موقعیت باز و وضعیت 3 واحد باقیمانده چیست؟",
          "en": "If a Buy Limit order for 5 units is submitted with the IOC policy and only 2 units are executed, what are the status of the open position and the status of the remaining 3 units?"
        },
        "options": [
          {
            "fa": "یک موقعیت باز خرید به حجم 2 واحد ایجاد شده و 3 واحد باقیمانده طبق قاعده IOC به‌طور خودکار لغو شده است",
            "en": "An open Buy position of 2 units is created and the remaining 3 units are automatically canceled under the IOC rule"
          },
          {
            "fa": "کل سفارش 5 واحدی لغو شده و هیچ موقعیت بازی به حجم 2 واحد تشکیل نمی‌شود",
            "en": "The entire 5-unit order is canceled and no 2-unit open position is formed"
          },
          {
            "fa": "یک موقعیت باز خرید به حجم 5 واحد ثبت می‌شود و 3 واحد باقیمانده تا پایان روز سرور فعال می‌ماند",
            "en": "A 5-unit open Buy position is recorded and the remaining 3 units stay active until the end of the server day"
          },
          {
            "fa": "2 واحد به صورت خودکار به سفارش Sell تبدیل می‌شود و 3 واحد باقیمانده بدون بررسی ریسک دوباره ارسال می‌گردد",
            "en": "2 units are automatically converted into a Sell order and the remaining 3 units are resubmitted without a risk check"
          }
        ],
        "rationale": {
          "fa": "در سیاست IOC بخش قابل اجرا فوراً انجام می‌شود و بخش باقیمانده اجرانشده لغو می‌گردد؛ در نتیجه حجم موقعیت باز برابر بخش اجراشده است و باید سابقه سفارش‌ها را کنترل کرد تا مطمئن شد سفارش فعال اضافی باقی نمانده است.",
          "en": "Under the IOC policy, the immediately fillable portion executes and the unfilled remainder is canceled; consequently, the open position reflects the filled portion, and order history should be checked to confirm no extra active order remains."
        },
        "remediationTopic": "filling-policy-ioc-fok-return",
        "chapterRef": "MCFX-L02-C05"
      },
      {
        "id": "L02-Q09",
        "kind": "mc",
        "prompt": {
          "fa": "اعتبار زمانی «Day» برای یک سفارش معلق تا چه زمانی معتبر است؟",
          "en": "Until when is the \"Day\" time-in-force validity active for a pending order?"
        },
        "options": [
          {
            "fa": "تا زمان لغو دستی توسط معامله‌گر بدون هیچ محدودیت زمانی",
            "en": "Until manually canceled by the trader with no time limit"
          },
          {
            "fa": "تا پایان همان روز معاملاتی طبق ساعت سرور (و نه لزوماً نیمه‌شب ساعت محلی شما)",
            "en": "Until the end of the same trading day according to server time (and not necessarily midnight in your local time)"
          },
          {
            "fa": "فقط تا پایان جلسه معاملاتی بعد از ثبت سفارش",
            "en": "Only until the end of the trading session after order submission"
          },
          {
            "fa": "تا زمانی که نخستین اجرای جزئی سفارش انجام شود",
            "en": "Until the first partial execution of the order occurs"
          }
        ],
        "rationale": {
          "fa": "گزینه‌های اعتبار زمانی سفارش معلق مشخص می‌کنند سفارش تا چه زمانی فعال بماند؛ در اعتبار زمانی Day، ملاک پایان روز معاملاتی ساعت سرور است نه ساعت محلی معامله‌گر.",
          "en": "Pending order time-in-force options specify how long an order stays active; for Day validity, the end of the trading day is governed by server time rather than the trader's local clock."
        },
        "remediationTopic": "pending-order-expiration-day-gtc",
        "chapterRef": "MCFX-L02-C05"
      },
      {
        "id": "L02-Q10",
        "kind": "numeric",
        "prompt": {
          "fa": "در پرونده مطالعاتی GOLD-C (اندازه قرارداد ۱۰۰ اونس، کارمزد رفت‌وبرگشت ۶ دلار به ازای هر لات، بودجه ریسک ۱۲ دلار، Buy Limit در 2395.00 و حد ضرر در Bid = 2390.00)، پس از اجرای 0.01 لات در 2395.00 و اجرای یک سفارش مکمل 0.01 لات در 2395.20، میانگین موزون قیمت ورود چقدر است؟",
          "en": "In the GOLD-C case study (100-ounce contract size, $6 round-trip commission per lot, $12 Risk Budget, Buy Limit at 2395.00, and Stop Loss at Bid = 2390.00), after 0.01 lot fills at 2395.00 and a follow-up 0.01 lot order fills at 2395.20, what is the weighted average entry price?"
        },
        "rationale": {
          "fa": "هنگامی که حجم کل ۰.۰۲ لات در دو قیمت متفاوت اجرا می‌شود، میانگین موزون قیمت ورود با تقسیم مجموع حاصل‌ضرب هر حجم در قیمت اجرای آن بر حجم کل موقعیت باز به دست می‌آید.",
          "en": "When a total volume of 0.02 lots is executed across two different prices, the weighted average entry price is obtained by dividing the sum of each filled volume multiplied by its execution price by the total open position volume."
        },
        "remediationTopic": "weighted-average-entry-and-partial-fill",
        "chapterRef": "MCFX-L02-C06"
      }
    ]
  },
  "L03": {
    "level": "L03",
    "items": [
      {
        "id": "L03-Q01",
        "kind": "mc",
        "prompt": {
          "fa": "در ساختار کندل‌های ژاپنی، نسبت بدنه (Body) به دامنه کل (Range) چه مزیتی نسبت به قضاوت صرفاً بر اساس ظاهر بصری و بزرگ‌نمایی نمودار دارد؟",
          "en": "In Japanese candlestick structure, what advantage does the ratio of Body to total Range have over judging solely by visual appearance and chart zoom?"
        },
        "options": [
          {
            "fa": "ترتیب دقیق ثبت شدن سقف و کف را در درون همان بازه زمانی مشخص می‌کند.",
            "en": "It specifies the exact sequence in which the high and low were recorded within that same time period."
          },
          {
            "fa": "معیار بی‌طرفانه‌تری برای مقایسه قدرت حرکت کندل‌ها بدون وابستگی به مقیاس بزرگ‌نمایی نمودار فراهم می‌کند.",
            "en": "It provides a more objective measure for comparing candle movement strength without dependence on chart zoom scale."
          },
          {
            "fa": "جهت حرکت کندل بعدی را به صورت قطعی تضمین می‌کند.",
            "en": "It definitively guarantees the direction of the next candle."
          },
          {
            "fa": "جایگزین تعریف شرط ابطال پیش از حرکت قیمت در سناریوی شرطی می‌شود.",
            "en": "It replaces defining an invalidation condition before price movement in a conditional scenario."
          }
        ],
        "rationale": {
          "fa": "بزرگ‌نمایی نمودار یا مقیاس نمایش می‌تواند ظاهر کندل‌ها را تغییر دهد، اما بدنه (قدر مطلق اختلاف Close و Open) و دامنه کل (اختلاف High و Low) از داده‌های خام OHLC به دست می‌آیند تا قدرت حرکت را بی‌طرفانه‌تر مقایسه کنند، هرچند یک کندل منفرد ترتیب درون‌کندلی یا جهت کندل بعد را نشان نمی‌دهد.",
          "en": "Chart zoom or display scale can alter how candles look visually, whereas Body (absolute difference between Close and Open) and total Range (difference between High and Low) derive from raw OHLC data to compare movement strength more objectively—even though a single candle neither shows intra-period sequence nor guarantees the next candle's direction."
        },
        "remediationTopic": "ohlc-body-range-and-limits",
        "chapterRef": "MCFX-L03-C01"
      },
      {
        "id": "L03-Q02",
        "kind": "mc",
        "prompt": {
          "fa": "ساختار صعودی در توالی نقاط چرخش تأییدشده چگونه تعریف می‌شود؟",
          "en": "How is a bullish structure defined in a sequence of confirmed turning points?"
        },
        "options": [
          {
            "fa": "ثبت سقف‌ها و کف‌های پایین‌تر متوالی در بازه بررسی‌شده",
            "en": "Recording consecutive lower highs and lower lows in the reviewed window"
          },
          {
            "fa": "وجود حداقل یک سایه کندل بلند در زیر خط روند",
            "en": "The presence of at least one long candle wick below a trendline"
          },
          {
            "fa": "ثبت سقف‌ها و کف‌های بالاتر متوالی بر اساس نقاط چرخش تأییدشده",
            "en": "Recording consecutive higher highs and higher lows based on confirmed turning points"
          },
          {
            "fa": "افزودن فیلترهای متعدد تا زمانی که هیچ معامله زیان‌ده‌ای باقی نماند",
            "en": "Adding multiple filters until no losing trade remains"
          }
        ],
        "rationale": {
          "fa": "نقاط چرخش (Swing High و Swing Low) بر اساس مقایسه با کندل‌های اطراف تعریف می‌شوند و جهت توالی سقف‌ها و کف‌های متوالی به تشخیص صعودی یا نزولی بودن ساختار کمک می‌کند.",
          "en": "Turning points (Swing High and Swing Low) are defined by comparison with surrounding candles, and the direction of the sequence of consecutive highs and lows helps identify whether structure is bullish or bearish."
        },
        "remediationTopic": "swing-points-and-structure",
        "chapterRef": "MCFX-L03-C02"
      },
      {
        "id": "L03-Q03",
        "kind": "mc",
        "prompt": {
          "fa": "یکی از چهار رکن هر قاعده معاملاتی شفاف در فصل سوم چیست؟",
          "en": "Which of the following is one of the four pillars of every clear trading rule in Chapter 3?"
        },
        "options": [
          {
            "fa": "حذف نمونه‌های ناموفق پس از پایان آزمون برای تمیزتر شدن گزارش",
            "en": "Deleting unsuccessful samples after testing ends to make the report cleaner"
          },
          {
            "fa": "تعریف شرط ابطال و خروج (Invalidation & Exit) پیش از معامله که نشان دهد سناریو دیگر معتبر نیست",
            "en": "Defining an Invalidation & Exit condition prior to the trade indicating the scenario is no longer valid"
          },
          {
            "fa": "تکیه بر واژه‌های مبهم مانند «روند قوی» تا معامله‌گر انعطاف بیشتری داشته باشد",
            "en": "Relying on vague phrases like \"strong trend\" so the trader has more flexibility"
          },
          {
            "fa": "رسم خط روند بدون در نظر گرفتن نقاط چرخش تأییدشده",
            "en": "Drawing a trendline without considering confirmed turning points"
          }
        ],
        "rationale": {
          "fa": "یک مشاهده چارت زمانی به قاعده قابل آزمون تبدیل می‌شود که دامنه و داده، شرط فعال‌سازی (Trigger)، شرط ابطال و خروج، و مدیریت ریسک همراه با ثبت همه‌جانبه نمونه‌ها بدون حذف موارد ناموفق به صراحت بیان شده باشند.",
          "en": "A chart observation becomes a testable rule when scope and data, the Trigger activation condition, the invalidation and exit condition, and risk management with logging all samples without dropping failures are explicitly stated."
        },
        "remediationTopic": "four-pillars-of-testable-rule",
        "chapterRef": "MCFX-L03-C03"
      },
      {
        "id": "L03-Q04",
        "kind": "mc",
        "prompt": {
          "fa": "چرا جابه‌جا کردن مرزهای یک ناحیه پس از مشاهده حرکت قیمت، ارزیابی عملکرد روش را بی‌اعتبار می‌کند؟",
          "en": "Why does shifting the boundaries of a zone after observing price movement invalidate the performance evaluation of a method?"
        },
        "options": [
          {
            "fa": "زیرا باعث می‌شود منبع قیمت از Bid به Last تغییر کند.",
            "en": "Because it causes the price source to change from Bid to Last."
          },
          {
            "fa": "زیرا با تغییر پسینی مرزها، نمونه‌های ناموفق از گزارش حذف می‌شوند و خطای نگاه به آینده (Look-Ahead Bias) شکل می‌گیرد.",
            "en": "Because by retroactively changing boundaries, unsuccessful examples are removed from the report and Look-Ahead Bias is formed."
          },
          {
            "fa": "زیرا تایم‌فریم مرجع را به صورت خودکار به کندل‌های یک‌دقیقه‌ای تبدیل می‌کند.",
            "en": "Because it automatically converts the reference timeframe into one-minute candles."
          },
          {
            "fa": "زیرا مانع از بسته شدن کندل Close خارج از ناحیه می‌شود.",
            "en": "Because it prevents a Close candle from closing outside the zone."
          }
        ],
        "rationale": {
          "fa": "مرزهای ناحیه باید بر پایه نقاط چرخش تأییدشده و پیش از مشاهده حرکت بعدی ثبت شوند تا تفاوت نفوذ سایه با بسته شدن Close در چارچوبی ثابت سنجیده شود و تغییر پسینی مرزها گزارش تاریخی را سوگیرانه نکند.",
          "en": "Zone boundaries must be recorded from confirmed turning points before observing subsequent price action so wick penetration versus a Close outside the boundary is judged consistently and retroactive boundary shifts do not bias historical evaluation."
        },
        "remediationTopic": "zone-boundaries-and-look-ahead-bias",
        "chapterRef": "MCFX-L03-C04"
      },
      {
        "id": "L03-Q05",
        "kind": "numeric",
        "prompt": {
          "fa": "در یک نمودار، مقدار خط روند در زمان کندل برابر ۲۰۰.۰۰، آستانه تحمل عددی (Tolerance) برابر ۰.۲۵ واحد و کمترین قیمت کندل (Low) برابر ۱۹۹.۷۰ ثبت شده است. فاصله مطلق قیمت تا خط ( Observed Price - Line Value at Same Time ) چقدر است؟",
          "en": "On a chart, the trendline value at the candle's time is 200.00, the numerical Tolerance threshold is 0.25 units, and the candle's Low is recorded as 199.70. What is the absolute distance from price to the line ( Observed Price - Line Value at Same Time )?"
        },
        "rationale": {
          "fa": "تشخیص برخورد قیمت به خط با یک معیار ثابت نیازمند محاسبه قدر مطلق اختلاف قیمت مشاهده‌شده با مقدار خط در همان زمان و مقایسه آن با آستانه تحمل تعریف‌شده پیش از بررسی نمونه‌هاست.",
          "en": "Identifying a price touch on a line with a fixed criterion requires computing the absolute difference between the observed price and the line value at that same time and comparing it against the Tolerance threshold defined before reviewing samples."
        },
        "remediationTopic": "trendline-tolerance-and-versioning",
        "chapterRef": "MCFX-L03-C05"
      },
      {
        "id": "L03-Q06",
        "kind": "mc",
        "prompt": {
          "fa": "در تایم‌فریم H1 سه سقف چرخشی صعودی (50, 52, 54) و سه کف چرخشی صعودی (46, 48, 49) ثبت شده و ناحیه مقاومت 54 تا 55 قرار دارد. کدام شرط، تقویت مسیر عبور را به صورت دقیق و قابل آزمون بیان می‌کند؟",
          "en": "In the H1 timeframe, three bullish swing highs (50, 52, 54) and three bullish swing lows (46, 48, 49) are recorded, and a resistance zone lies at 54 to 55. Which condition states strengthening of the breakthrough path in a precise, testable way?"
        },
        "options": [
          {
            "fa": "احساس صعودی بودن بازار بدون تعیین قیمت، بازه یا مرز عددی",
            "en": "Feeling that the market is bullish without specifying price, timeframe, or numerical boundary"
          },
          {
            "fa": "صرفاً مشاهده سه سقف و سه کف قبلی بدون هیچ شرط جدیدی در محدوده مقاومت",
            "en": "Merely observing the three prior highs and three prior lows with no new condition at the resistance zone"
          },
          {
            "fa": "بسته شدن کامل کندل H1 با Close > 55",
            "en": "A full H1 candle closing with Close > 55"
          },
          {
            "fa": "تضمین قطعی رسیدن قیمت به هدف بدون نیاز به حد خروج یا مدیریت ریسک",
            "en": "Definite guarantee of reaching a target with no need for an exit limit or risk management"
          }
        ],
        "rationale": {
          "fa": "یک سناریوی قابل ارزیابی ابهام عبارت‌هایی مانند «شکست خورد» را با مشخص کردن قیمت، تایم‌فریم، زمان بسته شدن کندل و مرز عددی برطرف می‌کند و مسیر تقویت فرضیه را در برابر شرط تضعیف و حالت بی‌طرفی قرار می‌دهد.",
          "en": "An evaluable scenario removes the ambiguity of phrases like \"broke\" by specifying price, timeframe, candle-close timing, and numerical boundary, setting a hypothesis-strengthening path alongside a weakening condition and a neutral state."
        },
        "remediationTopic": "conditional-scenario-and-falsifiability",
        "chapterRef": "MCFX-L03-C06"
      },
      {
        "id": "L03-Q07",
        "kind": "mc",
        "prompt": {
          "fa": "در یک نمودار فرضی، سقف‌های چرخشی ثبت‌شده به ترتیب 200, 204, 202 و کف‌های چرخشی به ترتیب 190, 193, 191 هستند. ساختار این بازه چگونه باید طبقه‌بندی شود؟",
          "en": "On a hypothetical chart, recorded swing highs in order are 200, 204, 202 and swing lows in order are 190, 193, 191. How should the structure of this interval be classified?"
        },
        "options": [
          {
            "fa": "ساختار صعودی قطعی با انتخاب گزینشی نقاط 204 و 193",
            "en": "Definitive bullish structure by cherry-picking points 204 and 193"
          },
          {
            "fa": "ساختار مختلط یا نامشخص، زیرا توالی سقف‌ها و کف‌ها یکدست افزایشی یا کاهشی نیست",
            "en": "Mixed or unclear structure, because the sequences of highs and lows are neither uniformly increasing nor decreasing"
          },
          {
            "fa": "ساختار نزولی تأییدشده به دلیل کاهش کف از 193 به 191",
            "en": "Confirmed bearish structure due to the low decreasing from 193 to 191"
          },
          {
            "fa": "عبور تأییدشده از مرز 204 که بدون داده جدید ثابت شده است",
            "en": "Confirmed breakout past the 204 boundary proven without new data"
          }
        ],
        "rationale": {
          "fa": "در بازخوانی بی‌طرفانه ساختار، توالی سقف‌ها و کف‌ها جداگانه بررسی می‌شود و از انتخاب گزینشی نقاط برای تحمیل یک برچسب یک‌طرفه یا خواندن پسینی نمودار (Hindsight Bias) خودداری می‌گردد.",
          "en": "In neutral structural review, sequences of highs and lows are examined separately while avoiding cherry-picking points to impose a one-sided label or reading charts with hindsight bias."
        },
        "remediationTopic": "neutral-structure-and-hindsight-bias",
        "chapterRef": "MCFX-L03-C07"
      },
      {
        "id": "L03-Q08",
        "kind": "order",
        "prompt": {
          "fa": "زنجیره گذار از مشاهده چارت تا ارزیابی نهایی در پایان مرحله سوم را به ترتیب درست مرتب کنید.",
          "en": "Arrange the transition chain from chart observation to final evaluation at the end of Module 3 in the correct order."
        },
        "options": [
          {
            "fa": "Rule (قاعده شفاف)",
            "en": "Rule (Clear rule)"
          },
          {
            "fa": "Observation (مشاهده)",
            "en": "Observation"
          },
          {
            "fa": "Evaluation (ارزیابی بی‌طرف)",
            "en": "Evaluation (Unbiased evaluation)"
          },
          {
            "fa": "Test (آزمون تاریخی)",
            "en": "Test (Historical test)"
          }
        ],
        "rationale": {
          "fa": "تحلیل منظم پس از اطمینان از کیفیت گزارش (شامل مشخصات، بسته بودن کندل مبنا، قاعده ثابت نقاط چرخش، تفکیک مشاهده از تفسیر و شرط ابطال) از مشاهده خام آغاز شده و به تدوین قاعده، آزمون تاریخی و ارزیابی بی‌طرف می‌رسد.",
          "en": "Disciplined analysis—after verifying report quality (metadata, closed decision candle, fixed-rule swing points, separating observation from interpretation, and pre-move invalidation)—progresses from raw observation to a clear rule, historical test, and unbiased evaluation."
        },
        "remediationTopic": "observation-rule-test-evaluation-chain",
        "chapterRef": "MCFX-L03-C08"
      },
      {
        "id": "L03-Q09",
        "kind": "mc",
        "prompt": {
          "fa": "در طراحی فیلترها و محدودیت‌های یک روش (فصل دهم)، افزودن پی‌درپی شرط‌ها و فیلترهای متعدد برای حذف تک‌تک معاملات زیان‌ده گذشته چه پیامدی دارد؟",
          "en": "In designing filters and limitations of a method (Chapter 10), what consequence does repeatedly adding numerous conditions and filters to eliminate individual past losing trades have?"
        },
        "options": [
          {
            "fa": "به جای تقویت منطق استراتژی، منجر به برازش بیش‌ازحد (Overfitting) می‌شود.",
            "en": "Instead of strengthening strategy logic, it leads to Overfitting."
          },
          {
            "fa": "نیاز به مشخص کردن زمینه بازار (روندی، دامنه‌ای یا جلسات معاملاتی) را کاملاً از بین می‌برد.",
            "en": "It completely eliminates the need to specify Market Context (trending, range-bound, or trading sessions)."
          },
          {
            "fa": "نیاز به ثبت شرایط توقف اجرا (مانند اخبار با نوسان شدید یا بازارهای کم‌نقدینگی) را منتفی می‌کند.",
            "en": "It removes the need to record execution-stop conditions (such as high-volatility news or low-liquidity markets)."
          },
          {
            "fa": "به‌طور خودکار نسخه قانون را بدون نیاز به Versioning به‌روزرسانی می‌کند.",
            "en": "It automatically updates the rule version without needing Versioning."
          }
        ],
        "rationale": {
          "fa": "هر روش در رژیم‌های بازار و جلسات مشخصی تعریف می‌شود و باید شرایط توقف اجرا را صریح کند؛ انباشتن شرط‌های اضافی صرفاً برای حذف زیان‌های گذشته منطق روش را تقویت نمی‌کند و خطر Overfitting را بالا می‌برد.",
          "en": "Every method is defined for specific market regimes and sessions and must state execution-stop conditions; piling on extra conditions merely to filter out past losses does not strengthen strategy logic and raises the risk of Overfitting."
        },
        "remediationTopic": "market-context-and-overfitting",
        "chapterRef": "MCFX-L03-C10"
      },
      {
        "id": "L03-Q10",
        "kind": "mc",
        "prompt": {
          "fa": "در طراحی روش معاملاتی (فصل یازدهم)، هدف از «کنترل مواجهه مشترک (Shared Exposure)» چیست؟",
          "en": "In designing a trading method (Chapter 11), what is the purpose of \"Shared Exposure\" control?"
        },
        "options": [
          {
            "fa": "حذف قواعد خروج دوگانه تا معامله فقط بر اساس حس لحظه‌ای بسته شود.",
            "en": "Eliminating dual exit rules so a trade is closed solely by momentary intuition."
          },
          {
            "fa": "محدود کردن تعداد موقعیت‌های باز هم‌زمان روی یک نماد یا نمادهای هم‌بسته تا ریسک کل حساب در یک حرکت واحد چند برابر نشود.",
            "en": "Limiting the number of simultaneous open positions on a single symbol or correlated symbols so total account risk is not multiplied in a single move."
          },
          {
            "fa": "تغییر سقف زیان پس از مشاهده نتیجه معامله برای پنهان کردن تخطی از بودجه.",
            "en": "Changing the loss cap after observing the trade outcome to hide a budget breach."
          },
          {
            "fa": "نادیده گرفتن هزینه‌های فرضی اجرا هنگام ثبت نمونه‌های معاملاتی.",
            "en": "Ignoring assumed execution costs when logging trade samples."
          }
        ],
        "rationale": {
          "fa": "قانون ورود بدون تعیین بودجه ریسک ثابت پیش از مشاهده نتیجه، تعریف هم‌زمان قواعد خروج دوگانه، و کنترل هم‌زمانی موقعیت‌ها روی نماد واحد یا نمادهای هم‌بسته برای آزمون یا اجرا کامل نیست.",
          "en": "An entry rule is not ready for testing or execution without setting a Fixed Risk Budget before observing the outcome, simultaneously defining dual exit rules, and controlling simultaneous positions on one symbol or correlated symbols."
        },
        "remediationTopic": "shared-exposure-and-dual-exits",
        "chapterRef": "MCFX-L03-C11"
      }
    ]
  },
  "L04": {
    "level": "L04",
    "items": [
      {
        "id": "L04-Q01",
        "kind": "mc",
        "prompt": {
          "fa": "در خواندن تقویم اقتصادی، فرمول غافلگیری (Surprise) چگونه تعریف می‌شود؟",
          "en": "In reading the economic calendar, how is Surprise defined?"
        },
        "options": [
          {
            "fa": "Forecast - Actual",
            "en": "Forecast - Actual"
          },
          {
            "fa": "Actual - Forecast",
            "en": "Actual - Forecast"
          },
          {
            "fa": "Nominal GDP - GDP Deflator",
            "en": "Nominal GDP - GDP Deflator"
          },
          {
            "fa": "PCE - CPI",
            "en": "PCE - CPI"
          }
        ],
        "rationale": {
          "fa": "واکنش بازار به انتشار یک داده تقویم اقتصادی بیش از آنکه به خودِ عدد منتشرشده وابسته باشد، به میزان انحراف آن از پیش‌بینی اجماع بازار در کنار بازنگری داده‌های قبلی و میزان قیمت‌گذاری قبلی (Pre-pricing) بستگی دارد.",
          "en": "Market reaction to an economic calendar release depends less on the released figure itself than on its deviation from market consensus expectations alongside prior data revisions and prior market pricing (Pre-pricing)."
        },
        "remediationTopic": "macro-regimes-and-surprise",
        "chapterRef": "MCFX-L04-C01"
      },
      {
        "id": "L04-Q02",
        "kind": "mc",
        "prompt": {
          "fa": "کاهش نرخ تورم از ۴۰ درصد به ۲۰ درصد در اقتصاد به چه معناست؟",
          "en": "What does a drop in the inflation rate from 40 percent to 20 percent in an economy mean?"
        },
        "options": [
          {
            "fa": "سرعت افزایش سطح عمومی قیمت‌ها کندتر شده است (کاهش شتاب تورم / Disinflation)، نه اینکه کالاها ارزان‌تر شده باشند.",
            "en": "The pace of increase in the general price level has slowed (Disinflation), rather than goods having become cheaper."
          },
          {
            "fa": "سطح عمومی قیمت‌ها به نصف کاهش یافته و Deflation کامل رخ داده است.",
            "en": "The general price level has fallen by half and complete Deflation has occurred."
          },
          {
            "fa": "تورم هسته (Core) به صفر رسیده و اقلام پرنوسان حذف شده‌اند.",
            "en": "Core inflation has reached zero and volatile items have been removed."
          },
          {
            "fa": "شاخص PCE به عنوان معیار تورم در اقتصاد منسوخ شده است.",
            "en": "The PCE index has been abolished as a measure of inflation in the economy."
          }
        ],
        "rationale": {
          "fa": "تورم به تغییر سطح عمومی قیمت‌ها در طول زمان اشاره دارد و تورم هسته (Core) با کنار گذاشتن اقلام پرنوسانی مانند مواد غذایی و انرژی روند پایدارتر قیمت‌ها را نشان می‌دهد؛ کاهش درصد نرخ تورم با کاهش سطح قیمت‌ها (Deflation) یکسان نیست.",
          "en": "Inflation refers to changes in the general price level over time, and Core inflation sets aside volatile items such as food and energy to reveal a more persistent price trend; a lower inflation percentage is not the same as falling price levels (Deflation)."
        },
        "remediationTopic": "inflation-indices-core-and-disinflation",
        "chapterRef": "MCFX-L04-C02"
      },
      {
        "id": "L04-Q03",
        "kind": "mc",
        "prompt": {
          "fa": "در گزارش بازار کار آمریکا، داده‌های NFP و میانگین دستمزد ساعتی از کدام پیمایش استخراج می‌شوند؟",
          "en": "In the US labor market report, from which survey are NFP and average hourly earnings data derived?"
        },
        "options": [
          {
            "fa": "پیمایش خانوارها (Household Survey)",
            "en": "Household Survey"
          },
          {
            "fa": "تسهیلات ریپوی معکوس (RRP)",
            "en": "Reverse Repurchase Facility (RRP)"
          },
          {
            "fa": "پیمایش مؤسسات و کارفرمایان (Establishment Survey)",
            "en": "Establishment Survey"
          },
          {
            "fa": "گزارش تعدیل‌کننده GDP (GDP Deflator)",
            "en": "GDP Deflator report"
          }
        ],
        "rationale": {
          "fa": "گزارش بازار کار از دو پیمایش مکمل استفاده می‌کند: یکی بر اساس مصاحبه با خانوارها نرخ بیکاری و نرخ مشارکت را می‌سنجد و دیگری بر اساس داده‌های کارفرمایان و مؤسسات آمار اشتغال غیرکشاورزی (NFP)، دستمزدها و ساعات کار را گردآوری می‌کند.",
          "en": "The labor market report relies on two complementary surveys: one measures unemployment and participation rates via household interviews, while the other compiles Non-Farm Payrolls (NFP), wages, and working hours from employers and establishments."
        },
        "remediationTopic": "labor-market-surveys-and-fomc-tone",
        "chapterRef": "MCFX-L04-C03"
      },
      {
        "id": "L04-Q04",
        "kind": "numeric",
        "prompt": {
          "fa": "در سناریوی تمرین فصل چهارم، NFP پیش‌بینی‌شده ۱۷۰ هزار، NFP واقعی ۱۹۵ هزار و مجموع بازنگری‌های دو ماه گذشته منفی ۴۰ هزار است. تعدیل خالص NFP با احتساب بازنگری‌ها چند هزار شغل است؟",
          "en": "In the Chapter 4 exercise scenario, forecast NFP is 170,000, actual NFP is 195,000, and the prior two months' revisions total negative 40,000. What is the net NFP adjustment accounting for revisions, in thousands of jobs?"
        },
        "rationale": {
          "fa": "برای ارزیابی پیام واقعی گزارش NFP نباید فقط به عدد اولیه ماه جاری اکتفا کرد؛ بازنگری‌های دو ماه قبل نیز هم‌زمان منتشر می‌شوند و باید در محاسبه تغییر خالص اعمال گردند.",
          "en": "Evaluating the true message of an NFP release should not rely solely on the initial current-month figure; prior two-month revisions are published concurrently and must be incorporated into the net change calculation."
        },
        "remediationTopic": "nfp-revisions-and-participation",
        "chapterRef": "MCFX-L04-C04"
      },
      {
        "id": "L04-Q05",
        "kind": "mc",
        "prompt": {
          "fa": "در تمرین فصل پنجم، فدرال رزرو نرخ بهره را بدون تغییر در سطح ۵.۵۰٪ حفظ می‌کند، اما Dot Plot اکثریت اعضا را منتظر یک افزایش دیگر تا پایان سال نشان می‌دهد و رئیس فدرال رزرو بر تداوم تورم بالاتر از حد مطلوب و نبود کاهش نرخ در دستور کار قریب‌الوقوع تأکید می‌کند. لحن کل نشست چگونه ارزیابی می‌شود؟",
          "en": "In the Chapter 5 exercise, the Federal Reserve keeps the interest rate unchanged at 5.50%, yet the Dot Plot shows a majority of members expecting one more hike by year-end and the Chair emphasizes inflation remaining above desired levels with rate cuts not on the near-term agenda. How is the overall meeting tone evaluated?"
        },
        "options": [
          {
            "fa": "انبساطی کامل (Dovish Pivot) با کاهش فوری نرخ بهره واقعی",
            "en": "Full accommodative pivot (Dovish Pivot) with an immediate drop in the real interest rate"
          },
          {
            "fa": "توقف انقباضی (Hawkish Pause)؛ زیرا با وجود ثبات نرخ آنی، Forward Guidance (Dot Plot و کنفرانس خبری) به شدت Hawkish است",
            "en": "Hawkish Pause, because despite the unchanged immediate rate, Forward Guidance (Dot Plot and press conference) is strongly Hawkish"
          },
          {
            "fa": "خنثی مطلق بدون هیچ‌گونه اثر بر نرخ بهره آتی یا بازده اوراق کوتاه‌مدت",
            "en": "Strictly neutral with no effect on future interest rates or short-term bond yields"
          },
          {
            "fa": "کاهش هزینه فرصت نگهداری طلا (XAUUSD) به دلیل افزایش نرخ بهره واقعی",
            "en": "Lower opportunity cost of holding gold (XAUUSD) due to a higher real interest rate"
          }
        ],
        "rationale": {
          "fa": "در تصمیمات بانک مرکزی، پیام آینده‌نگر (Forward Guidance) از طریق بیانیه، Dot Plot و کنفرانس خبری مسیر نرخ‌های تنزیل آتی را نشان می‌دهد و می‌تواند حتی زمانی که نرخ بهره آنی ثابت می‌ماند، لحن نشست را انقباضی (Hawkish) یا انبساطی (Dovish) سازد.",
          "en": "In central bank decisions, Forward Guidance via the statement, Dot Plot, and press conference signals the path of future discount rates and can make the meeting tone Hawkish or Dovish even when the immediate rate is held steady."
        },
        "remediationTopic": "forward-guidance-and-rate-transmission",
        "chapterRef": "MCFX-L04-C05"
      },
      {
        "id": "L04-Q06",
        "kind": "mc",
        "prompt": {
          "fa": "هزینه فرصت نگهداری طلا (XAUUSD) با کدام متغیر کلان برابر است؟",
          "en": "With which macroeconomic variable is the opportunity cost of holding gold (XAUUSD) equal?"
        },
        "options": [
          {
            "fa": "تغییر در موجودی انبار شرکت‌ها (Change in Private Inventories)",
            "en": "Change in Private Inventories"
          },
          {
            "fa": "نرخ بهره واقعی (Real Interest Rate = نرخ بهره اسمی − انتظارات تورمی)",
            "en": "Real Interest Rate (Nominal Interest Rate − Inflation Expectations)"
          },
          {
            "fa": "تعداد مشاغل بخش کشاورزی",
            "en": "Number of agricultural sector jobs"
          },
          {
            "fa": "نسبت اعتبار مصرف‌کننده به درآمد",
            "en": "Consumer credit-to-income ratio"
          }
        ],
        "rationale": {
          "fa": "طلا دارایی بدون بازده نقد است و تغییرات سیاست پولی و Forward Guidance از مسیر بازده اوراق و انتظارات تورمی بر نرخ بهره واقعی اثر می‌گذارند و هزینه فرصت نگهداری طلا را تغییر می‌دهند.",
          "en": "Gold is a zero-yield asset, and shifts in monetary policy and Forward Guidance affect the Real Interest Rate through bond yields and inflation expectations, altering the opportunity cost of holding gold."
        },
        "remediationTopic": "real-yields-dxy-and-gold",
        "chapterRef": "MCFX-L04-C05"
      },
      {
        "id": "L04-Q07",
        "kind": "numeric",
        "prompt": {
          "fa": "در تمرین کشور فرضی Alpha (فصل ششم)، نرخ رشد GDP اسمی سالانه 7.5% و تعدیل‌کننده GDP (GDP Deflator) برابر 5.0% است. نرخ رشد واقعی GDP (بر حسب درصد، بدون علامت درصد) چقدر است؟",
          "en": "In the hypothetical country Alpha exercise (Chapter 6), annual nominal GDP growth is 7.5% and the GDP Deflator is 5.0%. What is the real GDP growth rate (in percent, without the % sign)?"
        },
        "rationale": {
          "fa": "برای تفکیک رشد واقعی تولید از اثر تغییر سطح قیمت‌ها در کل سبد تولیدی اقتصاد، رشد واقعی GDP با تعدیل رشد اسمی نسبت به GDP Deflator سنجیده می‌شود و سپس کیفیت آن با بررسی اجزایی مانند موجودی انبار و فروش نهایی ارزیابی می‌گردد.",
          "en": "To separate real output growth from general price level changes across the economy's output basket, real GDP growth is measured by adjusting nominal growth for the GDP Deflator, and its quality is then evaluated by examining components such as inventories and final sales."
        },
        "remediationTopic": "gdp-components-and-macro-regimes",
        "chapterRef": "MCFX-L04-C06"
      },
      {
        "id": "L04-Q08",
        "kind": "order",
        "prompt": {
          "fa": "شاخص‌های زیر را بر اساس دسته‌بندی زمانی آن‌ها در فصل ششم، از پیش‌رو (Leading) به هم‌زمان (Coincident) و پس‌رو (Lagging) مرتب کنید.",
          "en": "Arrange the following indicators according to their timing classification in Chapter 6, from Leading to Coincident to Lagging."
        },
        "options": [
          {
            "fa": "تولید صنعتی (Industrial Production)",
            "en": "Industrial Production"
          },
          {
            "fa": "شاخص مدیران خرید (PMI) پیش‌بینی",
            "en": "Forward-looking Purchasing Managers' Index (PMI)"
          },
          {
            "fa": "گزارش رسمی GDP",
            "en": "Official GDP report"
          }
        ],
        "rationale": {
          "fa": "شاخص‌ها بر اساس زمان تغییر مسیر نسبت به چرخه کل اقتصاد به سه گروه تقسیم می‌شوند: برخی پیش از تغییر مسیر اقتصاد حرکت می‌کنند، برخی هم‌زمان با وضعیت کلی اقتصاد تغییر می‌دهند و برخی پس از چرخش اقتصاد برای تأیید تحلیل ظاهر می‌شوند.",
          "en": "Indicators are grouped into three categories based on when they shift relative to the overall economy: some move ahead of economic turns, some move alongside current economic conditions, and others shift after the economy turns to confirm analysis."
        },
        "remediationTopic": "leading-coincident-lagging-indicators",
        "chapterRef": "MCFX-L04-C06"
      },
      {
        "id": "L04-Q09",
        "kind": "mc",
        "prompt": {
          "fa": "در چارچوب کارگاه فصل هفتم، چرا بازه ۱۰ تا ۳۰ دقیقه اول پس از انتشار داده تقویم اقتصادی «تله نقدینگی» نامیده می‌شود و چه توصیه‌ای برای دقایق نخست انتشار داده‌های رتبه یک مطرح شده است؟",
          "en": "In the Chapter 7 workshop framework, why is the first 10 to 30 minutes after an economic calendar release called a \"liquidity trap,\" and what guidance is given for the initial minutes of Tier-1 releases?"
        },
        "options": [
          {
            "fa": "زیرا در دقایق نخست الگوریتم‌های HFT بر اساس کلمات کلیدی و اعداد وارد می‌شوند، اسپردها به شدت گسترش می‌یابند و نوسانات شلاقی (Whipsaw) رخ می‌دهد؛ بنابراین باید از معامله مستقیم در ۱۰ دقیقه اول خودداری کرد.",
            "en": "Because in the first minutes HFT algorithms enter based on keywords and numbers, spreads widen sharply, and whipsaw moves occur; therefore, direct trading in the first 10 minutes should be avoided."
          },
          {
            "fa": "زیرا در ۱۰ دقیقه نخست نرخ بهره واقعی (Real Interest Rate) ثابت می‌ماند و هیچ تغییری در منحنی بازدهی ایجاد نمی‌شود.",
            "en": "Because in the first 10 minutes the Real Interest Rate remains fixed and no change occurs on the yield curve."
          },
          {
            "fa": "زیرا بازنگری داده‌های گذشته فقط یک هفته پس از انتشار داده اصلی منتشر می‌شود.",
            "en": "Because revisions to past data are published only one week after the main release."
          },
          {
            "fa": "زیرا پس از ۳۰ دقیقه اول، شرط ابطال بنیادی دیگر هیچ کاربردی نخواهد داشت.",
            "en": "Because after the first 30 minutes, the Fundamental Invalidation condition has no further use."
          }
        ],
        "rationale": {
          "fa": "واکنش لحظه‌ای دقایق نخست پس از انتشار داده با جابه‌جایی نقدینگی و فعالیت HFTها همراه است و با فاز هضم اطلاعات نهادی (از ۴ ساعت به بعد) که ارزش‌گذاری مجدد نرخ بهره و روند پایدار را شکل می‌دهد تفاوت دارد؛ شرط ابطال بنیادی نیز پیش از معامله تعریف می‌شود.",
          "en": "The initial impulse reaction in the first minutes after a release reflects liquidity shifts and HFT activity and differs from the institutional information digestion phase (from 4 hours onward) that shapes rate re-pricing and sustained trends; Fundamental Invalidation is defined before trading."
        },
        "remediationTopic": "impulse-vs-sustained-trend-and-invalidation",
        "chapterRef": "MCFX-L04-C07"
      },
      {
        "id": "L04-Q10",
        "kind": "mc",
        "prompt": {
          "fa": "در تمرین جامع فصل هشتم، NFP اولیه ۲۴۰ هزار (انتظار ۱۷۰ هزار) است اما تجدیدنظر دو ماه گذشته منفی ۷۰ هزار، نرخ بیکاری ۴.۱٪ (انتظار ۳.۹٪)، رشد دستمزد ۰.۲٪ (انتظار ۰.۴٪)، ISM خدمات ۴۹.۲ (انتظار ۵۲.۰) و قیمت‌های پرداختی ۵۸.۵ اعلام شده است. با تعدیل بازنگری منفی ۷۰ هزار، رقم واقعی NFP چند هزار شغل است؟",
          "en": "In the Chapter 8 comprehensive exercise, initial NFP is 240,000 (forecast 170,000), while the prior two months' revision is negative 70,000, unemployment is 4.1% (forecast 3.9%), wage growth is 0.2% (forecast 0.4%), ISM Services is 49.2 (forecast 52.0), and Prices Paid is 58.5. After deducting the -70,000 revision, what is the adjusted NFP figure in thousands of jobs?"
        },
        "options": [
          {
            "fa": "۲۴۰",
            "en": "240"
          },
          {
            "fa": "۳۱۰",
            "en": "310"
          },
          {
            "fa": "۱۷۰",
            "en": "170"
          },
          {
            "fa": "۷۰",
            "en": "70"
          }
        ],
        "rationale": {
          "fa": "اتکا به عدد خام اولیه بدون بررسی تجدیدنظرهای ماه‌های قبل و بدون تحلیل اجزای گزارش اشتغال و شاخص‌های پیشتاز مانند ISM و قیمت‌های پرداختی می‌تواند تصویر گمراه‌کننده‌ای از قدرت واقعی بازار کار ایجاد کند.",
          "en": "Relying on the raw initial headline figure without checking prior-month revisions and without analyzing labor report details alongside leading indicators such as ISM and Prices Paid can create a misleading picture of true labor market strength."
        },
        "remediationTopic": "macro-synthesis-and-common-errors",
        "chapterRef": "MCFX-L04-C08"
      }
    ]
  },
  "L05": {
    "level": "L05",
    "items": [
      {
        "id": "L05-Q01",
        "kind": "mc",
        "prompt": {
          "fa": "بازده واقعی (Real Yield) در تحلیل روابط بین‌بازاری چگونه تعریف می‌شود و چرا افزایش آن معمولاً بر طلا فشار نزولی ایجاد می‌کند؟",
          "en": "How is Real Yield defined in intermarket analysis, and why does a rise in it typically put downward pressure on gold?"
        },
        "options": [
          {
            "fa": "بازده اسمی منهای انتظارات تورمی؛ و چون طلا سود دوره‌ای پرداخت نمی‌کند، افزایش بازده واقعی هزینه فرصت نگهداری آن را بالا می‌برد.",
            "en": "Nominal yield minus inflation expectations; and because gold pays no periodic yield, a higher real yield raises the opportunity cost of holding it."
          },
          {
            "fa": "بازده اسمی به علاوه انتظارات تورمی؛ و چون طلا سود دوره‌ای ثابت پرداخت می‌کند، هزینه فرصت آن صفر می‌شود.",
            "en": "Nominal yield plus inflation expectations; and because gold pays a fixed periodic yield, its opportunity cost becomes zero."
          },
          {
            "fa": "اختلاف قیمت اجرا شده با قیمت درخواستی در سفارش‌های Limit.",
            "en": "The difference between executed price and requested price in Limit orders."
          },
          {
            "fa": "نسبت معاملات مطابق طرح به کل معاملات انجام‌شده در ماه.",
            "en": "The ratio of on-plan trades to total trades executed in the month."
          }
        ],
        "rationale": {
          "fa": "در بررسی انتقال بازده، تفکیک بازده اسمی از بازده واقعی به درک هزینه فرصت نگهداری دارایی‌های بدون بازده نقد مانند طلا کمک می‌کند، در حالی که باید توجه داشت این همبستگی در بحران‌های نقدینگی می‌تواند تغییر کند.",
          "en": "When examining yield transmission, distinguishing nominal yield from real yield helps clarify the opportunity cost of holding zero-yield assets such as gold, while keeping in mind that this correlation can shift during liquidity crises."
        },
        "remediationTopic": "real-yield-and-intermarket-transmission",
        "chapterRef": "MCFX-L05-C01"
      },
      {
        "id": "L05-Q02",
        "kind": "mc",
        "prompt": {
          "fa": "در تفکیک خطای فرایندی از عدم قطعیت بازار (فصل دوم)، کدام وضعیت «خطرناک‌ترین وضعیت» توصیف شده است و به چه دلیل؟",
          "en": "In separating process error from market uncertainty (Chapter 2), which state is described as the \"most dangerous state,\" and why?"
        },
        "options": [
          {
            "fa": "مطابق قانون + سودده؛ زیرا باعث تغییر عجولانه روش پس از یک معامله می‌شود.",
            "en": "On-rule + profitable; because it causes hasty method changes after one trade."
          },
          {
            "fa": "خارج از قانون + سودده؛ زیرا پاداش تصادفی می‌تواند یک عادت غلط را تقویت کند.",
            "en": "Off-rule + profitable; because a random reward can reinforce a bad habit."
          },
          {
            "fa": "مطابق قانون + زیان‌ده؛ زیرا همیشه نشان‌دهنده نقص فنی در استراتژی است.",
            "en": "On-rule + losing; because it always indicates a technical flaw in the strategy."
          },
          {
            "fa": "خارج از قانون + زیان‌ده؛ زیرا نتیجه طبیعی عدم قطعیت بازار است.",
            "en": "Off-rule + losing; because it is the natural outcome of market uncertainty."
          }
        ],
        "rationale": {
          "fa": "ارزیابی کیفیت تصمیم‌گیری مستلزم جدا کردن انطباق با قانون از نتیجه مالی است؛ یک معامله مطابق قانون و زیان‌ده به بررسی آماری در نمونه بزرگ نیاز دارد، اما سود تصادفی در معامله خارج از قانون می‌تواند رفتار نادرست را تثبیت کند.",
          "en": "Evaluating decision quality requires separating rule compliance from financial outcome; an on-rule losing trade calls for statistical review over a large sample, whereas random profit on an off-rule trade can entrench improper behavior."
        },
        "remediationTopic": "process-error-vs-market-uncertainty",
        "chapterRef": "MCFX-L05-C02"
      },
      {
        "id": "L05-Q03",
        "kind": "mc",
        "prompt": {
          "fa": "طبق اصل تغییر یک متغیر در بازبینی دوره‌ای (فصل سوم)، هنگام اصلاح عملکرد چرا نباید چند متغیر (مانند ساعت معامله، حد خروج، فیلتر ورود و حجم) را هم‌زمان تغییر داد؟",
          "en": "According to the single-variable change rule in periodic review (Chapter 3), when adjusting performance why must you not change multiple variables (such as trading hours, exit limit, entry filter, and volume) simultaneously?"
        },
        "options": [
          {
            "fa": "زیرا پروژه جامع پایانی نیازمند ثبت حداقل ۲۰ نمونه معاملاتی نیست.",
            "en": "Because the final comprehensive project does not require logging at least 20 trade samples."
          },
          {
            "fa": "زیرا اقدام اصلاحی نباید مشخص، قابل اندازه‌گیری و زمان‌دار باشد.",
            "en": "Because a corrective action should not be specific, measurable, and time-bound."
          },
          {
            "fa": "زیرا در صورت تغییر عملکرد، اثر هر متغیر به‌تنهایی قابل اندازه‌گیری نخواهد بود.",
            "en": "Because if performance changes, the effect of each variable individually will not be measurable."
          },
          {
            "fa": "زیرا گزارش شواهد مخالف فقط در معاملات سودده تهیه می‌شود.",
            "en": "Because the contradicting evidence report is prepared only for profitable trades."
          }
        ],
        "rationale": {
          "fa": "بازبینی هفتگی و ماهانه برای کشف الگوهای کلان رفتار و اصلاح هدفمند طراحی شده است؛ تغییر هم‌زمان چند متغیر ارزیابی اثر هر اصلاح را مبهم می‌کند و اقدام اصلاحی باید مشخص، قابل اندازه‌گیری و زمان‌دار باشد.",
          "en": "Weekly and monthly reviews are designed to uncover macro behavioral patterns and make targeted adjustments; changing multiple variables at once blurs the impact of each change, and corrective actions should be specific, measurable, and time-bound."
        },
        "remediationTopic": "single-variable-periodic-review",
        "chapterRef": "MCFX-L05-C03"
      },
      {
        "id": "L05-Q04",
        "kind": "mc",
        "prompt": {
          "fa": "در چک‌لیست ده‌موردی پیش از معامله (فصل چهارم)، استاندارد مربوط به «نسبت ریسک به ریوارد» (آیتم ۶) چیست؟",
          "en": "In the ten-item pre-trade checklist (Chapter 4), what is the standard for \"Risk-to-reward ratio\" (Item 6)?"
        },
        "options": [
          {
            "fa": "نسبت سود به زیان پتانسیل معامله حداکثر ۱ به ۰.۵ باشد.",
            "en": "The potential profit-to-loss ratio of the trade is at most 1 to 0.5."
          },
          {
            "fa": "حد زیان در میانه دامنه بدون اتکا به سطح ساختاری قرار گیرد.",
            "en": "The Stop Loss is placed mid-range without relying on a structural level."
          },
          {
            "fa": "اخبار رویدادهای مهم (High Impact) در ۳۰ دقیقه آینده نادیده گرفته شود.",
            "en": "High-Impact news events in the next 30 minutes are ignored."
          },
          {
            "fa": "نسبت سود به زیان پتانسیل معامله حداقل ۱ به ۲ باشد.",
            "en": "The potential profit-to-loss ratio of the trade is at least 1 to 2."
          }
        ],
        "rationale": {
          "fa": "در چک‌لیست ده‌موردی پیش از معامله، هر آیتم یک معیار عینی برای کنترل کیفیت پیش از ورود تعیین می‌کند و عدم احراز حتی یک مورد به منزله لغو کامل معامله است.",
          "en": "In the ten-item pre-trade checklist, each item establishes an objective criterion for pre-entry quality control, and failing to meet even a single item means canceling the trade entirely."
        },
        "remediationTopic": "pre-trade-checklist-and-rr",
        "chapterRef": "MCFX-L05-C04"
      },
      {
        "id": "L05-Q05",
        "kind": "numeric",
        "prompt": {
          "fa": "در تمرین عملی فصل چهارم، موجودی حساب $5,000، حداکثر ریسک مجاز در هر معامله ۱.۵٪، ورود درخواستی EURUSD برابر 1.0800، حد زیان 1.0770 (۳۰ پیپ) و ارزش هر پیپ برای ۱ لات استاندارد $10 است. اگر پس از حرکت ۲۰ پیپی قیمت به سمت حد زیان، حد زیان به صورت هیجانی به 1.0760 (۴۰ پیپ) منتقل شود و معامله در همان سطح بسته شود، زیان مالی واقعی این معامله چند دلار می‌شود؟",
          "en": "In the Chapter 4 practical exercise, account balance is $5,000, maximum permitted risk per trade is 1.5%, requested EURUSD entry is 1.0800, Stop Loss is 1.0770 (30 pips), and each pip for 1 standard lot is worth $10. If after price moves 20 pips toward the Stop Loss you emotionally move the Stop Loss to 1.0760 (40 pips) and the trade closes there, what is the actual financial loss of this trade in dollars?"
        },
        "rationale": {
          "fa": "حجم اولیه بر اساس بودجه ریسک و فاصله حد زیان برنامه‌ریزی‌شده تعیین می‌شود؛ دور کردن هیجانی حد زیان به فاصله بزرگ‌تر، ریسک واقعی و Drawdown معامله را نسبت به طرح اولیه افزایش می‌دهد.",
          "en": "Initial volume is set from the Risk Budget and planned Stop Loss distance; emotionally moving the Stop Loss farther away increases actual risk and Drawdown on the trade compared with the initial plan."
        },
        "remediationTopic": "emotional-stop-widening-and-position-sizing",
        "chapterRef": "MCFX-L05-C04"
      },
      {
        "id": "L05-Q06",
        "kind": "mc",
        "prompt": {
          "fa": "در مثال عددی ریسک فصل چهارم با سرمایه اولیه $10,000 و ریسک مجاز استاندارد ۲٪، پیامد ۳ معامله زیان‌ده متوالی در سناریوی «رفتار هیجانی (دو برابر کردن حجم / مارتینگل)» در مقایسه با سناریوی «انضباط فردی (ریسک ثابت ۲٪)» چیست؟",
          "en": "In the Chapter 4 numerical risk example with $10,000 initial capital and 2% standard permitted risk, what is the outcome of 3 consecutive losing trades under \"Emotional Behavior (Doubling Size / Martingale)\" compared with \"Individual Discipline (Fixed 2% Risk)\"?"
        },
        "options": [
          {
            "fa": "افت حساب در رفتار هیجانی کمتر از سناریوی ریسک ثابت ۲٪ می‌شود و نیازی به جبران سود ندارد.",
            "en": "Drawdown in emotional behavior becomes smaller than in the fixed 2% risk scenario and requires no profit recovery."
          },
          {
            "fa": "افت حساب در رفتار هیجانی ($1,344.64 یا ۱۳.۴۵٪) بیش از ۲.۳ برابر معامله‌گر منضبط ($588 یا ۵.۸۸٪) می‌شود و جبران آن به سود خالص بیشتری نیاز دارد.",
            "en": "Drawdown in emotional behavior ($1,344.64 or 13.45%) becomes more than 2.3 times that of the disciplined trader ($588 or 5.88%) and requires a higher net gain to recover."
          },
          {
            "fa": "در هر دو سناریو موجودی پایان دوره دقیقاً برابر $9,412 باقی می‌ماند.",
            "en": "In both scenarios the ending balance remains exactly $9,412."
          },
          {
            "fa": "مارتینگل نرخ پایبندی هفتگی (Compliance Rate) را به ۱۰۰٪ می‌رساند.",
            "en": "Martingale raises the weekly Compliance Rate to 100%."
          }
        ],
        "rationale": {
          "fa": "افزایش حجم پس از زیان برای جبران سریع، اندازه زیان‌های متوالی را بزرگ‌تر کرده و درصد Drawdown و درصد سود لازم برای بازگشت به نقطه سربه‌سر را به شکل چشمگیری بالا می‌برد.",
          "en": "Increasing trade size after a loss to recover quickly magnifies consecutive losses and sharply raises both Drawdown percentage and the net gain percentage needed to return to break-even."
        },
        "remediationTopic": "martingale-drawdown-and-compliance-rate",
        "chapterRef": "MCFX-L05-C04"
      },
      {
        "id": "L05-Q07",
        "kind": "order",
        "prompt": {
          "fa": "مراحل زیر از فرایند سه‌مرحله‌ای معامله‌گری در فصل چهارم را به ترتیب وقوع مرتب کنید.",
          "en": "Arrange the following stages from the three-stage trading process in Chapter 4 in chronological order."
        },
        "options": [
          {
            "fa": "مرحله هنگام اجرا (اقدام طبق برنامه و پایش ساختاری بدون دخالت هیجانی)",
            "en": "At-Execution stage (acting per plan and structural monitoring without emotional interference)"
          },
          {
            "fa": "مرحله پیش از معامله (تحلیل و آماده‌سازی در نقش تحلیل‌گر بی‌طرف)",
            "en": "Pre-Trade stage (analysis and preparation in the role of objective analyst)"
          },
          {
            "fa": "مرحله پس از معامله (ثبت داده‌های اجرا، بررسی پایبندی و ارزیابی کیفیت)",
            "en": "Post-Trade stage (logging execution data, checking adherence, and evaluating quality)"
          }
        ],
        "rationale": {
          "fa": "خلط وظایف ذهنی میان تحلیل پیش از ورود، اقدام دقیق هنگام اجرا و ثبت و ارزیابی پس از بسته شدن موقعیت باعث تصمیم‌های تکانه‌ای می‌شود؛ تفکیک این سه مرحله انضباط عملیاتی را حفظ می‌کند.",
          "en": "Mixing mental tasks across pre-entry analysis, precise execution, and post-closure logging and evaluation leads to impulsive decisions; separating these three stages preserves operational discipline."
        },
        "remediationTopic": "three-stage-trading-process",
        "chapterRef": "MCFX-L05-C04"
      },
      {
        "id": "L05-Q08",
        "kind": "numeric",
        "prompt": {
          "fa": "در تمرین عددی ماهانه فصل پنجم با ۴۰ معامله (۳۰ معامله طبق طرح: ۲۰ برنده با میانگین +2R و ۱۰ بازنده با میانگین -1R؛ ۱۰ معامله خارج از استراتژی: ۳ برنده با میانگین +1.5R و ۷ بازنده با میانگین -1.2R)، امید ریاضی (Expected Value / EV) سیستم اصیل (معاملات طبق طرح) بر حسب R به صورت اعشاری با سه رقم اعشار (با استفاده از نرخ برد 0.667 و نرخ باخت 0.333 مطابق پاسخ تشریحی فصل) چقدر است؟",
          "en": "In the Chapter 5 monthly numeric exercise with 40 trades (30 on-plan trades: 20 wins averaging +2R and 10 losses averaging -1R; 10 off-strategy trades: 3 wins averaging +1.5R and 7 losses averaging -1.2R), what is the Expected Value (EV) of the core system (on-plan trades) in R as a decimal with three decimal places (using win rate 0.667 and loss rate 0.333 per the chapter's worked answer)?"
        },
        "rationale": {
          "fa": "امید ریاضی سیستم اصیل از تفکیک معاملات مطابق طرح از معاملات خارج از طرح و ترکیب نرخ برد، نرخ باخت و میانگین سود و زیان همان معاملات استاندارد به دست می‌آید.",
          "en": "The core system's Expected Value is obtained by separating on-plan trades from off-strategy trades and combining the win rate, loss rate, and average win and loss of those standard trades."
        },
        "remediationTopic": "expected-value-and-sample-size",
        "chapterRef": "MCFX-L05-C05"
      },
      {
        "id": "L05-Q09",
        "kind": "mc",
        "prompt": {
          "fa": "در دسته‌بندی پنج‌گانه هفتگی فصل پنجم، «دسته پنجم» به چه وضعیتی اشاره دارد و چرا درج آن در بازبینی هفتگی اهمیت دارد؟",
          "en": "In the Chapter 5 weekly five-category classification, what does \"Category Five\" refer to, and why is including it in the weekly review important?"
        },
        "options": [
          {
            "fa": "ورود خارج از طرح با سود تصادفی؛ زیرا سود حاصل از بی‌نظمی همیشه برتری آماری ایجاد می‌کند.",
            "en": "Off-plan entry with random profit; because profit from indiscipline always creates statistical edge."
          },
          {
            "fa": "تغییر هم‌زمان چهار متغیر پس از دو معامله؛ زیرا نیاز به حجم نمونه ۳۰ تا ۵۰ معامله وجود ندارد.",
            "en": "Changing four variables simultaneously after two trades; because a sample size of 30 to 50 trades is unnecessary."
          },
          {
            "fa": "عدم معامله به دلیل نبود شرط؛ زیرا انضباط در معامله‌نکردن زمانی که بازار موقعیت مطابق پلن نمی‌دهد یک تصمیم فعال و ارزشمند است.",
            "en": "No trade due to lack of setup; because discipline in not trading when the market offers no setup matching the plan is an active, valuable decision."
          },
          {
            "fa": "حذف معاملات زیان‌ده مطابق طرح از کارنامه هفتگی برای بالا بردن نرخ برد.",
            "en": "Deleting on-plan losing trades from the weekly record to inflate the win rate."
          }
        ],
        "rationale": {
          "fa": "بازبینی دوره‌ای تنها معاملات انجام‌شده را نمی‌سنجد؛ ثبت تصمیم به معامله‌نکردن در نبود شرط، صبر و انضباط در برابر نوسان‌های نامرتبط با پلن را قابل مشاهده می‌کند.",
          "en": "Periodic review does not evaluate only executed trades; recording a decision not to trade when conditions are absent makes patience and discipline against non-plan fluctuations visible."
        },
        "remediationTopic": "five-category-weekly-review",
        "chapterRef": "MCFX-L05-C05"
      },
      {
        "id": "L05-Q10",
        "kind": "mc",
        "prompt": {
          "fa": "در پروژه جمع‌بندی فرایند معامله‌گری (فصل ششم)، یکی از ارکان اصلی ارزیابی و کنترل کیفیت پروژه چیست؟",
          "en": "In the trading process capstone project (Chapter 6), what is one of the core pillars of project evaluation and quality control?"
        },
        "options": [
          {
            "fa": "جداسازی نتیجه تصادفی از انضباط فرایندی و ثبت شفاف نمونه‌ها (حداقل ۲۰ نمونه) همراه با گزارش شواهد مخالف بدون سانسور یا بازنویسی پسینی.",
            "en": "Separating random outcomes from process discipline and transparently logging samples (at least 20 samples) along with a contradicting evidence report without censorship or retroactive rewriting."
          },
          {
            "fa": "حذف تمام نمونه‌های زیان‌ده و ابطال‌شده پیش از تحویل سند پروژه.",
            "en": "Deleting all losing and invalidated samples before submitting the project document."
          },
          {
            "fa": "بازنویسی سناریو و شرط ابطال پس از حرکت قیمت تا همه نمونه‌ها مطابق نظر تحلیل‌گر شوند.",
            "en": "Rewriting the scenario and invalidation condition after price moves so all samples match the analyst's view."
          },
          {
            "fa": "نادیده گرفتن زمینه کلان، بین‌بازاری و بودجه ریسک در ثبت نمونه‌ها.",
            "en": "Ignoring macro context, intermarket context, and Risk Budget when logging samples."
          }
        ],
        "rationale": {
          "fa": "پروژه جمع‌بندی فرایند تمام بخش‌های مرحله پنجم را در یک سند قابل بازبینی کنار هم می‌گذارد تا عملکرد بر اساس انضباط فرایندی، مستندسازی کامل و شواهد مخالف سنجیده شود، نه بر اساس پاداش یا زیان تصادفی.",
          "en": "The process capstone project brings all Module 5 elements together in a reviewable document so performance is judged by process discipline, complete documentation, and contradicting evidence rather than random wins or losses."
        },
        "remediationTopic": "process-capstone-and-contradicting-evidence",
        "chapterRef": "MCFX-L05-C06"
      }
    ]
  },
  "L06": {
    "level": "L06",
    "items": [
      {
        "id": "L06-Q01",
        "kind": "mc",
        "prompt": {
          "fa": "در کنترل کیفیت داده خام پیش از اجرای بک‌تست (فصل اول)، کدام مورد از الزامات استاندارد داده و پاک‌سازی محسوب می‌شود؟",
          "en": "In raw data quality control before running a backtest (Chapter 1), which item is part of standard data and cleaning requirements?"
        },
        "options": [
          {
            "fa": "حذف منطقه زمانی UTC و جایگزینی آن با قیمت‌های فرضی بدون نسخه اصلی داده خام",
            "en": "Removing the UTC time zone and replacing it with hypothetical prices without keeping the original raw data version"
          },
          {
            "fa": "نگهداری نسخه اصلی داده خام (Open, High, Low, Close, Volume) همراه با نماد، منبع قیمت و UTC، و پاک‌سازی ردیف‌های تکراری، کندل‌های ناقص، High < Low و شکاف‌های زمانی غیرعادی",
            "en": "Keeping the original raw data version (Open, High, Low, Close, Volume) with symbol, price source, and UTC, and cleaning duplicate rows, incomplete candles, High < Low, and abnormal time gaps"
          },
          {
            "fa": "استفاده از سقف و کف یک کندل هنوز بسته‌نشده به عنوان رویداد قطعی گذشته",
            "en": "Using the high and low of an unclosed candle as a settled past event"
          },
          {
            "fa": "ادغام دوره Out-of-Sample با دوره آموزش پس از هر بار بهینه‌سازی",
            "en": "Merging the Out-of-Sample period with the training period after each optimization"
          }
        ],
        "rationale": {
          "fa": "اعتبار هر آزمون آماری وابسته به حفظ داده خام اولیه همراه با مشخصات زمانی و مکانی آن، پاک‌سازی ناهنجاری‌های ساختاری سری زمانی و پرهیز از نشت اطلاعات آینده است.",
          "en": "The validity of any statistical test depends on preserving original raw data along with its temporal and source metadata, cleaning structural time-series anomalies, and avoiding future information leakage."
        },
        "remediationTopic": "raw-data-quality-and-look-ahead-bias",
        "chapterRef": "MCFX-L06-C01"
      },
      {
        "id": "L06-Q02",
        "kind": "mc",
        "prompt": {
          "fa": "در آمار توصیفی و طراحی بک‌تست (فصل دوم)، بررسی «میانه (Median)» در کنار «میانگین (Mean)» چه اطلاعاتی را روشن می‌کند؟",
          "en": "In descriptive statistics and backtest design (Chapter 2), what does examining \"Median\" alongside \"Mean\" clarify?"
        },
        "options": [
          {
            "fa": "نشان می‌دهد که آیا سود کل حاصل عملکرد پایدار است یا صرفاً نتیجه چند معامله استثنایی بوده است.",
            "en": "It shows whether total profit stems from consistent performance or merely from a few exceptional trades."
          },
          {
            "fa": "نیاز به درج اسپرد، کمیسیون و لغزش قیمت در محاسبات بک‌تست را از بین می‌برد.",
            "en": "It eliminates the need to include spread, commission, and slippage in backtest calculations."
          },
          {
            "fa": "به معنای حذف ثبت سیگنال‌های فعال‌شده‌ای است که به دلیل محدودیت سرمایه اجرا نشده‌اند.",
            "en": "It means omitting logging triggered signals that were not executed due to capital constraints."
          },
          {
            "fa": "ثابت می‌کند که میانگین سود هر معامله مستقل از تغییر رژیم بازار در آینده ثابت می‌ماند.",
            "en": "It proves that average profit per trade remains fixed regardless of future market regime shifts."
          }
        ],
        "rationale": {
          "fa": "نتایج معاملات بر حسب ضریب ریسک (R) مقایسه می‌شوند و شاخص‌های مرکزی و پراکندگی در کنار مدل واقعی هزینه‌ها و ثبت همه سیگنال‌های فعال‌شده به درک توزیع واقعی بازدهی کمک می‌کنند.",
          "en": "Trade results are compared in R multiples, and central and dispersion measures alongside a realistic cost model and logging all triggered signals help clarify the true return distribution."
        },
        "remediationTopic": "descriptive-stats-and-reproducible-backtest",
        "chapterRef": "MCFX-L06-C02"
      },
      {
        "id": "L06-Q03",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل سوم، «سوگیری بقا (Survivorship Bias)» و «سوگیری انتخاب (Selection Bias)» به ترتیب به چه معنا هستند؟",
          "en": "In Chapter 3, what do \"Survivorship Bias\" and \"Selection Bias\" mean respectively?"
        },
        "options": [
          {
            "fa": "گزینش سلیقه‌ای روزهای واضح و حذف معاملات نامناسب؛ و حذف نمادها یا دوره‌های ناموفق از نمونه آزمون",
            "en": "Cherry-picking clear days and removing unsuitable trades; and removing unsuccessful symbols or periods from the test sample"
          },
          {
            "fa": "حذف نمادها یا دوره‌های ناموفق از نمونه آزمون که باعث نمایش غیرواقعی عملکرد می‌شود؛ و گزینش سلیقه‌ای روزهای واضح و حذف معاملات نامناسب",
            "en": "Removing unsuccessful symbols or periods from the test sample, causing an unrealistically favorable performance display; and cherry-picking clear days and removing unsuitable trades"
          },
          {
            "fa": "بررسی هم‌زمان Max Drawdown و طولانی‌ترین توالی زیان؛ و محاسبه زمان بازیابی",
            "en": "Jointly examining Max Drawdown and longest losing streak; and calculating recovery time"
          },
          {
            "fa": "استفاده از واحد مشترک R؛ و سنجش مستقل بودن نمونه‌ها",
            "en": "Using the common unit R; and measuring sample independence"
          }
        ],
        "rationale": {
          "fa": "سوگیری‌ها در انتخاب نمونه و گزینش داده‌ها می‌توانند کارایی روش را غیرواقعی نشان دهند و حساسیت به تغییر کوچک پارامترها نیز شکنندگی قانون را آشکار می‌کند؛ ارزیابی باید بازده خالص، Max Drawdown، توالی زیان، بازیابی و استقلال نمونه‌ها را هم‌زمان ببیند.",
          "en": "Biases in sample selection and data filtering can make a method's performance look unrealistic, while sensitivity to small parameter changes reveals rule fragility; evaluation must jointly consider net return, Max Drawdown, losing streaks, recovery, and sample independence."
        },
        "remediationTopic": "biases-and-parameter-sensitivity",
        "chapterRef": "MCFX-L06-C03"
      },
      {
        "id": "L06-Q04",
        "kind": "mc",
        "prompt": {
          "fa": "در تمرین تحلیلی فصل چهارم، یک معامله‌گر الگوریتمی استراتژی خود را روی دوره آموزش (In-Sample؛ ۲۰۱۸ تا ۲۰۲۱، ۴۵۰ معامله: نرخ برد ۷۸٪، R/R برابر ۱.۸، Max Drawdown برابر ۸.۵٪، Sharpe Ratio برابر ۲.۶) و دوره آزمون (Out-of-Sample؛ ۲۰۲۲ تا ۲۰۲۳، ۸۵ معامله: نرخ برد ۴۲٪، R/R برابر ۱.۱، Max Drawdown برابر ۳۴.۲٪، Sharpe Ratio برابر ۰.۳) اجرا کرده است. این نتایج چه وضعیتی را نشان می‌دهند؟",
          "en": "In the Chapter 4 analytical exercise, an algorithmic trader runs their strategy on a training period (In-Sample; 2018 to 2021, 450 trades: 78% win rate, R/R 1.8, Max Drawdown 8.5%, Sharpe Ratio 2.6) and a test period (Out-of-Sample; 2022 to 2023, 85 trades: 42% win rate, R/R 1.1, Max Drawdown 34.2%, Sharpe Ratio 0.3). What situation do these results indicate?"
        },
        "options": [
          {
            "fa": "پایداری کامل بدون نیاز به هیچ اصلاحی؛ زیرا Max Drawdown در دوره آزمون به ۸.۵٪ کاهش یافته است.",
            "en": "Complete stability with no need for any adjustment, because Max Drawdown dropped to 8.5% in the test period."
          },
          {
            "fa": "افزایش Sharpe Ratio از ۰.۳ به ۲.۶ هنگام انتقال از داده آموزش به داده آزمون.",
            "en": "An increase in Sharpe Ratio from 0.3 to 2.6 when moving from training data to test data."
          },
          {
            "fa": "بیش‌برازش (Overfitting) شدید؛ به دلیل افت نرخ برد، کاهش R/R، جهش Max Drawdown از ۸.۵٪ به ۳۴.۲٪ و سقوط Sharpe Ratio از ۲.۶ به ۰.۳.",
            "en": "Severe Overfitting, due to a drop in win rate, lower R/R, a jump in Max Drawdown from 8.5% to 34.2%, and a plunge in Sharpe Ratio from 2.6 to 0.3."
          },
          {
            "fa": "عدم وجود هیچ‌گونه تغییر رژیم بازار یا نویز در کل بازه ۲۰۱۸ تا ۲۰۲۳.",
            "en": "Complete absence of any market regime shift or noise across the entire 2018 to 2023 period."
          }
        ],
        "rationale": {
          "fa": "وقتی عملکرد یک مدل با شرط‌ها و پارامترهای متعدد از داده آموزش به داده آزمون به‌شدت افت می‌کند و Max Drawdown یا Sharpe Ratio به شکل چشمگیری بدتر می‌شود، تطبیق با نویز گذشته یا تغییر رژیم بازار رخ داده است و Holdout Data را نباید بارها برای تنظیم مجدد پارامترها دست‌کاری کرد.",
          "en": "When a model's performance with numerous conditions and parameters drops sharply from training to test data and Max Drawdown or Sharpe Ratio deteriorates markedly, fitting to past noise or a market regime shift has occurred, and Holdout Data must not be repeatedly altered to re-tune parameters."
        },
        "remediationTopic": "overfitting-data-snooping-and-splits",
        "chapterRef": "MCFX-L06-C04"
      },
      {
        "id": "L06-Q05",
        "kind": "numeric",
        "prompt": {
          "fa": "در مثال عددی حد خروج سود فصل چهارم با حد زیان ثابت ($1R = $100) روی ۱۰۰ معامله متوالی، در سناریوی «ب» با حد سود تعیین‌شده $200 (2R)، نرخ برد ۴۸٪ (۴۸ برد) و نرخ باخت ۵۲٪ (۵۲ باخت)، عایدی خالص (Net Profit) بر حسب دلار چقدر است؟",
          "en": "In the Chapter 4 numerical profit-exit example with a fixed Stop Loss ($1R = $100) over 100 consecutive trades, in Scenario \"B\" with a $200 (2R) profit target, 48% win rate (48 wins), and 52% loss rate (52 losses), what is the Net Profit in dollars?"
        },
        "rationale": {
          "fa": "در آزمون حساسیت حد خروج با حد زیان ثابت، مقایسه مجموع سود برده‌ها با مجموع زیان باخته‌ها در سناریوهای مختلف نشان می‌دهد که آیا پارامتر در یک پلاوی پایدار قرار دارد یا به دیواره صخره‌ای نزدیک می‌شود.",
          "en": "In a profit-exit sensitivity test with a fixed Stop Loss, comparing total gross wins against total gross losses across scenarios shows whether a parameter sits on a stable plateau or nears a cliff effect."
        },
        "remediationTopic": "profit-target-sensitivity-plateau-cliff",
        "chapterRef": "MCFX-L06-C04"
      },
      {
        "id": "L06-Q06",
        "kind": "numeric",
        "prompt": {
          "fa": "در تمرین عملی فصل پنجم، کارنامه نمونه شامل ۱۲۰ معامله است که سود خالص کل آن $12,400 و بیشترین افت سرمایه (Max DD) آن $3,100 (12%) ثبت شده است. نسبت سود به افت (Return to Drawdown = Net Profit / Max Drawdown) چقدر است؟",
          "en": "In the Chapter 5 practical exercise, the sample record covers 120 trades with total Net Profit of $12,400 and Max Drawdown (Max DD) of $3,100 (12%). What is the Return to Drawdown ratio (Net Profit / Max Drawdown)?"
        },
        "rationale": {
          "fa": "تقسیم سود خالص کل بر بیشترین افت سرمایه توان بازیابی سرمایه نسبت به افت ارزش حساب را می‌سنجد، اما برای ارزیابی کامل باید کیفیت نمونه، استقلال معاملات و سهم چند معامله بزرگ در سود کل نیز بررسی شود.",
          "en": "Dividing total net profit by maximum drawdown measures capital recovery relative to account drop, yet a complete evaluation must also check sample quality, trade independence, and the share of top trades in total profit."
        },
        "remediationTopic": "return-to-drawdown-and-outlier-share",
        "chapterRef": "MCFX-L06-C05"
      },
      {
        "id": "L06-Q07",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل پنجم، اگر با حذف ۵ درصد از بهترین معاملات، سود کل یک استراتژی به صفر یا زیان تبدیل شود، این وضعیت چه محدودیتی را نشان می‌دهد؟",
          "en": "In Chapter 5, if removing 5 percent of the best trades turns a strategy's total profit into zero or a loss, what limitation does this indicate?"
        },
        "options": [
          {
            "fa": "عدم وابستگی به معاملات بزرگ (Outlier Sensitivity)؛ استراتژی فاقد پایداری ساختاری و متکی به چند معامله استثنایی است.",
            "en": "Outlier sensitivity / non-reliance failure; the strategy lacks structural stability and relies on a few exceptional trades."
          },
          {
            "fa": "کامل بودن استقلال آماری حتی در صورت استفاده از مارتینگل.",
            "en": "Complete statistical independence even when using martingale."
          },
          {
            "fa": "صفر شدن هزینه‌های اجرا (اسپرد، کمیسیون و لغزش قیمت) در معاملات پرفرکانس.",
            "en": "Execution costs (spread, commission, and slippage) becoming zero in high-frequency trades."
          },
          {
            "fa": "کافی بودن حجم نمونه زیر ۵۰ معامله برای اطمینان آماری کامل.",
            "en": "A sample size under 50 trades being sufficient for full statistical confidence."
          }
        ],
        "rationale": {
          "fa": "ممیزی حرفه‌ای استراتژی به جای تکیه بر یک عدد منفرد، توزیع سود میان معاملات، تعداد مستقل نمونه‌ها و اثر هزینه‌های اجرا را کنار هم می‌سنجد تا سود واقعی از سود تصادفی یا متمرکز در چند معامله تفکیک شود.",
          "en": "Professional strategy auditing evaluates profit distribution across trades, independent sample count, and execution cost impact together rather than relying on a single figure, separating genuine profit from random or outlier-concentrated profit."
        },
        "remediationTopic": "sample-quality-independence-and-outliers",
        "chapterRef": "MCFX-L06-C05"
      },
      {
        "id": "L06-Q08",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل ششم، در تمرین بررسی سه سطح هزینه اجرا و سه حد خروج نزدیک/متوسط/دور برای استراتژی شکست سطوح حمایتی/مقاومتی روی EUR/USD، چرا حد خروج نزدیک (SL: 10 / TP: 15) با افزایش هزینه از ۱ پپ به ۴.۵ پپ با افت شدیدتری نسبت به حد خروج دور (SL: 40 / TP: 60) روبه‌رو می‌شود؟",
          "en": "In Chapter 6, in the exercise examining three execution cost levels and three near/medium/far exit scenarios for the support/resistance breakout strategy on EUR/USD, why does the near exit (SL: 10 / TP: 15) face a sharper drop as cost rises from 1 pip to 4.5 pips than the far exit (SL: 40 / TP: 60)?"
        },
        "options": [
          {
            "fa": "زیرا در تارگت‌های کوچک نسبت هزینه به فرکانس سود بالاست و اصطکاک بازار بخش عمده‌ای از سود را می‌بلعد، در حالی که تارگت‌های بزرگ‌تر در برابر اسپرد و لغزش قیمت مقاوم‌ترند.",
            "en": "Because on tight targets the cost-to-profit-frequency ratio is high and market friction consumes much of the profit, whereas wider targets are more insulated against spread and slippage."
          },
          {
            "fa": "زیرا در حد خروج دور (SL: 40 / TP: 60) هزینه اجرا در هیچ شرایطی وجود ندارد.",
            "en": "Because on the far exit (SL: 40 / TP: 60) execution costs do not exist under any condition."
          },
          {
            "fa": "زیرا برآورد نقطه‌ای همواره مقدار قطعی آینده است و نیازی به بازه اطمینان یا Bootstrap ندارد.",
            "en": "Because a point estimate is always a definite future value and needs no confidence interval or Bootstrap."
          },
          {
            "fa": "زیرا در حضور وابستگی زمانی (Autocorrelation) همیشه باید از Bootstrap ساده به جای Block Bootstrap استفاده کرد.",
            "en": "Because in the presence of temporal autocorrelation you must always use simple Bootstrap instead of Block Bootstrap."
          }
        ],
        "rationale": {
          "fa": "سنجش استحکام استراتژی فراتر از برآورد نقطه‌ای اولیه است و بازه اطمینان، Bootstrap، فلات پایدار در برابر Parameter Cliff، سطوح مختلف هزینه اجرا و سناریوی بدبینانه ترکیبی را برای ارزیابی دوام در شرایط واقعی به کار می‌گیرد.",
          "en": "Testing strategy robustness goes beyond an initial point estimate and applies confidence intervals, Bootstrap, a robust plateau versus parameter cliff, varying execution cost levels, and a combined worst-case scenario to assess durability in real conditions."
        },
        "remediationTopic": "robustness-ci-bootstrap-and-cost-stress",
        "chapterRef": "MCFX-L06-C06"
      },
      {
        "id": "L06-Q09",
        "kind": "numeric",
        "prompt": {
          "fa": "در تمرین عملی فصل هفتم، مجموعه داده‌ای شامل ۲۴ ماه اطلاعات قیمتی موجود است؛ طول دوره آموزش (In-Sample) برابر ۱۲ ماه، طول دوره آزمون (Out-of-Sample) برابر ۴ ماه و نوع پنجره غلتان (Rolling) است. تعداد کل گام‌های قابل اجرا در این سری زمانی چند گام است؟",
          "en": "In the Chapter 7 practical exercise, a dataset containing 24 months of price data is available; the In-Sample training period is 12 months, the Out-of-Sample testing period is 4 months, and the window type is Rolling. How many total executable steps are in this time series?"
        },
        "rationale": {
          "fa": "در اعتبارسنجی Walk-Forward، پس از تخصیص دوره آموزش نخست، داده‌های باقیمانده بر اساس طول هر پنجره آزمون به گام‌های پیاپی تقسیم می‌شوند و همه پنجره‌های OOS—حتی گام‌های زیان‌ده—باید بدون دستکاری یا حذف در منحنی نهایی ثبت شوند.",
          "en": "In Walk-Forward validation, after allocating the initial training period, remaining data are divided into sequential steps based on each test window's length, and all OOS windows—including losing steps—must be logged in the final curve without tampering or deletion."
        },
        "remediationTopic": "walk-forward-windows-and-integrity",
        "chapterRef": "MCFX-L06-C07"
      },
      {
        "id": "L06-Q10",
        "kind": "order",
        "prompt": {
          "fa": "مراحل زیر از چارچوب سنجش استاندارد عبور در فصل هشتم را به ترتیب توالی نشان‌داده‌شده در نمودار فصل مرتب کنید.",
          "en": "Arrange the following stages from the passing-standard evaluation framework in Chapter 8 in the sequence shown in the chapter's diagram."
        },
        "options": [
          {
            "fa": "[تکرارپذیری توسط ناظر]",
            "en": "[Reproducibility by Observer]"
          },
          {
            "fa": "[محتوای آزمون]",
            "en": "[Test Content]"
          },
          {
            "fa": "[پذیرش پروژه]",
            "en": "[Project Acceptance]"
          }
        ],
        "rationale": {
          "fa": "در پروژه آزمون قابل بازتولید، ارزیابی بر پایه شفافیت و تکرارپذیری علمی، اجرای Strict Single-Run بدون دستکاری پس از مشاهده نتایج برون‌نمونه، و گزارش صادقانه خطاها، معاملات ناقص و هزینه‌های واقعی است.",
          "en": "In the reproducible test project, evaluation rests on scientific transparency and reproducibility, Strict Single-Run execution without post-result tampering on Out-of-Sample data, and honest reporting of errors, incomplete trades, and real costs."
        },
        "remediationTopic": "reproducible-project-and-single-run-oos",
        "chapterRef": "MCFX-L06-C08"
      }
    ]
  },
  "L07": {
    "level": "L07",
    "items": [
      {
        "id": "L07-Q01",
        "kind": "numeric",
        "prompt": {
          "fa": "طبق مثال امید ریاضی در فصل اول، اگر نرخ برد ۴۰ درصد (0.40) با میانگین سود 2R و نرخ باخت ۶۰ درصد (0.60) با میانگین زیان 1R باشد، امید ریاضی (Expectancy) بر حسب R به صورت اعشاری با یک رقم اعشار (با علامت مثبت، یعنی 0.2) چقدر است؟",
          "en": "According to the expectancy example in Chapter 1, if the win rate is 40 percent (0.40) with an average win of 2R and the loss rate is 60 percent (0.60) with an average loss of 1R, what is the Expectancy in R as a decimal with one decimal place (positive magnitude, i.e., 0.2)?"
        },
        "rationale": {
          "fa": "امید ریاضی میانگین بازده مورد انتظار در بلندمدت به ازای هر واحد ریسک را نشان می‌دهد و معامله بعدی را قطعی نمی‌کند؛ در بازارهای مالی به دلیل دنباله‌های سنگین (Fat Tails) و چولگی، بررسی ریسک دنباله‌ای و صدک دهم در کنار میانگین ضروری است.",
          "en": "Expectancy indicates average expected return per risk unit over the long run and does not make the next trade certain; in financial markets, due to Fat Tails and skewness, examining tail risk and the tenth percentile alongside the mean is essential."
        },
        "remediationTopic": "expectancy-and-fat-tails",
        "chapterRef": "MCFX-L07-C01"
      },
      {
        "id": "L07-Q02",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل اول، چرا تکیه صرف بر میانگین بازده بدون بررسی صدک دهم و دنباله‌های سنگین (Fat Tails) در بازارهای مالی خطرناک است؟",
          "en": "In Chapter 1, why is relying solely on the mean return without checking the tenth percentile and Fat Tails dangerous in financial markets?"
        },
        "options": [
          {
            "fa": "زیرا زیان‌های شدید (دنباله‌های سنگین) بیش از پیش‌بینی مدل‌های استاندارد رخ می‌دهند و توزیع بازده معمولاً نرمال نیست.",
            "en": "Because severe losses (Fat Tails) occur more often than standard models predict and return distributions are typically non-normal."
          },
          {
            "fa": "زیرا امید ریاضی معامله بعدی را همیشه قطعی و بدون نوسان می‌کند.",
            "en": "Because expectancy always makes the next trade certain and free of fluctuation."
          },
          {
            "fa": "زیرا در بازارهای مالی هیچ‌گاه زیان شدید فراتر از مدل نرمال رخ نمی‌دهد.",
            "en": "Because in financial markets severe losses beyond a normal model never occur."
          },
          {
            "fa": "زیرا صدک دهم همیشه برابر با میانگین کل معاملات است.",
            "en": "Because the tenth percentile is always equal to the mean of all trades."
          }
        ],
        "rationale": {
          "fa": "مدل کمی ابزار تصمیم‌گیری تحت عدم قطعیت است و توزیع بازده در بازارها معمولاً از توزیع نرمال پیروی نمی‌کند؛ بنابراین شناخت چولگی و ریسک دنباله‌ای به درک واقعی زیان‌های شدید کمک می‌کند.",
          "en": "A quantitative model is a decision-making tool under uncertainty and market return distributions typically do not follow a normal distribution; recognizing skewness and tail risk helps clarify severe losses."
        },
        "remediationTopic": "heavy-tails-and-skewness",
        "chapterRef": "MCFX-L07-C01"
      },
      {
        "id": "L07-Q03",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل دوم، داشتن سه معامله هم‌زمان—مانند خرید طلا، فروش دلار و خرید شاخص سهام—چرا به معنای داشتن سه ریسک مستقل نیست؟",
          "en": "In Chapter 2, why does holding three simultaneous trades—such as buying gold, selling the dollar, and buying an equity index—not mean having three independent risks?"
        },
        "options": [
          {
            "fa": "زیرا همبستگی پویا در پرتفوی باعث می‌شود معاملات هم‌زمان هرگز تحت تأثیر یک عامل مشترک قرار نگیرند.",
            "en": "Because dynamic correlation in a portfolio ensures simultaneous trades are never affected by a common factor."
          },
          {
            "fa": "زیرا هر سه ممکن است به یک عامل کلان مشترک (مانند افت بازده اوراق خزانه) وابسته باشند و هم‌زمان زیان ببینند.",
            "en": "Because all three may depend on a common macro factor (such as falling Treasury yields) and suffer losses simultaneously."
          },
          {
            "fa": "زیرا افزایش حجم پس از زیان‌های پیاپی ریسک حساب را متقارن و بی‌خطر می‌کند.",
            "en": "Because increasing size after consecutive losses makes account risk symmetrical and risk-free."
          },
          {
            "fa": "زیرا مدیریت ریسک حرفه‌ای تنها حجم یک معامله منفرد را می‌سنجد نه کل پرتفوی را.",
            "en": "Because professional risk management measures only a single isolated trade's size, not the whole portfolio."
          }
        ],
        "rationale": {
          "fa": "مدیریت ریسک در سطح حرفه‌ای کل مواجهه پرتفوی و وابستگی مشترک دارایی‌ها به عوامل کلان را در نظر می‌گیرد و از افزایش حجم پس از زیان‌های پیاپی بدون پشتوانه آماری و آزمون خارج از نمونه پرهیز می‌کند.",
          "en": "Professional-level risk management considers overall portfolio exposure and shared asset dependence on macro factors, avoiding size increases after consecutive losses without statistical backing and out-of-sample testing."
        },
        "remediationTopic": "portfolio-correlation-and-fixed-risk",
        "chapterRef": "MCFX-L07-C02"
      },
      {
        "id": "L07-Q04",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل سوم، در شبیه‌سازی Monte Carlo (مانند بازچینش تصادفی یا Bootstrap)، بازسازی توالی معاملات تاریخی صدها یا هزاران بار با ترتیب‌های مختلف برای چه هدفی انجام می‌شود؟",
          "en": "In Chapter 3, in Monte Carlo simulation (such as random reshuffling or Bootstrap), for what purpose are historical trade sequences reconstructed hundreds or thousands of times in different orders?"
        },
        "options": [
          {
            "fa": "برای اصلاح خودکار کیفیت داده خام زمانی که نمونه اولیه کوچک، همبسته یا دچار سوگیری انتخاب است.",
            "en": "To automatically fix raw input data quality when the initial sample is small, correlated, or affected by selection bias."
          },
          {
            "fa": "برای اثبات اینکه همه مسیرهای احتمالی افت سرمایه یکسان خواهند بود.",
            "en": "To prove that all possible drawdown paths will be identical."
          },
          {
            "fa": "برای برآورد توزیع احتمالی بیشترین افت سرمایه (Max Drawdown) و طولانی‌ترین توالی زیان، زیرا دو استراتژی با امید ریاضی و سود نهایی یکسان می‌توانند مسیرهای سرمایه متفاوتی داشته باشند.",
            "en": "To estimate the probability distribution of Maximum Drawdown (Max Drawdown) and longest losing streak, because two strategies with identical expectancy and final profit can experience different equity paths."
          },
          {
            "fa": "برای جایگزین کردن کامل بررسی توزیع افت سرمایه با یک عدد سود نهایی منفرد.",
            "en": "To completely replace examining the drawdown distribution with a single final profit number."
          }
        ],
        "rationale": {
          "fa": "شبیه‌سازی Monte Carlo به درک توزیع مسیر سرمایه و توالی افت‌ها کمک می‌کند، اما کیفیت داده ورودی را اصلاح نمی‌کند و در صورت کوچک بودن، هم‌بستگی یا سوگیری انتخاب در نمونه اولیه، ممکن است ریسک واقعی را کمتر از واقع نشان دهد.",
          "en": "Monte Carlo simulation helps understand equity-path distribution and drawdown sequences, but it does not fix input data quality and may understate true risk if the initial sample is small, correlated, or subject to selection bias."
        },
        "remediationTopic": "monte-carlo-path-and-data-limits",
        "chapterRef": "MCFX-L07-C03"
      },
      {
        "id": "L07-Q05",
        "kind": "order",
        "prompt": {
          "fa": "موارد زیر را که طبق فصل چهارم خروجی یک شبیه‌سازی منظم مسیر سرمایه نباید به سود نهایی محدود به آن‌ها بماند و باید گزارش شوند، مرتب کنید.",
          "en": "Arrange the following items from Chapter 4 that a structured simulation output must report rather than stopping at final profit."
        },
        "options": [
          {
            "fa": "بیشترین افت سرمایه (Max Drawdown)",
            "en": "Maximum drawdown (Max Drawdown)"
          },
          {
            "fa": "سود نهایی",
            "en": "Final profit"
          },
          {
            "fa": "طولانی‌ترین توالی زیان",
            "en": "Longest losing streak"
          },
          {
            "fa": "احتمال رسیدن به آستانه زیان یا توقف",
            "en": "Probability of reaching a loss or stop threshold"
          }
        ],
        "rationale": {
          "fa": "بازچینش نتایج تاریخی نشان می‌دهد تغییر ترتیب معاملات چگونه مسیر سرمایه را تغییر می‌دهد؛ اما خروجی شبیه‌سازی ریسک مسیر و عدم‌قطعیت توالی را نشان می‌دهد و تضمین محدوده عملکرد در آینده نیست.",
          "en": "Reshuffling historical results shows how changing trade order alters the equity path, yet simulation output reflects path risk and sequence uncertainty rather than guaranteeing future performance bounds."
        },
        "remediationTopic": "equity-path-simulation-outputs",
        "chapterRef": "MCFX-L07-C04"
      },
      {
        "id": "L07-Q06",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل چهارم، اگر نمونه اولیه پیش از شبیه‌سازی مسیر سرمایه به دلیل وابستگی معاملات به یک خبر یا حرکت مشترک هم‌بسته باشد، این وضعیت چه محدودیتی ایجاد می‌کند؟",
          "en": "In Chapter 4, if the initial sample before equity-path simulation is correlated due to trades depending on a single news release or common move, what limitation does this create?"
        },
        "options": [
          {
            "fa": "هم‌بستگی به یک خبر مشترک تضمین می‌کند که در آینده هیچ افت سرمایه یا زیان پیاپی رخ ندهد.",
            "en": "Correlation to a single news release guarantees no drawdown or consecutive losses will occur in the future."
          },
          {
            "fa": "نمونه هم‌بسته نیاز به بررسی حجم نمونه و سوگیری انتخاب را در شبیه‌سازی از بین می‌برد.",
            "en": "A correlated sample removes the need to check sample size and selection bias in simulation."
          },
          {
            "fa": "بازچینش نتایج در این حالت سود نهایی را به صورت قطعی تضمین می‌کند.",
            "en": "Reshuffling results in this case definitely guarantees final profit."
          },
          {
            "fa": "شبیه‌سازی کیفیت داده خام را اصلاح نمی‌کند و خروجی می‌تواند تصویری محدود یا خوش‌بینانه از ریسک واقعی ارائه دهد.",
            "en": "Simulation does not fix raw data quality, and output can present a narrow or overly optimistic picture of true risk."
          }
        ],
        "rationale": {
          "fa": "شبیه‌سازی ابزار شناخت عدم‌قطعیت توالی و ریسک مسیر است، اما ضعف‌های نمونه اولیه مانند حجم کوچک، هم‌بستگی یا انتخاب سلیقه‌ای را جبران نمی‌کند.",
          "en": "Simulation is a tool for understanding sequence uncertainty and path risk, but it does not overcome initial sample flaws such as small size, correlation, or arbitrary selection."
        },
        "remediationTopic": "simulation-data-quality-dependence",
        "chapterRef": "MCFX-L07-C04"
      },
      {
        "id": "L07-Q07",
        "kind": "numeric",
        "prompt": {
          "fa": "در تمرین ماتریس حساسیت حد خروج (Exit Threshold: 1.0%، 2.0%، 3.0%) و فیلتر زمانی (2، 5، 10 کندل) در فصل پنجم، بهترین بازدهی کل ثبت‌شده در ماتریس (در ترکیب حد خروج 2.0% و فیلتر زمانی 5 کندل) چند درصد است؟",
          "en": "In the Chapter 5 sensitivity matrix exercise for Exit Threshold (1.0%, 2.0%, 3.0%) and Time Filter (2, 5, 10 candles), what is the best total return recorded in the matrix (at the combination of 2.0% exit threshold and 5-candle time filter), in percent?"
        },
        "rationale": {
          "fa": "در تحلیل حساسیت پارامترها، به جای تکیه صرف بر بالاترین عدد منفرد و افتادن در دام خوش‌بینی کاذب (Random Best-Point Trap)، باید همسایگی اطراف نقطه بهینه و وجود فلات پایداری (Plateau of Stability) در برابر قله تیز بررسی شود.",
          "en": "In parameter sensitivity analysis, rather than relying solely on the single highest number and falling into the Random Best-Point Trap, you should examine the neighborhood around the optimal point and check for a Plateau of Stability versus a sharp peak."
        },
        "remediationTopic": "sensitivity-matrix-and-stability-plateau",
        "chapterRef": "MCFX-L07-C05"
      },
      {
        "id": "L07-Q08",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل پنجم، ثبت دقیق «نسخه قانون (Rule Versioning)» و «تعداد کل آزمون‌های اجراشده (Total Run Count)» چه نقشی در جلوگیری از اعتبار کاذب ایفا می‌کند؟",
          "en": "In Chapter 5, what role do recording exact \"Rule Versioning\" and \"Total Run Count\" play in preventing false validity?"
        },
        "options": [
          {
            "fa": "از تغییر شناور قوانین در طول آزمون جلوگیری می‌کند، همه فضاهای پارامتری را ثبت می‌کند و امکان تعدیل آماری برای خطای کشف کاذب (Type I Error) را فراهم می‌سازد.",
            "en": "They prevent floating rule changes during testing, record all parameter spaces examined, and enable statistical adjustment for false-positive error (Type I Error)."
          },
          {
            "fa": "باعث می‌شود هرچه تعداد آزمون‌های تصادفی بیشتر شود، احتمال خطای کشف کاذب (Type I Error) به صفر برسد.",
            "en": "They make the probability of false-positive error (Type I Error) drop to zero as more random tests are run."
          },
          {
            "fa": "نیاز به بررسی همسایگی پارامترها و تفاوت قله تیز با فلات پایداری را از بین می‌برد.",
            "en": "They eliminate the need to check parameter neighborhoods and the difference between a sharp peak and a stability plateau."
          },
          {
            "fa": "اجازه می‌دهد فقط نتایج موفق ثبت شوند و آزمون‌های ضعیف کاملاً فراموش گردند.",
            "en": "They allow recording only successful results while forgetting weak runs completely."
          }
        ],
        "rationale": {
          "fa": "افزایش تعداد آزمون‌ها احتمال کشف کاذب را بالا می‌برد؛ مستندسازی نسخه قانون و تعداد کل آزمون‌ها و به‌کارگیری تعدیل‌هایی مانند آزمون هولم-بونفرونی یا نسبت شارپ تعدیل‌شده برای داده‌کاوی از ارزیابی‌های گمراه‌کننده جلوگیری می‌کند.",
          "en": "Running more tests increases false-discovery risk; documenting rule version and total run count and applying adjustments such as the Holm–Bonferroni test or data-mining-adjusted Sharpe ratio prevents misleading evaluations."
        },
        "remediationTopic": "rule-versioning-and-multiple-testing",
        "chapterRef": "MCFX-L07-C05"
      },
      {
        "id": "L07-Q09",
        "kind": "numeric",
        "prompt": {
          "fa": "در جدول کنترل دستی ۵ معامله نمونه در فصل ششم، سود و زیان معاملات به ترتیب +$250، -$100، +$150، -$100 و +$200 دلار ثبت شده است. امید ریاضی (E) محاسبه‌شده به ازای هر معامله چند دلار است؟",
          "en": "In the Chapter 6 manual verification table of 5 sample trades, trade profits and losses are recorded as +$250, -$100, +$150, -$100, and +$200. What is the calculated Expectancy (E) per trade in dollars?"
        },
        "rationale": {
          "fa": "کنترل دستی فرمول‌ها روی یک داده آزمایشی کوچک پیش از اعتماد به محاسبات خودکار یا کد، صحت منطق مدل را راستی‌آزمایی می‌کند؛ در پروژه هشت‌بخشی، گزارش عدم‌قطعیت (بازه اطمینان) و شواهد مخالف نیز در کنار بازتولیدپذیری ارزیابی می‌شوند.",
          "en": "Manually auditing formulas on a small test sample before trusting automated calculations or code verifies model logic; in the eight-part project, uncertainty reporting (confidence intervals) and disconfirming evidence are evaluated alongside reproducibility."
        },
        "remediationTopic": "manual-audit-and-eight-part-quant-model",
        "chapterRef": "MCFX-L07-C06"
      },
      {
        "id": "L07-Q10",
        "kind": "mc",
        "prompt": {
          "fa": "در بخش هشتم ساختار هشت‌بخشی پروژه فصل ششم، هدف از «گزارش شواهد مخالف (Falsification & Disconfirming Evidence)» چیست؟",
          "en": "In Part Eight of the eight-part model structure in Chapter 6, what is the purpose of the \"Falsification & Disconfirming Evidence\" report?"
        },
        "options": [
          {
            "fa": "حذف فرض‌ها و محدودیت‌های مدل تا خروجی به صورت یک عدد قطعی بدون بازه اطمینان ارائه شود.",
            "en": "Removing model assumptions and limitations so output is presented as a single absolute number without a confidence interval."
          },
          {
            "fa": "ثبت شرایطی که باعث از کار افتادن یا ناکارآمدی مدل می‌شوند تا از سوگیری تایید (Confirmation Bias) جلوگیری شود و استرس‌تست‌ها مستند گردند.",
            "en": "Recording conditions that cause the model to break down or become ineffective, preventing Confirmation Bias and documenting stress tests conducted on the model."
          },
          {
            "fa": "وابسته کردن محاسبات کدها به متغیرهای پنهان برای جلوگیری از بازتولیدپذیری توسط تحلیل‌گر دیگر.",
            "en": "Making code calculations depend on hidden variables to prevent reproducibility by another analyst."
          },
          {
            "fa": "نادیده گرفتن ماتریس همبستگی و کوواریانس در سبد چنددارایی هم‌زمان.",
            "en": "Ignoring correlation and covariance matrices in a multi-asset simultaneous portfolio."
          }
        ],
        "rationale": {
          "fa": "یک مدل کمی استاندارد باید شفاف، دارای ورودی‌های مشخص، فرض‌های صریح و محدودیت‌های روشن باشد و نتایجش همراه با بازتولیدپذیری و گزارش عدم‌قطعیت ارزیابی شود تا از شهود صرف یا سوگیری تایید فاصله بگیرد.",
          "en": "A standard quantitative model should be transparent with clear inputs, explicit assumptions, and stated limitations, and its results should be evaluated with reproducibility and uncertainty reporting to move beyond pure intuition or confirmation bias."
        },
        "remediationTopic": "falsification-and-uncertainty-reporting",
        "chapterRef": "MCFX-L07-C06"
      }
    ]
  },
  "L08": {
    "level": "L08",
    "items": [
      {
        "id": "L08-Q01",
        "kind": "mc",
        "prompt": {
          "fa": "در آماده‌سازی داده و مهندسی ویژگی برای هوش مصنوعی (فصل اول)، تنظیمات پاک‌سازی و مقیاس‌بندی (Scaling / Normalization) و تقسیم داده‌های سری زمانی باید چگونه انجام شوند؟",
          "en": "In data preparation and feature engineering for AI (Chapter 1), how must cleaning and scaling (Scaling / Normalization) settings and time-series data splits be performed?"
        },
        "options": [
          {
            "fa": "تنظیمات Scaling / Normalization صرفاً روی داده آموزش (Train) محاسبه و سپس روی داده آزمون اعمال شوند، و تقسیم داده منحصراً بر پایه ترتیب زمانی (نه Random Split) انجام شود.",
            "en": "Scaling / Normalization settings must be computed strictly on training data (Train) and then applied to test data, and data splitting must be performed exclusively based on chronological order (not Random Split)."
          },
          {
            "fa": "تنظیمات Scaling / Normalization روی کل داده شامل آینده محاسبه شود و از Random Split برای در هم ریختن ترتیب زمانی استفاده گردد.",
            "en": "Scaling / Normalization settings must be computed across all data including the future, and Random Split must be used to scramble chronological order."
          },
          {
            "fa": "ویژگی‌ها بر اساس متغیرهای وابسته به آینده ساخته شوند تا دقت آموزش افزایش یابد.",
            "en": "Features must be built from future-dependent variables to increase training accuracy."
          },
          {
            "fa": "داده آزمون پیش از محاسبه مقیاس‌بندی با داده آموزش ترکیب شود.",
            "en": "Test data must be merged with training data prior to computing scaling."
          }
        ],
        "rationale": {
          "fa": "کیفیت خروجی مدل‌های یادگیری ماشین و هوش مصنوعی به کیفیت داده و ویژگی‌های ورودی وابسته است و ورود اطلاعات آینده به آموزش یا تقسیم تصادفی سری زمانی نشت داده ایجاد می‌کند.",
          "en": "The output quality of machine learning and AI models depends on the quality of input data and features, and bringing future information into training or splitting time series randomly creates data leakage."
        },
        "remediationTopic": "ai-data-scaling-and-temporal-split",
        "chapterRef": "MCFX-L08-C01"
      },
      {
        "id": "L08-Q02",
        "kind": "mc",
        "prompt": {
          "fa": "در مهندسی پرامپت ساختاریافته (فصل دوم)، یک درخواست حرفه‌ای از مدل زبانی باید شامل کدام اجزا باشد و از مدل بخواهد هر گزاره را به کدام چهار دسته تفکیک کند؟",
          "en": "In structured prompt engineering (Chapter 2), what components must a professional request to a language model include, and into which four categories must it ask the model to separate each statement?"
        },
        "options": [
          {
            "fa": "تنها یک موضوع کلی بدون محدودیت یا قالب خروجی، با تفکیک به سود، زیان، حجم و اسپرد.",
            "en": "Only a general topic without constraints or output format, separated into profit, loss, volume, and spread."
          },
          {
            "fa": "نقش، هدف، داده ورودی، محدودیت‌ها، قالب خروجی و شرط ابطال؛ و تفکیک هر گزاره به چهار دسته داده، محاسبه، تفسیر یا فرضیه.",
            "en": "Role, objective, input data, constraints, output format, and invalidation condition; and separating each statement into four categories: data, calculation, interpretation, or hypothesis."
          },
          {
            "fa": "جایگزینی کامل مدیریت ریسک با پیش‌بینی مدل زبانی بدون شرط ابطال.",
            "en": "Completely replacing risk management with language model prediction without an invalidation condition."
          },
          {
            "fa": "فقط هدف و قالب خروجی بدون ذکر داده ورودی و محدودیت‌ها.",
            "en": "Only objective and output format without stating input data and constraints."
          }
        ],
        "rationale": {
          "fa": "مدل‌های زبانی و الگوریتم‌های یادگیری ماشین دستیار پژوهش و تحلیل ساختاریافته هستند نه جایگزین مدیریت ریسک، و تفکیک گزاره‌ها به داده، محاسبه، تفسیر یا فرضیه به وضوح تحلیلی کمک می‌کند.",
          "en": "Language models and machine learning algorithms are assistants for structured research and analysis rather than replacements for risk management, and separating statements into data, calculation, interpretation, or hypothesis supports analytical clarity."
        },
        "remediationTopic": "structured-prompting-and-ml-role",
        "chapterRef": "MCFX-L08-C02"
      },
      {
        "id": "L08-Q03",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل سوم، در اعتبارسنجی Walk-Forward و تدوین Cross-Asset Capstone، درباره پنجره‌های آزمون و گزارش پژوهش مستقل چه اصلی بیان شده است؟",
          "en": "In Chapter 3, in Walk-Forward validation and compiling the Cross-Asset Capstone, what principle is stated regarding test windows and the independent research report?"
        },
        "options": [
          {
            "fa": "دوره‌های ناموفق باید از پنجره‌ها حذف شوند تا ظاهر نمودار جذاب‌تر به نظر برسد.",
            "en": "Unsuccessful periods must be deleted from windows so the chart looks more attractive."
          },
          {
            "fa": "مدل باید هم‌زمان روی همان پنجره آزمون آموزش ببیند تا خطا صفر شود.",
            "en": "The model must be trained on the same test window simultaneously so error becomes zero."
          },
          {
            "fa": "تمامی پنجره‌ها بدون حذف دوره‌های ناموفق ثبت می‌شوند و تکرارپذیری پژوهش از ظاهر نمودار مهم‌تر است.",
            "en": "All windows are recorded without deleting unsuccessful periods, and research reproducibility is more important than chart appearance."
          },
          {
            "fa": "گزارش Cross-Asset Capstone نیازی به بودجه ریسک، آزمون خارج از نمونه و شواهد مخالف ندارد.",
            "en": "The Cross-Asset Capstone report does not need a risk budget, out-of-sample testing, or contradicting evidence."
          }
        ],
        "rationale": {
          "fa": "پژوهش مستقل و قابل بازسازی تحلیل کلان، روابط بین‌بازاری، انضباط ریسک و اعتبارسنجی علمی را به هم پیوند می‌دهد و حفظ همه پنجره‌ها همراه با گزارش نتایج مخالف و محدودیت‌ها اعتبار علمی را حفظ می‌کند.",
          "en": "Independent, reproducible research links macro analysis, intermarket relationships, risk discipline, and scientific validation, and retaining all windows alongside contradicting results and limitations preserves scientific validity."
        },
        "remediationTopic": "walk-forward-and-cross-asset-capstone",
        "chapterRef": "MCFX-L08-C03"
      },
      {
        "id": "L08-Q04",
        "kind": "mc",
        "prompt": {
          "fa": "در مبانی یادگیری ماشین برای معامله‌گر (فصل چهارم)، تفاوت اصلی مسئله رگرسیون (Regression) و طبقه‌بندی (Classification) چیست؟",
          "en": "In machine learning fundamentals for the trader (Chapter 4), what is the core difference between a Regression problem and a Classification problem?"
        },
        "options": [
          {
            "fa": "رگرسیون فقط برچسب گسسته تولید می‌کند و طبقه‌بندی تنها مقدار پیوسته بازده را می‌سنجد.",
            "en": "Regression produces only discrete labels, whereas classification measures only continuous return values."
          },
          {
            "fa": "در رگرسیون نیازی به تقسیم زمانی سری زمانی نیست اما در طبقه‌بندی Random Split همیشه مجاز است.",
            "en": "Regression requires no temporal splitting of time series, whereas Random Split is always permitted in classification."
          },
          {
            "fa": "دقت آماری بالا به تنهایی سودآوری قطعی ایجاد می‌کند و نیازی به بررسی هزینه اجرا و افت سرمایه نیست.",
            "en": "High statistical accuracy alone creates guaranteed profitability with no need to check execution costs or drawdown."
          },
          {
            "fa": "رگرسیون پیش‌بینی یک مقدار پیوسته و عددی (مانند برآورد بازده آینده در یک افق مشخص) است و طبقه‌بندی پیش‌بینی یک برچسب یا کلاس مشخص (مانند جهت حرکت یا وضعیت رژیم بازار).",
            "en": "Regression is predicting a continuous, numerical value (such as estimating future return over a defined horizon), whereas classification is predicting a discrete label or class (such as direction of movement or market regime state)."
          }
        ],
        "rationale": {
          "fa": "تخمین آماری الگو از اجرای تصمیم معاملاتی منضبط جداست و معیارهای آماری مانند Accuracy، Precision، Recall و خطای میانگین باید همراه با هزینه‌های اجرا، اندازه موقعیت، آستانه تصمیم و افت سرمایه بررسی شوند.",
          "en": "Statistical pattern estimation is separate from disciplined trading decision execution, and statistical metrics such as Accuracy, Precision, Recall, and mean error must be examined alongside execution costs, position size, decision threshold, and drawdown."
        },
        "remediationTopic": "regression-vs-classification-and-execution",
        "chapterRef": "MCFX-L08-C04"
      },
      {
        "id": "L08-Q05",
        "kind": "order",
        "prompt": {
          "fa": "مراحل زیر را که در فصل چهارم به‌عنوان دو مرحله جدا و گام تصمیم معاملاتی مطرح شده‌اند، به ترتیب منطقی مرتب کنید.",
          "en": "Arrange the following steps presented in Chapter 4 as two separate stages plus the trading decision step in logical order."
        },
        "options": [
          {
            "fa": "عبور پیش‌بینی از فیلتر هزینه اجرا، اندازه موقعیت، آستانه تصمیم، ریسک و افت سرمایه در گام تصمیم معاملاتی",
            "en": "Passing the prediction through the filter of execution cost, position size, decision threshold, risk, and drawdown at the trading decision step"
          },
          {
            "fa": "تخمین آماری رابطه یا الگو از نمونه‌های تاریخی در بازه آموزش (با تقسیم مبتنی بر ترتیب زمانی)",
            "en": "Statistical estimation of a relationship or pattern from historical samples in the training period (using chronological splitting)"
          },
          {
            "fa": "ارزیابی آماری روی داده جدید در کنار نتیجه اقتصادی",
            "en": "Statistical evaluation on new data alongside economic outcome"
          }
        ],
        "rationale": {
          "fa": "مدل آماری رابطه‌ای را از گذشته تخمین می‌زند، اما نتیجه اقتصادی واقعی پس از آزمون روی داده جدید و عبور از فیلتر هزینه، ریسک و محدودیت‌های بازار در تصمیم معاملاتی شکل می‌گیرد.",
          "en": "The statistical model estimates a relationship from the past, whereas the real economic outcome takes shape after testing on new data and passing through cost, risk, and market constraints in the trading decision."
        },
        "remediationTopic": "statistical-model-vs-trading-decision",
        "chapterRef": "MCFX-L08-C04"
      },
      {
        "id": "L08-Q06",
        "kind": "mc",
        "prompt": {
          "fa": "در اعتبارسنجی مدل و پژوهش مستقل (فصل پنجم)، چرا نتیجه دوره آموزش برای سنجش توان تعمیم کافی نیست و تحلیل حساسیت چه چیزی را بررسی می‌کند؟",
          "en": "In model validation and independent research (Chapter 5), why are training-period results insufficient to measure generalization ability, and what does sensitivity analysis examine?"
        },
        "options": [
          {
            "fa": "زیرا اعتبارسنجی واقعی باید در بازه زمانی و داده جدید انجام شود؛ و تحلیل حساسیت اثر تغییر هزینه‌ها، جابه‌جایی آستانه‌ها و تغییر دوره‌ها را بررسی می‌کند تا شکنندگی مدل در برابر تغییرات کوچک مشخص شود.",
            "en": "Because true validation must take place on a new time period and data; and sensitivity analysis examines the effect of changing costs, shifting thresholds, and altering periods to see if the model collapses under small changes."
          },
          {
            "fa": "زیرا هرچه مدل روی داده آموزش دقیق‌تر باشد، در همه دوره‌های آینده بدون نیاز به داده جدید معتبر است.",
            "en": "Because the more accurate a model is on training data, the more valid it is across all future periods without needing new data."
          },
          {
            "fa": "زیرا در Walk-Forward باید پنجره‌های ناموفق حذف شوند تا مدل شکننده به نظر نرسد.",
            "en": "Because in Walk-Forward unsuccessful windows must be deleted so the model does not look fragile."
          },
          {
            "fa": "زیرا جذابیت ظاهری نمودار در پژوهش علمی مهم‌تر از تکرارپذیری توسط دیگری است.",
            "en": "Because chart visual appeal in scientific research is more important than replication by another person."
          }
        ],
        "rationale": {
          "fa": "مدل قابل اعتماد مدلی است که محدودیت‌های آن صریح باشد و گزارش آن شامل روش کار، داده، ویژگی‌ها، نسخه کد، معیارهای ارزیابی، نتایج مخالف و محدودیت‌ها باشد تا آزمون‌هایش توسط فردی دیگر نیز قابل تکرار باشد.",
          "en": "A reliable model is one whose limitations are explicit and whose report states methodology, data, features, code version, evaluation metrics, contradicting results, and limitations so its tests can be replicated by another person."
        },
        "remediationTopic": "model-validation-sensitivity-and-replication",
        "chapterRef": "MCFX-L08-C05"
      },
      {
        "id": "L08-Q07",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل پنجم، گزارش یک پژوهش مستقل معتبر باید شامل چه مواردی باشد تا تکرارپذیری و شفافیت علمی آن حفظ شود؟",
          "en": "In Chapter 5, what must a credible independent research report include so its reproducibility and scientific transparency are preserved?"
        },
        "options": [
          {
            "fa": "فقط تصویر نمودار سودآوری بدون ذکر کد یا محدودیت‌ها",
            "en": "Only a profitability chart image without mentioning code or limitations"
          },
          {
            "fa": "روش کار، داده، ویژگی‌ها، نسخه کد، معیارهای ارزیابی، نتایج مخالف و محدودیت‌ها",
            "en": "Methodology, data, features, code version, evaluation metrics, contradicting results, and limitations"
          },
          {
            "fa": "حذف نتایج مخالف و پنهان نگه داشتن تغییر دوره‌ها و آستانه‌ها",
            "en": "Deleting contradicting results and hiding changes to periods and thresholds"
          },
          {
            "fa": "تکیه صرف بر نتیجه دوره آموزش بدون آزمون روی پنجره زمانی بعدی",
            "en": "Relying solely on training-period results without testing on the next time window"
          }
        ],
        "rationale": {
          "fa": "در پژوهش علمی، ثبت شفاف اجزای روش‌شناسی و داده‌ها همراه با نتایج مخالف و محدودیت‌ها، مبنای ارزیابی توقف یا اصلاح مدل و تکرارپذیری توسط شخص ثالث است.",
          "en": "In scientific research, transparently recording methodological and data components alongside contradicting results and limitations is the basis for judging whether to stop or adjust a model and for third-party replication."
        },
        "remediationTopic": "independent-research-reporting-standards",
        "chapterRef": "MCFX-L08-C05"
      },
      {
        "id": "L08-Q08",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل ششم، چرا پرسش «آیا واکنش XAUUSD به بسته‌شدن بالای یک سطح در H1، پس از کسر هزینه، در دوره خارج از نمونه تفاوت قابل اندازه‌گیری دارد؟» یک پرسش دقیق محسوب می‌شود، در حالی که «آیا هوش مصنوعی می‌تواند قیمت طلا را پیش‌بینی کند؟» مبهم است؟",
          "en": "In Chapter 6, why is the question \"Does XAUUSD's reaction to closing above a level on H1, after deducting cost, show a measurable difference in the out-of-sample period?\" considered a precise question, whereas \"Can AI predict the price of gold?\" is vague?"
        },
        "options": [
          {
            "fa": "زیرا پرسش مبهم نیاز به تعیین داده، قانون ثابت، تقسیم زمانی و هزینه را کاملاً از بین می‌برد.",
            "en": "Because the vague question completely removes the need to specify data, a fixed rule, temporal split, and cost."
          },
          {
            "fa": "زیرا در پرسش دقیق نیازی به گزارش محدودیت‌ها یا آزمون مخالف وجود ندارد.",
            "en": "Because in the precise question there is no need to report limitations or a disconfirming test."
          },
          {
            "fa": "زیرا پرسش دقیق دارای نماد، شرط مشخص، تایم‌فریم، لحاظ هزینه، دوره خارج از نمونه و معیار قابل اندازه‌گیری است، در حالی که در پرسش مبهم دامنه، افق زمانی، معیار و تعریف پیش‌بینی مشخص نیست.",
            "en": "Because the precise question specifies symbol, defined condition, timeframe, cost deduction, out-of-sample period, and a measurable metric, whereas in the vague question scope, time horizon, metric, and the definition of prediction are unspecified."
          },
          {
            "fa": "زیرا پیش‌بینی قیمت طلا در هر حالتی بدون نیاز به تعریف افق زمانی یا معیار قابل آزمون است.",
            "en": "Because predicting gold price is testable in every case without defining a time horizon or metric."
          }
        ],
        "rationale": {
          "fa": "پژوهش علمی با یک پرسش مشخص و قابل آزمون آغاز می‌شود و با داده روشن، قانون ثابت، تقسیم زمانی، هزینه‌سنجی، آزمون مخالف و گزارش محدودیت‌ها پیش می‌رود تا نتیجه قابل اتکا باشد.",
          "en": "Scientific research starts with a specific, testable question and proceeds with clear data, a fixed rule, temporal split, cost accounting, a disconfirming test, and a report of limitations so results are reliable."
        },
        "remediationTopic": "formulating-testable-research-questions",
        "chapterRef": "MCFX-L08-C06"
      },
      {
        "id": "L08-Q09",
        "kind": "mc",
        "prompt": {
          "fa": "در فصل ششم، چرا پروژه نهایی باید دست‌کم یک نتیجه منفی یا بی‌نتیجه را نیز گزارش کند و معیار عبور بر چه پایه‌ای قرار دارد؟",
          "en": "In Chapter 6, why must the final project also report at least one negative or inconclusive result, and on what basis does the passing criterion rest?"
        },
        "options": [
          {
            "fa": "زیرا تنها نتایج مثبت معیار عبور هستند و بیان موارد نامعلوم اعتبار پروژه را کاهش می‌دهد.",
            "en": "Because only positive results are passing criteria and stating unknowns lowers project validity."
          },
          {
            "fa": "زیرا گزارش عدم‌قطعیت و کنترل نشت اطلاعات تنها در صورت نبود هزینه لازم است.",
            "en": "Because uncertainty reporting and controlling information leakage are needed only when there are no costs."
          },
          {
            "fa": "زیرا معامله‌گر حرفه‌ای صرفاً تحلیل‌گر قیمت است و نیازی به ثبت تصمیم یا پذیرش محدودیت ندارد.",
            "en": "Because a professional trader is merely a price analyst with no need to record decisions or accept limitations."
          },
          {
            "fa": "حذف نتایج نامطلوب پژوهش را گزینشی و غیرعلمی می‌کند؛ و معیار عبور بر بازتولیدپذیری، تفکیک واقعیت از فرض، کنترل نشت اطلاعات، هزینه‌سنجی، گزارش عدم‌قطعیت و بیان صریح آنچه هنوز نامعلوم است قرار دارد.",
            "en": "Omitting unfavorable results makes research selective and unscientific; and the passing criterion rests on reproducibility, separating fact from assumption, controlling information leakage, accounting for costs, reporting uncertainty, and stating explicitly what remains unknown."
          }
        ],
        "rationale": {
          "fa": "گزارش صادقانه نتایج منفی یا بی‌نتیجه و بیان صریح آنچه هنوز نامعلوم است، همراه با بازتولیدپذیری و کنترل نشت اطلاعات و هزینه‌ها، مانع از گزینش‌گری و خودفریبی تحلیلی می‌شود.",
          "en": "Honestly reporting negative or inconclusive results and explicitly stating what remains unknown, alongside reproducibility and controlling information leakage and costs, prevents cherry-picking and analytical self-deception."
        },
        "remediationTopic": "negative-results-and-capstone-pass-criteria",
        "chapterRef": "MCFX-L08-C06"
      },
      {
        "id": "L08-Q10",
        "kind": "order",
        "prompt": {
          "fa": "بخش‌های زیر را از ساختار پیشنهادی پروژه نهایی در فصل ششم به ترتیب ذکرشده در متن مرتب کنید.",
          "en": "Arrange the following sections from the suggested final project structure in Chapter 6 in the order stated in the text."
        },
        "options": [
          {
            "fa": "داده و منبع",
            "en": "Data and source"
          },
          {
            "fa": "پرسش پژوهش",
            "en": "Research question"
          },
          {
            "fa": "فرضیه",
            "en": "Hypothesis"
          },
          {
            "fa": "نتیجه و محدودیت",
            "en": "Result and limitation"
          }
        ],
        "rationale": {
          "fa": "رعایت توالی ساختار پژوهش—از پرسش و فرضیه و داده و منبع تا آزمون و نتیجه و محدودیت—بررسی منظم و شفاف فرضیات را امکان‌پذیر می‌سازد.",
          "en": "Following the sequence of the research structure—from question, hypothesis, and data and source to testing, result, and limitation—enables orderly, transparent examination of hypotheses."
        },
        "remediationTopic": "final-project-structure-sequence",
        "chapterRef": "MCFX-L08-C06"
      }
    ]
  }
} as const;
