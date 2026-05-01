# AI Writing Benchmark

This project is a single-page research demo for comparing leading AI tools in writing tasks. It now uses a literature-based scoring rubric as the intended backend evaluation standard, and the model list has been updated for the current 2026 landscape.

## How to run

Open `Demo/index.html` in a browser. The project is static HTML, CSS, and JavaScript, so it does not require Node.js or a backend server.

## Current AI tools compared

- GPT-5.5 Pro
- Grok 4.1 Thinking
- Claude Opus 4.7
- DeepSeek V4-Pro
- Gemini 3.1 Pro

The UI uses these as benchmark candidates for writing tasks such as academic writing, marketing content, business communication, and creative storytelling.

## Backend scoring standard

The planned backend should submit the same prompt to each model, collect each model's answer, then score every answer from 1 to 10 on six dimensions. The final score is a weighted average:

`Final Score = relevance * 0.25 + coherence * 0.20 + fluency * 0.20 + adherence * 0.15 + creativity * 0.10 + revisionEffort * 0.10`

### Rubric dimensions

| Dimension | Weight | What it measures |
| --- | ---: | --- |
| Relevance and accuracy | 25% | Whether the response answers the prompt, stays on topic, and avoids unsupported or contradictory claims. |
| Coherence and structure | 20% | Whether the writing is logically organised, connected, and easy to follow. |
| Fluency and style | 20% | Whether the language is polished, readable, grammatical, and appropriate for the audience. |
| Task adherence | 15% | Whether the output follows the requested genre, tone, length, format, and constraints. |
| Creativity and usefulness | 10% | Whether the response is specific, original, useful, and not generic. |
| Revision effort | 10% | How much work a user would need before the text is ready to use. Higher score means lower user effort. |

### Why these dimensions were selected

The six dimensions are adapted from natural language generation evaluation research, LLM-as-judge evaluation methods, creative writing benchmarks, and workload/usability assessment. The weights are project-specific: the cited literature supports the evaluation dimensions, while this project assigns higher weight to relevance, coherence, and fluency because the goal is to compare writing quality rather than exact answer matching.

| Project dimension | Literature basis | Reason for inclusion |
| --- | --- | --- |
| Relevance and accuracy | G-Eval; LLM-Rubric; PEARL | NLG evaluation commonly checks whether generated text is relevant to the prompt, factually consistent, and free from unsupported claims. |
| Coherence and structure | G-Eval; human evaluation guidelines; creative writing evaluation | Strong writing requires clear organisation, logical flow, paragraph connection, and a coherent overall argument or narrative. |
| Fluency and style | G-Eval; human evaluation guidelines; creative writing evaluation | Writing models should be judged on readability, grammatical quality, natural phrasing, and fit with the target audience or genre. |
| Task adherence | Human evaluation best-practice literature; rubric-based LLM evaluation | A model can produce polished text but still fail if it ignores required tone, format, length, genre, or user constraints. |
| Creativity and usefulness | Creative writing LLM evaluation; PEARL | Writing evaluation should reward originality, specificity, usefulness, and practical value, especially for marketing and storytelling tasks. |
| Revision effort | NASA-TLX workload framework; usability-oriented evaluation | A response that needs less human editing is more useful in real writing workflows, so lower cognitive and editing workload should improve the score. |

### Suggested backend workflow

1. Store a fixed test set of prompts grouped by task type.
2. Send every prompt to every model with the same instruction and generation settings where possible.
3. Score each output with the rubric above.
4. Use at least two judging modes: automated LLM judge for scale, and human review for a smaller validation sample.
5. Save per-dimension scores, final weighted score, model name, prompt type, and reviewer notes.
6. Show the average score by task type in the dashboard.

The current `Demo/script.js` implements a local simulation of this logic. It is not a real model API backend yet, but it mirrors the scoring formula and ranking flow that a backend can later use.

## Literature and sources used

- Liu et al. (2023), **G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment**. This supports using form-style rubric scoring with dimensions such as coherence, consistency, fluency, and relevance instead of relying only on lexical overlap metrics. https://arxiv.org/abs/2303.16634
- Microsoft Research, **LLM-Rubric: A Multidimensional, Calibrated Approach to Automated Evaluation of Natural Language Texts**. This supports a multidimensional rubric approach for natural language evaluation. https://www.microsoft.com/en-us/research/publication/llm-rubric-a-multidimensional-calibrated-approach-to-automated-evaluation-of-natural-language-texts/
- PEARL, **A Rubric-Driven Multi-Metric Framework for LLM Evaluation**. This supports interpretable, rubric-based dimensions such as accuracy, clarity, completeness, and coherence. https://www.mdpi.com/2078-2489/16/11/926
- van der Lee et al. (2021), **Human evaluation of automatically generated text: Current trends and best practice guidelines**. This supports task-specific human evaluation and usefulness-focused criteria for natural language generation. https://www.sciencedirect.com/science/article/pii/S088523082030084X
- Chakrabarty et al. (2023), **A Confederacy of Models: a Comprehensive Evaluation of LLMs on Creative Writing**. This supports including creative-writing dimensions such as fluency, coherence, originality, humor, and style. https://arxiv.org/abs/2310.08433
- NASA, **Task Load Index (TLX)**. This supports including workload/revision-effort as a user-facing evaluation dimension. https://software.nasa.gov/software/ARC-15150-1A
- OpenAI, **Introducing GPT-5.5** and **GPT-5.5 Pro API model documentation**. Used to update the OpenAI model candidate. https://openai.com/index/introducing-gpt-5-5/ and https://developers.openai.com/api/docs/models/gpt-5.5-pro
- xAI, **Grok 4.1** and **Grok 4.1 Model Card**. Used to add the latest Grok writing-focused candidate. https://x.ai/news/grok-4-1/ and https://data.x.ai/2025-11-17-grok-4-1-model-card.pdf
- Anthropic, **Introducing Claude Opus 4.7**. Used to update the Claude model candidate. https://www.anthropic.com/news/claude-opus-4-7
- Google, **Gemini 3.1 Pro** and Gemini API model documentation. Used to update the Gemini model candidate. https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/ and https://ai.google.dev/models/gemini
- DeepSeek API Docs, **DeepSeek V4 Preview Release** and **Models & Pricing**. Used to update the DeepSeek model candidate. https://api-docs.deepseek.com/news/news260424 and https://api-docs.deepseek.com/quick_start/pricing

## Notes

Traditional automatic metrics such as BLEU and ROUGE are not the main scoring standard here because this project compares open-ended writing quality, not exact matching to a single reference answer. The rubric is better aligned with the goal: judging whether an AI response is useful, clear, coherent, stylistically appropriate, and ready for human use.
