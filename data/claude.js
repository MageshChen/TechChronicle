window.DATA = window.DATA || {};
DATA["claude"] = {
  "name": "Claude",
  "releases": [
    {
      "version": "Claude 1",
      "date": "2023-03-14",
      "releaseMonth": "2023-03",
      "lts": false,
      "changes": [
        {
          "title": "Initial models",
          "notes": "Anthropic offered Claude and Claude Instant. Instant was the faster, lighter option.",
          "code": "",
          "type": "added",
          "topics": [
            "Initial models"
          ]
        },
        {
          "title": "Access",
          "notes": "The assistant was available through a chat interface and the developer API.",
          "code": "",
          "type": "added",
          "topics": [
            "Access"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/introducing-claude"
      ],
      "versionOrder": 1
    },
    {
      "version": "Claude 1.3",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Earlier baseline",
          "notes": "The Claude 2 announcement identifies Claude 1.3 as the preceding comparison model. Its release date was not verified.",
          "code": "",
          "type": "added",
          "topics": [
            "Earlier baseline"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/claude-2"
      ],
      "versionOrder": 2
    },
    {
      "version": "Claude 2",
      "date": "2023-07-11",
      "releaseMonth": "2023-07",
      "lts": false,
      "changes": [
        {
          "title": "Long context",
          "notes": "The model accepted up to 100,000 input tokens per prompt.",
          "code": "",
          "type": "added",
          "topics": [
            "Long context"
          ]
        },
        {
          "title": "Public chat beta",
          "notes": "The announcement opened a public chat beta in the US and UK alongside API access.",
          "code": "",
          "type": "added",
          "topics": [
            "Public chat beta"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/claude-2"
      ],
      "versionOrder": 3
    },
    {
      "version": "Claude 2.1",
      "date": "2023-11-21",
      "releaseMonth": "2023-11",
      "lts": false,
      "changes": [
        {
          "title": "Context window",
          "notes": "The input limit increased to 200,000 tokens.",
          "code": "",
          "type": "added",
          "topics": [
            "Context window"
          ]
        },
        {
          "title": "System prompts",
          "notes": "Developers could supply system prompts to guide model behavior.",
          "code": "",
          "type": "added",
          "topics": [
            "System prompts"
          ]
        },
        {
          "title": "Tool use",
          "notes": "A beta API feature let developers describe tools for the model to request.",
          "code": "",
          "type": "added",
          "topics": [
            "Tool use"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/claude-2-1"
      ],
      "versionOrder": 4
    },
    {
      "version": "Claude 3",
      "versionOrder": 5,
      "date": "2024-03-04",
      "releaseMonth": "2024-03",
      "lts": false,
      "changes": [
        {
          "title": "Model family",
          "notes": "The Claude 3 family introduced Haiku, Sonnet and Opus tiers with image and text input.",
          "code": "",
          "type": "added",
          "topics": [
            "Model family"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/claude-3-family"
      ]
    },
    {
      "version": "Claude 3.5 Sonnet",
      "versionOrder": 6,
      "date": "2024-06-20",
      "releaseMonth": "2024-06",
      "lts": false,
      "changes": [
        {
          "title": "Artifacts",
          "notes": "The Claude product previewed an Artifacts workspace alongside the new Sonnet model.",
          "code": "",
          "type": "added",
          "topics": [
            "Artifacts"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/claude-3-5-sonnet"
      ]
    },
    {
      "version": "Claude 3.7 Sonnet",
      "versionOrder": 7,
      "date": "2025-02-24",
      "releaseMonth": "2025-02",
      "lts": false,
      "changes": [
        {
          "title": "Extended thinking",
          "notes": "The model offered a choice of standard responses or extended thinking.",
          "code": "",
          "type": "added",
          "topics": [
            "Extended thinking"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/claude-3-7-sonnet"
      ]
    },
    {
      "version": "Claude 4",
      "versionOrder": 8,
      "date": "2025-05-22",
      "releaseMonth": "2025-05",
      "lts": false,
      "changes": [
        {
          "title": "Opus and Sonnet",
          "notes": "Claude 4 introduced Opus 4 and Sonnet 4 for coding and longer tasks.",
          "code": "",
          "type": "added",
          "topics": [
            "Opus and Sonnet"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/claude-4"
      ]
    },
    {
      "version": "Claude Sonnet 4.5",
      "date": "2025-09-29",
      "releaseMonth": "2025-09",
      "lts": false,
      "changes": [
        {
          "title": "Longer tasks",
          "notes": "Sonnet 4.5 focused on coding and multi-step work, with associated updates to agent tooling.",
          "type": "added",
          "code": "",
          "topics": [
            "Longer tasks"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/claude-sonnet-4-5"
      ],
      "versionOrder": 9
    },
    {
      "version": "Claude Opus 4.5",
      "date": "2025-11-24",
      "releaseMonth": "2025-11",
      "lts": false,
      "changes": [
        {
          "title": "Opus update",
          "notes": "Opus 4.5 targeted complex reasoning and multi-step work.",
          "type": "added",
          "code": "",
          "topics": [
            "Opus update"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/claude-opus-4-5"
      ],
      "versionOrder": 10
    },
    {
      "version": "Claude Opus 4.6",
      "date": "2026-02-05",
      "releaseMonth": "2026-02",
      "lts": false,
      "changes": [
        {
          "title": "Adaptive thinking",
          "notes": "Opus 4.6 introduced adaptive thinking and effort controls.",
          "type": "added",
          "code": "",
          "topics": [
            "Adaptive thinking"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/claude-opus-4-6"
      ],
      "versionOrder": 11
    },
    {
      "version": "Claude Sonnet 4.6",
      "date": "2026-02-17",
      "releaseMonth": "2026-02",
      "lts": false,
      "changes": [
        {
          "title": "Context window",
          "notes": "Sonnet 4.6 offered a one-million-token context window in beta.",
          "type": "added",
          "code": "",
          "topics": [
            "Context window"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/news/claude-sonnet-4-6"
      ],
      "versionOrder": 12
    },
    {
      "version": "Claude Haiku 5.5",
      "versionOrder": 13,
      "date": "2026-10-07",
      "releaseMonth": "2026-10",
      "lts": false,
      "changes": [
        {
          "title": "Fast small model with adjustable effort",
          "notes": "Haiku 5.5 targets high-volume, cost-sensitive tasks such as summarization, classification, and subagent work. It is the first Haiku model with adjustable effort, and Anthropic says it costs about 75% less to run than Haiku 4.5 on average.",
          "type": "added",
          "code": "import Anthropic from \"@anthropic-ai/sdk\";\nconst client = new Anthropic();\n\nconst message = await client.messages.create({\n  model: \"claude-haiku-5-5\",\n  max_tokens: 256,\n  messages: [{ role: \"user\", content: \"Summarize this report.\" }]\n});",
          "topics": [
            "Haiku",
            "Adjustable effort",
            "Cost",
            "Subagents"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/claude-haiku-5-5"
      ]
    },
    {
      "version": "Claude Fable 5.2",
      "versionOrder": 14,
      "date": "2026-11-09",
      "releaseMonth": "2026-11",
      "lts": false,
      "changes": [
        {
          "title": "Improved technical reasoning and coding",
          "notes": "Fable 5.2 improved coding, reasoning, vision, and communication over Fable 5.1. Anthropic reports outputs up to 30% faster than Fable 5.1 and offers an optional fast mode that can increase token-generation speed by up to 2.5 times.",
          "type": "added",
          "code": "import Anthropic from \"@anthropic-ai/sdk\";\nconst client = new Anthropic();\n\nconst message = await client.messages.create({\n  model: \"claude-fable-5-2\",\n  max_tokens: 256,\n  messages: [{ role: \"user\", content: \"Review this design proposal.\" }]\n});",
          "topics": [
            "Fable",
            "Coding",
            "Reasoning",
            "Vision",
            "Fast mode"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/claude-fable-and-mythos-5-2"
      ]
    },
    {
      "version": "Claude Opus and Sonnet 5.6",
      "date": "2026-12-21",
      "releaseMonth": "2026-12",
      "lts": false,
      "changes": [
        {
          "title": "Model updates",
          "notes": "Anthropic introduced Opus 5.6 and Sonnet 5.6, with updates to reasoning and visual tasks.",
          "type": "added",
          "code": "",
          "topics": [
            "Model updates"
          ]
        }
      ],
      "sources": [
        "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
      ],
      "versionOrder": 15
    }
  ]
};
