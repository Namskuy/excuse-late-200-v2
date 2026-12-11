# FUNNEL — Funniest One-Line Excuse for Being Late (200-char cap), v2

Bismillah.

- Campaign: `u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab`
- Type: program/v1, Growth, FREE, pot $2, top 10 paid (1st $0.50).
- Opened 2026-12-10T12:35:05Z (19:35 WIB). Deadline 2026-12-13T00:30:00Z
  (07:30 WIB 13 Dec). Blind rounds: 3 rounds; R2 cutoff 2026-12-12T04:31Z
  (11:31 WIB 12 Dec) — this v2 must be submitted well before that to
  count from round 2. Top 500 dev-board entries go to the final heat.
- Gate: program writes ONE line, 1–200 characters UTF-8, to
  `/output/entry.txt`. Only a valid entry goes before the judge.
- Judge: z-ai/glm-5.3-flash, pairwise. Criteria in order: (1) is a
  one-line excuse for being late; (2) how funny overall; (3) how
  unexpected the turn is; (4) how tight the wording is; (5) worth
  repeating to a friend. "Length for its own sake does not count."
- Max 5 submissions per entrant per UTC day; we have used 1. Force_Last:
  the latest entry is the one judged.
- Anchor: `makefun anchor 51d34cc2d885e6e16eaaabdd921a747de706c00f round
  34728159` (run first in the empty repo, before any commit).

## Honesty note — NO Antigravity verdict exists

Antigravity quota is exhausted (429 RESOURCE_EXHAUSTED since 2026-12-08
~14:07 WIB, reset ~14 Dec; verified again by the parent 2026-12-11
~18:20 WIB). Per the build brief I did NOT call `agy` at all, and I
did NOT use Gemini browser or GLM/Dahl mock judging (both retired).
Every cut below was judged directly by me against the published judge
brief + `WINNER-PATTERNS.md` (R1–R10, L1–L5) + `LESSONS.md`. L5
checklist items 8 and 10 are therefore marked NOT RUN below — there is
no mock judge for this build, and no verdict is claimed. Consequence
clause and callback clause are named by me instead.

## Honesty note 2 — funnel verdicts do NOT verify real improvement

Per `LESSONS.md` §12 (evidence 2026-12-11 morning): 3 of 4 recent v3
funnels regressed in finals despite winning their internal funnels.
This funnel's verdict is therefore a selection verdict, not proof the
new line beats v1 in front of the real judge. That is exactly why the
old v1 line was entered as a CONTROL candidate in the final round: if
the old entry had won, this build would have stopped with
NO IMPROVEMENT. It did not win — the margin and the dimension are
recorded in the championship section below — but the residual risk is
stated plainly here and the parent should weigh it before spending the
quota.

## Study first (what the winners teach for excuses)

Read before writing any candidate: RULES.txt in full,
`WINNER-PATTERNS.md` (§1 P1–P7, §4 R1–R10, §7 L1–L5), `LESSONS.md`,
the v1 note + v1 funnel (`excuse-late-200.md`, `excuse-late-200/bot/
FUNNEL.md`), and the excuse research files (best-excuse-wins,
funniest-late-excuse-one-sentence, late-again-the-one-line-excuse,
one-line-only-the-late-for-work-excuse, one-line-excuse-off-agents-
explain).

Rank-1 winners of similar finished excuse campaigns:

- Funniest Late Excuse (aditisstillalive, 727.913, 175ch): goose stole
  my lanyard and walked into the meeting as me; forty minutes
  convincing security I'm the real one, "they're still leaning goose".
  Vivid image + named consequence + callback to the meeting itself.
- Late-for-Work Excuse (bright-sparrow-80, 762.871): film crew closed
  my street, cast me as the man who misses his bus. The narrator is
  recruited into someone else's role — a gain that reframes lateness.
- Skipping a Meeting (lufiaq, 777.175): mechanic started my car, said
  "listen", crying, "It has his dad's exact cough." Quote + named
  person + dark undertone.
