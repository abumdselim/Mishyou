#!/usr/bin/env python3
"""v3.2 content — three owner-requested essays (grammar-corrected titles)
with full copy, inline editorial images and two interactive architecture
figures each; assembles the new content/posts.ts (new posts lead, the
three venture drafts follow verbatim)."""
import math

# ---------- loop geometry: straight chord arrows between pill edges ----------
def chord(a, b, w, h, gap=8):
    dx, dy = b[0] - a[0], b[1] - a[1]
    L = math.hypot(dx, dy)
    ux, uy = dx / L, dy / L
    t = min((w / 2) / abs(ux) if ux else 1e9, (h / 2) / abs(uy) if uy else 1e9)
    x1, y1 = a[0] + ux * (t + gap), a[1] + uy * (t + gap)
    x2, y2 = b[0] - ux * (t + gap), b[1] - uy * (t + gap)
    return f"M {x1:.0f} {y1:.0f} L {x2:.0f} {y2:.0f}"

C = (600, 380)
ang = [-90, -18, 54, 126, 198]
P = [(600 + 240 * math.cos(math.radians(t)), 380 + 240 * math.sin(math.radians(t))) for t in ang]
loop_d = [chord(P[i], P[(i + 1) % 5], 280, 76) for i in range(5)]

fig_claim = dict(
    caption="Left column asks for trust; the right column earns it.", h=640,
    nodes=[
        dict(id="cv", label="The CV", x=310, y=88, w=280, h=64, shape="pill", tone="warm",
             detail="A compressed list of claims, written by the person making them, verified by nobody. Every line is a request for faith."),
        dict(id="pf", label="The portfolio", x=890, y=88, w=330, h=64, shape="pill", tone="warm",
             detail="The same career, presented as artefacts: work that can be opened, decisions that can be questioned, results that can be checked."),
        dict(id="c1", label="Skills, listed", x=300, y=206, w=300, h=92,
             detail="A line asserts competence. Nobody can inspect a line; the reader either believes it or quietly discounts it."),
        dict(id="p1", label="The work, shown", x=900, y=206, w=320, h=92,
             detail="A screenshot, a link, a write-up. Competence becomes inspectable, and inspection beats belief every time."),
        dict(id="c2", label="Duties, summarised", x=300, y=330, w=300, h=92,
             detail="What you were supposed to do. It is history, not proof, and every applicant has the same list."),
        dict(id="p2", label="Decisions, explained", x=900, y=330, w=320, h=92,
             detail="Why you chose B over A under constraint C. Judgement becomes visible, which is the thing actually being hired."),
        dict(id="c3", label="Names of employers", x=300, y=454, w=300, h=92,
             detail="Where you sat. The reference still lives somewhere else, one phone call away, unverifiable in the document."),
        dict(id="p3", label="Results, verifiable", x=900, y=454, w=320, h=92,
             detail="Numbers, outcomes, before and after. Claims with receipts, checkable by a stranger at midnight."),
    ],
    edges=[{"from": "cv", "to": "c1", "d": "M 310 120 L 300 160"},
           {"from": "c1", "to": "p1"}, {"from": "c2", "to": "p2"}, {"from": "c3", "to": "p3"}],
)

fig_loop = dict(
    caption="The flywheel: every turn makes the next turn cheaper.", h=760,
    nodes=[
        dict(id="w", label="Do the work", x=P[0][0], y=P[0][1], w=280, h=76, shape="pill",
             detail="A real deliverable with a real stakeholder. The loop only spins from finished things, not from plans."),
        dict(id="s", label="Write the story", x=P[1][0], y=P[1][1], w=280, h=76, shape="pill",
             detail="The four beats: the problem, the constraint, the decision, the outcome. One honest page is enough."),
        dict(id="sh", label="Show it publicly", x=P[2][0], y=P[2][1], w=280, h=76, shape="pill",
             detail="An address you control, not a folder on your laptop. Public means findable at two in the morning."),
        dict(id="t", label="Earn trust", x=P[3][0], y=P[3][1], w=280, h=76, shape="pill",
             detail="Strangers verify before the first call. The meeting starts warmer, and the negotiation starts higher."),
        dict(id="b", label="Better work arrives", x=P[4][0], y=P[4][1], w=280, h=76, shape="pill",
             detail="Inbound that matches your proof. You take it, deliver, and the loop spins again with better material."),
    ],
    edges=[{"from": "w", "to": "s", "d": loop_d[0]}, {"from": "s", "to": "sh", "d": loop_d[1]},
           {"from": "sh", "to": "t", "d": loop_d[2]}, {"from": "t", "to": "b", "d": loop_d[3]},
           {"from": "b", "to": "w", "d": loop_d[4]}],
    notes=[dict(text="THE FLYWHEEL", x=600, y=380)],
)

