import { principle, reviewStep } from './localized-content.mjs';

export const guide = {
  title: '10 ways to use AI more effectively',
  intro: 'Over six months, I worked on a wide range of personal and professional projects, from writing, research, and travel planning to making content, organizing work, and building apps. I put this guide together so anyone making something with AI can apply what I learned to their own work.',
  principles: [
    principle('Review and refine', 'Review and refine the first answer in 3–5 passes',
      'In my experience, the first answer usually needed another three to five passes.',
      ['I separate fact-checking from revision. Smoother wording does not make a claim more accurate. OpenAI also recommends checking important information against reliable sources, since ChatGPT can sound confident while being wrong.'],
      ['Fact-checking — compare numbers, dates, quotes, and feature descriptions with original or official sources.', 'Revision — fill in missing requirements and adapt the structure and wording to the intended use.'],
      'Check the facts and evidence first. Then look for omissions and exceptions. Polish the wording last. Make the necessary changes at each step and briefly tell me what you changed and what remains unverified.',
      ['Check figures and quotations against the original sources, then edit the copy for your readers.', 'Confirm opening hours and booking rules, then adjust the trip for travel time and your companions’ preferences.', 'Test whether the feature description matches the app, then fix missing functions or awkward screens.']),
    principle('Ask clarifying questions', 'Have AI ask about anything you have left unclear',
      'I often use a “100 questions, 100 answers” approach. AI asks questions one at a time and I answer them, turning a vague idea into concrete requirements.',
      ['You rarely know all the requirements at the start. Ask AI to clarify gaps that could change the direction. For a trip that could mean budget and transport. For an introduction it could mean the audience and key message. For an app it could mean who will use it and when.', 'Adjust the number of questions to the job. Asking about every minor decision can slow things down.'],
      [],
      'Ask me one question at a time, starting with unclear requirements that could materially change the direction or outcome. Keep what we have already decided. For minor choices, make a reasonable assumption, state it, and proceed.',
      ['Ask who will read the piece and what they should feel or do afterward.', 'Have AI ask about budget, companions, transport, and must-do activities before planning your trip.', 'Start by asking who will use the app, in what situation, and which features they need.']),
    principle('Check understanding', 'Ask AI to explain what it understood before starting',
      'After sharing the material, check what AI understood. Questions fill in missing information. A recap shows how AI interpreted your intent.',
      ['For writing, ask for the main argument and audience. For an event, ask for the order of preparation and what happens on the day. For an app, ask AI to explain the sequence from the user’s perspective.', 'A short summary or table is often enough. Compare it with the original material and look for requirements that were missed or changed.'],
      [],
      'Explain the task I described in plain language. Use a table or flowchart if helpful. Separate confirmed requirements, assumptions you made, and points we still need to check.',
      ['Before drafting, ask for three sentences on the argument, audience, and order of ideas.', 'Ask for a table from event preparation through wrap-up, then check for missing roles.', 'Have AI explain each screen and action from opening the app to completing the task.']),
    principle('Divide responsibilities', 'Split large projects by task and assign each chat a scope',
      'Large jobs can be split into research, planning, production, and review. Small jobs can stay in one chat.',
      ['For a recurring content project, you might keep separate chats for finding topics, drafting, and reviewing. Share current materials and a summary when another chat needs an update. If several chats edit the same material, decide who owns each part and when to merge the work.',
        'For a series, pass the audience, purpose, and agreed outline from the planning chat to the drafting chat. Then give the review chat the current draft, original sources for quotations, and any sentences whose sources still need checking.',
        'Have the review chat note the location of each issue and its supporting evidence. The drafting chat can then find the exact passage and follow up on any open questions about sources.'],
      ['Purpose — the problem this chat should solve.', 'References — the documents and materials it should follow.', 'Scope — the deliverable it should create or edit.', 'Completion criteria — what to check before the work is done.'],
      'Summarize the scope of this chat and the shared materials it needs. After finishing, record what changed and how it affects other work.',
      ['Split a series into planning, drafting, and fact-checking. Share the same audience and style guidance.', 'Divide event work into schedule, budget, and notices. Share dates and confirmed decisions in a common note.', 'Assign planning, design, development, and review so several chats do not edit the same files at once.']),
    principle('Separate making and review', 'Separate production from review',
      'Review writing from the reader’s point of view and plans from the perspective of the person who will carry them out.',
      ['Give the reviewer the original requirements, current deliverable, and evidence needed to assess it. You can use another chat or AI, or specify separate criteria in the same conversation.', 'A reviewer’s claims also need checking. Several AIs agreeing is insufficient by itself. Verify facts against original sources and usefulness by trying the result.'],
      [],
      'Compare this result with the original requirements. For every finding, give the location and evidence. Separate ① confirmed errors, ② points that need checking, and ③ optional improvements. Say so if you find no issues.',
      ['Give the reviewer the intended reader and purpose, then ask it to distinguish factual errors from matters of style.', 'Review the event plan as a first-time attendee and look for gaps in instructions, timing, or supplies.', 'Provide the expected app flow and ask for the location, reproduction steps, and evidence for any issue.']),
    principle('Record decisions', 'Keep a short record of progress and decisions',
      'On a long project, knowing why you made a decision can matter as much as the current deliverable.',
      ['A travel note could list confirmed plans and what you still need to book. A content project could record the chosen topic and research still to do. Share the note and the relevant material when starting a new chat or task, and keep the record current.', 'Codex users can put recurring instructions in AGENTS.md and track project progress in a separate note.'],
      ['Purpose — the problem this project solves.', 'Decisions and reasons — what you chose and why.', 'Status — completed, in progress, and open items.', 'Next steps — the next concrete actions.', 'References — relevant files, current versions, and update dates.'],
      'Write a handoff note with the current purpose, decisions and reasons, completed and open items, next actions, and references. Distinguish completed work from proposals.',
      ['Log the audience, main claim, verified sources, and next edit in an editorial note.', 'Separate confirmed plans and bookings from decisions still open.', 'Record implemented features, checks you ran, open issues, and files to change next.']),
    principle('Make a reusable guide', 'Turn a successful workflow into a reusable guide',
      'I call a reusable set of working instructions an “engine.” It can capture writing standards, research steps, or an event checklist.',
      ['Start with a short document. As you use it again, fix rules that do not fit and add examples where needed.',
        'Compare the openings of several strong articles. If they often begin with a situation readers recognize, turn that into a rule: “In the first paragraph, show one situation the reader faces.”',
        'For a new topic, keep the audience and source material the same and compare the openings before and after applying the rule. Check how soon readers can tell what situation they are in and how the article will help. If the scene delays the point, refine the rule to “Describe the situation in one sentence.”',
        'Codex skills can bundle instructions, reference material, and scripts into reusable procedures.'],
      ['Who the work is for and what it should accomplish.', 'What materials and real experience to provide.', 'How drafts should be reviewed.', 'How to handle statements that need fact-checking.', 'Examples of a good result.'],
      'Summarize the workflow and evaluation criteria we can reuse. Include when to apply them, required inputs, examples, and exceptions.',
      ['Collect audience notes, tone, fact-checking rules, and good examples into a writing guide.', 'Save the schedule, roles, supplies, and debrief checks for the next event.', 'Capture the feature brief, implementation scope, and checks you can reuse for the next app feature.']),
    principle('Plan for exceptions', 'Decide how to handle things that go wrong',
      'Check what you will do when an important condition changes.',
      ['For travel it may be rain or a schedule change. For an event it may be a late delivery. In research it may be a missing source, and in an app it may be failed input or saving.', 'Focus on problems likely to matter for this job and decide what to check in advance and how to respond.',
        'While building a scheduler for equipment, I used a simulator with Codex to compare two sequences. We could hand off a finished job right away, or handle another job first and come back for it.',
        'The logs showed that a job could stay within its permitted wait while the interval between finished jobs leaving the equipment grew. During the discussion, I asked what would happen if there were no other job to do first. Could we hand off the finished job right away?',
        'If nothing else needs doing first, hand off the finished job. If another job can go first, check whether coming back afterward would meet both the wait limit and the required interval between outputs. Writing out the two cases made it clear what to compare in the simulator.'],
      [],
      'Consider what happens if essential material is missing, the schedule or requirements change, or the work stops halfway through. Pick the problems likely to occur in this job and list what to check in advance and how to respond.',
      ['Decide whether to hold a quotation without a source or replace it with a supported statement.', 'Set a backup schedule and choose whom to contact first if it rains or supplies arrive late.', 'Check what the app should do for empty input, a failed save, and a double click.']),
    principle('Keep it manageable', 'Simplify the result so you can use and maintain it',
      'When I merged two projects, I worried that duplicate or growing code would make it hard for me to understand and edit.',
      ['Documents should make the essentials easy to find, plans should show the next step, and apps should make key features and their order clear. For an app built with AI, record how to use key features and what to include in a bug report.', 'After simplifying, verify that important information and features are still there. Revisit what to keep as the project grows.'],
      [],
      'Find unnecessary complexity that makes this harder for me to use or maintain. For each simplification, list what must stay, what would change, and how to verify it. Explain it in language I can understand.',
      ['Remove repeated points while keeping evidence and explanations your readers need.', 'Organize the plan around owners, tasks, and deadlines so the next action is easy to find.', 'Document how to use key features, diagnose issues, and request a precise fix.']),
    principle('Try it yourself', 'Define what done means and try the result yourself',
      'Set completion criteria before starting and try the result in a way that matches how it will be used.',
      ['I built a simulator for a software project to make problems visible. Seeing the equipment in each zone and the transfer robots’ status on one screen helps narrow down where to look when the process differs from what you expect.',
        'Start by noting the initial state. For example, both robots are marked as standing by and unused equipment is marked as unused. Run the process one step at a time and compare the labels that should change with the ones that should stay the same.',
        'When something differs from what you expected, note the zone, the action you just took, and both the actual and expected labels. That gives you the same steps to repeat after a fix.'],
      ['Research — check the source supports the claim and is current enough.', 'Report — see whether readers understand the point, evidence, and next action.', 'Trip or event — verify time, budget, bookings, and supplies.', 'App or website — follow the real flow and check input, saving, and navigation.', 'Audio or video — play the material before and after the edit.'],
      'State the completion criteria and how I can verify them before you begin. At the end, distinguish what you actually checked from what you could not check.',
      ['Ask a first-time reader to identify the main point and what they should do next.', 'Walk through the schedule from the start and check travel time, bookings, budget, and supplies.', 'Use the app like a first-time visitor, compare input, saving, and navigation with expectations, and record what you tested.'])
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
  reviewIntro: [
    'I suggest these five checks based on my own experience.',
    'Change what you check and the evidence you use. Repeatedly asking AI “Are you sure?” and getting the same answer adds no independent evidence.',
    'Adjust the number of passes to the complexity and importance of the work. Finish when the requirements and evidence are checked, mark unresolved items as unverified, and keep what already works.'
  ],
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
      'Lawful quotation and fair use under applicable law are excluded.',
      'You may use prompts provided through the copy buttons for your own work with AI. This permission does not cover republishing the article or prompts as separate content.'
    ]
  }
};
