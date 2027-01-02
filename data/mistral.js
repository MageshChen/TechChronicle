window.DATA = window.DATA || {};
DATA["mistral"] = {
  "name": "Mistral",
  "releases": [
    {
      "version": "Mistral 7B",
      "versionOrder": 1,
      "date": "2023-09-27",
      "releaseMonth": "2023-09",
      "lts": false,
      "changes": [
        {
          "title": "Dense model",
          "notes": "Mistral 7B introduced a compact language model with grouped-query and sliding-window attention.",
          "code": "",
          "type": "added",
          "topics": [
            "Dense model"
          ]
        }
      ],
      "sources": [
        "https://mistral.ai/news/announcing-mistral-7b/"
      ]
    },
    {
      "version": "Mixtral 8x7B",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "2023-12",
      "lts": false,
      "changes": [
        {
          "title": "Mixture of experts",
          "notes": "Mixtral combines multiple feed-forward experts and selects a subset for each token.",
          "code": "",
          "type": "added",
          "topics": [
            "Mixture of experts"
          ]
        }
      ],
      "sources": [
        "https://mistral.ai/news/mixtral-of-experts/"
      ]
    },
    {
      "version": "Mistral Large",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "2024-02",
      "lts": false,
      "changes": [
        {
          "title": "Large model",
          "notes": "Mistral Large introduced a flagship model available through an API.",
          "code": "",
          "type": "added",
          "topics": [
            "Large model"
          ]
        }
      ],
      "sources": [
        "https://mistral.ai/news/mistral-large/"
      ]
    },
    {
      "version": "Mistral 3",
      "date": "unknown",
      "releaseMonth": "2025-12",
      "lts": false,
      "changes": [
        {
          "title": "Model family",
          "notes": "Mistral 3 introduced small dense models and Mistral Large 3.",
          "type": "added",
          "code": "",
          "topics": [
            "Model family"
          ]
        }
      ],
      "sources": [
        "https://mistral.ai/news/mistral-3/"
      ],
      "versionOrder": 4
    },
    {
      "version": "Mistral 5 Nano and Flash",
      "versionOrder": 5,
      "date": "2026-12-17",
      "releaseMonth": "2026-12",
      "lts": false,
      "changes": [
        {
          "title": "Preview open-weight Nano and Flash models",
          "notes": "Mistral introduced the Mistral 5 Nano and Flash open-weight models in preview, developed with NVIDIA; Nano targets efficient single-GPU deployment while Flash targets stronger performance at lower active-parameter cost.",
          "code": "",
          "type": "preview",
          "topics": ["open weights", "efficient inference", "NVIDIA"]
        }
      ],
      "sources": [
        "https://mistral.ai/news/mistral-5/"
      ]
    }
  ]
};
