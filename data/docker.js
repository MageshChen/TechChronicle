window.DATA = window.DATA || {};
DATA["docker"] = {
  "name": "Docker Engine",
  "releases": [
    {
      "version": "20.10",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "2020-12",
      "lts": false,
      "changes": [
        {
          "title": "Build improvements",
          "notes": "The release expanded BuildKit integration and build output options.",
          "code": "",
          "type": "changed",
          "topics": [
            "Build improvements"
          ]
        }
      ],
      "sources": [
        "https://docs.docker.com/engine/release-notes/20.10/"
      ]
    },
    {
      "version": "26",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "2024-03",
      "lts": false,
      "changes": [
        {
          "title": "Engine API",
          "notes": "The Engine API and CLI gained updates to container and image workflows.",
          "code": "",
          "type": "changed",
          "topics": [
            "Engine API"
          ]
        }
      ],
      "sources": [
        "https://docs.docker.com/engine/release-notes/26.0/"
      ]
    },
    {
      "version": "27",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "2024-06",
      "lts": false,
      "changes": [
        {
          "title": "Build and image updates",
          "notes": "Engine 27 includes updated image handling and build-related improvements.",
          "code": "",
          "type": "changed",
          "topics": [
            "Build and image updates"
          ]
        }
      ],
      "sources": [
        "https://docs.docker.com/engine/release-notes/27/"
      ]
    },
    {
      "version": "28",
      "versionOrder": 4,
      "date": "unknown",
      "releaseMonth": "2025-02",
      "lts": false,
      "changes": [
        {
          "title": "Networking changes",
          "notes": "Engine 28 changes port-publishing behavior. Review the release notes before upgrading.",
          "code": "",
          "type": "changed",
          "topics": [
            "Networking changes"
          ]
        }
      ],
      "sources": [
        "https://docs.docker.com/engine/release-notes/28/"
      ]
    },
    {
      "version": "29.10.2",
      "versionOrder": 5,
      "date": "2026-12-10",
      "releaseMonth": "2026-12",
      "lts": false,
      "changes": [
        {
          "title": "Fix Windows junction path handling",
          "notes": "Docker Engine 29.10.2 updates scoped path resolution to address a Windows junction security issue. Review the release milestone for the full change list.",
          "code": "",
          "type": "fixed",
          "topics": ["security", "Windows"]
        }
      ],
      "sources": [
        "https://github.com/moby/moby/releases/tag/docker-v29.10.2"
      ]
    }
  ]
};
