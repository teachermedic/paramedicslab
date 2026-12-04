export const missedQuestionURL = '/study-tools/why-did-i-miss-it/';
export const missedQuestionTitle = 'Why Did I Miss It?';
export const missedQuestionDescription = 'Turn one missed EMS practice question into a specific drill and a check for your next study session.';
const articleURL = '/posts/you-studied-why-didnt-your-score-improve/';
const learningResearch = 'https://doi.org/10.1177/1529100612453266';

export const missedQuestionMarkup = `
<section class="study-question" data-missed-question aria-labelledby="miss-review-heading">
  <h2 id="miss-review-heading">Review one question</h2>
  <p>Before reopening the rationale, say what made your answer seem right. Then find the first point where your reasoning went off track.</p>
  <form>
    <label for="miss-reason"><strong>What went wrong?</strong></label>
    <select id="miss-reason" name="reason" required>
      <option value="">Choose the closest reason</option>
      <option value="recall">I couldn't recall a fact or concept.</option>
      <option value="clue">I missed a finding that changed the answer.</option>
      <option value="task">I answered a different question than the one asked.</option>
      <option value="sequence">I knew the actions but put them in the wrong order.</option>
      <option value="guess">I guessed or still can't explain my reasoning.</option>
    </select>
    <button type="submit" class="button primary">Get my drill</button>
  </form>
  <section data-miss-plan hidden aria-labelledby="miss-plan-title">
    <h3 id="miss-plan-title" tabindex="-1" data-miss-title></h3>
    <ol class="study-list">
      <li><strong>Do this now.</strong> <span data-miss-now></span></li>
      <li><strong>Check it next session.</strong> <span data-miss-later></span></li>
    </ol>
    <p><a data-miss-link class="inline-link" href="/practice-tests/"></a></p>
  </section>
  <noscript><p>The interactive selector needs JavaScript. The linked article explains the same review process.</p></noscript>
</section>
<section class="article-section">
  <h2>Try the method on a missed detail</h2>
  <p>A scenario says the patient was dizzy earlier, but the question asks what changed after standing. You answer “dizziness” because it sounds familiar. The stem says the new finding was blurred vision.</p>
  <details class="guide-reveal"><summary>Which drill fits this mistake?</summary>
    <p>Start with the missed clue. Underline “after standing,” mark the earlier and later findings, and explain which one was new. Next session, do the same with a different timeline before looking at the answer choices.</p>
  </details>
  <p><a href="${articleURL}">Read You Studied. Why Didn’t Your Score Improve?</a></p>
</section>`;

export const missedQuestionPost = {
  slug:'you-studied-why-didnt-your-score-improve',
  categories:['study-skills'],
  title:'You Studied. Why Didn’t Your Score Improve?',
  summary:'Use a missed EMS exam question to figure out what went wrong and decide what to practice before the next test.',
  blocks:[
    {type:'paragraph',text:'You reread the chapter. You recognize the slides. Then the exam changes one detail, and the answer you were sure of no longer fits. Before deciding you need five more hours with the same chapter, look at what happened on one question.'},
    {type:'heading',text:'Start at the moment you chose your answer'},
    {type:'paragraph',text:'Before you read the explanation, write one line: “I chose this because…” If you were guessing, write that. Then point to the detail in the stem you used. This gives you something concrete to compare with the rationale. Write one sentence about what you would notice or do differently on a similar question.'},
    {type:'heading',text:'Work a missed clue from start to finish'},
    {type:'paragraph',text:'Imagine a vignette asks which finding was new after the patient stood up. The patient was already dizzy while seated. After standing, the patient reports blurred vision. You pick dizziness because it jumped out at you on the first read. When you look back, you can define both symptoms. Take the stem apart: seated means dizziness, standing adds blurred vision, and “new” is what the question asked for.'},
    {type:'list',items:['Today: Put the findings from that question in order. Say aloud which words in the stem separate the earlier finding from the new one.','In your next class: When a scenario changes, write “before” and “after” in the margin. Predict which finding the instructor will ask about.','Next study session: Try a different timeline question with the options covered. Name what changed before you read the choices.']},
    {type:'heading',text:'Choose a drill that matches the miss'},
    {type:'list',items:['Forgot the concept? Close your notes and explain it from memory. Check the gap, then try again in another session.','Missed the clue? Rewrite the stem with one finding changed. Explain how your answer changes.','Misread the task? Cover the choices and restate what the question asks, such as the first action, a new finding, or the best explanation.','Misordered the actions? Put them in sequence and say what has to happen first and what a second crew member can do in parallel.','Guessed? Explain why one tempting distractor fails in this scenario. Try a different question on the same idea before calling it mastered.']},
    {type:'heading',text:'Check the skill on a different question'},
    {type:'paragraph',text:'Research on learning supports practice testing and spreading study across sessions. Use that structure here. After reviewing a miss, return to the topic later and work an unfamiliar question. If you can identify the deciding clue and defend your answer without reopening the notes, you have a better check on what you learned than recognizing the answer you saw yesterday.'},
    {type:'link',href:missedQuestionURL,label:'Use Why Did I Miss It? to choose your next drill'}
  ],
  refs:[[learningResearch,'Dunlosky et al. (2013), Improving Students’ Learning With Effective Learning Techniques']]
};