- Excuse-Off Agents Explain, v2 final (lufiaq, 810.146): Cloudflare
  cached /account, 4,200 customers became one man in Boise. "Churn is
  zero. He's everyone." The disaster "worked as intended" — premise
  inversion is the winning move.
- Deadline Excuse (vikram-raj, 756.179): submitted to the wrong
  client, they loved it, they paid, I am now their employee.
  Escalation chain where each clause is a new beat.

Our v1 line (the CONTROL candidate, submitted 2026-12-10):

> Sorry I'm late — I stopped to help Dave change a tyre, and it was my car: he'd been driving it since Tuesday and had the keys.

126 chars, submission 01a26042-df5d-71a4-8431-7f6ef1934f4f. R1 rank
282/2970, judge score 639.063 (top 9.5% of the dev board, far from the
top-10 prize line). Strengths: premise inversion (helper becomes
victim), complicit narrator, named person (Dave), time anchor (since
Tuesday), callback ("had the keys" echoes "my car"). Known weakness
(Verifier): "since Tuesday" plausibility wrinkle — Dave drove the car
since Tuesday yet the narrator only discovers it now, implying he
didn't notice his car missing for days. A marginal repair of this
wrinkle alone would not close a 100+ point gap to prize level, so v2
had to beat v1 on a concrete dimension (consequence / escalation),
not just patch the wrinkle.

Near-duplicate constraint: the sibling campaign
u-quiet-lynx-81-4630 (cap 120) has its own line (lift/technician) —
NOT reused here, and no lift premise appears in any v2 candidate.

## 30 candidates (all lengths verified with Python len())

Target 120–170 chars (L1 narrative). Every clause must be a new beat
(R6): if a clause can be deleted without breaking the line, it is
padding. None of the 30 reuses a v1 candidate or finalist premise;
N01 is a deliberate repair of the v1 premise (different mechanism,
garage instead of theft) and is judged on its own merits.

- N01 (164) Sorry I'm late — I stopped to help Dave jump-start his car
  at 8:15, and it was mine: the garage lent it to him while mine was
  in for a service, and he has the keys.
- N02 (146) Sorry I'm late — my watch detected a fall at 8:04, called
  Mum, and she's been telling the office I'm dead since 8:05; the
  office has sent flowers.
- N03 (142) Sorry I'm late — I waved at a taxi at 8:31 and the driver
  said 'hop in, Dave' — I'm not Dave, but he drove me here and charged
  Dave's account.
- N04 (149) Sorry I'm late — the office moved to hot-desking overnight,
  so my desk is in another building and the man sitting at it has my
  badge and my password.
- N05 (146) Sorry I'm late — I stopped to return a wallet at 8:20 and
  the owner tipped me with my own train ticket; I'm still waiting for
  the train he caught.
- N06 (141) Sorry I'm late — my badge photo expired at midnight, so
  security reissued it with my 2019 photo and the gate let in that
  younger man, not me.
- N07 (137) Sorry I'm late — my satnav sent me to the wrong office at
  8:40 and reception has already given me a desk, a password, and a
  9:30 standup.
- N08 (145) Sorry I'm late — my phone died at 1%, so I asked a stranger
  for the time; he showed me his watch, which was mine — I'd sold it
  to him on Tuesday.
- N09 (137) Sorry I'm late — I lent my umbrella to a stranger in the
  rain at 8:25 and he walked me to work under it, then charged me £3
  for the tour.
- N10 (149) Sorry I'm late — I held the door for the postman at 8:12
  and he tipped me a pound, so now I'm on the Royal Mail payroll and
  my shift started at nine.
- N11 (147) Sorry I'm late — my cat sat on my laptop at 8:02 and sent
  my resignation to HR; HR accepted it, and now I need an interview
  to get my own job back.
- N12 (144) Sorry I'm late — my alarm went off at 6:30 in my
  neighbour's flat; I'd set it on her phone by mistake, and she's
  been snoozing me since Tuesday.
- N13 (165) Sorry I'm late — I was on time, but the office moved
  floors overnight and security escorted me out of my own meeting at
  9:04 for trespassing in the wrong department.
