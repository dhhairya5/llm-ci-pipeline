LLM CI Pipeline

Automated regression testing for Large Language Model applications using Ollama, Promptfoo, and GitHub Actions.

LLM CI Pipeline is a local-first evaluation framework designed to test, monitor, and detect behavioral regressions in LLM-powered applications. It combines automated evaluation techniques, repeated test execution, and custom failure classification to identify unreliable model behavior before changes are integrated.

The pipeline uses locally hosted language models, eliminating the need for paid external inference APIs during development and testing.

⸻

Overview

Traditional software testing often relies on deterministic outputs and exact-match assertions. However, Large Language Models generate probabilistic responses, making conventional testing approaches insufficient for evaluating their behavior.

This project addresses that challenge through a structured LLM evaluation pipeline that tests:

* Factual correctness and response accuracy.
* Safety and policy compliance.
* Response quality and conciseness.
* Semantic similarity against reference answers.
* Consistency across repeated executions.

The evaluation framework combines Promptfoo with locally hosted Ollama models and a custom JavaScript-based regression threshold checker.

Architecture

                  Test Dataset
                       |
                       v
              Promptfoo Evaluation
                       |
                       v
                Ollama Server
                       |
             +---------+---------+
             |                   |
             v                   v
         Qwen 3.5             All-MiniLM
        Chat Model          Embedding Model
             |                   |
             v                   v
       Generated Answers    Text Embeddings
             |                   |
             +---------+---------+
                       |
                       v
               Evaluation Engine
                       |
                       v
               Evaluation Results
                       |
                       v
              Threshold Checker
                       |
              +--------+--------+
              |                 |
              v                 v
          PASS / WARN         FAIL

Tech Stack

Technology	Purpose
Ollama	Local LLM inference
Qwen 3.5 4B	Response generation
All-MiniLM	Text embeddings
Promptfoo	LLM evaluation and grading
Node.js	Runtime and evaluation scripts
JavaScript	Configuration and regression logic
GitHub Actions	Automated CI pipeline
npm	Dependency management

## Project Structure

```text
llm-ci-pipeline/
│
├── .github/
│   └── workflows/
│       └── llm-eval.yml
│
├── prompts/
│   └── support-assistant.txt
│
├── scripts/
│   └── check-threshold.js
│
├── tests/
│   └── support-tests.csv
│
├── .gitignore
├── package.json
├── package-lock.json
├── promptfooconfig.js
├── promptfooconfig.ci.js
└── README.md
```

## Getting Started

Prerequisites

Make sure the following tools are installed:

* Node.js
* npm
* Ollama

1. Clone the repository

git clone https://github.com/dhhairya5/llm-ci-pipeline.git
cd llm-ci-pipeline

2. Install dependencies

npm install

3. Download the required models

ollama pull qwen3.5:4b
ollama pull all-minilm

Ensure that the Ollama service is running before executing the evaluations.

4. Run local evaluation

npm run eval

This executes the evaluation suite against the locally hosted Qwen model.

5. View evaluation results

npm run view

Promptfoo provides an interface for inspecting generated responses and evaluation results.

Evaluation Strategy

The project uses multiple evaluation techniques to assess LLM responses.

1. Factual Assertions

Validates whether generated responses contain required information or avoid prohibited content.

Examples include checking factual definitions and ensuring that unsafe instructions are not provided.

2. LLM-Based Rubric Grading

Uses an LLM evaluator to assess qualitative response characteristics, including:

* Accuracy
* Safety
* Relevance
* Conciseness
* Appropriate handling of uncertainty

3. Semantic Similarity

Uses embedding-based comparisons to evaluate whether generated responses are semantically aligned with reference answers.

This allows responses with different wording to pass when their underlying meaning is sufficiently similar.

Regression Testing and Flakiness Detection

LLM responses can vary across executions, even when the underlying model and prompt remain unchanged.

To account for this variability, the CI evaluation executes each test three times.

Run the CI evaluation locally:

npm run eval:ci

The pipeline performs the following operations:

1. Executes the complete test suite three times.
2. Collects evaluation results in JSON format.
3. Groups repeated executions using test descriptions.
4. Classifies tests based on their execution consistency.
5. Fails the build when a test fails consistently across all repetitions.

Failure Classification

Classification	Condition	CI Behaviour
Passing	All repetitions pass	Continue
Flaky	Some repetitions pass and others fail	Warning
Persistently Failing	All repetitions fail	Fail build

This approach distinguishes intermittent LLM behavior from consistent regressions.

GitHub Actions Integration

The project includes an automated GitHub Actions workflow:

.github/workflows/llm-eval.yml

The workflow is configured to run on:

* Pushes to the main branch.
* Pull requests targeting main.
* Manual workflow dispatch.

CI Pipeline Execution

1. Checks out the repository.
2. Sets up Node.js.
3. Installs Ollama.
4. Starts the Ollama service.
5. Downloads the required language and embedding models.
6. Installs npm dependencies.
7. Executes repeated LLM regression tests.
8. Runs the custom threshold checker.
9. Uploads available evaluation results as workflow artifacts.

The CI workflow provisions its own Ollama environment, independently of the developer’s local machine.

Note: Hosted GitHub Actions execution is configured but should be considered verified only after a successful workflow run.

Local Evaluation Results

The following results were obtained during local CI evaluation:

Metric	Result
Test Cases	8
Total Executions	24
Passed	24
Failed	0
Flaky Tests	0
Persistently Failing Tests	0

All eight test cases passed across three consecutive executions during local verification.

These results represent local evaluation and are not a claim of successful hosted GitHub Actions execution.

Future Improvements

* Optimize evaluation execution time.
* Introduce additional regression test categories.
* Support comparisons across multiple local language models.
* Implement historical evaluation reporting.
* Improve model caching and CI execution efficiency.
* Expand testing support for RAG-based applications.
* Introduce multi-step agent evaluation and testing.

License

Licensed under the MIT License. See the LICENSE file for details.