fig_stack = dict(
    caption="One free account carries the site, the API, the storage and the mail.", h=640,
    nodes=[
        dict(id="d", label="Your domain", sub="about $10 a year", x=185, y=150, w=270, h=80, shape="pill",
             detail="The only unavoidable cost in the whole architecture. Own the address; rent none of the rest of it."),
        dict(id="e", label="Cloudflare edge", sub="DNS · SSL · cache", x=540, y=150, w=270, h=96, tone="warm",
             detail="Free DNS with instant SSL, and the global edge network that fronts a meaningful slice of the internet."),
        dict(id="pg", label="Pages", sub="the site · static hosting", x=930, y=96, w=330, h=104,
             detail="Static hosting with unlimited requests for static assets and 500 builds a month. Git push becomes the deploy strategy."),
        dict(id="wk", label="Workers", sub="the API · 100k requests a day", x=930, y=246, w=330, h=104,
             detail="Code at the edge: 100,000 requests a day, resetting at midnight UTC, 10 milliseconds of CPU per invocation."),
        dict(id="r2", label="R2", sub="files · 10 GB, zero egress fees", x=930, y=396, w=330, h=104,
             detail="Object storage, 10 GB-month free, and no egress fees: the viral-weekend bill shock cannot happen here."),
        dict(id="em", label="Email Routing", sub="free forwarding to your inbox", x=930, y=546, w=330, h=104,
             detail="Mail from your domain lands in your existing inbox, free. Receiving only; sending pairs with a mail API."),
    ],
    edges=[{"from": "d", "to": "e"}, {"from": "e", "to": "pg"}, {"from": "e", "to": "wk"},
           {"from": "e", "to": "r2"}, {"from": "e", "to": "em"}],
)

def path_h(x1, y1, x2, y2):
    return f"M {x1} {y1} L {x2} {y2}"

fig_weekend = dict(
    caption="Six steps: an evening the first time, an hour the second.", h=560,
    nodes=[
        dict(id="s1", label="1 · Buy the domain", sub="the only real bill", x=205, y=140, w=320, h=86, shape="pill",
             detail="About ten dollars a year for a .com. This is the entire bill for everything else on this diagram."),
        dict(id="s2", label="2 · Point the DNS", sub="free, SSL in minutes", x=600, y=140, w=320, h=86, shape="pill",
             detail="Move nameservers to Cloudflare. DNS is free and the SSL certificate issues itself; https before the site exists."),
        dict(id="s3", label="3 · Push to Pages", sub="git push = deploy", x=995, y=140, w=320, h=86, shape="pill",
             detail="Connect the repository, and every push builds and ships. Unlimited static requests however many people read it."),
        dict(id="s4", label="4 · Add one Worker", sub="a form API, a webhook", x=995, y=400, w=320, h=86, shape="pill",
             detail="The site needs a brain: a contact form that emails, a small API. One Worker, same account, same free pool."),
        dict(id="s5", label="5 · Files in R2", sub="if the site needs them", x=600, y=400, w=320, h=86, shape="pill",
             detail="Images, PDFs, datasets that outgrow the repository. Public buckets or signed links, still without an egress bill."),
        dict(id="s6", label="6 · Route the email", sub="hi@yourdomain → Gmail", x=205, y=400, w=320, h=86, shape="pill",
             detail="Email Routing forwards your domain mail free. For sending, pair it with a transactional mail API."),
    ],
    edges=[{"from": "s1", "to": "s2"}, {"from": "s2", "to": "s3"},
           {"from": "s3", "to": "s4", "d": path_h(995, 233, 995, 307)},
           {"from": "s4", "to": "s5", "d": path_h(829, 400, 766, 400)},
           {"from": "s5", "to": "s6", "d": path_h(434, 400, 371, 400)}],
)

