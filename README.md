# AI Writing Benchmark

AI Writing Benchmark is a single-page frontend research prototype for comparing the writing performance of mainstream AI tools. The website presents model rankings, weighted scores, visual analytics, a six-dimension score matrix, and a scenario preview that allows users to test how rankings may change across different writing tasks.

The project is designed as a demonstration of an evaluation framework rather than a verified live benchmark. The current version uses predefined JavaScript model profiles and simulated scoring logic. A future backend could connect to real AI model APIs, collect actual responses, and score them using the same rubric.

## Project purpose

The purpose of this project is to build a transparent and easy-to-understand comparison website for AI writing tools. Instead of ranking models only by a single score, the website separates writing quality into multiple dimensions, including relevance, coherence, fluency, task adherence, creativity, and revision effort.

The project focuses on four common writing scenarios:

- Academic writing
- Marketing content
- Business communication
- Creative storytelling

This makes the comparison more practical because different AI tools may perform better in different writing contexts.

## How to run

Open the project folder and run the static HTML file in a browser:

```text
Demo/index.html
```

No installation is required. The project uses only:

- HTML
- CSS
- JavaScript

There is no Node.js setup, database, or backend server in the current version.

## Current AI tools compared

The prototype currently compares the following AI model candidates:

- GPT-5.5 Pro
- Grok 4.1 Thinking
- Claude Opus 4.7
- DeepSeek V4-Pro
- Gemini 3.1 Pro

These models are used as benchmark candidates in the frontend simulation. The displayed ranking should not be treated as a confirmed real-world leaderboard because the website does not yet call live model APIs.

## Main features

### 1. Intro screen

The website opens with a short introduction explaining that the project compares AI models using a research-based writing rubric.

### 2. Test setup

Users can select a writing task type and enter prompt notes. The ranking updates based on the selected task and prompt keywords.

### 3. Model ranking

The ranking table shows the current model order, weighted score, and relative score strength. Users can click a model to inspect its detailed profile.

### 4. Visual analytics

The dashboard includes:

- Weighted score distribution
- Winner dimension radar profile
- Best model by writing task

These visuals help users understand not only which model ranks first, but also why it ranks first.

### 5. Six-dimension score matrix

The score matrix compares all models across the six rubric dimensions. This provides a more detailed view than the final weighted score alone.

### 6. Scenario preview

The Scenario Preview section allows users to enter a custom writing prompt and see how the model ranking changes for that specific scenario. It is intended as an interactive demonstration of context-based model recommendation.

## Backend scoring standard

The planned backend should send the same prompt to each model, collect each model response, and score each response from 1 to 10 across six dimensions. The final score is calculated as a weighted average:

```text
Final Score = relevance × 0.25
            + coherence × 0.20
            + fluency × 0.20
            + adherence × 0.15
            + creativity × 0.10
            + revisionEffort × 0.10
```

## Rubric dimensions

| Dimension | Weight | What it measures |
| --- | ---: | --- |
| Relevance and accuracy | 25% | Whether the response answers the prompt, stays on topic, and avoids unsupported or contradictory claims. |
| Coherence and structure | 20% | Whether the writing is logically organised, connected, and easy to follow. |
| Fluency and style | 20% | Whether the language is polished, readable, grammatical, and appropriate for the audience. |
| Task adherence | 15% | Whether the output follows the requested genre, tone, length, format, and constraints. |
| Creativity and usefulness | 10% | Whether the response is specific, original, useful, and not generic. |
| Revision effort | 10% | How much editing a user would need before the text is ready to use. A higher score means lower editing effort. |

## Literature basis for the rubric

The scoring framework is literature-informed rather than copied directly from one single source. Prior natural language generation and LLM evaluation studies commonly assess generated text using dimensions such as relevance, coherence, consistency, fluency, style, usefulness, and human workload. This project adapts those ideas into six practical dimensions for comparing AI writing tools.

The weighting scheme is project-specific. Relevance, coherence, and fluency receive higher weights because the website focuses on general writing quality and user readiness rather than exact answer matching.

| Project dimension | Literature basis | Reason for inclusion |
| --- | --- | --- |
| Relevance and accuracy | G-Eval; LLM-Rubric; PEARL | NLG and LLM evaluation commonly check whether generated text is relevant to the prompt, factually consistent, and free from unsupported claims. |
| Coherence and structure | G-Eval; human evaluation guidelines; creative writing evaluation | Strong writing requires logical organisation, clear paragraph flow, and a coherent overall argument or narrative. |
| Fluency and style | G-Eval; human evaluation guidelines; creative writing evaluation | AI writing should be judged on grammatical quality, readability, natural phrasing, and suitability for the target audience or genre. |
| Task adherence | Human evaluation best-practice literature; rubric-based LLM evaluation | A response can be polished but still fail if it ignores the requested tone, length, format, genre, or user constraints. |
| Creativity and usefulness | Creative writing LLM evaluation; PEARL | Writing evaluation should reward originality, specificity, practical value, and non-generic responses, especially for marketing and storytelling tasks. |
| Revision effort | NASA-TLX workload framework; usability-oriented evaluation | A model response that requires less human editing is more useful in real writing workflows, so editing workload is included as a practical evaluation dimension. |

