window.DATA = window.DATA || {};
DATA["deepseek"] = {
  "name": "DeepSeek",
  "releases": [
    {
      "version": "V2",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "2024-05",
      "lts": false,
      "changes": [
        {
          "title": "Efficient attention",
          "notes": "V2 combined a mixture-of-experts model with multi-head latent attention.",
          "code": "",
          "type": "added",
          "topics": [
            "Efficient attention"
          ]
        }
      ],
      "sources": [
        "https://github.com/deepseek-ai/DeepSeek-V2"
      ]
    },
    {
      "version": "V3",
      "versionOrder": 2,
      "date": "2024-12-26",
      "releaseMonth": "2024-12",
      "lts": false,
      "changes": [
        {
          "title": "V3 architecture",
          "notes": "V3 continued the mixture-of-experts design with an updated training approach.",
          "code": "",
          "type": "added",
          "topics": [
            "V3 architecture"
          ]
        }
      ],
      "sources": [
        "https://api-docs.deepseek.com/news/news1226/"
      ]
    },
    {
      "version": "R1",
      "versionOrder": 3,
      "date": "2025-01-20",
      "releaseMonth": "2025-01",
      "lts": false,
      "changes": [
        {
          "title": "Reasoning model",
          "notes": "R1 focused on reasoning tasks and was also released with distilled variants.",
          "code": "",
          "type": "added",
          "topics": [
            "Reasoning model"
          ]
        }
      ],
      "sources": [
        "https://api-docs.deepseek.com/news/news250120/"
      ]
    },
    {
      "version": "V4.1 Flash 1214",
      "versionOrder": 4,
      "date": "2026-12-14",
      "releaseMonth": "2026-12",
      "lts": false,
      "changes": [
        {
          "title": "Improve agentic coding and computer use",
          "notes": "The V4.1 Flash update improves terminal, research, and computer-use tasks, and adds parallel tool-call behavior to reduce end-to-end wait time.",
          "code": "",
          "type": "changed",
          "topics": ["tool calling", "computer use", "coding"]
        },
        {
          "title": "Add image search to the Search API",
          "notes": "The Search API now supports text-to-image and similar-image searches, with optional text descriptions and image-region selection.",
          "code": "",
          "type": "added",
          "topics": ["Search API", "image search"]
        }
      ],
      "sources": [
        "https://api-docs.deepseek.com/updates/"
      ]
    }
  ]
};