fig_shift = dict(
    caption="The moat moved: the model became plumbing; the logic became the product.", h=640,
    nodes=[
        dict(id="t1", label="Collect data", x=215, y=150, w=270, h=70, shape="pill",
             detail="Thousands of labelled examples before anything worked: the wall most beginners never climbed."),
        dict(id="t2", label="Train a model", x=600, y=150, w=270, h=70, shape="pill",
             detail="GPUs, hyperparameters, papers. A research discipline, not a weekend project."),
        dict(id="t3", label="Tune for months", x=985, y=150, w=270, h=70, shape="pill",
             detail="Deploy was the start of a second project: drift, evaluations, retraining, repeat."),
        dict(id="l", label="Your reasoning logic", sub="policy · retrieval · guardrails", x=450, y=520, w=520, h=110, tone="warm",
             detail="The rules you would hand a capable new hire, written down and enforced in code. This is the product now."),
        dict(id="api", label="LLM API", sub="one call", x=930, y=520, w=230, h=80, shape="pill",
             detail="Rent the reasoning per call. Pennies a conversation, no GPUs, no training run, swappable provider."),
    ],
    edges=[{"from": "t1", "to": "t2"}, {"from": "t2", "to": "t3"}, {"from": "l", "to": "api"}],
    notes=[dict(text="THEN", x=120, y=78), dict(text="NOW", x=120, y=420)],
)

fig_pipe = dict(
    caption="One evening-scale build: the model is the smallest box on the board.", h=680,
    nodes=[
        dict(id="q", label="User asks", x=150, y=110, w=200, h=72, shape="pill",
             detail="Any channel: a web form, Telegram, email. The question is rarely the hard part."),
        dict(id="r", label="Retrieve", sub="your documents only", x=440, y=110, w=250, h=96,
             detail="The system reads only your knowledge base. A hard boundary: it cannot quote what you never gave it."),
        dict(id="p", label="Policy prompt", sub="your rules, plainly", x=745, y=110, w=270, h=96,
             detail="The one-page rulebook as the system prompt: what counts as an answer, the tone, the forbidden moves."),
        dict(id="m", label="LLM", sub="rented engine", x=1040, y=110, w=180, h=84, tone="warm",
             detail="One API call with the retrieved context. Interchangeable: swap providers without touching the logic."),
        dict(id="g", label="Guardrails", sub="hard-coded triggers", x=1040, y=330, w=290, h=88,
             detail="Refunds, complaints, account changes: code decides these go to a human, before the model is ever asked."),
        dict(id="a", label="Answer, logged", sub="reviewed weekly", x=770, y=540, w=270, h=80,
             detail="Every exchange is stored; every wrong answer traces back to a missing document or a fuzzy rule. Both get fixed."),
        dict(id="h", label="Escalate: a human", sub="polite handoff", x=420, y=540, w=280, h=80, tone="human",
             detail="Low confidence or a sensitive topic hands off politely. Better eighty percent honest than a hundred percent confident-wrong."),
    ],
    edges=[{"from": "q", "to": "r"}, {"from": "r", "to": "p"}, {"from": "p", "to": "m"},
           {"from": "m", "to": "g", "d": path_h(1040, 152, 1040, 286)},
           {"from": "g", "to": "a", "d": "M 1000 374 C 1000 470, 905 440, 905 500"},
           {"from": "g", "to": "h", "d": "M 895 330 C 780 340, 600 430, 520 500", "dashed": True}],
)

