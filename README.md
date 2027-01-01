LLM CI Pipeline

A local LLM regression testing pipeline built with Ollama, Promptfoo and GitHub Actions.

The project evaluates LLM responses against predefined behavioral expectations and runs automated regression checks to catch failures before changes are merged.

Overview

LLM applications can produce different responses to the same input. Traditional exact-match testing is often insufficient to evaluate their behavior.

This project uses multiple evaluation techniques to test an LLM-powered support assistant:

* Factual correctness
* Policy and safety compliance
* Response quality and conciseness
* Semantic similarity

Each test is executed against a locally hosted language model, with automated grading and regression detection.

Tech Stack

Technology	Purpose
Ollama	Local LLM inference
Qwen 3.5 4B	Response generation
All-MiniLM	Text embeddings
Promptfoo	LLM evaluation and grading
Node.js	Evaluation scripts
GitHub Actions	Automated CI/CD
JavaScript	Configuration and threshold checking

Architecture

             Test Dataset
                  |
                  v
          Promptfoo Evaluation
                  |
                  v
          Ollama Local Server
                  |
          +-------+-------+
          |               |
          v               v
       Qwen 3.5       All-MiniLM
       Response       Embeddings
          |               |
          +-------+-------+
                  |
                  v
           Evaluation Engine
                  |
                  v
          Regression Results
                  |
                  v
        Threshold Checker
                  |
           +------+------+
           |             |
           v             v
          PASS          FAIL

Project Structure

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

Getting Started

Prerequisites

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

Make sure the Ollama service is running.

4. Run the evaluation

npm run eval

This executes the eight test cases against the locally hosted model.

5. View evaluation results

npm run view

Evaluation Strategy

The evaluation suite uses three main types of checks.

1. Factual assertions

Checks whether responses contain required information or avoid prohibited content.

2. LLM rubric grading

Uses an LLM-based evaluator to assess qualitative requirements such as response accuracy, safety and conciseness.

3. Semantic similarity

Uses embeddings to compare generated responses against reference definitions without requiring identical wording.

Regression Testing and Flakiness Detection

LLM responses can vary between executions, even when the underlying prompt and model remain unchanged.

To account for this, the CI evaluation executes each test three times.

npm run eval:ci

The evaluation pipeline:

1. Executes all test cases three times.
2. Collects individual evaluation results.
3. Groups repeated executions by test description.
4. Identifies passing, flaky and persistently failing tests.
5. Fails the build when a test fails consistently across all repetitions.

Failure classification

Classification	Condition	CI behavior
Passing	All repetitions pass	Continue
Flaky	Some repetitions pass	Warning
Persistently failing	All repetitions fail	Fail build

GitHub Actions Integration

The GitHub Actions workflow automates regression testing on:

* Pushes to the main branch
* Pull requests targeting main
* Manual workflow dispatch

The workflow:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs Ollama.
4. Downloads the required models.
5. Installs project dependencies.
6. Executes the regression test suite.
7. Runs the custom threshold checker.
8. Uploads evaluation results as a workflow artifact.

The hosted GitHub runner uses Ollama independently of the local development machine.

Test Results

Initial local evaluation:

Metric	Result
Test cases	8
Total executions	24
Passed	24
Failed	0
Flaky tests	0
Persistently failing tests	0

All eight test cases passed across three consecutive executions.

Future Improvements

* Reduce evaluation execution time.
* Introduce additional regression test categories.
* Compare multiple local language models.
* Add evaluation metrics and historical reporting.
* Improve CI caching and model reuse.
* Expand support for RAG and multi-step LLM applications.

License

This project is licensed under the MIT License. See the LICENSE file for details.
