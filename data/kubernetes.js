window.DATA = window.DATA || {};
DATA.kubernetes = {
  "name": "Kubernetes",
  "releases": [
    {
      "version": "1.28",
      "versionOrder": 1,
      "date": "2023-08-15",
      "releaseMonth": "2023-08",
      "lts": false,
      "changes": [
        {
          "title": "Sidecar containers",
          "notes": "The sidecar container feature entered beta, enabling restartable init containers.",
          "code": "",
          "type": "preview",
          "topics": [
            "Sidecar containers"
          ]
        }
      ],
      "sources": [
        "https://kubernetes.io/blog/2023/08/15/kubernetes-v1-28-release/"
      ]
    },
    {
      "version": "1.31",
      "versionOrder": 2,
      "date": "2024-08-13",
      "releaseMonth": "2024-08",
      "lts": false,
      "changes": [
        {
          "title": "Container resource metrics",
          "notes": "The stable release adds improvements to pod resource reporting.",
          "code": "",
          "type": "changed",
          "topics": [
            "Container resource metrics"
          ]
        }
      ],
      "sources": [
        "https://kubernetes.io/blog/2024/08/13/kubernetes-v1-31-release/"
      ]
    },
    {
      "version": "1.33",
      "versionOrder": 3,
      "date": "2025-04-23",
      "releaseMonth": "2025-04",
      "lts": false,
      "changes": [
        {
          "title": "Sidecars stable",
          "notes": "Native sidecar containers reached stable status. Their lifecycle is tied to the pod.",
          "code": "",
          "type": "changed",
          "topics": [
            "Sidecars stable"
          ]
        }
      ],
      "sources": [
        "https://kubernetes.io/blog/2025/04/23/kubernetes-v1-33-release/"
      ]
    },
    {
      "version": "1.34",
      "date": "2025-08-27",
      "releaseMonth": "2025-08",
      "lts": false,
      "changes": [
        {
          "title": "Release themes",
          "notes": "Kubernetes 1.34 delivered 58 enhancements across Stable, Beta and Alpha, including volume and scheduling updates.",
          "code": "",
          "type": "added",
          "topics": [
            "Release themes"
          ]
        }
      ],
      "sources": [
        "https://kubernetes.io/blog/2025/08/27/kubernetes-v1-34-release/"
      ],
      "versionOrder": 4
    },
    {
      "version": "1.35",
      "date": "2025-12-17",
      "releaseMonth": "2025-12",
      "lts": false,
      "changes": [
        {
          "title": "Release themes",
          "notes": "Kubernetes 1.35 included 60 enhancements, with notable changes to workload behavior and resource management.",
          "code": "",
          "type": "added",
          "topics": [
            "Release themes"
          ]
        }
      ],
      "sources": [
        "https://kubernetes.io/blog/2025/12/17/kubernetes-v1-35-release/"
      ],
      "versionOrder": 5
    },
    {
      "version": "1.36",
      "date": "2026-04-22",
      "releaseMonth": "2026-04",
      "lts": false,
      "changes": [
        {
          "title": "Workload-aware scheduling",
          "notes": "The release introduced alpha workload-aware scheduling and graduated fine-grained kubelet API authorization to stable.",
          "code": "",
          "type": "added",
          "topics": [
            "Workload-aware scheduling"
          ]
        }
      ],
      "sources": [
        "https://kubernetes.io/blog/2026/04/22/kubernetes-v1-36-release/"
      ],
      "versionOrder": 6
    },
    {
      "version": "1.37",
      "date": "2026-08-26",
      "releaseMonth": "2026-08",
      "lts": false,
      "changes": [
        {
          "title": "Release themes",
          "notes": "The release included 67 enhancements across Stable, Beta and Alpha.",
          "code": "",
          "type": "added",
          "topics": [
            "Release themes"
          ]
        }
      ],
      "sources": [
        "https://kubernetes.io/blog/2026/08/26/kubernetes-v1-37-release/"
      ],
      "versionOrder": 7
    },
    {
      "version": "1.38",
      "date": "2026-12-16",
      "releaseMonth": "2026-12",
      "lts": false,
      "changes": [
        {
          "title": "Pod-level resource controls",
          "notes": "Pod-level resources and in-place resizing graduated to stable. kuberc also became stable.",
          "code": "",
          "type": "added",
          "topics": [
            "Pod-level resource controls"
          ]
        }
      ],
      "sources": [
        "https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/"
      ],
      "versionOrder": 8
    }
  ]
};