# ---------- the three posts ----------
post_a = """  {
    slug: 'portfolio-is-evidence',
    title: 'Why every professional should have a portfolio',
    category: 'Opinion',
    excerpt:
      'A CV is a list of claims; a portfolio is the evidence that settles them. What a portfolio actually does for a working professional, and what belongs in one.',
    image: '/images/post-portfolio.webp',
    body: [
      {
        paragraphs: [
          'Ask any working professional what they sell and the answer is, eventually, judgement. The accountant knows which number matters. The designer knows which option to kill. The engineer knows where the system will break first. Judgement, however, is invisible. It lives behind the eyes of the person who has it, and a stranger has no way to inspect it before deciding whether to hire them.',
          'So we invented a document that tries: the CV. A CV is a compressed list of claims, written by the person making them, formatted to fit one page, and verified by nobody. Skills, listed. Duties, summarised. Every line asks the reader for an act of faith.',
          'A portfolio is the opposite trade. It does not describe the judgement, it shows the work the judgement produced: the thing that was built, the decision that was made, the number that moved. The difference sounds small and is not. One asks to be believed; the other can be checked.',
        ],
      },
      {
        heading: 'A CV is a claim, a portfolio is evidence',
        paragraphs: [
          'The practical difference shows up in the first five minutes of any serious conversation. A candidate who can open their portfolio and walk through a real artefact changes the shape of the meeting: questions stop being hypothetical (how would you...) and become concrete (why did you...). Concrete questions are easier to answer well, because the work is sitting right there holding the context.',
          'The same logic works in reverse. A client who has already scrolled through three case studies arrives pre-qualified: they saw how problems get framed before the first call, and part of the trust that normally takes weeks was built while you slept. Evidence travels. A claim cannot.',
        ],
        figure: FIG_A1,
      },
      {
        heading: 'The loop that compounds',
        paragraphs: [
          'A portfolio is not a trophy cabinet you polish once before a job hunt; it is a loop, and the loop feeds itself. Finished work becomes a written story, the story sits at an address you control, strangers find it, and trust arrives before you are in the room. Better work lands on a warmer first call, and that work becomes the next story.',
          'The writing step is the one most professionals skip, and it is quietly the most valuable. Writing the four beats of a project (the problem, the constraint, the decision, the outcome) forces you to understand your own judgement well enough to explain it. Professionals who write their cases regularly report the same side effect: they start choosing work they can defend in public, and the quality of what they accept rises.',
        ],
        figure: FIG_LOOP,
      },
      {
        heading: 'What belongs in it',
        paragraphs: [
          'Depth beats volume, every time. Three or five pieces, each told properly, outperform thirty thumbnails of everything you ever touched. A proper telling has four beats: the problem as it actually was (messy, political, underbudgeted), the constraint that made it hard, the decision you made and the alternatives you rejected, and the outcome with whatever proof you are allowed to show.',
          'Honesty is a feature, not a risk. A case that admits what failed reads as more credible than one that claims nothing ever did, because every experienced reader knows nothing is ever smooth. Process shots beat glossy finals: the sketch, the rejected version, the post-mortem note. They show how you think, which is the only thing being purchased.',
          'Permission matters, though. Client work is often confidential; use the parts you may show, anonymise the rest (a retail chain becomes a national retailer), and never let an NDA stop the story entirely: the decision can usually be told without the logo.',
        ],
        image: { src: '/images/post-inline-portfolio.webp', caption: 'Case write-ups beat screenshot dumps: problem, constraint, decision, outcome.' },
      },
      {
        heading: 'It does not have to be a website (but own the address)',
        paragraphs: [
          'Every profession has an artefact to show, even the ones that claim otherwise. The analyst has the model and the memo. The lawyer has the strategy that won the motion. The teacher has the curriculum and the before and after of a struggling class. The format varies (a PDF, a LinkedIn article, a Behance grid, a personal site) and the principle does not: put the evidence where a stranger can find it without asking you first.',
          'That said, an address you own ages better than a profile rented from a platform. A domain costs less than a lunch, and a single quiet page beats nothing at all. This site is the practice applied to myself: the work is shown, the decisions are explained, and the page you are reading is the maintenance in progress.',
        ],
      },
      {
        heading: 'The maintenance is the point',
        paragraphs: [
          'Portfolios rot because they are treated as events (built before a hunt, abandoned after). The fix is embarrassingly small: once a quarter, write one paragraph about the best thing you finished. Twelve paragraphs a year, and the cabinet never goes stale.',
          'The habit pays twice. The portfolio stays alive, and the professional stays sharp: a person who documents outcomes can see their own trajectory, negotiate from evidence instead of memory, and notice early when the work they are getting is not the work they want. Start tonight. One page, the last thing you finished. That is the whole barrier.',
        ],
      },
    ],
  },"""