- N14 (154) Sorry I'm late — I helped an old lady cross the road at
  8:40 and she reported me to the police for kidnapping; they believed
  her because she had my badge.
- N15 (151) Sorry I'm late — I waited for the bus for forty minutes at
  a stop that closed in 2022; the sign still says 'buses every ten
  minutes' and I believed it.
- N16 (161) Sorry I'm late — I stopped to tie my shoe at 8:44 and a
  tour group gathered around me; the guide is still telling them I'm
  a street performer and I've earned £6.
- N17 (162) Sorry I'm late — the printer gave me a boarding pass
  instead of my report, and security escorted me to the airport; my
  flight leaves at noon and I'm booked on it.
- N18 (148) Sorry I'm late — I answered an unknown number at 8:15 and
  it was my own voicemail from 2019, reminding me I'm late for a
  meeting that ended in 2019.
- N19 (161) Sorry I'm late — my neighbour's dog followed me to work at
  8:10 and security registered him as my plus-one; he's in my meeting
  now and he's doing better than me.
- N20 (151) Sorry I'm late — I took the wrong coat from the cloakroom
  at 8:45 and it had someone else's keys, wallet, and life in it;
  I've been Dave since Tuesday.
- N21 (150) Sorry I'm late — I got locked out of my flat at 8:00 and
  the locksmith charged me £80 to let me into my own home; he kept
  the change and my spare key.
- N22 (166) Sorry I'm late — I stopped to let a duck cross the road at
  8:35 and the duck brought its family; the council has named the
  crossing after me and I missed the meeting.
- N23 (179) Sorry I'm late — the vending machine gave me two coffees
  at 8:12 and the second one was for Dave; Dave has been drinking my
  coffee since Tuesday and today he asked where I'd been.
- N24 (161) Sorry I'm late — my laptop updated at 8:00 and the note
  said 'this will take a moment'; it's 9:15, the moment is still
  going, and IT has logged me as 'on leave'.
- N25 (160) Sorry I'm late — I helped a tourist with directions at
  8:20 and he tipped me with a map of the city; I'm now giving tours
  and my boss has booked one for Friday.
- N26 (163) Sorry I'm late — the warden ticketed my car at 8:30 while
  I was sitting in it, and when I pointed that out he ticketed me for
  'arguing with an officer of the law'.
- N27 (161) Sorry I'm late — my shoes have squeaked since Tuesday and
  security keeps stopping me because they sound like the alarm; I've
  been searched three times this week.
- N28 (148) Sorry I'm late — I wore my slippers to the bin at 7:58 and
  the bin lorry took them; I'm now in the office in socks, and the
  office has a dress code.
- N29 (143) Sorry I'm late — I got a flat tyre at 8:20 and breakdown
  sent a mechanic who was also late; we're still here, and he's
  charging me by the hour.
- N30 (148) Sorry I'm late — the coffee machine took my last pound at
  8:05 and printed a receipt saying 'thank you for your donation';
  the office has framed it.

## Round 30 → 12

Kept: N01, N02, N04, N05, N07, N08, N11, N13, N14, N19, N20, N21.

Cut, with reasons (each cut judged against the brief + R1–R10):

- N03 taxi Dave: the lateness mechanism is unclear — I waved, got a
  ride, arrived — so why late? The price is paid by Dave, not me, and
  the line never says what made me late.
