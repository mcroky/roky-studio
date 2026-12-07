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
      'Review this draft using different criteria in sequence. First compare facts such as figures, dates, and quotes with the original sources you can access. Mark anything you cannot verify. Check the revised draft for missing requirements and exceptions, then polish the wording. Stop once the necessary checks are complete and show the revised draft, the main changes, and what remains unverified.'),
    principle('Ask clarifying questions', 'Have AI ask about anything you have left unclear',
      'I often use a “100 questions, 100 answers” approach. AI asks one question at a time and I answer, turning a vague idea into concrete requirements. The number of questions depends on the task.',
      [
        'It is hard to explain every requirement at the start of a complex task. Have AI ask first about the gaps that might change the direction.',
        'For a trip, that could be budget, companions, and transport. For an introduction, ask about the audience and what you want to say. For an app, start with who will use it and in what situation.',
        'Focus on conditions that affect decisions. Asking about every minor choice can slow the work down.',
        promptBlock
      ],
      'Use the conditions I have already given you. Ask about one missing condition at a time, starting with the one most likely to change the direction or result. Update the requirements after each answer and decide whether another question is needed. State reasonable assumptions for minor choices. Once the important conditions are clear, summarize your understanding in a sentence or two and start.'),
    principle('Check understanding', 'Ask AI to explain what it understood before starting',
      'After sharing material, check what AI understood. Questions fill gaps in the information. A recap shows how it understood your intent.',
      [
        'For writing, ask for the main argument and audience. For an event, ask for the preparation and order of activities on the day. For an app, ask for the sequence a user follows.',
        'A short summary or table can be enough.',
        promptBlock,
        'Set the original material beside the explanation and check for requirements that were missed or changed.'
      ],
      'Before starting, restate the result I want and what counts as done in plain language. Separate the conditions I confirmed, your assumptions, and the points you cannot yet confirm. Flag any detail you might have understood differently from my explanation or materials. For work where order matters, briefly walk through it in the order the user will experience it.'),
    principle('Divide responsibilities', 'Split large projects by task and assign each chat a scope',
      'Large jobs can be split into research, planning, production, and review. For a recurring content project, you might keep separate chats for choosing topics, writing drafts, and reviewing content. Small jobs can stay in one chat.',
      [
        'Decide these four things for every chat:',
        ['Purpose — the problem this chat should solve.', 'References — the current documents and materials it should follow.', 'Scope — the deliverable it should create or edit.', 'Completion criteria — what to check before the work is done.'],
        'When another chat needs an update, share the latest material and a summary. If several chats edit the same material, decide who owns each part and when to merge the work.',
        promptBlock
      ],
      'Define what this chat should solve, what it will deliver, which parts it owns, which current materials and versions it should use, and what counts as done. If the scope overlaps with another chat, flag which parts I need to assign and when to hand them over. Afterward, leave the output location, changes and their impact, what you actually checked, and what remains.'),
    principle('Separate making and review', 'Separate production from review',
      'Review writing from the reader’s point of view and plans from the perspective of the person who will carry them out. Give the reviewer the original requirements, current deliverable, and evidence needed to make a judgment. Use another chat or AI, or specify separate review criteria in the same conversation.',
      [
        promptBlock,
        'The reviewer’s claims also need checking. Treating an unproven suspicion as a confirmed error can lead to unnecessary changes.',
        'Check facts against original sources and usefulness against the actual result, even when several AIs agree.'
      ],
      'Take the role of an independent reviewer and compare the result with the original requirements. Give the location, supporting evidence, and impact on users for each finding, with the most important first. Separate confirmed errors, items that need checking, and optional improvements. Mark evidence you cannot inspect as unverified. Say so if you find no confirmed errors.'),
    principle('Record decisions', 'Keep a short record of progress and decisions',
      'On a long project, knowing why you made a decision matters as much as the current deliverable. Capture the following in a note or document.',
      [
        terms([['Purpose', 'The problem this project aims to solve.'], ['Decisions and reasons', 'What you chose and why.'], ['Current status', 'Completed, in progress, and open items.'], ['Next steps', 'The next concrete actions.'], ['References', 'Relevant files, current versions, and update dates.']]),
        'For a trip, write down the confirmed schedule and anything you still need to book. For a content project, record the topic and the research still to do.',
        'When starting a new chat or a new task, share this note and the relevant materials. Update the record whenever things change.',
        promptBlock,
        source(2, 'Codex users can put recurring working rules in AGENTS.md. Keep the progress note and recurring instructions suited to their respective purposes.')
      ],
      'Write one handoff note so we can resume in a new chat. Include the current goal, decisions and reasons, open conditions, and the locations and versions of reference materials. Distinguish completed work, proposals, and open items. Include evidence for checks you actually ran. Say what to do first next time and what materials are needed to start.'),
    principle('Make a reusable guide', 'Turn a successful workflow into a reusable guide',
      'Here, I use “engine” to mean a reusable set of working instructions. It can capture writing standards, research steps, or an event checklist so you can use the same method again. A writing guide, for example, might cover these points.',
      [
        ['Who the work is for and what it should accomplish.', 'What source material and real experience to provide.', 'How drafts should be reviewed.', 'How to handle statements that need fact-checking.', 'Examples of a good result.'],
        promptBlock,
        'Start with a short document. As you use it again, fix rules that do not fit and add the examples you need.',
        source(3, 'For Codex users, the official documentation describes skills as a way to bundle instructions, reference material, and scripts where needed into reusable procedures.')
      ],
      'Turn the reusable parts of this work into a short guide. Include when to use it, the inputs, the steps, and the criteria for a good result. Add one example and a case where the rule needs adjusting. Explain what showed that a rule worked in this task, and label rules that still need trying on new work as proposals.'),
    principle('Plan for exceptions', 'Decide how to handle things that go wrong',
      'Think through how to respond when an important condition changes, alongside planning for when things go smoothly.',
      [
        'For travel it may be rain or a change in plans. For an event it may be late supplies. In research it may be a missing source, and in an app it may be failed input or saving.',
        'Choose the specific situations that are likely to matter for this job.',
        promptBlock
      ],
      'Use the materials and constraints we have now to identify the exceptions most likely to matter. For each one, briefly list an early warning sign, what information to check, and a fallback if it happens. Distinguish what you can handle from the point at which I need to make a decision.'),
    principle('Keep it manageable', 'Simplify the result so you can use and maintain it',
      'When I merged an existing project with a new one, I worried that duplicate or growing code would make it hard for me to analyze and edit.',
      [
        'Other kinds of work also get harder to use and maintain as the result becomes more complex.',
        'Make the essentials easy to find in documents, the next action clear in plans, and the necessary features and order of use clear in apps.',
        'When building an app with AI, record how to use key features, what to check when something goes wrong, and what information to include when asking for a fix.',
        promptBlock,
        'After simplifying, check that important information and features are still there. As the result grows, decide what to keep and what to tidy up.'
      ],
      'Find what makes this harder for me to use or maintain. Identify the information, functions, and data that must stay, then start with the change that removes the biggest obstacle. Explain what changes and how it affects normal use. Include a way to repeat the same core task before and after the change and check that what matters is still there.'),
    principle('Try it yourself', 'Define what done means and try the result yourself',
      'Before starting, decide what done looks like and choose a way to verify the result. I have built a simulator to see problems firsthand when working on software. Depending on what you make, you can also read it, follow it, click through it, or play it back.',
      [
        terms([['Research', 'Check whether the original material supports the main claim and is current enough.'], ['Reports', 'See whether the intended readers understand the main points, evidence, and next action.'], ['Trips and events', 'Check travel and preparation time, budget, bookings, supplies, and other practical requirements.'], ['Apps and websites', 'Follow the actual user flow and check that input, saving, and navigation work as intended.'], ['Audio and video', 'Play the material before and after the edit to check how the sound and visuals flow.']]),
        'I once asked AI for an intro video and got a draft that fell short of what I wanted. AI can make a draft with an animated logo and captions, and it may struggle to time the transitions to the music at the quality you need. If it anticipates that difficulty, it should say up front what it can deliver.',
        'If the quality is uncertain, start with a preview that runs just a few seconds. If there is little reason to expect the same approach to improve the result, AI should explain why and suggest another way forward. For example, have AI draft the shot order and timing, then finish the work in a video editor.',
        'If you find a problem, say where it happened, what you did, and what happened. Include the expected result to make the next request more specific.',
        promptBlock
      ],
      'Before starting, briefly state what done looks like, the steps I can take to check it, and the expected result. If the tools available make that quality or verification hard to reach, say what you can deliver and suggest a short prototype or a way to finish with another tool. Afterward, distinguish how you actually tested it, what happened, what remains unverified, and what I can check next.'),
    principle('Split large requests into stages', 'Break work into stages when it is hard to verify all at once',
      'When you ask AI to build several features, test them, and deploy them in one go, the reply can mention every requirement while only some of the result is ready to try. AI should first summarize the overall goal and required conditions, then say what it can build and check with the materials and tools available.',
      [
        'Split the work around what you can check at the end of each stage. For a calendar app that will need sign-in, team sharing, and reminders, first check that one person can add and edit events and still see the saved changes after reopening the app. Keep sign-in, sharing, and reminders in the overall plan and return to them after checking the first result.',
        'At the end of a stage, AI should briefly report what it built, what it verified, and what remains. Carry the result and confirmed requirements into the next prompt. That saves you from explaining the work again and makes it clear what you can use now.',
        promptBlock
      ],
      `First judge whether you can build and validate the request below in one pass with the materials and tools available. If it is small and the scope is clear, go ahead.

If it is hard to check everything at once, tell me briefly why. Keep the final goal and required conditions, and split the work into deliverables that can be checked. For each stage, list the deliverable, the inputs or results it depends on, and what counts as done. Flag any work that needs another stage to finish first.

Show the whole sequence briefly and write a ready-to-copy prompt for the first stage. Ask one question at a time about missing decisions that could change the direction, and start what you can within the agreed scope.

At the end of each stage, distinguish the actual deliverable, evidence for what was checked, unverified items, and remaining requirements. Carry this stage’s result and confirmed conditions into the next prompt.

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
