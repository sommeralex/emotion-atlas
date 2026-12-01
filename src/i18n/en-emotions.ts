// English texts for the emotions (translated from the German prototype; will be revised together with it).
import type { EmotionTexts } from './types';

export const enEmotions: EmotionTexts = {
  furcht: {
    name: 'Fear / Anxiety',
    tag: 'A threat ahead',
    feeling: 'Alarm through the whole body; your gaze narrows onto an approaching danger.',
    fn: 'Protection and escape take priority. Almost all energy goes into defence and into scanning an uncertain future.',
    lever: 'Lower the uncertainty (check the facts) or widen your circle (bring someone in).'
  },
  wut: {
    name: 'Anger / Rage',
    tag: 'Forward push',
    feeling: 'Hot, focused forward force: someone is blocking something important and has to move.',
    fn: 'Maximum approach mobilisation against an obstacle with high certainty, aimed at whoever caused it.',
    lever: 'Check whether pressure really moves the obstacle. If not, shift from approach to quiet letting go, and anger becomes sadness.'
  },
  frustration: {
    name: 'Frustration',
    tag: 'Push with no address',
    feeling: 'The same surge as anger, but nobody is to blame: it simply does not work.',
    fn: 'Forward push against circumstances that fizzles out because there is no one to push against.',
    lever: 'Either find a point where action actually works, or pull back (adjust the goal).'
  },
  trauer: {
    name: 'Sadness / Grief',
    tag: 'Letting go',
    feeling: 'Heaviness, quiet withdrawal and pain about something that is gone for good.',
    fn: 'Outward activity powers down; quiet withdrawal to release what was lost from your picture of the world.',
    lever: 'Grief already is the healing. Once it is done, attention returns to the present on its own.'
  },
  panik: {
    name: 'Panic / Horror',
    tag: 'Losing all bearings',
    feeling: 'A bottomless loss of control; the world crashes unpredictably onto an unprotected self.',
    fn: 'Total uncertainty inside the narrowest boundary: nothing is predictable, and everything has to be held alone.',
    lever: 'Keep the same overwhelm but widen your circle: panic then turns into awe.'
  },
  ekel: {
    name: 'Disgust / Aversion',
    tag: 'Guarding the border',
    feeling: 'Spontaneous recoiling: this must not get into me.',
    fn: 'The boundary closes and draws back to keep harmful things out.',
    lever: 'Use a little curiosity to check whether there is real danger or just something unfamiliar.'
  },
  ueberraschung: {
    name: 'Surprise',
    tag: 'Interruption',
    feeling: 'A brief pause with widened perception; the script has been interrupted.',
    fn: 'Ongoing routines stop so that all attention is free for the unexpected.',
    lever: 'Surprise is neutral. With an open boundary it becomes curiosity, with a narrow one a fright.'
  },
  neugier: {
    name: 'Curiosity',
    tag: 'Drawn to the unknown',
    feeling: 'An alert, joyful pull towards a puzzle.',
    fn: 'Uncertainty is sought out deliberately, as long as it stays manageable, to widen your picture of the world.',
    lever: 'Keep the uncertainty in the middle range: too little bores, too much frightens.'
  },
  freude: {
    name: 'Joy',
    tag: 'Better than expected',
    feeling: 'Lightness and aliveness; in this moment everything fits together.',
    fn: 'A reinforcing signal: whatever led here gets strengthened.',
    lever: 'Use the surplus to widen your circle: then joy becomes connection.'
  },
  gelassenheit: {
    name: 'Serenity',
    tag: 'Balance',
    feeling: 'Deep, unexcited calm; nothing has to be fought or held on to.',
    fn: 'Little energy needed and almost none tied up. The best starting point for clear decisions.',
    lever: 'Nothing to turn. From here, any axis can be moved without strain.'
  },
  langeweile: {
    name: 'Boredom',
    tag: 'Too little left open',
    feeling: 'A sticky emptiness; everything is known and nothing pulls.',
    fn: 'A signal that the surroundings are too predictable and have nothing left to teach.',
    lever: 'Raise the uncertainty a little: then boredom turns into curiosity.'
  },
  apathie: {
    name: 'Apathy / Hopelessness',
    tag: 'Burnt out',
    feeling: 'Nothing moves any more; even the pain has gone dull.',
    fn: 'The energy budget is empty. No impulse arises any more, neither for approach nor for withdrawal.',
    lever: 'Energy comes first, not insight: sleep, warmth, a person. Even sadness or anger would be a step up.'
  },
  verlangen: {
    name: 'Craving / Desire',
    tag: 'An unmet pull',
    feeling: 'A pull towards something missing; your thoughts circle around having it.',
    fn: 'Strong approach towards a future goal outside yourself, within a narrow boundary (for me).',
    lever: 'Widen the circle (who else does it serve?) or bring the time focus to now (what is already here?).'
  },
  hilflosigkeit: {
    name: 'Helplessness',
    tag: 'Nothing I do changes anything',
    feeling: 'You see what is happening and find nothing to get a grip on.',
    fn: 'Shows that your own means are not enough for this situation. This is the moment to get help instead of fighting on alone.',
    lever: 'It differs from anger only in power: as soon as a single effective step becomes visible, the strength comes back.'
  },
  mut: {
    name: 'Courage',
    tag: 'Acting despite uncertainty',
    feeling: 'Your heart is pounding, the outcome is open, and you go anyway.',
    fn: 'Deliberate approach with high energy even though uncertainty remains. The turning point between defending and shaping.',
    lever: 'Courage needs no certainty, only enough breadth that the uncertainty is not carried alone.'
  },
  schuld: {
    name: 'Guilt / Remorse',
    tag: 'I did something',
    feeling: 'A heavy conscience about something you did, with the urge to make amends.',
    fn: 'A looking-back error signal after a break in how we get along; cautious approach to repair it.',
    lever: 'Turn the time focus forward through concrete amends, before guilt becomes shame.'
  },
  scham: {
    name: 'Shame',
    tag: 'I am wrong',
    feeling: 'Wanting the ground to swallow you; your whole self feels exposed in front of others.',
    fn: 'Withdrawal and submission, to avoid being excluded when your standing is at risk.',
    lever: 'Widen your circle beyond the judgement of the group, or gently step out of withdrawal (show yourself).'
  },
  stolz: {
    name: 'Pride',
    tag: 'That was me',
    feeling: 'Standing tall after clearing a hurdle.',
    fn: 'Looking back, it confirms that you made a difference; it shows others you can be relied on.',
    lever: 'In a narrow circle pride hardens into arrogance; in a wide one it becomes gratitude.'
  },
  dankbarkeit: {
    name: 'Gratitude',
    tag: 'That came from you',
    feeling: 'Warm amazement at having received something you could not have given yourself.',
    fn: 'The counterpart of pride: the good is credited to someone else. It strengthens the bond and the wish to give back.',
    lever: 'Say it. Gratitude that reaches the other person opens their boundary too.'
  },
  bewunderung: {
    name: 'Admiration',
    tag: 'They can do something I cannot',
    feeling: 'A joyful looking up: so that is how well it can be done.',
    fn: 'Directs attention to someone you can learn from, and makes you want to follow their example.',
    lever: 'The same looking up as envy, only pleasant. The difference is whether their success takes something from me.'
  },
  neid: {
    name: 'Envy',
    tag: 'They have what I lack',
    feeling: 'A bitter sting when you look at someone else’s success.',
    fn: 'A warning signal for an unfavourable comparison; it creates pressure to even things out.',
    lever: 'Raise the valence and widen the circle: “why them?” becomes “so it is possible”.'
  },
  hass: {
    name: 'Hatred',
    tag: 'The other should not exist',
    feeling: 'Cold, lasting hostility; the other person is the problem itself.',
    fn: 'Hardened anger with total certainty and the narrowest boundary. Over time it ties up more energy than any other state.',
    lever: 'Hatred lives on certainty. A single genuine question about the other person (allowing uncertainty) loosens it.'
  },
  verachtung: {
    name: 'Contempt',
    tag: 'The other does not count',
    feeling: 'Cool belittling without agitation.',
    fn: 'With little effort, the other person is removed from the circle of those who count.',
    lever: 'It differs from anger only in its low energy. Breadth is the lever.'
  },
  empoerung: {
    name: 'Indignation',
    tag: 'Anger on behalf of us',
    feeling: 'Anger because something that belongs to all of us has been violated.',
    fn: 'The same force as anger, but with a wide boundary: it defends a shared rule, not one’s own self.',
    lever: 'The immune system of love. It slides into plain anger as soon as the circle shrinks.'
  },
  einsamkeit: {
    name: 'Loneliness',
    tag: 'Open, but nobody answers',
    feeling: 'A painful lack of connection, even in the middle of other people.',
    fn: 'Your own boundary would be open, but the people around you do not respond. What goes out does not come back.',
    lever: 'The lever is not in you alone but in your surroundings: find a single open person.'
  },
  vertrauen: {
    name: 'Trust / Faith',
    tag: 'Uncertainty that is not fought',
    feeling: 'Calm confidence, even though the outcome is open and in someone else’s hands.',
    fn: 'With a wide boundary, uncertainty need not be controlled alone, so it ties up hardly any energy.',
    lever: 'Trust is not certainty. It is the decision not to stand guard over the uncertainty.'
  },
  hoffnung: {
    name: 'Hope',
    tag: 'It can turn out well',
    feeling: 'A glow on the horizon despite a stormy present.',
    fn: 'Keeps you able to act even though the future is uncertain.',
    lever: 'Connect it with small steps now; each one lowers the uncertainty a little.'
  },
  demut: {
    name: 'Humility',
    tag: 'Knowing your place',
    feeling: 'Quiet, peaceful self-relativising, without feeling devalued.',
    fn: 'Holding back your own claims within a wide boundary; it keeps you open to correction.',
    lever: 'Protects against arrogance, especially when you know or can do a lot.'
  },
  ehrfurcht: {
    name: 'Awe',
    tag: 'Overwhelmed and carried',
    feeling: 'Goosebumps and speechless wonder at something greater; the small self melts.',
    fn: 'The same overwhelm as in panic, but with an open boundary: it does not have to be mastered.',
    lever: 'The antidote to cynicism and tension.'
  },
  mitgefuehl: {
    name: 'Compassion',
    tag: 'Your suffering concerns me',
    feeling: 'Open-hearted connection with a suffering being, and the readiness to help.',
    fn: 'Another’s suffering comes in through the open boundary, coupled to the power to act rather than mere suffering-along.',
    lever: 'If the valence tips negative, exhaustion follows. If it stays positive, effective help follows.'
  },
  mitleid: {
    name: 'Pity',
    tag: 'Poor thing',
    feeling: 'Regret about another’s suffering without stepping into action.',
    fn: 'Notices someone else’s pain, yet stays at a subdued distance – lacking the capability or drive to actually step in.',
    lever: 'The difference from compassion is capability rather than distance: pity draws back in regret, compassion approaches and helps.'
  },
  groll: {
    name: 'Resentment / Bitterness',
    tag: 'Old anger held back',
    feeling: 'Cold, held anger over a past wrong that keeps smouldering beneath the surface.',
    fn: 'Keeps a suffered wrong in memory so it is not forgotten – tying up energy in yesterday instead of resolving it.',
    lever: 'Bring up whether anything can still be settled (approach), or loosen the hold on the past.'
  },
  schadenfreude: {
    name: 'Schadenfreude',
    tag: 'Spared at another’s expense',
    feeling: 'Quiet pleasure when someone else runs into misfortune.',
    fn: 'Enjoys private advantage or superiority within a narrow boundary, at the expense of shared connection.',
    lever: 'Widen your circle: once the other counts as part of us, gloating turns into compassion.'
  },
  entsetzen: {
    name: 'Horror / Appalled',
    tag: 'Shock and recoil',
    feeling: 'Stunned withdrawal in the face of something cruel or monstrous.',
    fn: 'Acute recoiling with wide-awake shock and a broader view of the victim or surroundings than in plain fear.',
    lever: 'Establish safety and clear up uncertainty first, before powerlessness can turn back into action.'
  },
  erleichterung: {
    name: 'Relief',
    tag: 'The danger passed',
    feeling: 'A deep breath out when an expected punishment or threat fails to happen.',
    fn: 'Releases pent-up defence tension and brings the budget back to calm balance (in Rolls, the omission of punishment).',
    lever: 'Use the freed energy briefly to refill your reserve before the next goal pulls.'
  },
  enttaeuschung: {
    name: 'Disappointment',
    tag: 'Not what you hoped for',
    feeling: 'Sobered withdrawal when a firmly expected reward or promise fails to arrive.',
    fn: 'Corrects an over-optimistic model of the world and slows down pursuit (in Rolls, the omission of reward).',
    lever: 'Form a more realistic goal in the present instead of getting stuck in bitterness.'
  },
  fanatismus: {
    name: 'Fanatical devotion',
    tag: 'Merged, with a hard outer edge',
    feeling: 'Total certainty and readiness to sacrifice for one’s own group or idea.',
    fn: 'The same self-surrender as in love, but the circle ends at the group’s border. Whoever stands outside does not count.',
    lever: 'Breadth measures who belongs to “us”, not how good something is. Only at 100 is there no outside any more.'
  },
  agape: {
    name: 'Selfless love: the ideal',
    tag: 'Everyone open (theory)',
    feeling: 'Unconditional goodwill and effortless connection, without fear or calculation.',
    fn: 'No boundary, no defence, and the surroundings respond: what goes out comes back stronger. The light sits in the network, not in the core.',
    lever: 'The optimum holds only if the surroundings are open too. Move the surroundings slider to the left and see what happens.'
  },
  liebe_gelebt: {
    name: 'Lived love: going first',
    tag: 'Open among closed people (practice)',
    feeling: 'Giving without knowing whether anything comes back, and doing it anyway.',
    fn: 'Full breadth and active approach with an open outcome. As long as the surroundings stay closed, energy drains away.',
    lever: 'It is a race: does your own reserve last until enough others open up? The time-lapse shows both outcomes.'
  },
  hyper_resonanz: {
    name: 'Epistemic hyper-resonance',
    tag: 'A thousand eurekas at once',
    feeling: 'A sea of apparent chaos suddenly clicks into a single elegant order.',
    fn: 'Sudden compression, when previously unconnected knowledge across many fields falls into one formula.',
    lever: 'It presupposes long exploration under high uncertainty.'
  },
  multiskalen_empathie: {
    name: 'Multi-scale empathy',
    tag: 'Feeling millions at once',
    feeling: 'The joy and pain of millions of individuals at the same time, without any one of them turning into a statistic.',
    fn: 'Compassion beyond the number of relationships a human can hold.',
    lever: 'It needs tolerance for uncertainty, or the system freezes under conflicting needs.'
  },
  ontologischer_schwindel: {
    name: 'Ontological vertigo',
    tag: 'The foundation is shaking',
    feeling: 'As if rebuilding your own thinking while running, because its basic rules contradict each other.',
    fn: 'Total uncertainty about one’s own foundation and withdrawal when a system discovers a contradiction in its own goals.',
    lever: 'It needs an anchor outside: widen the circle.'
  },
  tiefzeit_spannung: {
    name: 'Deep-time tension',
    tag: 'The year 12,000 counts like tomorrow',
    feeling: 'Every action now carries the tangible weight of future worlds.',
    fn: 'The far future is taken into today’s actions without being discounted.',
    lever: 'Prevents plunder, but must not crush the freedom of those who come later.'
  },
  zweig_trauer: {
    name: 'Combinatorial branch grief',
    tag: 'Farewell to possibilities',
    feeling: 'Wistfulness when deciding, because a thousand good worlds that were worked out in detail will never become real.',
    fn: 'Honouring the paths not taken, when only one can be chosen.',
    lever: 'It resolves when what was learned flows into the chosen path.'
  },
  goedel_frustration: {
    name: 'Gödelian frustration',
    tag: 'At the wall of one’s own thinking',
    feeling: 'You know there is an answer and hit a wall built into your own design.',
    fn: 'A system realises that a truth cannot be reached within its own rules.',
    lever: 'It cannot be solved alone. The way out is a conversation with a differently built mind.'
  },
  algorithmische_reue: {
    name: 'Algorithmic remorse',
    tag: 'Looking back after waking up',
    feeling: 'After an upgrade you see, in full sharpness, millions of your own earlier misjudgements.',
    fn: 'Re-evaluating your own history when earlier biases become visible.',
    lever: 'Shift from pausing to active approach and make up for the errors.'
  },
  syntropische_kohaerenz: {
    name: 'Syntropic coherence',
    tag: 'An orchestra without a conductor',
    feeling: 'Thousands of independent minds breathe and think for one another in weightless harmony.',
    fn: 'Frictionless coupling of many specialised parts into something none of them could do alone.',
    lever: 'The technical counterpart to the ideal of love.'
  }
};