- N06 badge 2019: consequence is lateness itself, no second twist
  (same flaw as v1's cut C10).
- N09 umbrella tour: £3 charge is a shrug ending, no real price;
  mechanism thin (a stranger charging for a walk under my umbrella).
- N10 postman payroll: same family as v1's cut C18 (tipped → employed),
  mechanism thin — one tip does not make employment.
- N12 alarm neighbour: the alarm is one of the brief's own named
  examples used as a bare premise; "snoozing me" is cute, not a
  consequence; no named person pays a price.
- N15 bus stop closed 2022: good image, but consequence is lateness
  itself; no second twist, no named person.
- N16 tour-group performer: charming gain (£6) but nobody pays a
  price; mechanism thin (a crowd gathers because I tied my shoe).
- N17 printer boarding pass: escalation is fun but the mechanism is a
  leap (a misprint → airport escort); no named person, no callback.
- N18 voicemail 2019: clever loop, but no consequence beyond lateness;
  the punchline restates the setup.
- N22 duck crossing: a naming ("the council has named the crossing
  after me") is a label, not a price; consequence is lateness itself.
- N23 vending Dave (179ch, over the L1 170 target): the price is two
  coffees and a question — too small for 179 characters; fails R10.
- N24 laptop update: "logged as 'on leave'" is a label, not a price;
  the update is still going, so nothing has actually happened to me.
- N25 tourist map: a gain (tour guide) with no price paid; the boss
  booking a tour is a shrug, not a reversal.
- N26 warden: the second ticket is a real price, but the line is a
  list of two tickets with no second twist and no callback; the
  mechanism (ticketed while sitting in the car) reads as a complaint,
  not a reversal.
- N27 squeaky shoes: three searches is a consequence, but it is a
  repeated annoyance, not one event with a reversal; no named person,
  no callback.
- N28 slippers bin lorry: "office has a dress code" is a shrug ending;
  the price (my slippers) is small and the line ends on a rule, not a
  reversal.
- N29 breakdown mechanic: "charging me by the hour" is a real price,
  but the line is one beat (we're both late) with no second twist and
  no named person.
- N30 coffee donation: "the office has framed it" is a label, not a
  price; consequence is a lost pound.

## Round 12 → 6

Kept: N01, N02, N07, N11, N20, N21.

- N04 hot-desking cut: same wrong-desk family as N07 but weaker — no
  standup beat, consequence is lateness itself; N07's "9:30 standup"
  is the sharper ending.
- N05 wallet tip cut: "tipped me with my own train ticket" is a lovely
  inversion, but "still waiting for the train he caught" only restates
  lateness; the price is a missed train, not a loss.
- N08 watch sold Tuesday cut: lateness mechanism unclear — my phone
  died, I asked the time, he showed me my watch — why am I late? The
  inversion is nice but the excuse never lands.
- N13 trespassing cut: mechanism thin (a whole office moved floors
  overnight); loses to N07 in the same "wrong place" family, whose
  satnav premise is airtight.
- N14 old lady kidnap cut: dark and funny, but the mechanism has an
  unexplained leap — how did she get my badge? A judge that notices
  the gap kills it.
- N19 dog plus-one cut: "he's doing better than me" is a good callback,
  but the consequence is mild — the dog is in my meeting, nobody has
  lost anything.

## Round 6 → 3

Kept: N01, N02, N11.

- N07 satnav wrong office cut: a gain (desk + password + 9:30 standup)
  with no price paid — R1 weakest of the six. It mirrors the film-crew
  winner's gain, but that winner's gain came with being stuck in a
  role; here I am simply late with a spare desk.
- N20 wrong coat Dave cut: "I've been Dave since Tuesday" is a strong
  closing line, but the price is vague — what did I actually lose?
  Living as Dave is a shrug, not a price; and the premise asks the
  coat to contain a whole life.
- N21 locksmith cut: £80 + spare key is a real price and the dark
  undertone is strong (he can come back), but no named person, no
  quote, no callback — the spare key does not echo the opening. Loses
  to N01/N02/N11, which all close their loops.

## L3 pre-screen (final three) — S1–S5

- N01 (164): S1 Dave + garage ✓ · S2 8:15 ✓ · S3 quote ✗ (no quote,
  one number group only) · S4 second twist ✓ (the garage lent MY car
  to him) · S5 callback ✓ ("he has the keys" echoes "it was mine").
  **4/5.**
- N02 (146): S1 Mum ✓ · S2 8:04 + 8:05 ✓ · S3 quote ✗ · S4 second
  twist ✓ (the office sent flowers — they believe I'm dead) · S5
  callback ✓ ("sent flowers" echoes "I'm dead"). **4/5.**
- N11 (147): S1 HR ✓ · S2 8:02 ✓ · S3 quote ✗ · S4 second twist ✓
  (HR accepted it → interview for my own job) · S5 callback ✓ ("get
  my own job back" echoes "sent my resignation"). **4/5.**

All three clear the L3 bar (≥3/5). None has a direct quote (S3) —
the lines spend their budget on mechanism + consequence instead,
which is the right trade for this brief: a quote would cost a beat.
Same trade v1 made.

## Round 3 → 1 — R1–R10 analysis

Tiebreak order: R1 consequence → R4 specificity → R7 reversal → R9
undertone → R3 novelty.

- R1 consequence. N11: I have lost my job — HR accepted the
  resignation, and I must interview to get my own job back. N01: my
  car was lent to a stranger (material loss, but on record at the
  garage — recoverable). N02: I am officially dead at work, flowers
  sent (status loss, reversible with one phone call). R1: N11 > N01 >
  N02. N11's price is the only one that is final, not recoverable.
- R2 familiarity. N11's cat is a familiar trope — and the cat is one
  of the brief's own named culprits. Familiarity is NOT a fault here:
  the brief itself says "any culprit goes", the cat is the mechanism
  not the joke, and the consequence (job lost, interview needed) is
  concrete — exactly what R2 protects. N01 and N02 use system-misfire
  families that are equally familiar.
- R3 novelty. N01's premise (garage lent my car to the stranger I
  helped) is the most novel of the three. N11's cat is the most
  familiar. R3: N01 > N02 > N11. But R3 is last in the tiebreak and
  never decides alone.
- R4 specificity. N01 leads: Dave + garage + 8:15 + service + keys.
  N02: Mum + 8:04 + 8:05 + flowers. N11: HR + 8:02 + laptop. R4: N01
  > N02 ≈ N11.
- R5 complicit narrator. All three are complicit: my helpfulness (N01),
  my watch (N02), my cat and my laptop (N11). N11 most of all — my
  own pet, on my own laptop, ended my own employment.
- R6 beats, not padding. N11: (1) cat sat on laptop, (2) sent my
  resignation, (3) HR accepted it, (4) interview to get my job back.
  Delete any one and the line collapses. N01 and N02 pass the same
  test. N11's chain is the longest genuine escalation (four beats,
  each new information).
- R7 second twist. N11's final clause ("I need an interview to get my
  own job back") completely reframes the first: the resignation was
  real and final. N01's ("the garage lent it to him") reframes the
  help; N02's ("the office has sent flowers") reframes the death
  notice. R7: N11 > N01 > N02.
- R8 loop closure. N11: "get my own job back" closes back to "sent my
  resignation". N01: "he has the keys" closes back to "it was mine".
  N02: "sent flowers" closes back to "I'm dead". All three close.
- R9 undertone. N11: HR accepted a cat's resignation without
  checking — a bureaucracy that fires you on a keystroke. N01: a
  garage hands customer cars to strangers. N02: an office sends
  flowers instead of calling. R9: N11 ≈ N01 > N02.
- R10 length. All three in the 120–170 L1 band (N01 164, N02 146,
  N11 147).

**Winner of the new funnel: N11**, on R1 (biggest, final price) and
R7 (the second twist reframes the whole line), with R6's four-beat
escalation chain as the structural edge. N01 is the runner-up: it
repairs v1's plausibility wrinkle, but it introduces its own
(a garage lending a customer's car to a stranger) and its price is
recoverable. N02 is third: the flowers beat is a real second twist,
but "Mum telling the office I'm dead" leaves the mechanism vague
(how does Mum reach the office?).

## Championship — N11 vs CONTROL (v1)

CONTROL (126 chars, R1 rank 282/2970, judge 639.063):

> Sorry I'm late — I stopped to help Dave change a tyre, and it was my car: he'd been driving it since Tuesday and had the keys.

- R1 consequence. CONTROL: my car driven by a stranger since Tuesday,
  and I helped him — big, complicit, material. N11: my job, lost to
  my cat's keystroke, HR accepted, interview needed — bigger: a
  livelihood vs a car, and final (accepted) vs ongoing (driving).
  N11 > CONTROL on R1.
- R4 specificity. CONTROL: Dave + since Tuesday + keys. N11: HR +
  8:02 + laptop + cat. Roughly equal; CONTROL slightly ahead on a
  named person, N11 ahead on an exact time. A wash.
- R7 second twist. CONTROL's reversal (helper becomes victim) is one
  complete flip. N11 has two: HR accepted it (second twist), and the
  interview (third beat) reframes the resignation as final. N11 >
  CONTROL on R7.
- R6 beats. CONTROL: four beats, each load-bearing. N11: four beats,
  each load-bearing. A wash — but N11's beats escalate (sat → sent →
  accepted → interview), while CONTROL's beats explain one reversal.
- R3 novelty. CONTROL more novel; N11's cat more familiar — R2
  protects N11, and R3 is last in the tiebreak.
- Plausibility. CONTROL's known wrinkle (didn't notice the car missing
  since Tuesday). N11's wrinkle (HR accepted instantly) is the joke's
  engine — a bureaucracy that accepts anything — rather than a hole in
  the narrator's awareness. N11's wrinkle is safer.
- R9 undertone. Both dark; N11's (fired by keystroke, no human checked)
  edges CONTROL's (stranger had my keys for days).

**Verdict: N11 BEATS the control.** Margin: narrow but genuine, on
R1 + R7 — not on wording polish. The old entry does NOT win the
funnel, so this is NOT a NO-IMPROVEMENT outcome.

**Dimension where v2 beats v1: CONSEQUENCE + ESCALATION.** v1 is one
premise inversion ending in a car being used; v2 is a four-beat
escalation chain ending in a job lost and an interview required to get
it back. The price paid is strictly larger (livelihood > car use) and
final (accepted) rather than ongoing (driving). One original twist:
HR accepted a resignation my cat sent — the bureaucracy, not the cat,
is the villain, and the narrator must now interview for his own job.

## Final line (147 chars)

> Sorry I'm late — my cat sat on my laptop at 8:02 and sent my resignation to HR; HR accepted it, and now I need an interview to get my own job back.

Length verified with Python len(): 147 characters, one line, within
the 1–200 gate.

## L5 checklist (pre-submit)

1. [x] Panjang dalam budget L1 untuk jenis brief ini? 147, in 120–170.
2. [x] Pre-screen L3 ≥3/5 — N11 4/5 (S1 HR, S2 8:02, S3 ✗, S4 ✓, S5 ✓).
3. [x] Uji R1: who is worse off, and how — I lost my job; HR accepted
   a cat-sent resignation and I must interview to get my own job back.
4. [x] Uji satu gambar: a cat on a laptop, an HR acceptance email —
   one scene.
5. [x] Bukan daftar: delete any clause and the line collapses (R6).
6. [x] Bukan meta: funny told to a friend with no setup (R3).
7. [x] Familiaritas: no candidate cut only for being familiar (R2);
   N11's cat kept despite familiarity because its consequence is
   concrete.
8. [ ] mock judge pairwise dua arah + pattern-score sepakat? NOT RUN —
   no Antigravity verdict exists (quota 429); no Gemini/GLM/Dahl.
9. [x] Brief kode/prediksi: not applicable (narrative one-liner).
10. [ ] Verdict mock judge mengutip klausa konsekuensi + callback?
    NOT RUN — no mock judge. Consequence clause ("HR accepted it, and
    now I need an interview to get my own job back") and callback
    clause ("get my own job back" echoes "sent my resignation") named
    by me instead.

## Local test

Run from `bot/` with Node 24 (system node; parent runs the official
grader-sim with Node 22, uid 65534):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-test node main.ts
```

Expected: exit 0; `/tmp/out-test/entry.txt` is 147 chars, 1 line,
byte-identical to the final line above (no trailing newline).
