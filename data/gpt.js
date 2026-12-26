window.DATA = window.DATA || {};
DATA["gpt"] = {
  "name": "GPT",
  "releases": [
    {
      "version": "GPT-1 research",
      "date": "2018-06-11",
      "releaseMonth": "2018-06",
      "lts": false,
      "changes": [
        {
          "title": "Pretraining and fine-tuning",
          "notes": "The research trained a transformer on text, then fine-tuned it on smaller labeled datasets for language tasks.",
          "code": "",
          "type": "added",
          "topics": [
            "Pretraining and fine-tuning"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/language-unsupervised/"
      ],
      "versionOrder": 1
    },
    {
      "version": "GPT-2 research",
      "date": "2019-02-14",
      "releaseMonth": "2019-02",
      "lts": false,
      "changes": [
        {
          "title": "Text generation",
          "notes": "GPT-2 predicted the next word from a large web-text dataset and could perform some tasks without task-specific training. The initial announcement released a smaller model.",
          "code": "",
          "type": "added",
          "topics": [
            "Text generation"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/better-language-models/"
      ],
      "versionOrder": 2
    },
    {
      "version": "GPT-3 research",
      "date": "2020-05-28",
      "releaseMonth": "2020-05",
      "lts": false,
      "changes": [
        {
          "title": "Few-shot learning",
          "notes": "The research supplied examples in the text prompt to demonstrate tasks without updating model weights.",
          "code": "",
          "type": "added",
          "topics": [
            "Few-shot learning"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/language-models-are-few-shot-learners/"
      ],
      "versionOrder": 3
    },
    {
      "version": "GPT-3.5 / ChatGPT preview",
      "date": "2022-11-30",
      "releaseMonth": "2022-11",
      "lts": false,
      "changes": [
        {
          "title": "Conversational preview",
          "notes": "ChatGPT launched as a research preview for dialogue, including follow-up questions. The initial post describes its relationship to instruction tuning.",
          "code": "",
          "type": "added",
          "topics": [
            "Conversational preview"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/chatgpt/"
      ],
      "versionOrder": 4
    },
    {
      "version": "GPT-3.5 Turbo",
      "date": "2023-03-01",
      "releaseMonth": "2023-03",
      "lts": false,
      "changes": [
        {
          "title": "Chat API",
          "notes": "The GPT-3.5 Turbo API made the chat model available to developers. The launch was announced in March 2023.",
          "code": "",
          "type": "added",
          "topics": [
            "Chat API"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/introducing-chatgpt-and-whisper-apis/"
      ],
      "versionOrder": 5
    },
    {
      "version": "GPT-4",
      "versionOrder": 6,
      "date": "2023-03-14",
      "releaseMonth": "2023-03",
      "lts": false,
      "changes": [
        {
          "title": "Multimodal input",
          "notes": "GPT-4 was described as accepting text and images and producing text; availability varied by product.",
          "code": "",
          "type": "added",
          "topics": [
            "Multimodal input"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/gpt-4-research/"
      ]
    },
    {
      "version": "GPT-4o",
      "versionOrder": 7,
      "date": "2024-05-13",
      "releaseMonth": "2024-05",
      "lts": false,
      "changes": [
        {
          "title": "Omni model",
          "notes": "GPT-4o introduced a model designed across text, audio and vision modalities. Product rollout was staged.",
          "code": "",
          "type": "added",
          "topics": [
            "Omni model"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/hello-gpt-4o/"
      ]
    },
    {
      "version": "GPT-4.1",
      "versionOrder": 8,
      "date": "2025-04-14",
      "releaseMonth": "2025-04",
      "lts": false,
      "changes": [
        {
          "title": "API model family",
          "notes": "GPT-4.1, mini and nano were introduced in the API with improved instruction following and long context support.",
          "code": "",
          "type": "added",
          "topics": [
            "API model family"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/gpt-4-1/"
      ]
    },
    {
      "version": "GPT-5",
      "versionOrder": 9,
      "date": "2025-08-07",
      "releaseMonth": "2025-08",
      "lts": false,
      "changes": [
        {
          "title": "Unified system",
          "notes": "GPT-5 combined a fast response model, a reasoning model and a router.",
          "code": "",
          "type": "added",
          "topics": [
            "Unified system"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/introducing-gpt-5/"
      ]
    },
    {
      "version": "GPT-5.2",
      "versionOrder": 10,
      "date": "2025-12-11",
      "releaseMonth": "2025-12",
      "lts": false,
      "changes": [
        {
          "title": "Professional workloads",
          "notes": "The GPT-5.2 series focused on longer professional tasks and structured work.",
          "code": "",
          "type": "added",
          "topics": [
            "Professional workloads"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/introducing-gpt-5-2/"
      ]
    },
    {
      "version": "GPT-5.3-Codex",
      "date": "2026-02-05",
      "releaseMonth": "2026-02",
      "lts": false,
      "changes": [
        {
          "title": "Coding and computer work",
          "notes": "The model combined coding capabilities with broader computer-based tasks.",
          "type": "added",
          "code": "",
          "topics": [
            "Coding and computer work"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/introducing-gpt-5-3-codex/"
      ],
      "versionOrder": 11
    },
    {
      "version": "GPT-5.4",
      "date": "2026-03-05",
      "releaseMonth": "2026-03",
      "lts": false,
      "changes": [
        {
          "title": "Professional work",
          "notes": "The main reasoning model incorporated coding capabilities from GPT-5.3-Codex and improved tool discovery.",
          "type": "added",
          "code": "",
          "topics": [
            "Professional work"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/introducing-gpt-5-4/"
      ],
      "versionOrder": 12
    },
    {
      "version": "GPT-5.5",
      "date": "2026-04-23",
      "releaseMonth": "2026-04",
      "lts": false,
      "changes": [
        {
          "title": "Workflows",
          "notes": "OpenAI introduced a model aimed at completing multi-step computer work. API availability followed on April 24.",
          "type": "added",
          "code": "",
          "topics": [
            "Workflows"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/introducing-gpt-5-5/"
      ],
      "versionOrder": 13
    },
    {
      "version": "GPT-5.6 Sol / Terra / Luna",
      "date": "2026-07-09",
      "releaseMonth": "2026-07",
      "lts": false,
      "changes": [
        {
          "title": "Model tiers",
          "notes": "Sol, Terra and Luna offered different capability and cost levels. Availability varies by product.",
          "type": "added",
          "code": "",
          "topics": [
            "Model tiers"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/gpt-5-6/"
      ],
      "versionOrder": 14
    },
    {
      "version": "GPT-6 Astra",
      "date": "2026-09-03",
      "releaseMonth": "2026-09",
      "lts": false,
      "changes": [
        {
          "title": "Long-running work",
          "notes": "Astra was released for reasoning, coding, research and document creation through the API.",
          "type": "added",
          "code": "",
          "topics": [
            "Long-running work"
          ]
        }
      ],
      "sources": [
        "https://developers.openai.com/api/docs/changelog"
      ],
      "versionOrder": 15
    },
    {
      "version": "GPT-6 Sol / Luna",
      "date": "2026-09-22",
      "releaseMonth": "2026-09",
      "lts": false,
      "changes": [
        {
          "title": "Model tiers",
          "notes": "OpenAI expanded the GPT-6 family with Sol and Luna options.",
          "type": "added",
          "code": "",
          "topics": [
            "Model tiers"
          ]
        }
      ],
      "sources": [
        "https://help.openai.com/en/articles/9624314-model-release-notes"
      ],
      "versionOrder": 16
    },
    {
      "version": "GPT-6.1 Sol",
      "date": "2026-09-29",
      "releaseMonth": "2026-09",
      "lts": false,
      "changes": [
        {
          "title": "Efficient reasoning",
          "notes": "Sol offered an additional option for professional work at lower cost than Astra.",
          "type": "added",
          "code": "",
          "topics": [
            "Efficient reasoning"
          ]
        }
      ],
      "sources": [
        "https://developers.openai.com/api/docs/changelog"
      ],
      "versionOrder": 17
    },
    {
      "version": "GPT-6.2 Astra / Sol",
      "date": "2026-11-17",
      "releaseMonth": "2026-11",
      "lts": false,
      "changes": [
        {
          "title": "API models",
          "notes": "Astra targeted complex work and Sol emphasized speed and cost. Both accepted text and image inputs through supported APIs.",
          "type": "added",
          "code": "from openai import OpenAI\nclient = OpenAI()\nresponse = client.responses.create(model=\"gpt-6.2-sol\", input=\"Summarize this paragraph: ...\")\nprint(response.output_text)",
          "topics": [
            "API models"
          ]
        }
      ],
      "sources": [
        "https://openai.com/index/introducing-gpt-6-2-astra-sol/"
      ],
      "versionOrder": 18
    },
    {
      "version": "GPT-6.3 Astra",
      "date": "2026-12-11",
      "releaseMonth": "2026-12",
      "lts": false,
      "changes": [
        {
          "title": "API availability",
          "notes": "OpenAI introduced Astra 6.3 in the API for complex coding, analysis and research.",
          "type": "added",
          "code": "",
          "topics": [
            "API availability"
          ]
        }
      ],
      "sources": [
        "https://help.openai.com/en/articles/9624314-model-release-notes"
      ],
      "versionOrder": 19
    }
  ]
};