post_b = """  {
    slug: 'cloudflare-free-floor',
    title: 'How Cloudflare can be a blessing for a beginner',
    category: 'Blog',
    excerpt:
      'DNS, hosting, an API, storage and mail routing for close to zero: what the Cloudflare free floor gives a beginner, and the weekend path that uses all of it.',
    image: '/images/post-cloudflare.webp',
    body: [
      {
        paragraphs: [
          'There was a time when publishing anything real started with a shopping cart: a hosting plan, a database tier, a certificate, backups, and a small monthly tax paid mostly to learn what a server costs to babysit. For a beginner the bill was never the worst part. The worst part was that infrastructure skill became a prerequisite for shipping the first thing.',
          'That prerequisite has quietly disappeared. The Cloudflare free tier now covers DNS, static hosting, serverless functions, object storage, mail routing and bot protection, all on the same network that fronts a meaningful slice of the internet. This portfolio runs on it, and so does the first production AI service I shipped. Neither pays a hosting bill.',
        ],
        image: { src: '/images/post-inline-cloudflare.webp', caption: 'The edge you get for free: the same network the big sites ride on.' },
      },
      {
        heading: 'The free floor is genuinely usable',
        paragraphs: [
          'The numbers, as they stand today: Pages hosts a static site with unlimited requests for static assets and 500 builds a month; Workers runs code at the edge with 100,000 requests a day (the counter resets at midnight UTC) and 10 milliseconds of CPU per invocation; R2 stores 10 gigabytes a month with zero egress fees; Email Routing forwards mail from your domain to any inbox for free; Turnstile checks that your form submissions are human, also for free. DNS and SSL have been free all along.',
          'Two of those deserve a second look. Zero egress fees means the classic beginner horror story (something you made goes mildly viral, the bandwidth bill goes ballistic) cannot happen on R2. And 500 builds a month means git push is a deploy strategy, not a rationed treat. This is not a trial with an expiry date; it is a floor you can stand on for years.',
        ],
        figure: FIG_STACK,
      },
      {
        heading: 'A first weekend, end to end',
        paragraphs: [
          'Here is the path that takes a beginner from nothing to a real, self-owned presence in one sitting. The only unavoidable cost is the domain.',
          '1. Buy the domain. About ten dollars a year for a .com. This is the entire bill for the whole architecture below.',
          '2. Point the domain at Cloudflare. Free DNS, and the SSL certificate issues itself in minutes. The site is https before it exists.',
          '3. Push the site to Pages. Connect the Git repository, and every push builds and deploys. A static portfolio, blog or product page costs nothing to serve, however many people read it.',
          '4. Add one Worker. When the site needs a brain (a contact form that actually emails, a webhook, a small API), a Worker does it inside the same account and the same free request pool.',
          '5. Drop files in R2 when they outgrow the repository: images, PDFs, datasets. Public buckets or signed links, still without an egress bill.',
          '6. Route the email. Email Routing makes hi@yourdomain land in your existing inbox, free. For sending (rather than receiving), pair it with a transactional mail service; the free tiers of Resend or similar pair naturally.',
        ],
        figure: FIG_WEEKEND,
      },
      {
        heading: 'What you learn by accident',
        paragraphs: [
          'The underrated part is the curriculum hiding inside the setup. Pointing DNS teaches you what a nameserver is. Watching Pages deploy teaches you what a build artefact is. Adding a Worker teaches you the request and response cycle and caching headers. Wiring R2 teaches you keys and buckets. A beginner walks out owning concepts that used to require a paid course, learned as a side effect of shipping.',
          'And because the free tier runs the same infrastructure as the paid one, nothing is a toy to be migrated later. The site you deploy on day one is production on the real edge network. When traffic grows, the upgrade path is a plan change, not a rewrite.',
        ],
      },
      {
        heading: 'The honest caveats',
        paragraphs: [
          'Balance requires the fine print. The daily request limit is per account, not per project, so one runaway script shares the same 100,000 requests as everything else you run. Email Routing forwards but does not send. The 10 millisecond CPU cap rules out heavy compute on the free plan. And everything you build lives inside one vendor’s ecosystem, which is a dependency, however generous the free floor.',
          'Every one of those has a cheap hedge. Keep the code in Git (the deploy target is then swappable in an afternoon), keep original assets outside R2, and treat the mail forwarding as plumbing that can be re-pointed. The lock-in risk of a static site and a small Worker is close to zero, because both are standards-shaped to begin with.',
          'Weighed honestly: the free floor will not run your unicorn, but it will run your first real thing for years, on infrastructure better than most paid hosts, while teaching you the concepts in passing. For a beginner, that is not a marketing claim. It is a blessing with a ten-dollar entry fee.',
        ],
      },
    ],
  },"""

