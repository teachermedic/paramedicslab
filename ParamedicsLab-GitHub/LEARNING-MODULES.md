# Adding a five-stage lesson

Use src/anaphylaxis-post.mjs as the working example. Edit the source post, never the generated HTML. Run node build.mjs and open the post through a local server serving dist.

For another post, copy the module object and adapt its opening question, answer, case and quiz. Keep a unique post slug. Register new posts in src/posts.mjs. Existing posts without a module keep their layout.

Blocks display in source order within each stage. Untagged blocks appear in Learn after the opening prompt. Add ordinary post blocks anywhere with the desired stage, for example

    {stage:'watch', type:'video', id:'VuoulC3pYZI', title:'Anaphylaxis, Part 1'},
    {stage:'practice', type:'reveal', prompt:'How did you check the units?', answer:'Explain the calculation here.'},

Apply and Evaluate blocks precede their interactive exercises. Each case step is [finding, question]. Finish with [debrief] alone. Each quiz entry has prompt, options, correct (first choice is 0), why and review (learn, watch, practice, apply or evaluate). Increase version to reset stored completion after substantial changes.

Test each stage on mobile and desktop, including direct links ending in #watch and #practice, the transcript, the case, correct and incorrect answers, retry and reset. Only stage completion is stored. Keep clinical review dates accurate and check the sources before releasing new material.
