window.DATA = window.DATA || {};
DATA["linux"] = {
  "name": "Linux kernel",
  "releases": [
    {
      "version": "5.4",
      "versionOrder": 1,
      "date": "2019-11-24",
      "releaseMonth": "2019-11",
      "lts": false,
      "changes": [
        {
          "title": "virtio-fs",
          "notes": "A virtual filesystem lets a guest access a directory shared by its host.",
          "code": "",
          "type": "added",
          "topics": [
            "virtio-fs"
          ]
        }
      ],
      "sources": [
        "https://kernelnewbies.org/Linux_5.4"
      ]
    },
    {
      "version": "5.15",
      "versionOrder": 2,
      "date": "2021-10-31",
      "releaseMonth": "2021-10",
      "lts": false,
      "changes": [
        {
          "title": "NTFS3",
          "notes": "A new in-kernel NTFS driver supports reading and writing volumes.",
          "code": "",
          "type": "added",
          "topics": [
            "NTFS3"
          ]
        },
        {
          "title": "DAMON",
          "notes": "The data access monitor provides infrastructure for observing memory access patterns.",
          "code": "",
          "type": "added",
          "topics": [
            "DAMON"
          ]
        }
      ],
      "sources": [
        "https://kernelnewbies.org/Linux_5.15"
      ]
    },
    {
      "version": "6.1",
      "versionOrder": 3,
      "date": "2022-12-11",
      "releaseMonth": "2022-12",
      "lts": false,
      "changes": [
        {
          "title": "Rust support",
          "notes": "Initial Rust support provides a foundation for developing parts of the kernel in Rust.",
          "code": "",
          "type": "added",
          "topics": [
            "Rust support"
          ]
        },
        {
          "title": "Multi-generation LRU",
          "notes": "An optional memory reclamation algorithm groups pages into generations.",
          "code": "",
          "type": "added",
          "topics": [
            "Multi-generation LRU"
          ]
        }
      ],
      "sources": [
        "https://kernelnewbies.org/Linux_6.1"
      ]
    },
    {
      "version": "6.6",
      "versionOrder": 4,
      "date": "2023-10-29",
      "releaseMonth": "2023-10",
      "lts": false,
      "changes": [
        {
          "title": "EEVDF scheduler",
          "notes": "The fair scheduler moved to an earliest eligible virtual deadline first approach.",
          "code": "",
          "type": "changed",
          "topics": [
            "EEVDF scheduler"
          ]
        }
      ],
      "sources": [
        "https://kernelnewbies.org/Linux_6.6"
      ]
    },
    {
      "version": "6.12",
      "versionOrder": 5,
      "date": "unknown",
      "releaseMonth": "2024-11",
      "lts": false,
      "changes": [
        {
          "title": "Real-time preemption",
          "notes": "The remaining real-time preemption work was merged into the mainline kernel.",
          "code": "",
          "type": "added",
          "topics": [
            "Real-time preemption"
          ]
        }
      ],
      "sources": [
        "https://kernelnewbies.org/Linux_6.12"
      ]
    },
    {
      "version": "6.14",
      "versionOrder": 6,
      "date": "2025-03-24",
      "releaseMonth": "2025-03",
      "lts": false,
      "changes": [
        {
          "title": "AMD NPU driver",
          "notes": "The kernel adds initial support for the AMD neural processing unit driver.",
          "code": "",
          "type": "added",
          "topics": [
            "AMD NPU driver"
          ]
        }
      ],
      "sources": [
        "https://kernelnewbies.org/Linux_6.14"
      ]
    },
    {
      "version": "7.3",
      "versionOrder": 7,
      "date": "2026-10-18",
      "releaseMonth": "2026-10",
      "lts": false,
      "changes": [
        {
          "title": "Improve scheduler, filesystem, and GPU performance",
          "notes": "Linux 7.3 completes support for per-cgroup BPF schedulers and improves cgroup scheduling, Btrfs/ext4 performance, and VRAM management on low-end GPUs.",
          "code": "",
          "type": "changed",
          "topics": ["scheduling", "filesystems", "GPU memory"]
        },
        {
          "title": "Add failfs and fchroot sandboxing",
          "notes": "The release adds a new sandboxing approach using the failfs pseudo-filesystem and fchroot system call.",
          "code": "",
          "type": "added",
          "topics": ["sandboxing", "failfs", "fchroot"]
        }
      ],
      "sources": [
        "https://kernelnewbies.org/Linux_7.3",
        "https://www.kernel.org/releases.html"
      ]
    }
  ]
};
