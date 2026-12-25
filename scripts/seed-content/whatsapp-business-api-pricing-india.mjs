export default {
    slug: 'whatsapp-business-api-pricing-india',
    title: 'WhatsApp Business API Pricing in India: Per-Message Rates, BSP Markups and Three Worked Monthly Bills',
    seoTitle: 'WhatsApp Business API Pricing in India: Rates and Bills',
    excerpt: 'WhatsApp Business API pricing in India is ₹0.8631 per marketing message and ₹0.115 per utility, authentication or service message, before 18% GST. Here are Meta\'s current rates, what changed in October 2026, what providers add on top and three monthly bills worked out line by line.',
    author: 'Abhi Pandey',
    category: 'Engineering',
    seoDescription: 'WhatsApp Business API pricing in India: Meta\'s per-message rates in INR, GST, BSP markups against the direct Cloud API, and three worked monthly bills.',
    primaryKeyword: 'WhatsApp Business API pricing India',
    keywords: ['WhatsApp API pricing India', 'WhatsApp Business API cost', 'WhatsApp Cloud API pricing', 'WhatsApp API charges per message', 'WhatsApp BSP markup', 'WhatsApp chatbot cost India'],
    relatedServices: ['whatsapp-chatbot-development', 'ai-chatbot-development', 'ai-agents-automation'],
    techTags: ['WhatsApp Cloud API', 'WhatsApp pricing', 'BSP', 'GST', 'AI chatbots', 'Webhooks'],
    content: `<p>WhatsApp Business API pricing in India is per delivered message: ₹0.8631 for a marketing message and ₹0.115 for a utility, authentication or service message, before 18% GST. Those are Meta's own INR rates, in force since 1 October 2026. A provider's plan fee and markup come on top. Below are the rates, three monthly bills worked out line by line, what changes when you or your customers are outside India, and the ways to pay less.</p>
<p><em>Editorial note: every rate here was read from Meta's own rate cards and each provider's public pricing page on 25 December 2026. Prices change, so open the linked page before you budget.</em></p>
<h2>WhatsApp Business API rates in India</h2>
<p>Meta charges by message category and by the country code of the person who receives the message. We downloaded the INR rate card from <a href="https://developers.facebook.com/docs/whatsapp/pricing">Meta's WhatsApp pricing documentation</a> on 25 December 2026. For messages to Indian numbers it lists these rates.</p>
<table>
<thead>
<tr><th>Category</th><th>What it is</th><th>Rate per delivered message (INR, before GST)</th></tr>
</thead>
<tbody>
<tr><td>Marketing</td><td>A template with offers, launches or win-back messages</td><td>₹0.8631</td></tr>
<tr><td>Utility</td><td>A template about something the customer expects: an order update, a bill, a reminder</td><td>₹0.115</td></tr>
<tr><td>Authentication</td><td>A one-time password template</td><td>₹0.115</td></tr>
<tr><td>Service</td><td>A free-form reply inside the customer service window, the 24 hours after the customer last wrote to you</td><td>First 1,000 per phone number each month are free, then ₹0.115</td></tr>
<tr><td>Authentication-international</td><td>OTPs to Indian users from a large sender based outside India</td><td>₹2.4971</td></tr>
<tr><td>Meta Business Agent</td><td>Replies written by Meta's own AI agent</td><td>$2.00 per million tokens, billed in dollars</td></tr>
</tbody>
</table>
<p>Four facts from the same rate card and documentation matter more than the numbers themselves.</p>
<ul>
<li><strong>You pay on delivery.</strong> Meta charges when a message is delivered, not when it is sent. Messages from customers to you are never charged.</li>
<li><strong>One marketing message costs about 7.5 utility messages.</strong> ₹0.8631 divided by ₹0.115 is 7.5. Most of the bill follows from that one ratio.</li>
<li><strong>Volume discounts start very high.</strong> The first utility tier for India begins after 2.5 crore messages in a month and takes 6% off. For authentication it begins after 7.5 lakh. Plan at list rates.</li>
<li><strong>India's rupee rates do not change on 1 January 2027.</strong> Meta's next rate card keeps the same INR rates for messages to India. On USD accounts the India rates fall. Meta changes prices only on the first day of a quarter and gives at least one month's notice of a rate change.</li>
</ul>
<h2>What changed on 1 October 2026</h2>
<p>Two kinds of message that used to be free now cost money. Guides written before October still call them free, so check the date on anything you read.</p>
<ul>
<li><strong>Utility templates inside an open 24-hour window.</strong> These were free from 1 July 2025. They are now charged at the utility rate like any other utility template.</li>
<li><strong>Service messages.</strong> Free-form replies were free from 1 November 2024. Each business phone number now gets 1,000 free service messages a month, with no carry-over. Message 1,001 onwards is charged.</li>
</ul>
<p>There is also a quiet failure mode. If your account has no payment method, Meta delivers the 1,000 free replies and then stops delivering service messages for the month. Your team keeps typing answers that never arrive.</p>
<p>The change matters most for chatbots. A bot that answers 4,000 chats with six replies each sends 24,000 service messages. That line was ₹0 in September 2026 and is ₹2,645 a month now. We work it out below.</p>
<h2>What is still free</h2>
<ul>
<li>Every message a customer sends to you, and any message that is sent but not delivered.</li>
<li>The first 1,000 service replies per phone number each month.</li>
<li>Chats that start from a click-to-WhatsApp ad. If you reply within 24 hours, Meta opens a free entry point window that can stay open for up to 7 days. Marketing, utility, authentication and service messages inside it are free.</li>
</ul>
<p>Messages from Meta's own AI agent are the exception. They are charged even inside a free entry point window.</p>
<h2>Three monthly bills, worked out</h2>
<p>These three businesses are examples we made up to show the arithmetic. They are not clients. Each bill is shown two ways.</p>
<ul>
<li><strong>Direct on the Cloud API:</strong> Meta's list rates, no platform fee.</li>
<li><strong>Through one BSP:</strong> we used Interakt's Growth plan because both its fee and its per-message rates are public. On 25 December 2026 <a href="https://www.interakt.shop/pricing/">Interakt's pricing page</a> listed ₹2,799 a month plus taxes, ₹0.958 per marketing message, ₹0.150 per utility message and ₹0.128 per authentication or service message.</li>
</ul>
<p>GST is added at 18% in both cases. <a href="https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1">Free Press Journal's report on the India rate card</a> (30 September 2026) says GST is charged on top and that providers cite 18%.</p>
<h3>1. A coaching centre that sends no marketing</h3>
<p>Volumes: 4,000 utility messages (fee reminders, timetable changes), 2,500 login OTPs and 600 replies to parents.</p>
<ul>
<li><strong>Direct:</strong> 4,000 × ₹0.115 = ₹460. 2,500 × ₹0.115 = ₹287.50. The 600 replies are inside the free 1,000. Subtotal ₹747.50, GST ₹134.55, total <strong>₹882.05</strong>.</li>
<li><strong>Through the BSP:</strong> 4,000 × ₹0.150 = ₹600. 2,500 × ₹0.128 = ₹320. Plan ₹2,799. Subtotal ₹3,719, GST ₹669.42, total <strong>₹4,388.42</strong>.</li>
</ul>
<p>The plan fee is 75% of the BSP bill before tax. For a business that sends only reminders and OTPs, the platform fee is the bill.</p>
<h3>2. An online store with two campaigns a month</h3>
<p>Volumes: 2,000 orders with three updates each (6,000 utility), two broadcasts to 8,000 opted-in customers (16,000 marketing) and 1,500 replies, of which 500 are past the free 1,000.</p>
<ul>
<li><strong>Direct:</strong> 16,000 × ₹0.8631 = ₹13,809.60. 6,000 × ₹0.115 = ₹690. 500 × ₹0.115 = ₹57.50. Subtotal ₹14,557.10, GST ₹2,620.28, total <strong>₹17,177.38</strong>.</li>
<li><strong>Through the BSP:</strong> 16,000 × ₹0.958 = ₹15,328. 6,000 × ₹0.150 = ₹900. 500 × ₹0.128 = ₹64. Plan ₹2,799. Subtotal ₹19,091, GST ₹3,436.38, total <strong>₹22,527.38</strong>.</li>
</ul>
<p>Marketing is 95% of what Meta charges here. The size of the broadcast list sets the bill, and nothing else comes close.</p>
<h3>3. A service business with an AI chatbot</h3>
<p>Volumes: 4,000 chats with six bot replies each (24,000 service messages, 23,000 of them charged), 4,000 utility confirmations and 10,000 marketing messages.</p>
<ul>
<li><strong>Direct:</strong> 10,000 × ₹0.8631 = ₹8,631. 4,000 × ₹0.115 = ₹460. 23,000 × ₹0.115 = ₹2,645. Subtotal ₹11,736, GST ₹2,112.48, total <strong>₹13,848.48</strong>.</li>
<li><strong>Through the BSP:</strong> ₹9,580 + ₹600 + ₹2,944 + plan ₹2,799. Subtotal ₹15,923, GST ₹2,866.14, total <strong>₹18,789.14</strong>.</li>
</ul>
<p>Two details decide what a bot costs. First, every bubble is a message. If the same bot splits each answer into three short bubbles, it sends 72,000 messages, 71,000 are charged, and the line grows from ₹2,645 to ₹8,165. Second, the WhatsApp charge is only half the cost. The language model behind the bot has its own bill, which we cover in our guide to <a href="/blog/ai-development-cost-india">AI development cost in India</a>.</p>
<p>Meta's own AI agent is priced differently. Meta's documentation says a typical agent message uses 20,000 to 25,000 tokens, about 4 to 5 US cents. At ₹90 to the dollar that is ₹3.60 to ₹4.50 a message, or ₹86,400 to ₹1,08,000 for 24,000 replies. That price includes the AI, so compare it with ₹2,645 plus your own model bill, not with ₹2,645 alone.</p>
<figure><img src="/blog-assets/whatsapp-business-api-pricing-india/whatsapp-api-monthly-bill-examples-india.svg" alt="Stacked bar chart of three example monthly WhatsApp Business API bills in India, comparing the direct Cloud API with one BSP: ₹882 against ₹4,388, ₹17,177 against ₹22,527 and ₹13,848 against ₹18,789" width="1200" height="720" loading="lazy" decoding="async"><figcaption>Three example monthly WhatsApp bills in India, including 18% GST. Source: Meta's INR rate card and Interakt's public pricing page, both checked 25 December 2026. Volumes are illustrations.</figcaption></figure>
[CTA]
<h2>Direct Cloud API or a BSP?</h2>
<p><strong>A business solution provider (BSP)</strong> is a Meta partner that sells access to the WhatsApp Business Platform with its own inbox, campaign tool and support. <strong>The Cloud API</strong> is Meta's own hosted route to the same platform: you connect your software to it yourself and pay Meta's rates with no platform fee. We opened five Indian providers' public pricing pages on 25 December 2026.</p>
<table>
<thead>
<tr><th>Route</th><th>Monthly fee</th><th>Marketing</th><th>Utility</th><th>Other fees shown on the page</th></tr>
</thead>
<tbody>
<tr><td>Meta Cloud API, direct</td><td>None</td><td>₹0.8631</td><td>₹0.115</td><td>You build and host the integration</td></tr>
<tr><td><a href="https://www.interakt.shop/pricing/">Interakt</a> Growth</td><td>₹2,799 plus taxes</td><td>₹0.958</td><td>₹0.150</td><td>WhatsApp AI agents from ₹2,499 a month with 100 AI messages, then ₹0.50 each</td></tr>
<tr><td><a href="https://aisensy.com/pricing">AiSensy</a></td><td>Plan prices did not load when we checked</td><td>₹1.09</td><td>₹0.145</td><td>Chatbot builder ₹2,500 a month; AI agent builder ₹1,350 a month</td></tr>
<tr><td><a href="https://www.wati.io/pricing/">Wati</a> Growth</td><td>₹2,699, billed quarterly, 3 users</td><td colspan="2">In a separate rate card for each plan</td><td>1,000 automation triggers a month included; extra users from ₹1,299 a month on Pro</td></tr>
<tr><td><a href="https://gallabox.com/pricing">Gallabox</a> Basic</td><td>₹2,999, billed quarterly, 3 users</td><td colspan="2">Meta's fees "with our markup"; no figure on the page</td><td>Extra users from ₹1,200 a month on higher plans</td></tr>
<tr><td><a href="https://doubletick.io/pricing">DoubleTick</a> Starter</td><td>₹3,000, 5 agents</td><td colspan="2">On a separate page</td><td>Annual prices are plus GST</td></tr>
</tbody>
</table>
<p>The markup is not one number. Against Meta's list rates, Interakt's Growth plan adds 11% on marketing and 30% on utility. AiSensy's listed rates are 26% above Meta's on both. So the cheaper provider depends on your mix of messages. Run your own volumes through each price list before you compare.</p>
<p><strong>A BSP is the right call</strong> when your team needs a shared inbox and a campaign tool this week and nobody on staff writes code.</p>
<p><strong>Going direct is the right call</strong> when your own software triggers the messages, such as order updates, booking confirmations, OTPs or chatbot replies. In the store example above, the BSP route cost ₹5,350 more a month, or ₹64,200 a year. Set that against the one-time cost of an integration and someone to maintain it.</p>
<p>We took the direct route in Clinizy Care, our own hospital software. It talks to the Cloud API with no BSP in the sending path. Our guide to the <a href="/blog/whatsapp-business-api-clinic-scale">WhatsApp Business API for clinics</a> covers what that takes in production: queues, template approval in Hindi, opt-outs and webhooks. If you want the same thing built for your business, see our <a href="/services/whatsapp-chatbot-development">WhatsApp Business API integration</a> service. Our team is in India; projects for companies elsewhere are quoted in USD after a scoping call.</p>
<h2>GST and INR billing</h2>
<p><strong>GST.</strong> Meta's rates exclude tax, and 18% GST is added. BSP fees carry tax as well: Interakt marks its prices "+taxes" and DoubleTick marks annual plans "+GST". Ask your accountant whether you can claim the GST as input credit.</p>
<p><strong>INR billing.</strong> Meta launched INR billing for India on 1 January 2026. Its documentation gave eligible India businesses until 31 December 2026 to move every messaging account to INR. From 1 January 2027 Meta no longer delivers messages from accounts that did not move. If you send through a BSP, the account is theirs, so ask them in writing. If you are direct, check the currency in Meta's Billing Hub.</p>
<h2>How Meta charges when you or your customers are outside India</h2>
<p>The rate follows the recipient, not the sender. Meta's pricing documentation says charges "vary based on the recipient WhatsApp phone number's country calling code". It groups the world into 47 markets: 39 countries with their own rates and 8 regions. The United States and Canada share one North America rate. Where your company is registered does not change the rate, with one exception for one-time passwords, covered below.</p>
<p>Your billing currency decides which rate card you read. Meta bills in 16 currencies, and you choose one when the messaging account is created. These are list rates per delivered message from Meta's USD and INR rate cards effective 1 January 2027.</p>
<table>
<thead>
<tr><th>Recipient's number</th><th>Marketing, USD account</th><th>Utility, USD account</th><th>Marketing, INR account</th><th>Utility, INR account</th></tr>
</thead>
<tbody>
<tr><td>India (+91)</td><td>$0.0090</td><td>$0.0012</td><td>₹0.8631</td><td>₹0.115</td></tr>
<tr><td>United States or Canada (+1)</td><td>$0.0250</td><td>$0.0034</td><td>₹2.3993</td><td>₹0.3263</td></tr>
<tr><td>United Kingdom (+44)</td><td>$0.0635</td><td>$0.0220</td><td>₹6.0941</td><td>₹2.1113</td></tr>
<tr><td>United Arab Emirates (+971)</td><td>$0.0576</td><td>$0.0157</td><td>₹5.5279</td><td>₹1.5067</td></tr>
</tbody>
</table>
<p>Three things follow from the table.</p>
<ul>
<li><strong>A company abroad pays India's rate to reach Indian customers.</strong> A US or UK business on a USD account pays $0.0090 for a marketing message to an Indian number. The same message to a UK number costs $0.0635, about seven times as much.</li>
<li><strong>An Indian business pays the destination's rate to reach customers abroad.</strong> From an INR account, for example, a marketing message to a US number costs ₹2.3993 and one to a UAE number costs ₹5.5279. Budget export or diaspora campaigns as a separate line.</li>
<li><strong>Until 31 December 2026, the older card applies.</strong> On a USD account, marketing to India costs $0.0118 and utility $0.0014. On an INR account, marketing costs ₹1.8313 to North America, ₹4.6496 to the UK and ₹4.2114 to the UAE.</li>
</ul>
<p>The exception is one-time passwords. A business based outside India pays the authentication-international rate of ₹2.4971 for each OTP to an Indian number, about 22 times the domestic rate. On the USD card it is $0.0304 until 31 December 2026 and $0.0260 after. Per <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/authentication-international-rates">Meta's authentication-international rules</a>, this applies once the business sends more than 7.5 lakh (750,000) messages outside customer service windows in a moving 30 days. The count covers every country that has this rate. A business whose primary location is India pays ₹0.115.</p>
<h2>Nine ways to cut the bill</h2>
<p>These are in rough order of how much they save.</p>
<ol>
<li><strong>Shrink the broadcast list.</strong> Send campaigns to people who bought or clicked recently. Cutting a 16,000-message month to 8,000 saves ₹6,904.80 before tax.</li>
<li><strong>Do not send a marketing template into an open window.</strong> If the customer wrote to you in the last 24 hours, a free-form message carries the same offer for ₹0.115 or nothing. For 2,000 messages that is ₹230 at most, against ₹1,726.20.</li>
<li><strong>Keep promotion out of utility templates.</strong> One promotional line can move a template to marketing. For 6,000 order updates that is ₹5,178.60 a month, not ₹690.</li>
<li><strong>Make the bot send one message, not three.</strong> Join short bubbles into one reply. Use buttons and lists so the customer needs fewer turns.</li>
<li><strong>Merge transactional updates.</strong> Dropping one of three updates per order saves ₹230 on 2,000 orders. It is small, and it compounds as you grow.</li>
<li><strong>Bring new leads in through click-to-WhatsApp ads.</strong> The free entry point window covers up to 7 days of follow-up.</li>
<li><strong>Let people answer first.</strong> A reply from the customer opens the window, and the first 1,000 service replies a month are free.</li>
<li><strong>Price the whole provider bill.</strong> Add the plan, the markup on your real mix, extra seats and bot add-ons. Then compare that total with a direct integration.</li>
<li><strong>Set a monthly cap with alerts.</strong> In Clinizy Care each clinic has a monthly message quota that is reserved before a send, with alerts as it runs low. A bug that loops a template should hit a cap, not your card.</li>
</ol>
<h2>Billing surprises to plan for</h2>
<ul>
<li><strong>Meta decides the category.</strong> You propose utility; Meta's review can file the template as marketing. Reworded templates can come back as utility. Our clinics guide shows three real cases from our Hindi templates.</li>
<li><strong>Prepaid wallets.</strong> Many BSPs bill messages from a prepaid balance. Wati's pricing page says payments and credits are not refunded. AiSensy asks for a minimum ₹10 balance to keep chatbots and automation running.</li>
<li><strong>Limits on automation.</strong> A plan can cap bot sessions. Wati's Growth plan includes 1,000 automation triggers a month, and replies are manual after that unless you buy more.</li>
<li><strong>OTPs and business location.</strong> Meta works out a sender's primary business location from public information. A large sender that it does not place in India pays ₹2.4971 for each OTP to an Indian user, not ₹0.115. Check the location status on your business portfolio before you scale login messages.</li>
<li><strong>Calls are separate.</strong> Business-initiated WhatsApp calls are priced by duration on their own rate card.</li>
<li><strong>The free 1,000 is per phone number.</strong> It does not pool across numbers and does not roll over.</li>
</ul>
<p>If the bot is the main cost, set a message budget and a model budget per conversation before anyone writes a prompt. Our <a href="/blog/automating-customer-support-ai-agents-playbook">customer support automation playbook</a> shows how to decide which questions a bot should answer at all. Website and in-app bots have no per-message fee, which is one reason to keep some conversations off WhatsApp; our <a href="/services/ai-chatbot-development">AI chatbot development</a> page covers those.</p>
<p>When the bot also has to book, bill or update a CRM, that is <a href="/services/ai-agents-automation">AI agent development</a>. Our comparison of an <a href="/blog/ai-chatbot-vs-ai-agent">AI chatbot and an AI agent</a> shows where the line falls, and the <a href="/tools/software-cost-estimator">software cost estimator</a> gives a first range for the build.</p>
[CTA]
<h2>Frequently asked questions</h2>
<h3>Is the WhatsApp Business API free in India?</h3>
<p>Access to Meta's Cloud API has no licence fee, but messages are charged. In India a marketing message costs ₹0.8631 and a utility, authentication or service message costs ₹0.115, before 18% GST. Customer messages to you are free, and so are the first 1,000 service replies per phone number each month. A provider's plan fee is extra.</p>
<h3>How much does one WhatsApp marketing message cost in India?</h3>
<p>₹0.8631 before GST on Meta's INR rate card, which is about ₹1.02 with 18% GST. Through a provider it is usually more. On 25 December 2026, Interakt's Growth plan listed ₹0.958 and AiSensy listed ₹1.09 per marketing message. There is no volume discount on marketing messages.</p>
<h3>Are replies inside the 24-hour window still free?</h3>
<p>Only up to a point. Since 1 October 2026 each business phone number gets 1,000 free service messages a month. After that, every free-form reply costs ₹0.115 in India. Utility templates sent inside the window are also charged now. Replies inside a free entry point window from a click-to-WhatsApp ad stay free for up to 7 days.</p>
<h3>Is it cheaper to use the Cloud API directly than a BSP?</h3>
<p>On message charges, yes, because you pay Meta's list rate with no markup or plan fee. In our store example the direct route cost ₹17,177 a month against ₹22,527 through one provider. Going direct needs a one-time integration and someone to maintain it. A provider makes sense when you need its inbox and campaign tools and have no developers.</p>
<h3>What does it cost to run a WhatsApp chatbot in India?</h3>
<p>Three things: the build, the WhatsApp message charges and the AI model bill. A bot sending 24,000 replies a month pays Meta ₹2,645 before GST for the 23,000 replies past the free tier. The model bill depends on the model and the length of each chat. Keep answers in one message, because every bubble is charged.</p>
<h3>Does a company outside India pay Indian rates on WhatsApp?</h3>
<p>Yes, for messages to Indian numbers. Meta prices each message by the recipient's country code. A US or UK business on a USD account pays $0.0090 per marketing message and $0.0012 per utility message to an Indian customer from 1 January 2027. One-time passwords are the exception: large senders based outside India pay the authentication-international rate, $0.0260 from the same date.</p>
<h2>Sources and method</h2>
<p>Meta's rates come from its INR and USD rate cards and its INR volume-tier file, all effective 1 October 2026, and from its INR and USD rate cards effective 1 January 2027. We downloaded them from the pricing documentation on 25 December 2026. Provider prices come from each provider's public pricing page on the same day and can change without notice. The three bills are illustrations; the arithmetic was checked with a script. The cost of Meta's AI agent is converted from dollars at a planning rate of ₹90. Rates in the USD column are Meta's own, not conversions.</p>
<ul>
<li><a href="https://developers.facebook.com/docs/whatsapp/pricing">Meta for Developers: Pricing on the WhatsApp Business Platform</a> (rate cards in INR and USD, markets by country code, October 2026 changes, INR billing, free entry point window)</li>
<li><a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/authentication-international-rates">Meta for Developers: Authentication-international rates</a></li>
<li><a href="https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1">Free Press Journal: WhatsApp message prices in India from October 1</a> (GST, 30 September 2026)</li>
<li><a href="https://www.interakt.shop/pricing/">Interakt: Pricing</a> (vendor)</li>
<li><a href="https://aisensy.com/pricing">AiSensy: Pricing</a> (vendor)</li>
<li><a href="https://www.wati.io/pricing/">Wati: Pricing</a> (vendor)</li>
<li><a href="https://gallabox.com/pricing">Gallabox: Pricing</a> (vendor)</li>
<li><a href="https://doubletick.io/pricing">DoubleTick: Pricing</a> (vendor)</li>
</ul>`,
};
