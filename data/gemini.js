window.DATA = window.DATA || {};
DATA.gemini = {
  "name": "Gemini",
  "releases": [
    {
      "version": "1.0",
      "versionOrder": 1,
      "date": "2023-12-06",
      "releaseMonth": "2023-12",
      "lts": false,
      "changes": [
        {
          "title": "Model family",
          "notes": "Gemini 1.0 introduced Ultra, Pro and Nano tiers designed for multimodal inputs.",
          "code": "",
          "type": "added",
          "topics": [
            "Model family"
          ]
        },
        {
          "title": "Native multimodality",
          "notes": "The model was trained to work across text, code, images, audio and video.",
          "type": "added",
          "code": "",
          "topics": [
            "Native multimodality"
          ]
        },
        {
          "title": "Model sizes",
          "notes": "Ultra targeted complex tasks, Pro a broad range of tasks, and Nano on-device use.",
          "type": "added",
          "code": "",
          "topics": [
            "Model sizes"
          ]
        }
      ],
      "sources": [
        "https://blog.google/innovation-and-ai/technology/ai/google-gemini-ai/"
      ]
    },
    {
      "version": "1.5",
      "versionOrder": 2,
      "date": "2024-02-15",
      "releaseMonth": "2024-02",
      "lts": false,
      "changes": [
        {
          "title": "Long context",
          "notes": "Gemini 1.5 Pro used a mixture-of-experts architecture and offered a larger context window.",
          "code": "",
          "type": "added",
          "topics": [
            "Long context"
          ]
        },
        {
          "title": "Long-context preview",
          "notes": "Google demonstrated processing up to one million tokens in research and preview settings. Availability depended on the product.",
          "type": "preview",
          "code": "",
          "topics": [
            "Long-context preview"
          ]
        },
        {
          "title": "Mixture of experts",
          "notes": "The architecture selectively activates relevant expert pathways for an input.",
          "type": "added",
          "code": "",
          "topics": [
            "Mixture of experts"
          ]
        }
      ],
      "sources": [
        "https://blog.google/innovation-and-ai/products/google-gemini-next-generation-model-february-2024/"
      ]
    },
    {
      "version": "1.5 Flash",
      "date": "unknown",
      "releaseMonth": "2024-05",
      "lts": false,
      "changes": [
        {
          "title": "Efficient model",
          "notes": "Flash was a lighter model designed for faster, lower-cost serving at scale.",
          "type": "added",
          "code": "",
          "topics": [
            "Flash",
            "latency"
          ]
        }
      ],
      "sources": [
        "https://blog.google/innovation-and-ai/products/google-gemini-update-flash-ai-assistant-io-2024/"
      ],
      "versionOrder": 3
    },
    {
      "version": "2.0",
      "versionOrder": 4,
      "date": "2024-12-11",
      "releaseMonth": "2024-12",
      "lts": false,
      "changes": [
        {
          "title": "Flash experimental",
          "notes": "Gemini 2.0 Flash began as an experimental model with multimodal input and text output.",
          "code": "",
          "type": "preview",
          "topics": [
            "Flash experimental"
          ]
        },
        {
          "title": "Native tool use",
          "notes": "The 2.0 announcement introduced native tool use for building applications that can call tools.",
          "type": "preview",
          "code": "",
          "topics": [
            "Native tool use"
          ]
        },
        {
          "title": "Image and audio output",
          "notes": "Google announced native image and audio output capabilities, with availability varying by experiment.",
          "type": "preview",
          "code": "",
          "topics": [
            "Image and audio output"
          ]
        }
      ],
      "sources": [
        "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/google-gemini-ai-update-december-2024/"
      ]
    },
    {
      "version": "2.5",
      "versionOrder": 5,
      "date": "2025-06-17",
      "releaseMonth": "2025-06",
      "lts": false,
      "changes": [
        {
          "title": "Stable models",
          "notes": "Gemini 2.5 Pro and Flash reached stable availability in June 2025.",
          "code": "",
          "type": "added",
          "topics": [
            "Stable models"
          ]
        }
      ],
      "sources": [
        "https://blog.google/products-and-platforms/products/gemini/gemini-2-5-model-family-expands/"
      ]
    },
    {
      "version": "3",
      "date": "2025-11-18",
      "releaseMonth": "2025-11",
      "lts": false,
      "changes": [
        {
          "title": "Multimodal reasoning",
          "notes": "Gemini 3 introduced a new generation of multimodal reasoning models and Gemini app features.",
          "type": "added",
          "code": "",
          "topics": [
            "Multimodal reasoning"
          ]
        }
      ],
      "sources": [
        "https://blog.google/products-and-platforms/products/gemini/gemini-3/"
      ],
      "versionOrder": 6
    },
    {
      "version": "3.1 Pro",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Reasoning upgrade",
          "notes": "Gemini 3.1 Pro improved reasoning for complex tasks and launched in preview across developer, enterprise and consumer products.",
          "type": "added",
          "code": "",
          "topics": [
            "Reasoning upgrade"
          ]
        }
      ],
      "sources": [
        "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/"
      ],
      "versionOrder": 7
    },
    {
      "version": "3.5 Flash / Flash-Lite",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Speed and efficiency",
          "notes": "Gemini 3.5 Flash and Flash-Lite provided model choices for fast agent workflows and high-throughput applications.",
          "type": "added",
          "code": "",
          "topics": [
            "Speed and efficiency"
          ]
        }
      ],
      "sources": [
        "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/"
      ],
      "versionOrder": 8
    },
    {
      "version": "3.6 Flash",
      "date": "2026-07-21",
      "releaseMonth": "2026-07",
      "lts": false,
      "changes": [
        {
          "title": "Token efficiency",
          "notes": "The model improved coding and knowledge work while using fewer output tokens than 3.5 Flash.",
          "type": "added",
          "code": "",
          "topics": [
            "Token efficiency"
          ]
        }
      ],
      "sources": [
        "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/"
      ],
      "versionOrder": 9
    },
    {
      "version": "3.7 Flash",
      "date": "2026-08-13",
      "releaseMonth": "2026-08",
      "lts": false,
      "changes": [
        {
          "title": "Coding and agents",
          "notes": "The workhorse model improved coding tasks and production-oriented code generation.",
          "type": "added",
          "code": "",
          "topics": [
            "Coding and agents"
          ]
        }
      ],
      "sources": [
        "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/"
      ],
      "versionOrder": 10
    },
    {
      "version": "3.8 Flash",
      "date": "2026-09-02",
      "releaseMonth": "2026-09",
      "lts": false,
      "changes": [
        {
          "title": "Agent workflows",
          "notes": "The model advanced coding, agent workflows and multi-step reasoning.",
          "type": "added",
          "code": "",
          "topics": [
            "Agent workflows"
          ]
        }
      ],
      "sources": [
        "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/"
      ],
      "versionOrder": 11
    }
  ]
};