post_c = """  {
    slug: 'custom-ai-reasoning',
    title: 'Building custom AI on your own reasoning logic is not that hard nowadays',
    category: 'Blog',
    excerpt:
      'The frontier model is now an API call, so the hard part moved to you: the knowledge boundary, the policy, the guardrails. A weekend-scale architecture for custom AI on your own reasoning logic.',
    image: '/images/post-custom-ai.webp',
    body: [
      {
        paragraphs: [
          'Two years ago, building anything custom with AI meant a syllabus: machine learning fundamentals, a GPU budget, a training run, a paper or three. The model was the product, and the model was out of reach. That era is over, and it has not been replaced by an easier syllabus. It has been replaced by a different kind of work.',
          'Today the frontier model is an API call. What is not an API call is everything that makes the answer trustworthy: what the system is allowed to know, how it must reason about your situation, what it must refuse, and when it must hand off to a human. I built a production AI helpdesk that answers member questions around the clock, and the model call is the smallest box in the codebase. The logic around it is the product.',
          'That inversion is the best news a beginner has had in years, because the logic around the call is exactly the kind of work a non-specialist is good at: writing rules clearly, knowing the domain, deciding what should never happen.',
        ],
        image: { src: '/images/post-inline-customai.webp', caption: 'The rented engine is one call; the reasoning logic around it is the build.' },
      },
      {
        heading: 'The model stopped being the hard part',
        paragraphs: [
          'A raw model, asked a bare question, produces impressive prose and unreliable answers. It does not know your business, it cannot cite your documents, it will answer questions your policy forbids, and its tone drifts. The gap between that demo and a system a business can leave alone for a weekend is precisely the part that used to require a research team.',
          'The gap did not close by making models smarter alone. It closed because the surrounding work became ordinary engineering: retrieval over your own documents, a policy prompt written in plain language, hard-coded triggers for the sensitive paths, logs and a review loop. None of that requires a GPU. All of it requires clarity about how you would reason.',
        ],
        figure: FIG_SHIFT,
      },
      {
        heading: 'Your reasoning logic is the product',
        paragraphs: [
          'Start with the rulebook, not the code. Write down, in one page of plain language, the rules you would hand a capable new hire on their first morning: what counts as a complete answer, which topics require escalation, what tone to keep, which actions are forbidden without a human. If you cannot write that page, no model will invent it for you. If you can, the hardest design work of the whole system is done.',
          'Then wire the boundary. The system should read only your documents (retrieval), reason only inside your policy (the system prompt), and act only through paths you defined (tools and structured output). Custom does not mean trained; it means fenced. A general model operating inside a tight, well-written fence behaves, to the user, like a bespoke system.',
          'The fence is also where honesty lives. Deciding, in advance, that a refund request, a legal question or an angry message goes to a human is not a limitation of the AI; it is the reasoning logic doing its job. Systems earn trust by knowing what they must not answer.',
        ],
      },
      {
        heading: 'A weekend-scale architecture',
        paragraphs: [
          'Nothing above needs more than an evening’s worth of parts. In order:',
          '1. Collect the knowledge. The documents, FAQs and rules that define correct answers, cleaned into plain text. Quality here decides quality everywhere else.',
          '2. Choose an API. Any major provider’s chat endpoint will do; the cost per conversation is pennies at this scale, and the provider is swappable because the logic is not tied to one.',
          '3. Retrieve before answering. Give the model only the relevant pieces of your knowledge per question. This one move removes most hallucination, because the answer is anchored in text you supplied.',
          '4. Write the policy prompt. Your one-page rulebook, verbatim, as the system prompt. Version it like code: when a mistake is found, fix the rule, not the vibe.',
          '5. Hard-code the sensitive paths. Refunds, complaints, account changes: these bypass the model entirely and go to a human. Code decides, not prose.',
          '6. Log everything and review weekly. Every exchange stored; every wrong answer traced back to a missing document or a fuzzy rule; both fixed. This loop, not the model, is where the system gets good.',
        ],
        figure: FIG_PIPE,
      },
      {
        heading: 'What is still hard (be honest)',
        paragraphs: [
          'The honest ledger: evaluation is tedious (you must read real conversations and judge them), edge cases are infinite, and a system that answers eighty percent of questions perfectly and hands off the rest politely will always beat one that answers everything confidently and is wrong at three in the morning. The discipline is in the scoping.',
          'But the barrier that used to stop beginners (a research team, a training run, a GPU bill) is simply gone. The desk you could not afford to staff and the assistant you could not afford to build are now one clear rulebook, one API key and a weekend. The technology is no longer the bottleneck. Writing down what you actually know is.',
        ],
      },
    ],
  },"""

