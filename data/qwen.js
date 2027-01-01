window.DATA = window.DATA || {};
DATA["qwen"] = {
  "name": "Qwen",
  "releases": [
    {
      "version": "Qwen2",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "2024-06",
      "lts": false,
      "changes": [
        {
          "title": "Model family",
          "notes": "Qwen2 introduced multiple model sizes and grouped-query attention.",
          "code": "",
          "type": "added",
          "topics": [
            "Model family"
          ]
        }
      ],
      "sources": [
        "https://qwenlm.github.io/blog/qwen2/"
      ]
    },
    {
      "version": "Qwen2.5",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "2024-09",
      "lts": false,
      "changes": [
        {
          "title": "Specialized variants",
          "notes": "Qwen2.5 included general, coding and mathematics model variants.",
          "code": "",
          "type": "added",
          "topics": [
            "Specialized variants"
          ]
        }
      ],
      "sources": [
        "https://qwenlm.github.io/blog/qwen2.5/"
      ]
    },
    {
      "version": "Qwen3",
      "versionOrder": 3,
      "date": "2025-04-29",
      "releaseMonth": "2025-04",
      "lts": false,
      "changes": [
        {
          "title": "Thinking modes",
          "notes": "Qwen3 offered thinking and non-thinking modes within the model family.",
          "code": "",
          "type": "added",
          "topics": [
            "Thinking modes"
          ]
        }
      ],
      "sources": [
        "https://qwenlm.github.io/blog/qwen3/"
      ]
    },
    {
      "version": "Qwen3Guard",
      "versionOrder": 4,
      "date": "2025-09-23",
      "releaseMonth": "2025-09",
      "lts": false,
      "changes": [
        {
          "title": "Introduce streaming safety guardrails",
          "notes": "Qwen3Guard is a safety-classification model that evaluates prompts and responses, returning risk levels and categories for multilingual content.",
          "code": "",
          "type": "added",
          "topics": ["safety", "moderation", "streaming"]
        }
      ],
      "sources": [
        "https://qwenlm.github.io/blog/qwen3guard/"
      ]
    }
  ]
};
