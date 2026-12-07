import { principle, promptBlock, reviewBlock, reviewStep, source, terms } from './localized-content.mjs';

export const guide = {
  title: '11 ways to use AI more effectively',
  intro: 'Over six months, I worked on a wide range of personal and professional projects, from writing, research, and travel planning to making content, organizing work, and building apps. I put this guide together so anyone making something with AI can apply what I learned to their own work.',
  principles: [
    principle('Review and refine', 'Review and refine the first answer in 3–5 passes',
      'In my experience, I usually needed three to five more passes to check and improve the first answer. It helps to separate fact-checking from revision.',
      [
        ['Fact-checking — compare numbers, dates, quotes, and feature descriptions with original or official sources.', 'Revision — fill in missing requirements and adjust the structure and language for the intended use.'],
        'Smoother wording does not mean the facts have been checked.',
        source(1, 'OpenAI also recommends checking important information against trustworthy sources because ChatGPT can sound confident while being wrong.'),
        reviewBlock,
        'What matters is changing what you check and the evidence you use. Getting the same answer after repeatedly asking AI “Are you sure?” adds no independent evidence.',
        'Adjust the number of passes to the complexity and importance of the work. Finish once you have checked the necessary conditions and evidence. Mark what you could not confirm as unverified. Keep what already works.',
        promptBlock
      ],
      'Check the facts and evidence first. Then look for omissions and exceptions. Polish the wording last. Make the necessary changes at each step and briefly tell me what you changed and what remains unverified.'),
    principle('Ask clarifying questions', 'Have AI ask about anything you have left unclear',
      'I often use a “100 questions, 100 answers” approach. AI asks one question at a time and I answer, turning a vague idea into concrete requirements. The number of questions depends on the task.',
      [
        'It is hard to explain every requirement at the start of a complex task. Have AI ask first about the gaps that might change the direction.',
        'For a trip, that could be budget, companions, and transport. For an introduction, ask about the audience and what you want to say. For an app, start with who will use it and in what situation.',
        'Focus on conditions that affect decisions. Asking about every minor choice can slow the work down.',
        promptBlock
      ],
      'Ask me one question at a time, starting with unclear requirements that could substantially change the direction or result. Keep what we have already decided. For small choices, make a reasonable assumption, state it, and proceed.'),
    principle('Check understanding', 'Ask AI to explain what it understood before starting',
      'After sharing material, check what AI understood. Questions fill gaps in the information. A recap shows how it understood your intent.',
      [
        'For writing, ask for the main argument and audience. For an event, ask for the preparation and order of activities on the day. For an app, ask for the sequence a user follows.',
        'A short summary or table can be enough.',
        promptBlock,
        'Set the original material beside the explanation and check for requirements that were missed or changed.'
      ],
      'Explain the task I described in plain language. Use a table or flowchart if helpful. Separate confirmed requirements, assumptions you made, and requirements that still need checking.'),
    principle('Divide responsibilities', 'Split large projects by task and assign each chat a scope',
      'Large jobs can be split into research, planning, production, and review. For a recurring content project, you might keep separate chats for choosing topics, writing drafts, and reviewing content. Small jobs can stay in one chat.',
      [
        'Decide these four things for every chat:',
        ['Purpose — the problem this chat should solve.', 'References — the current documents and materials it should follow.', 'Scope — the deliverable it should create or edit.', 'Completion criteria — what to check before the work is done.'],
        'When another chat needs an update, share the latest material and a summary. If several chats edit the same material, decide who owns each part and when to merge the work.',
        promptBlock
      ],
      'Summarize the scope of this chat and the shared materials it needs. After finishing, record what changed and how it affects other work.'),
    principle('Separate making and review', 'Separate production from review',
      'Review writing from the reader’s point of view and plans from the perspective of the person who will carry them out. Give the reviewer the original requirements, current deliverable, and evidence needed to make a judgment. Use another chat or AI, or specify separate review criteria in the same conversation.',
      [
        promptBlock,
        'The reviewer’s claims also need checking. Treating an unproven suspicion as a confirmed error can lead to unnecessary changes.',
        'Check facts against original sources and usefulness against the actual result, even when several AIs agree.'
      ],
      'Compare this result with the original requirements. Give the location and evidence for each issue and group the findings as follows. ① Confirmed errors ② Points that need checking ③ Optional improvements\nSay so if you find no issues.'),
    principle('Record decisions', 'Keep a short record of progress and decisions',
      'On a long project, knowing why you made a decision matters as much as the current deliverable. Capture the following in a note or document.',
      [
        terms([['Purpose', 'The problem this project aims to solve.'], ['Decisions and reasons', 'What you chose and why.'], ['Current status', 'Completed, in progress, and open items.'], ['Next steps', 'The next concrete actions.'], ['References', 'Relevant files, current versions, and update dates.']]),
        'For a trip, write down the confirmed schedule and anything you still need to book. For a content project, record the topic and the research still to do.',
        'When starting a new chat or a new task, share this note and the relevant materials. Update the record whenever things change.',
        promptBlock,
        source(2, 'Codex users can put recurring working rules in AGENTS.md. Keep the progress note and recurring instructions suited to their respective purposes.')
      ],
      'Write a handoff note with the current purpose, decisions and reasons, completed and open items, next actions, and references. Distinguish completed work from proposals.'),
    principle('Make a reusable guide', 'Turn a successful workflow into a reusable guide',
      'Here, I use “engine” to mean a reusable set of working instructions. It can capture writing standards, research steps, or an event checklist so you can use the same method again. A writing guide, for example, might cover these points.',
      [
        ['Who the work is for and what it should accomplish.', 'What source material and real experience to provide.', 'How drafts should be reviewed.', 'How to handle statements that need fact-checking.', 'Examples of a good result.'],
        promptBlock,
        'Start with a short document. As you use it again, fix rules that do not fit and add the examples you need.',
        source(3, 'For Codex users, the official documentation describes skills as a way to bundle instructions, reference material, and scripts where needed into reusable procedures.')
      ],
      'Summarize the workflow and evaluation criteria we can reuse next time. Include when to apply them, required inputs, examples, and exceptions.'),
    principle('Plan for exceptions', 'Decide how to handle things that go wrong',
      'Think through how to respond when an important condition changes, alongside planning for when things go smoothly.',
      [
        'For travel it may be rain or a change in plans. For an event it may be late supplies. In research it may be a missing source, and in an app it may be failed input or saving.',
        'Choose the specific situations that are likely to matter for this job.',
        promptBlock
      ],
      'Consider what happens if essential material is missing, the schedule or requirements change, or the work stops halfway through. Pick the problems likely to occur in this job and list what to check in advance and how to respond when they occur.'),
    principle('Keep it manageable', 'Simplify the result so you can use and maintain it',
      'When I merged an existing project with a new one, I worried that duplicate or growing code would make it hard for me to analyze and edit.',
      [
        'Other kinds of work also get harder to use and maintain as the result becomes more complex.',
        'Make the essentials easy to find in documents, the next action clear in plans, and the necessary features and order of use clear in apps.',
        'When building an app with AI, record how to use key features, what to check when something goes wrong, and what information to include when asking for a fix.',
        promptBlock,
        'After simplifying, check that important information and features are still there. As the result grows, decide what to keep and what to tidy up.'
      ],
      'Find unnecessary complexity that makes this harder for me to use or maintain. For each simplification, tell me what information or features must stay, what would change, and how to check it. Explain it in language I can understand.'),
    principle('Try it yourself', 'Define what done means and try the result yourself',
      'Before starting, decide what done looks like and choose a way to verify the result. I have built a simulator to see problems firsthand when working on software. Depending on what you make, you can also read it, follow it, click through it, or play it back.',
      [
        terms([['Research', 'Check whether the original material supports the main claim and is current enough.'], ['Reports', 'See whether the intended readers understand the main points, evidence, and next action.'], ['Trips and events', 'Check travel and preparation time, budget, bookings, supplies, and other practical requirements.'], ['Apps and websites', 'Follow the actual user flow and check that input, saving, and navigation work as intended.'], ['Audio and video', 'Play the material before and after the edit to check how the sound and visuals flow.']]),
        'I once asked AI for an intro video and got a draft that fell short of what I wanted. AI can make a draft with an animated logo and captions, and it may struggle to time the transitions to the music at the quality you need. If it anticipates that difficulty, it should say up front what it can deliver.',
        'If the quality is uncertain, start with a preview that runs just a few seconds. If there is little reason to expect the same approach to improve the result, AI should explain why and suggest another way forward. For example, have AI draft the shot order and timing, then finish the work in a video editor.',
        'If you find a problem, say where it happened, what you did, and what happened. Include the expected result to make the next request more specific.',
        promptBlock
      ],
      'State the completion criteria and how I can verify them before you start. At the end, distinguish what you actually checked from what you could not check.'),
    principle('Split large requests into stages', 'Break work into stages when it is hard to verify all at once',
      'When you ask AI to build several features, test them, and deploy them in one go, the reply can mention every requirement while only some of the result is ready to try. AI should first summarize the overall goal and required conditions, then say what it can build and check with the materials and tools available.',
      [
        'Split the work around what you can check at the end of each stage. For a calendar app that will need sign-in, team sharing, and reminders, first check that one person can add and edit events and still see the saved changes after reopening the app. Keep sign-in, sharing, and reminders in the overall plan and return to them after checking the first result.',
        'At the end of a stage, AI should briefly report what it built, what it verified, and what remains. Carry the result and confirmed requirements into the next prompt. That saves you from explaining the work again and makes it clear what you can use now.',
        promptBlock
      ],
      `First judge whether you can complete and verify the request below in one pass using the materials and tools available. If the scope is clear and the result can be checked right away, go ahead.

If it is hard to verify everything at once, briefly explain where the difficulty lies. Keep my overall goal and required conditions, then split the work into deliverables that can be checked. For each stage, say what to make, what inputs are needed, and what result would count as done.

Summarize the full sequence and write a ready-to-copy prompt for the first stage. If a missing decision would materially change the direction or outcome, ask about it one question at a time. Start any work you can do within the agreed scope.

At the end of each stage, distinguish what you made, what you checked, what remains unverified, and what work is still open. Carry the result and confirmed conditions into the next stage’s prompt.

My request
[Paste the task here]`)
  ],
  roleSplitExample: {
    caption: 'Example · Splitting a content series across four chats',
    columns: ['Chat', 'Responsibility'],
    rows: [
      ['Research', 'Find references and summarize the key findings with their sources.'],
      ['Planning', 'Define the audience and purpose. Outline the topics and structure for each installment.'],
      ['Production', 'Write the draft using the agreed outline and style guidance.'],
      ['Review', 'Check claims and quotes against the original sources. Flag passages that need revision.']
    ]
  },
  reviewIntro: ['Here is the review method I suggest based on my experience.'],
  reviewSteps: [
    reviewStep('Purpose and requirements', 'Does this solve the requested problem? Are any important requirements missing?'),
    reviewStep('Facts and evidence', 'Do figures, dates, quotations, and descriptions match the source material?'),
    reviewStep('Logic and exceptions', 'Under what conditions does the conclusion change or the result fail?'),
    reviewStep('Practical use', 'Does the code run? Can someone actually use the result?'),
    reviewStep('Communication and wrap-up', 'Did you remove repetition and ambiguity? Did the changes preserve the original requirements?')
  ],
  fullPrompt: `Review the material below in five passes, using a different criterion each time.
Make the necessary revisions and use the updated result in the next pass.

Pass 1 — Requirements
Check whether the result meets the original request and mandatory conditions.

Pass 2 — Facts and evidence
Compare facts, numbers, dates, and quotations with verifiable original sources.
Distinguish personal experience, suggestions, and speculation from facts.

Pass 3 — Logic and exceptions
Look for leaps in reasoning, missing conditions, and circumstances that could change the conclusion.

Pass 4 — Practical use
Check whether the result is concrete enough for the reader or user to apply.
Use the materials and tools available to carry out the necessary checks.

Pass 5 — Wording and final consistency
Remove repetition and ambiguity.
Check whether any original requirements or important conditions were lost during revision.

Keep portions that already work. Do not invent issues just to fill a pass.
Mark as unverified anything you could not check against the original source or run.

Return the final version, a short list of major edits by pass, and what remains unverified.`,
  sourceTitles: ['OpenAI Help — ChatGPT answers and fact-checking', 'OpenAI documentation — AGENTS.md instructions', 'OpenAI documentation — Build reusable skills'],
  rights: {
    title: 'Unauthorized copying, editing, appropriation, and derivative works are prohibited',
    paragraphs: [
      'Written and edited by Roky (@loki60542).',
      'Without the author’s prior permission, you may not copy, repost, edit or adapt this material in whole or in part for distribution or sale, including as posts, card news, videos, PDFs, or course materials.',
      'Attribution does not replace permission. Do not remove or change authorship or present this material as your own work.',
      'The author may request removal, report content to platforms, or consider legal action if infringement is confirmed.',
      'Lawful quotation and fair use under applicable law are excluded.'
    ]
  }
};
