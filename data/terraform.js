window.DATA = window.DATA || {};
DATA["terraform"] = {
  "name": "Terraform",
  "releases": [
    {
      "version": "1.0",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "2021-06",
      "lts": false,
      "changes": [
        {
          "title": "Stable language series",
          "notes": "Terraform 1.0 established the stable 1.x compatibility commitment for the language and CLI.",
          "code": "",
          "type": "added",
          "topics": [
            "Stable language series"
          ]
        }
      ],
      "sources": [
        "https://www.hashicorp.com/en/blog/announcing-hashicorp-terraform-1-0-general-availability"
      ]
    },
    {
      "version": "1.5",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "2023-06",
      "lts": false,
      "changes": [
        {
          "title": "Configuration-driven imports",
          "notes": "Import blocks describe existing resources to bring into state.",
          "code": "",
          "type": "added",
          "topics": [
            "Configuration-driven imports"
          ]
        },
        {
          "title": "Check blocks",
          "notes": "Check blocks express assertions about infrastructure conditions.",
          "code": "",
          "type": "added",
          "topics": [
            "Check blocks"
          ]
        }
      ],
      "sources": [
        "https://www.hashicorp.com/en/blog/terraform-1-5-brings-config-driven-import-and-checks"
      ]
    },
    {
      "version": "1.9",
      "versionOrder": 3,
      "date": "unknown",
      "releaseMonth": "2024-06",
      "lts": false,
      "changes": [
        {
          "title": "Cross-variable validation",
          "notes": "Variable validation can refer to other configuration objects in the 1.9 series.",
          "code": "",
          "type": "changed",
          "topics": [
            "Cross-variable validation"
          ]
        }
      ],
      "sources": [
        "https://developer.hashicorp.com/terraform/language/expressions/custom-conditions"
      ]
    },
    {
      "version": "1.17.3",
      "versionOrder": 4,
      "date": "2026-12-02",
      "releaseMonth": "2026-12",
      "lts": false,
      "changes": [
        {
          "title": "Update build dependencies",
          "notes": "Terraform 1.17.3 is a patch release that updates dependencies and the Go compiler used to build the CLI to Go 1.26.11.",
          "code": "",
          "type": "changed",
          "topics": ["maintenance", "Go toolchain"]
        }
      ],
      "sources": [
        "https://github.com/hashicorp/terraform/releases/tag/v1.17.3"
      ]
    }
  ]
};