FIGS = dict(FIG_A1=fig_claim, FIG_LOOP=fig_loop, FIG_STACK=fig_stack,
            FIG_WEEKEND=fig_weekend, FIG_SHIFT=fig_shift, FIG_PIPE=fig_pipe)

def fig_ts(f, name):
    nodes = []
    for n in f['nodes']:
        parts = [f"            {{ id: '{n['id']}', label: '{n['label']}', "]
        if n.get('sub'):
            parts.append(f"sub: '{n['sub']}', ")
        parts.append(f"detail: '{n['detail']}', x: {n['x']}, y: {n['y']}, w: {n['w']}, h: {n['h']}")
        if n.get('shape'):
            parts.append(f", shape: '{n['shape']}'")
        if n.get('tone'):
            parts.append(f", tone: '{n['tone']}'")
        parts.append(' }')
        nodes.append(''.join(parts))
    edges = []
    for e in f['edges']:
        s = f"            {{ from: '{e['from']}', to: '{e['to']}'"
        if e.get('d'):
            s += f", d: '{e['d']}'"
        if e.get('dashed'):
            s += ', dashed: true'
        s += ' }'
        edges.append(s)
    notes = ''
    if f.get('notes'):
        nl = ', '.join(f"{{ text: '{n['text']}', x: {n['x']}, y: {n['y']} }}" for n in f['notes'])
        notes = f"    notes: [{nl}],\n"
    return (
        f"const {name}: Figure = {{\n"
        f"  caption: '{f['caption']}',\n"
        f"  h: {f['h']},\n{notes}"
        f"    nodes: [\n" + ',\n'.join(nodes) + ",\n    ],\n"
        f"    edges: [\n" + ',\n'.join(edges) + ",\n    ],\n"
        f"}};\n\n"
    )

figs_block = ''.join(fig_ts(f, k) for k, f in FIGS.items())

body_new = '\n'.join(post_a, ) if False else post_a + '\n' + post_b + '\n' + post_c

HEADER = '''/** posts.ts — Writing content (v3.2, 2026-12-26).
 *
 *  Three owner-requested essays lead the section, each with a generated
 *  cover, an inline editorial image and two interactive architecture
 *  diagrams (hover, tap or keyboard-focus the nodes; PostFigure renders
 *  them). The three venture drafts from v1 follow, owner-review copies. */

export type FigNode = {
  id: string;
  label: string; // may contain \\n for a second line
  sub?: string;
  detail: string; // shown in the panel when the node is selected
  x: number; // centre
  y: number;
  w: number;
  h: number;
  shape?: 'rect' | 'pill';
  tone?: 'plain' | 'warm' | 'human';
};

export type FigEdge = {
  from: string;
  to: string;
  d?: string; // explicit path; default: left-to-right S-curve
  dashed?: boolean;
};

export type Figure = {
  caption: string;
  h: number; // canvas height (viewBox is 1200 × h)
  minW?: number; // svg min-width in px (default 780)
  nodes: FigNode[];
  edges: FigEdge[];
  notes?: { text: string; x: number; y: number }[];
};

export type PostSection = {
  heading?: string;
  paragraphs: string[];
  image?: { src: string; caption: string };
  figure?: Figure;
};

export type Post = {
  slug: string;
  title: string;
  category: 'Case Study' | 'Blog' | 'Opinion';
  excerpt: string;
  image: string;
  body: PostSection[];
};

'''

orig = open('content/posts.ts').read()
i0 = orig.find("  {\n    slug: 'ongko-offline-first'")
i1 = orig.find('\n];', i0)
old_inner = orig[i0:i1]
assert i0 > 0 and len(old_inner) > 3000

out = (HEADER + figs_block + 'export const posts: Post[] = [\n'
       + body_new + '\n' + old_inner + '\n];\n\n'
       + '''export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
''')
open('content/posts.ts', 'w').write(out)
print('posts.ts assembled:', len(out), 'bytes;', out.count('slug:'), 'posts;', out.count('figure: FIG_'), 'figures')
