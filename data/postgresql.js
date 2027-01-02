window.DATA = window.DATA || {};
DATA.postgresql = {
  "name": "PostgreSQL",
  "releases": [
    {
      "version": "9.5",
      "date": "2016-01-07",
      "releaseMonth": "2016-01",
      "lts": false,
      "changes": [
        {
          "title": "Conflict handling",
          "notes": "INSERT ON CONFLICT can update or skip a row when a uniqueness conflict occurs.",
          "code": "CREATE TEMP TABLE counts (name text PRIMARY KEY, n int);\nINSERT INTO counts VALUES ('a', 1);\nINSERT INTO counts VALUES ('a', 2) ON CONFLICT (name) DO UPDATE SET n = EXCLUDED.n;",
          "type": "added",
          "topics": [
            "Conflict handling"
          ]
        },
        {
          "title": "Grouping sets",
          "notes": "ROLLUP and CUBE produce multiple grouping levels in one query.",
          "code": "SELECT category, count(*) FROM products GROUP BY ROLLUP(category);",
          "type": "added",
          "topics": [
            "Grouping sets"
          ]
        },
        {
          "title": "BRIN indexes",
          "notes": "Block range indexes summarize ranges of physical table pages and can suit large, naturally ordered tables.",
          "code": "",
          "type": "added",
          "topics": [
            "BRIN indexes"
          ]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/9.5/release-9-5.html"
      ],
      "versionOrder": 1
    },
    {
      "version": "9.6",
      "date": "unknown",
      "releaseMonth": "unknown",
      "lts": false,
      "changes": [
        {
          "title": "Parallel query",
          "notes": "The planner gained initial support for parallel execution of eligible read-only queries. The original release did not enable it by default.",
          "code": "",
          "type": "added",
          "topics": [
            "Parallel query"
          ]
        },
        {
          "title": "Partial aggregation",
          "notes": "Some aggregate calculations can be split among workers and combined.",
          "code": "",
          "type": "added",
          "topics": [
            "Partial aggregation"
          ]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/9.6/release-9-6.html"
      ],
      "versionOrder": 2
    },
    {
      "version": "10",
      "date": "2017-10-05",
      "releaseMonth": "2017-10",
      "lts": false,
      "changes": [
        {
          "title": "Declarative partitioning",
          "notes": "CREATE TABLE can declare a partitioned parent and child tables for ranges or lists.",
          "code": "CREATE TEMP TABLE events (day date) PARTITION BY RANGE (day);\nCREATE TEMP TABLE events_jan PARTITION OF events FOR VALUES FROM ('2020-01-01') TO ('2020-02-01');",
          "type": "added",
          "topics": [
            "Declarative partitioning"
          ]
        },
        {
          "title": "Logical replication",
          "notes": "Publish and subscribe mechanisms can replicate changes to selected tables.",
          "code": "",
          "type": "added",
          "topics": [
            "Logical replication"
          ]
        },
        {
          "title": "WAL naming",
          "notes": "Several write-ahead-log tools and directories changed names from xlog to wal terminology.",
          "code": "",
          "type": "changed",
          "topics": [
            "WAL naming"
          ]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/10/release-10.html"
      ],
      "versionOrder": 3
    },
    {
      "version": "11",
      "date": "unknown",
      "releaseMonth": "2018-10",
      "lts": false,
      "changes": [
        {
          "title": "Hash partitioning",
          "notes": "Declarative partitioning supports hash keys in addition to range and list partitioning.",
          "code": "",
          "type": "added",
          "topics": [
            "Hash partitioning"
          ]
        },
        {
          "title": "Fast column defaults",
          "notes": "Adding a column with a constant default can avoid rewriting existing rows.",
          "code": "",
          "type": "changed",
          "topics": [
            "Fast column defaults"
          ]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/11/release-11.html"
      ],
      "versionOrder": 4
    },
    {
      "version": "12",
      "date": "unknown",
      "releaseMonth": "2019-10",
      "lts": false,
      "changes": [
        {
          "title": "JSON path",
          "notes": "SQL/JSON path expressions can select and test values within JSON documents.",
          "code": "SELECT jsonb_path_query('{\"a\":[1,2]}'::jsonb, '$.a[*]');",
          "type": "added",
          "topics": [
            "JSON path"
          ]
        },
        {
          "title": "CTE inlining",
          "notes": "Eligible nonrecursive, side-effect-free common table expressions can be folded into the parent query.",
          "code": "",
          "type": "changed",
          "topics": [
            "CTE inlining"
          ]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/12/release-12.html"
      ],
      "versionOrder": 5
    },
    {
      "version": "13",
      "date": "unknown",
      "releaseMonth": "2020-09",
      "lts": false,
      "changes": [
        {
          "title": "Incremental sort",
          "notes": "The planner can sort remaining keys in groups when input is already ordered by leading keys.",
          "code": "",
          "type": "changed",
          "topics": [
            "Incremental sort"
          ]
        },
        {
          "title": "Fetch with ties",
          "notes": "FETCH FIRST can include rows tied with the last selected row.",
          "code": "SELECT n FROM numbers ORDER BY n FETCH FIRST 2 ROWS WITH TIES;",
          "type": "added",
          "topics": [
            "Fetch with ties"
          ]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/13/release-13.html"
      ],
      "versionOrder": 6
    },
    {
      "version": "14",
      "versionOrder": 7,
      "date": "2021-09-30",
      "releaseMonth": "2021-09",
      "lts": false,
      "changes": [
        {
          "title": "Multiranges",
          "notes": "Multirange values represent ordered, non-overlapping ranges.",
          "code": "SELECT int4multirange(int4range(1, 4), int4range(8, 10));",
          "type": "added",
          "topics": [
            "Multiranges"
          ]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/14/release-14.html"
      ]
    },
    {
      "version": "15",
      "versionOrder": 8,
      "date": "2022-10-13",
      "releaseMonth": "2022-10",
      "lts": false,
      "changes": [
        {
          "title": "MERGE",
          "notes": "MERGE conditionally inserts or updates rows using a source relation.",
          "code": "",
          "type": "added",
          "topics": [
            "MERGE"
          ]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/15/release-15.html"
      ]
    },
    {
      "version": "16",
      "versionOrder": 9,
      "date": "2023-09-14",
      "releaseMonth": "2023-09",
      "lts": false,
      "changes": [
        {
          "title": "Query parallelism",
          "notes": "More query forms can use parallel execution. Actual gains depend on the plan.",
          "code": "",
          "type": "added",
          "topics": [
            "Query parallelism"
          ]
        },
        {
          "title": "SQL/JSON",
          "notes": "Additional SQL/JSON constructors and predicates extend JSON processing.",
          "code": "",
          "type": "added",
          "topics": [
            "SQL/JSON"
          ]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/16/release-16.html"
      ]
    },
    {
      "version": "17",
      "versionOrder": 10,
      "date": "2024-09-26",
      "releaseMonth": "2024-09",
      "lts": false,
      "changes": [
        {
          "title": "JSON_TABLE",
          "notes": "JSON_TABLE exposes JSON data as a relational table.",
          "code": "",
          "type": "added",
          "topics": [
            "JSON_TABLE"
          ]
        },
        {
          "title": "MERGE returning",
          "notes": "MERGE supports RETURNING and additional view operations.",
          "code": "",
          "type": "changed",
          "topics": [
            "MERGE returning"
          ]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/17/release-17.html"
      ]
    },
    {
      "version": "18",
      "versionOrder": 11,
      "date": "2025-09-25",
      "releaseMonth": "2025-09",
      "lts": false,
      "changes": [
        {
          "title": "Virtual generated columns",
          "notes": "Generated columns can be computed when read rather than stored.",
          "code": "CREATE TABLE example (n int, doubled int GENERATED ALWAYS AS (n * 2) VIRTUAL);",
          "type": "added",
          "topics": [
            "Virtual generated columns"
          ]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/18/release-18.html"
      ]
    },
    {
      "version": "19",
      "versionOrder": 12,
      "date": "2026-11-19",
      "releaseMonth": "2026-11",
      "lts": false,
      "changes": [
        {
          "title": "Reorganize tables with REPACK",
          "notes": "The new REPACK command reclaims space and reorganizes table contents; its CONCURRENTLY form allows reads and writes during the operation.",
          "code": "REPACK (CONCURRENTLY) events;",
          "type": "added",
          "topics": ["REPACK", "table maintenance"]
        },
        {
          "title": "Improve planner and I/O performance",
          "notes": "PostgreSQL 19 includes faster foreign-key checks, planner and execution improvements, and automatic scaling of I/O worker processes.",
          "code": "",
          "type": "changed",
          "topics": ["query planning", "I/O"]
        },
        {
          "title": "Replicate sequence values",
          "notes": "Logical replication can now replicate sequence values, simplifying some replicated application designs.",
          "code": "",
          "type": "added",
          "topics": ["logical replication", "sequences"]
        },
        {
          "title": "Wait for read-your-writes consistency",
          "notes": "The WAIT command supports read-your-writes consistency on standbys.",
          "code": "WAIT FOR LSN '0/16B6C50';",
          "type": "added",
          "topics": ["standby consistency", "WAIT"]
        }
      ],
      "sources": [
        "https://www.postgresql.org/docs/19/release-19.html"
      ]
    }
  ]
};