## Suggested backend workflow

A future backend could use the following process:

1. Store a fixed test set of prompts grouped by task type.
2. Send every prompt to every model with the same instruction and generation settings where possible.
3. Collect and store each model output.
4. Score each output using the six-dimension rubric.
5. Use at least two judging modes: automated LLM judge for scale and human review for a smaller validation sample.
6. Save the model name, prompt type, output text, per-dimension scores, final weighted score, and reviewer notes.
7. Display average scores by model and task type in the dashboard.

## Current implementation

The current `script.js` implements a local simulation of the scoring logic. It contains:

- Rubric weights
- Model profiles
- Base scores for each model
- Task-specific score boosts
- Prompt keyword detection
- Ranking calculation
- Chart and matrix rendering

This means the website can demonstrate the intended ranking flow without requiring paid model API access.

## Limitations

This project is currently a frontend research prototype. The displayed rankings are generated through local JavaScript logic based on predefined model profiles, task boosts, and prompt keywords. The system does not yet send prompts to real AI model APIs.

Therefore, the scores should be interpreted as a demonstration of the proposed evaluation framework rather than a verified real-world benchmark.

Other limitations include:

- The model scores are manually defined rather than generated from real output testing.
- The current system does not store user prompts or model responses.
- The ranking may change if different prompts, scoring weights, or model versions are used.
- The project does not yet include human rater agreement or statistical validation.
- The model list should be updated regularly because commercial AI tools change quickly.

## Future work

Future development could improve the project by:

- Connecting the website to real model APIs.
- Creating a larger prompt dataset across multiple writing task types.
- Storing actual model outputs in a database.
- Applying the rubric to real model responses.
- Comparing automated LLM-judge scores with human reviewer scores.
- Adding multiple human raters to improve reliability.
- Calculating inter-rater agreement.
- Updating the model leaderboard over time.
- Allowing users to run blind pairwise comparisons between two model outputs.

## Why BLEU and ROUGE are not the main metrics

Traditional automatic metrics such as BLEU and ROUGE are not used as the main scoring standard because this project compares open-ended writing quality, not exact matching to a single reference answer. For open-ended writing tasks, a rubric-based evaluation is more suitable because it can assess whether a response is useful, clear, coherent, stylistically appropriate, and ready for human use.

## Evaluation framework sources

These sources were used to design the scoring dimensions and justify the rubric-based approach:

- Liu et al. (2023), **G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment**. This supports form-style rubric scoring and dimensions such as coherence, consistency, fluency, and relevance. https://arxiv.org/abs/2303.16634
- Microsoft Research, **LLM-Rubric: A Multidimensional, Calibrated Approach to Automated Evaluation of Natural Language Texts**. This supports multidimensional rubric-based evaluation of natural language text. https://www.microsoft.com/en-us/research/publication/llm-rubric-a-multidimensional-calibrated-approach-to-automated-evaluation-of-natural-language-texts/
- PEARL, **A Rubric-Driven Multi-Metric Framework for LLM Evaluation**. This supports interpretable rubric-based dimensions such as accuracy, clarity, completeness, and coherence. https://www.mdpi.com/2078-2489/16/11/926
- van der Lee et al. (2021), **Human evaluation of automatically generated text: Current trends and best practice guidelines**. This supports task-specific human evaluation and usefulness-focused criteria for natural language generation. https://www.sciencedirect.com/science/article/pii/S088523082030084X
- Chakrabarty et al. (2023), **A Confederacy of Models: a Comprehensive Evaluation of LLMs on Creative Writing**. This supports creative-writing evaluation dimensions such as fluency, coherence, originality, humor, and style. https://arxiv.org/abs/2310.08433
- NASA, **Task Load Index (TLX)**. This supports including workload and revision effort as user-facing evaluation considerations. https://software.nasa.gov/software/ARC-15150-1A

## Model selection sources

These sources were used as model-selection references for the prototype candidates. They should be checked and updated if model names, versions, or API availability change:

- OpenAI, **Introducing GPT-5.5** and **GPT-5.5 Pro API model documentation**. https://openai.com/index/introducing-gpt-5-5/ and https://developers.openai.com/api/docs/models/gpt-5.5-pro
- xAI, **Grok 4.1** and **Grok 4.1 Model Card**. https://x.ai/news/grok-4-1/ and https://data.x.ai/2025-11-17-grok-4-1-model-card.pdf
- Anthropic, **Introducing Claude Opus 4.7**. https://www.anthropic.com/news/claude-opus-4-7
- Google, **Gemini 3.1 Pro** and Gemini API model documentation. https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/ and https://ai.google.dev/models/gemini
- DeepSeek API Docs, **DeepSeek V4 Preview Release** and **Models & Pricing**. https://api-docs.deepseek.com/news/news260424 and https://api-docs.deepseek.com/quick_start/pricing

## Academic integrity note

This project uses AI tools as the subject of analysis. The rubric and website structure should be explained in the report as the student's own project design. Any AI assistance used for wording, coding suggestions, or documentation drafting should be disclosed according to the course requirements.
