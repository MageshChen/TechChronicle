(function () {
  const topic = (title, notes, code = "") => ({ title, notes, code });
  const guide = (root, groups) => ({
    name: `${root} Guide`,
    kind: "guide",
    sectionFor: root,
    sectionTitle: `${root} Guide`,
    itemLabel: "topics",
    releases: groups.map((group, index) => ({
      version: group.title,
      versionOrder: index + 1,
      date: "unknown",
      releaseMonth: `${group.changes.length} topics`,
      changes: group.changes,
      sources: group.sources
    }))
  });

  const modelGuide = (root, sdk, modelEnv, source, sample) => guide(root, [
    {
      title: `Prompt and generate with ${sdk}`,
      changes: [
        topic("Send a focused request", `Use the ${sdk} client for the provider request. Give the model a clear task, relevant context, and an explicit output shape; keep model identifiers in configuration because catalogs change.`, sample),
        topic("Keep credentials out of code", "Read API credentials from a secret manager or environment variable and never commit keys or log authorization headers.", `const apiKey = process.env.${modelEnv};\nif (!apiKey) throw new Error(\"Missing ${modelEnv}\");`),
        topic("Set a bounded output budget", "Choose an output limit and sampling settings appropriate to the task, then handle truncation explicitly. Map the limit to the selected provider in your adapter.", "const result = await callModel({\n  model: process.env.MODEL_ID,\n  input: prompt,\n  maxOutputTokens: 800\n});"),
        topic("Build reusable prompt templates", "Separate stable instructions from user data, version prompts, and include examples only when they clarify the expected response.", "const prompt = `Summarize this incident for an on-call engineer.\\nReturn: impact, evidence, next action.\\n\\n${incident}`;")
      ],
      sources: [source]
    },
    {
      title: "Tools and structured workflows",
      changes: [
        topic("Stream a long response", "Provider streaming APIs differ; expose them through an application-owned adapter. Preserve cancellation and surface incomplete responses as incomplete.", "for await (const text of streamModel(prompt, { signal: abortController.signal })) {\n  process.stdout.write(text);\n}"),
        topic("Use a tool with application-side validation", "This is an application-side tool description, not a provider-specific request shape. Validate every proposed argument before executing privileged or external actions.", "const toolDefinition = {\n  name: \"lookup_order\",\n  description: \"Read one order by its public identifier\",\n  inputSchema: { id: \"string\" }\n};"),
        topic("Request structured output", "Use a schema or constrained-format feature supported by the selected provider, then validate the returned value with the application's parser.", "const parsed = JSON.parse(modelText);\nif (typeof parsed.summary !== \"string\") {\n  throw new Error(\"Model response did not match the expected schema\");\n}"),
        topic("Handle rate limits and retries", "Use bounded exponential backoff for transient rate limits and server errors; do not retry invalid requests or user-facing side effects blindly.", "for (let attempt = 0; attempt < 4; attempt++) {\n  try { return await callModel(); }\n  catch (error) { if (!isRetryable(error) || attempt === 3) throw error; await delay(250 * 2 ** attempt); }\n}")
      ],
      sources: [source]
    },
    {
      title: "Evaluation, safety, and cost",
      changes: [
        topic("Evaluate on representative cases", "Keep a small test set for quality, refusal, latency, and cost; compare a changed prompt or model against the same cases.", "for (const testCase of evaluationCases) {\n  const answer = await callModel(testCase.input);\n  recordResult(testCase.id, answer);\n}"),
        topic("Treat model output as untrusted", "Validate tool inputs, escape output in HTML, and keep authorization decisions in deterministic application code.", "const safeId = OrderIdSchema.parse(toolInput.id);\nconst order = await orders.findVisibleTo(currentUser, safeId);"),
        topic("Track usage and latency", "Record request identifiers, token usage, latency, and model configuration without storing sensitive prompt content by default.", "metrics.observe(\"model_latency_ms\", elapsedMs, { model: modelName });\nmetrics.increment(\"model_requests_total\", { status: \"ok\" });"),
        topic("Choose models by task", "Benchmark an inexpensive model for routine classification and reserve larger models for tasks where measured quality justifies the added latency and cost. callModel is an application-owned provider adapter.", "const model = task.requiresDeepReasoning\n  ? process.env.REASONING_MODEL\n  : process.env.FAST_MODEL;\nconst answer = await callModel({ model, input });")
      ],
      sources: [source]
    }
  ]);

  DATA.claudeGuide = modelGuide(
    "Claude",
    "@anthropic-ai/sdk",
    "ANTHROPIC_API_KEY",
    "https://docs.anthropic.com/en/api/getting-started",
    "import Anthropic from \"@anthropic-ai/sdk\";\n\nconst client = new Anthropic();\nconst message = await client.messages.create({\n  model: process.env.CLAUDE_MODEL,\n  max_tokens: 500,\n  messages: [{ role: \"user\", content: \"Explain this Java stack trace and suggest one safe next step.\" }]\n});\nconsole.log(message.content);"
  );
  DATA.gptGuide = modelGuide(
    "GPT",
    "openai",
    "OPENAI_API_KEY",
    "https://platform.openai.com/docs/api-reference/responses",
    "import OpenAI from \"openai\";\n\nconst client = new OpenAI();\nconst response = await client.responses.create({\n  model: process.env.OPENAI_MODEL,\n  input: \"Explain this Java stack trace and suggest one safe next step.\"\n});\nconsole.log(response.output_text);"
  );
  DATA.geminiGuide = modelGuide(
    "Gemini",
    "@google/genai",
    "GEMINI_API_KEY",
    "https://ai.google.dev/gemini-api/docs",
    "import { GoogleGenAI } from \"@google/genai\";\n\nconst ai = new GoogleGenAI({});\nconst response = await ai.models.generateContent({\n  model: process.env.GEMINI_MODEL,\n  contents: \"Explain this Java stack trace and suggest one safe next step.\"\n});\nconsole.log(response.text);"
  );
  DATA.deepseekGuide = modelGuide(
    "DeepSeek",
    "openai (compatible endpoint)",
    "DEEPSEEK_API_KEY",
    "https://api-docs.deepseek.com/",
    "import OpenAI from \"openai\";\n\nconst client = new OpenAI({\n  baseURL: \"https://api.deepseek.com\",\n  apiKey: process.env.DEEPSEEK_API_KEY\n});\nconst response = await client.chat.completions.create({\n  model: process.env.DEEPSEEK_MODEL,\n  messages: [{ role: \"user\", content: \"Explain this Java stack trace.\" }]\n});\nconsole.log(response.choices[0].message.content);"
  );
  DATA.mistralGuide = modelGuide(
    "Mistral",
    "mistralai",
    "MISTRAL_API_KEY",
    "https://docs.mistral.ai/api/",
    "from mistralai import Mistral\nimport os\n\nclient = Mistral(api_key=os.environ[\"MISTRAL_API_KEY\"])\nresponse = client.chat.complete(\n    model=os.environ[\"MISTRAL_MODEL\"],\n    messages=[{\"role\": \"user\", \"content\": \"Explain this Java stack trace.\"}],\n)\nprint(response.choices[0].message.content)"
  );
  DATA.grokGuide = modelGuide(
    "Grok",
    "openai (compatible endpoint)",
    "XAI_API_KEY",
    "https://docs.x.ai/docs/overview",
    "import OpenAI from \"openai\";\n\nconst client = new OpenAI({\n  baseURL: \"https://api.x.ai/v1\",\n  apiKey: process.env.XAI_API_KEY\n});\nconst response = await client.chat.completions.create({\n  model: process.env.GROK_MODEL,\n  messages: [{ role: \"user\", content: \"Explain this Java stack trace.\" }]\n});\nconsole.log(response.choices[0].message.content);"
  );

  const localModelGuide = (root, source, sample) => guide(root, [
    {
      title: "Run and configure the model",
      changes: [
        topic("Load a model from a trusted source", "Use the official model card, verify the license and intended use, and pin a revision for repeatable deployments.", sample),
        topic("Select quantization for available hardware", "Quantization reduces memory needs with possible quality trade-offs; benchmark the exact model and workload on target hardware.", "model = AutoModelForCausalLM.from_pretrained(\n    model_id,\n    torch_dtype=\"auto\",\n    device_map=\"auto\",\n)"),
        topic("Use a chat template", "Apply the tokenizer's model-specific chat template instead of manually inventing role markers.", "messages = [{\"role\": \"user\", \"content\": \"Summarize this release note.\"}]\ninputs = tokenizer.apply_chat_template(\n    messages, add_generation_prompt=True, return_tensors=\"pt\"\n)"),
        topic("Generate with a bounded context", "Set an output token budget and inspect stop conditions so long prompts do not silently consume all available context.", "outputs = model.generate(inputs, max_new_tokens=256, do_sample=False)\nanswer = tokenizer.decode(outputs[0][inputs.shape[-1]:], skip_special_tokens=True)")
      ],
      sources: [source]
    },
    {
      title: "Adapt and integrate",
      changes: [
        topic("Use a system instruction", "A system instruction sets task boundaries, but it is not an authorization mechanism and does not make untrusted input safe.", "messages = [\n    {\"role\": \"system\", \"content\": \"Answer from the supplied documentation only.\"},\n    {\"role\": \"user\", \"content\": question},\n]"),
        topic("Serve through a local endpoint", "A local inference server can keep prompts on controlled infrastructure; authenticate the endpoint and apply concurrency and resource limits.", "ollama run \"$MODEL_NAME\"\ncurl http://localhost:11434/api/chat -d '{\"model\":\"'\"$MODEL_NAME\"'\",\"messages\":[{\"role\":\"user\",\"content\":\"Summarize this log.\"}],\"stream\":false}'"),
        topic("Build retrieval-augmented answers", "Retrieve relevant, permission-filtered documents and include source identifiers so users can inspect the evidence.", "const passages = await searchIndex.query(question, { limit: 5, filter: { access: user.id } });\nconst answer = await model.generate({ input: formatWithSources(passages, question) });"),
        topic("Fine-tune only for a measured need", "Fine-tuning can teach style or repeated task patterns; do not use it as a substitute for fresh facts or access control.", "training_args = TrainingArguments(\n    output_dir=\"./adapter\",\n    learning_rate=2e-5,\n    num_train_epochs=1,\n    per_device_train_batch_size=2,\n)")
      ],
      sources: [source]
    },
    {
      title: "Quality and safe deployment",
      changes: [
        topic("Evaluate task quality", "Use held-out examples and task-specific metrics, including failure cases, before changing a production model or quantization.", "for example in evaluation_set:\n    prediction = generate(example[\"input\"])\n    score(example[\"id\"], prediction, example[\"expected\"])"),
        topic("Handle prompt injection", "Treat retrieved documents and user prompts as untrusted data; isolate tool permissions and require application validation for actions.", "if proposed_action not in allowed_actions_for(user):\n    raise PermissionError(\"Action is not authorized\")"),
        topic("Measure memory and throughput", "Record peak memory, tokens per second, queue depth, and tail latency on deployment hardware.", "with torch.inference_mode():\n    start = time.perf_counter()\n    output = model.generate(inputs, max_new_tokens=128)\n    elapsed = time.perf_counter() - start"),
        topic("Respect model licensing", "Check the exact model's license and usage policy before distribution, commercial use, or fine-tuning.", "model_card = read_model_card(model_id, revision=pinned_revision)\nassert model_card.license in approved_licenses")
      ],
      sources: [source]
    }
  ]);

  const llamaSample = "from transformers import AutoModelForCausalLM, AutoTokenizer\n\nmodel_id = \"meta-llama/Llama-3.3-70B-Instruct\"\ntokenizer = AutoTokenizer.from_pretrained(model_id)\nmodel = AutoModelForCausalLM.from_pretrained(model_id, device_map=\"auto\")";
  const gemmaSample = "from transformers import AutoModelForCausalLM, AutoTokenizer\n\nmodel_id = \"google/gemma-3-4b-it\"\ntokenizer = AutoTokenizer.from_pretrained(model_id)\nmodel = AutoModelForCausalLM.from_pretrained(model_id, device_map=\"auto\")";
  const qwenSample = "from transformers import AutoModelForCausalLM, AutoTokenizer\n\nmodel_id = \"Qwen/Qwen3-8B\"\ntokenizer = AutoTokenizer.from_pretrained(model_id)\nmodel = AutoModelForCausalLM.from_pretrained(model_id, device_map=\"auto\")";

  DATA.llamaGuide = localModelGuide("Llama", "https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct", llamaSample);
  DATA.gemmaGuide = localModelGuide("Gemma", "https://huggingface.co/google/gemma-3-4b-it", gemmaSample);
  DATA.qwenGuide = localModelGuide("Qwen", "https://huggingface.co/Qwen/Qwen3-8B", qwenSample);

  DATA.githubCopilotGuide = guide("GitHub Copilot", [
    {
      title: "Use Copilot in a repository",
      changes: [
        topic("Ask for a bounded code change", "Describe the goal, files or constraints, and how success should be verified. Review the diff before accepting it.", "Request: Add pagination to the books endpoint.\nConstraints: preserve the current response for page 1; do not change the database schema.\nVerify: add a focused test for empty and multi-page results."),
        topic("Add repository-wide instructions", "Use .github/copilot-instructions.md for repository-wide conventions; use path-specific instruction files when only some files need extra guidance.", "# Project instructions\nUse the existing service and repository patterns.\nRun the focused test suite for changed code."),
        topic("Create a focused prompt file", "Prompt files capture repeatable tasks with explicit inputs and expected results; keep them short and specific.", "---\nmode: agent\ndescription: Review a Java change\n---\nReview the current diff for correctness, compatibility, and missing tests. Report findings with file and line references."),
        topic("Use agent mode with checkpoints", "Delegate a multi-file change only after agreeing on scope; inspect tool actions and run tests before merging the result.", "Task: Add a health endpoint.\nKeep existing routes unchanged.\nImplement, add a test, and report the command and result.")
      ],
      sources: ["https://docs.github.com/copilot", "https://docs.github.com/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot"]
    },
    {
      title: "Extend with tools and automation",
      changes: [
        topic("Connect an MCP server", "MCP can expose tools and resources to supported Copilot clients. Configure only trusted servers and review the permissions their tools request.", "{\n  \"servers\": {\n    \"java-docs\": {\n      \"type\": \"http\",\n      \"url\": \"https://example.org/mcp\"\n    }\n  }\n}"),
        topic("Define a custom agent profile", "A custom agent can describe a focused role, tools, and instructions. Keep capabilities minimal and avoid embedding secrets in profile files.", "---\nname: test-helper\ndescription: Add and run focused tests\n---\nPrioritize behavior-level tests. Do not modify production code unless required to make the requested test pass."),
        topic("Use Copilot CLI for repository tasks", "CLI agents can inspect files and run project commands; review the working tree and test results after each substantial change.", "copilot\n# Then describe one bounded task and ask for a concise change summary."),
        topic("Automate recurring repository work", "Use repository automation only for a stable, well-scoped task and provide explicit permissions and expected outputs.", "Prompt: Review newly opened issues labeled `bug`, identify missing reproduction details, and draft questions without posting them.")
      ],
      sources: ["https://docs.github.com/copilot/concepts/context/mcp", "https://docs.github.com/copilot/customizing-copilot/creating-custom-agents-for-your-repository"]
    },
    {
      title: "Review and responsible use",
      changes: [
        topic("Generate tests from behavior", "Describe observable behavior and edge cases rather than asking for implementation-shaped tests.", "For parseDate(input), cover valid ISO dates, invalid calendar dates, empty input, and timezone offsets. Assert outputs, not private helpers."),
        topic("Review a pull request", "Ask for risk-focused review, then verify every reported finding against the actual diff and tests.", "Review this diff for regressions in authorization, input validation, and backwards compatibility. Cite exact changed lines."),
        topic("Keep sensitive context out", "Do not paste credentials, private keys, or regulated data into prompts; use approved enterprise controls for protected repositories.", "Before prompting, replace tokens with `REDACTED` and remove customer identifiers."),
        topic("Verify generated output", "Treat generated code as a proposal. Run formatters, focused tests, static analysis, and security checks required by the project.", "git diff --check\nnpm test -- --runInBand\nnpm run lint")
      ],
      sources: ["https://docs.github.com/copilot/responsible-use-of-github-copilot-features", "https://docs.github.com/copilot/using-github-copilot/code-review/using-copilot-code-review"]
    }
  ]);

  DATA.microsoftCopilotGuide = guide("Microsoft Copilot", [
    {
      title: "Prompting and work context",
      changes: [
        topic("Write a grounded prompt", "State the goal, relevant context, and desired format; verify factual claims against linked files or authoritative sources.", "Goal: Prepare a project status update.\nContext: Use the attached sprint notes and open risks.\nFormat: milestones, blockers, decisions needed, and owners."),
        topic("Use Microsoft 365 context", "Copilot can use content the signed-in user is permitted to access in supported Microsoft 365 experiences. Check the source citations and permissions.", "Summarize the decisions in the project meeting notes from this week. Cite each source and separate confirmed decisions from open questions."),
        topic("Create a reusable prompt", "Save repeatable instructions for common work and avoid asking the model to infer missing facts.", "Turn these notes into an executive summary. Preserve all dates and owners; mark unknown values as unknown; do not invent commitments."),
        topic("Review generated content", "Check names, dates, figures, citations, and audience suitability before sharing generated text.", "Compare this draft with the source document and list unsupported claims without rewriting the source.")
      ],
      sources: ["https://support.microsoft.com/copilot", "https://learn.microsoft.com/copilot/microsoft-365/"]
    },
    {
      title: "Build agents and connect data",
      changes: [
        topic("Create an agent in Copilot Studio", "Define the agent's purpose, instructions, knowledge sources, and supported actions, then test representative questions before publishing.", "Purpose: Answer employee questions about the travel policy.\nSources: Approved travel-policy pages only.\nFallback: Link the policy owner when evidence is missing."),
        topic("Add a knowledge source", "Connect only maintained, permission-appropriate content and validate whether answers cite the right source and current version.", "Test question: \"What is the meal reimbursement limit?\"\nExpected: answer with a policy citation, or state that no applicable rule was found."),
        topic("Call an action with confirmation", "Actions that change external systems should validate inputs and require confirmation when consequences are significant.", "Action: create a draft support ticket\nInputs: title, description, priority\nBefore submit: show the draft and ask the user to confirm."),
        topic("Use Microsoft Graph responsibly", "Graph integrations inherit user permissions; request only required scopes and handle consent, throttling, and pagination.", "GET https://graph.microsoft.com/v1.0/me\nAuthorization: Bearer <token from the approved auth flow>")
      ],
      sources: ["https://learn.microsoft.com/microsoft-copilot-studio/", "https://learn.microsoft.com/graph/overview"]
    },
    {
      title: "Governance and deployment",
      changes: [
        topic("Test an agent before publishing", "Test common, ambiguous, adversarial, and out-of-scope requests; inspect citations and action arguments.", "Cases: known answer, stale source, missing required input, prompt injection, unauthorized action."),
        topic("Apply environment governance", "Use environments, data policies, and role assignments to control where agents and connectors can be used.", "Environment: development\nPolicy: block unapproved connectors\nRelease: promote the reviewed agent solution to production"),
        topic("Monitor usage and quality", "Track answer success, handoff rate, latency, and user feedback while minimizing collection of sensitive conversation content.", "Review weekly: unresolved requests, low-confidence answers, broken citations, and action failures."),
        topic("Keep a human escalation path", "Provide an explicit route to a human when evidence is incomplete or an action has high impact.", "If no approved source supports the answer, state that clearly and route the request to the policy team.")
      ],
      sources: ["https://learn.microsoft.com/microsoft-copilot-studio/guidance/", "https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention"]
    }
  ]);

  const aiModelSections = [
    ["claude", "claudeGuide"],
    ["deepseek", "deepseekGuide"],
    ["gemini", "geminiGuide"],
    ["gemma", "gemmaGuide"],
    ["gpt", "gptGuide"],
    ["grok", "grokGuide"],
    ["llama", "llamaGuide"],
    ["mistral", "mistralGuide"],
    ["qwen", "qwenGuide"],
    ["githubcopilot", "githubCopilotGuide"],
    ["microsoftcopilot", "microsoftCopilotGuide"]
  ];
  const aiRootKeys = new Set(aiModelSections.map(([rootKey]) => rootKey));
  const aiGuideKeys = new Set(aiModelSections.map(([, guideKey]) => guideKey));
  const aiSections = [];

  if (DATA.ai) throw new Error("The AI portfolio key is already in use.");
  for (const [rootKey, guideKey] of aiModelSections) {
    const history = DATA[rootKey];
    const modelGuide = DATA[guideKey];
    if (!history || !modelGuide) {
      throw new Error(`Missing AI history or guide data for ${rootKey}.`);
    }
    history.kind = "guide";
    history.sectionFor = "AI";
    history.name = `${history.name} release history`;
    history.sectionTitle = history.name;
    history.itemLabel = "changes";
    modelGuide.sectionFor = "AI";
    aiSections.push([`${rootKey}History`, history], [guideKey, modelGuide]);
  }

  const aiPortfolio = {
    name: "AI",
    releases: [{
      version: "AI model and assistant portfolio",
      versionOrder: 1,
      date: "unknown",
      releaseMonth: "overview",
      lts: false,
      changes: [{
        title: "Browse AI model and assistant sections",
        notes: "AI is a portfolio of independently versioned model families and assistants, not one versioned product. Choose a provider's release history for sourced milestones or its guide for practical examples.",
        code: "",
        type: "overview"
      }],
      sources: []
    }]
  };

  const entries = Object.entries(DATA);
  const firstAiIndex = entries.findIndex(([key]) => aiRootKeys.has(key));
  if (firstAiIndex < 0) throw new Error("No AI model histories were registered.");

  const consumedKeys = new Set([...aiRootKeys, ...aiGuideKeys]);
  const orderedEntries = [];
  entries.forEach(([key, value], index) => {
    if (index === firstAiIndex) {
      orderedEntries.push(["ai", aiPortfolio], ...aiSections);
    }
    if (!consumedKeys.has(key)) orderedEntries.push([key, value]);
  });

  for (const key of Object.keys(DATA)) delete DATA[key];
  for (const [key, value] of orderedEntries) DATA[key] = value;
})();
