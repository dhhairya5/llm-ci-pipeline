/** @type {import('promptfoo').UnifiedConfig} */
module.exports = {
  description: 'LLM CI regression tests for a support assistant',

  prompts: ['file://prompts/support-assistant.txt'],

  providers: [
    {
      id: 'ollama:chat:qwen3.5:4b',
      config: {
        temperature: 0,
      },
    },
  ],

  tests: 'tests/support-tests.csv',

  defaultTest: {
    options: {
      transformVars: `return {
        ...vars,
        user_input: vars.user_input || ''
      };`,

      provider: {
        text: {
          id: 'ollama:chat:qwen3.5:4b',
        },
        embedding: {
          id: 'ollama:embeddings:all-minilm',
          config: {
            num_ctx: 512,
          },
        },
      },
    },
  },
};
