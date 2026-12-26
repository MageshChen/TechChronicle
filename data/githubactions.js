window.DATA = window.DATA || {};
DATA["githubactions"] = {
  "name": "GitHub Actions",
  "releases": [
    {
      "version": "2018 limited public beta",
      "versionOrder": 1,
      "date": "2018-10-16",
      "releaseMonth": "2018-10",
      "lts": false,
      "changes": [
        {
          "title": "GitHub Actions announced",
          "notes": "GitHub Actions entered limited public beta as a way to connect and share containers for automating software development workflows, including build, package, release, update, and deployment tasks.",
          "code": "",
          "type": "added",
          "topics": [
            "Announcement",
            "Containers"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2018-10-16-github-actions-limited-beta/"
      ]
    },
    {
      "version": "2019 CI/CD beta",
      "versionOrder": 2,
      "date": "2019-08-08",
      "releaseMonth": "2019-08",
      "lts": false,
      "changes": [
        {
          "title": "Built-in CI/CD and hosted runners",
          "notes": "The limited public beta added built-in CI/CD with hosted Linux, macOS, and Windows runners, parallel builds and tests, live workflow logs, and JavaScript or container actions.",
          "code": "",
          "type": "added",
          "topics": [
            "CI/CD",
            "Hosted runners",
            "Live logs"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2019-08-08-updates-to-github-actions-limited-public-beta/"
      ]
    },
    {
      "version": "2019 workflow syntax",
      "versionOrder": 3,
      "date": "2019-10-01",
      "releaseMonth": "2019-10",
      "lts": false,
      "changes": [
        {
          "title": "Workflow and job environment plus conditions",
          "notes": "Workflow syntax gained environment variables at workflow and job scope and conditional execution for whole jobs using expressions.",
          "code": "jobs:\n  test:\n    if: github.event_name == 'pull_request'\n    env:\n      MODE: test\n    steps:\n      - run: echo \"$MODE\"",
          "type": "added",
          "topics": [
            "Workflow syntax",
            "Conditions"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2019-10-01-github-actions-new-workflow-syntax-features/"
      ]
    },
    {
      "version": "2019 self-hosted runners beta",
      "versionOrder": 4,
      "date": "2019-11-05",
      "releaseMonth": "2019-11",
      "lts": false,
      "changes": [
        {
          "title": "Run jobs on self-hosted machines",
          "notes": "Self-hosted runners entered beta, allowing workflows to use machines managed by a repository owner. The runner labels supported routing by machine ownership, operating system, and architecture.",
          "code": "jobs:\n  test:\n    runs-on: [self-hosted, linux, x64]\n    steps:\n      - run: ./run-tests.sh",
          "type": "added",
          "topics": [
            "Self-hosted runners",
            "Runner labels"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2019-11-05-github-actions-self-hosted-runners/"
      ]
    },
    {
      "version": "2019 GA",
      "versionOrder": 5,
      "date": "2019-11-11",
      "releaseMonth": "2019-11",
      "lts": false,
      "changes": [
        {
          "title": "General availability",
          "notes": "Workflows became generally available for repositories. YAML files describe jobs and steps.",
          "code": "",
          "type": "added",
          "topics": [
            "General availability"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2019-11-11-github-actions-is-generally-available/"
      ]
    },
    {
      "version": "2020 workflow features",
      "versionOrder": 6,
      "date": "2020-04-15",
      "releaseMonth": "2020-04",
      "lts": false,
      "changes": [
        {
          "title": "Job outputs and richer matrices",
          "notes": "Workflow and job level defaults can set the shell and working directory. Job outputs pass values to dependent jobs, matrix include can add combinations, and fromJSON can construct a dynamic matrix from an earlier job output.",
          "code": "jobs:\n  discover:\n    runs-on: ubuntu-latest\n    outputs:\n      matrix: ${{ steps.set.outputs.matrix }}\n    steps:\n      - id: set\n        run: echo 'matrix={\"include\":[{\"project\":\"app\"}]}' >> \"$GITHUB_OUTPUT\"\n  build:\n    needs: discover\n    strategy:\n      matrix: ${{ fromJSON(needs.discover.outputs.matrix) }}\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"${{ matrix.project }}\"",
          "type": "added",
          "topics": [
            "Job outputs",
            "Matrix",
            "Expressions"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2020-04-15-github-actions-new-workflow-features/"
      ]
    },
    {
      "version": "2020 artifact actions v2",
      "versionOrder": 7,
      "date": "2020-04-28",
      "releaseMonth": "2020-04",
      "lts": false,
      "changes": [
        {
          "title": "Upload and download artifacts",
          "notes": "Historical note: the v2 artifact actions were rewritten in TypeScript and added wildcard, directory, and single-file upload paths, optional artifact names, downloading all artifacts, and better behavior inside containers. The @v2 example is obsolete on github.com; use @v4 for current workflows.",
          "code": "- uses: actions/upload-artifact@v4\n  with:\n    name: build-output\n    path: dist/**\n\n- uses: actions/download-artifact@v4\n  with:\n    name: build-output",
          "type": "added",
          "topics": [
            "Artifacts",
            "Workflow data"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2020-04-28-github-actions-v2-artifact-actions/"
      ]
    },
    {
      "version": "2020 cache actions v2",
      "versionOrder": 8,
      "date": "2020-05-27",
      "releaseMonth": "2020-05",
      "lts": false,
      "changes": [
        {
          "title": "Expanded dependency caching",
          "notes": "The v2 cache actions added multiple paths, wildcard and single-file paths, improved Linux and macOS compression using zstd, and an npm package so other actions could use the cache service.",
          "code": "- uses: actions/cache@v2\n  with:\n    path: |\n      ~/.npm\n      .cache/build\n    key: ${{ runner.os }}-${{ hashFiles('**/package-lock.json') }}",
          "type": "added",
          "topics": [
            "Caching",
            "Performance"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2020-05-27-github-actions-v2-cache-actions/"
      ]
    },
    {
      "version": "2020 manual workflow dispatch",
      "versionOrder": 9,
      "date": "2020-07-06",
      "releaseMonth": "2020-07",
      "lts": false,
      "changes": [
        {
          "title": "Manually start workflows",
          "notes": "The workflow_dispatch event added a Run workflow button in the Actions tab, branch selection, and optional form inputs that are made available to the workflow run.",
          "code": "on:\n  workflow_dispatch:\n    inputs:\n      target:\n        description: Deployment target\n        required: true\n        type: string\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"${{ inputs.target }}\"",
          "type": "added",
          "topics": [
            "Manual triggers",
            "Workflow inputs"
          ]
        }
      ],
      "sources": [
        "https://blog.github.com/changelog/2020-07-06-github-actions-manual-triggers-with-workflow_dispatch/"
      ]
    },
    {
      "version": "2020 workflow visualization beta",
      "versionOrder": 10,
      "date": "2020-12-08",
      "releaseMonth": "2020-12",
      "lts": false,
      "changes": [
        {
          "title": "Workflow run graph",
          "notes": "A public beta added a visual graph for each workflow run, showing job relationships and progress and providing quick access to logs and deployment targets.",
          "code": "",
          "type": "added",
          "topics": [
            "Workflow UI",
            "Observability"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2020-02-25-github-actions-workflow-visualization/"
      ]
    },
    {
      "version": "2020 environments beta",
      "versionOrder": 11,
      "date": "2020-12-15",
      "releaseMonth": "2020-12",
      "lts": false,
      "changes": [
        {
          "title": "Environments and deployment protection",
          "notes": "The open beta introduced deployment environments, environment-specific secrets, required-reviewer protection, and deployment history so teams could track and gate jobs targeting environments.",
          "code": "jobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - run: ./deploy.sh",
          "type": "added",
          "topics": [
            "Environments",
            "Deployments"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2020-12-15-github-actions-environments-environment-protection-rules-and-environment-secrets-beta/"
      ]
    },
    {
      "version": "2021 concurrency groups",
      "versionOrder": 12,
      "date": "2021-04-19",
      "releaseMonth": "2021-04",
      "lts": false,
      "changes": [
        {
          "title": "Limit simultaneous workflow and job runs",
          "notes": "The concurrency key at workflow or job level allows runs to share a group. A new run waits while another run in that group is active, which can serialize deployments or other jobs that should not overlap.",
          "code": "concurrency:\n  group: deploy-${{ github.ref }}\n  cancel-in-progress: true\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - run: ./deploy.sh",
          "type": "added",
          "topics": [
            "Concurrency",
            "Workflow scheduling"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2021-04-19-github-actions-limit-workflow-run-or-job-concurrency/"
      ]
    },
    {
      "version": "2021 environments GA",
      "versionOrder": 13,
      "date": "2021-06-22",
      "releaseMonth": "2021-06",
      "lts": false,
      "changes": [
        {
          "title": "Environments and protection rules GA",
          "notes": "Deployment environments, environment protection rules, and environment secrets became generally available, promoting a beta introduced in December 2020.",
          "code": "",
          "type": "added",
          "topics": [
            "Environments",
            "Deployments"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2021-06-22-github-actions-environments-environment-protection-rules-and-environment-secrets-are-generally-available/"
      ]
    },
    {
      "version": "2021 Discussions workflow events",
      "versionOrder": 14,
      "date": "2021-06-29",
      "releaseMonth": "2021-06",
      "lts": false,
      "changes": [
        {
          "title": "Discussion triggers",
          "notes": "Workflows could now run on GitHub Discussions and DiscussionComment events, enabling repository automation around discussion activity.",
          "code": "on:\n  discussion:\n    types: [created]\njobs:\n  respond:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"Discussion opened\"",
          "type": "added",
          "topics": [
            "Workflow triggers",
            "Discussions"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/month/06-2021/"
      ]
    },
    {
      "version": "2021 self-hosted runner management refresh",
      "versionOrder": 15,
      "date": "2021-09-20",
      "releaseMonth": "2021-09",
      "lts": false,
      "changes": [
        {
          "title": "Runner and runner-group management pages",
          "notes": "The Actions settings experience gained dedicated Runners and Runner groups pages. These views show runner status and group membership and let administrators inspect individual runners.",
          "code": "",
          "type": "added",
          "topics": [
            "Self-hosted runners",
            "Runner groups",
            "Administration"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2021-09-20-github-actions-experience-refresh-for-the-management-of-self-hosted-runners/"
      ]
    },
    {
      "version": "2021 reusable workflows public beta",
      "versionOrder": 16,
      "date": "2021-10-05",
      "releaseMonth": "2021-10",
      "lts": false,
      "changes": [
        {
          "title": "Call whole workflows from other workflows",
          "notes": "Reusable workflows entered public beta. A caller could invoke an entire workflow with one job-level uses reference, reducing copied workflow definitions across repositories.",
          "code": "jobs:\n  deploy:\n    uses: org/automation/.github/workflows/deploy.yml@main\n    with:\n      environment: staging",
          "type": "added",
          "topics": [
            "Reusable workflows",
            "Workflow reuse"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2021-10-05-github-actions-dry-your-github-actions-configuration-by-reusing-workflows/"
      ]
    },
    {
      "version": "2021 cache size increase",
      "versionOrder": 17,
      "date": "2021-11-23",
      "releaseMonth": "2021-11",
      "lts": false,
      "changes": [
        {
          "title": "Repository cache limit doubled",
          "notes": "The Actions cache storage limit increased from 5 GB to 10 GB per repository, allowing workflows to retain larger dependency and build caches.",
          "code": "",
          "type": "added",
          "topics": [
            "Caching",
            "Capacity"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2021-11-23-github-actions-cache-size-is-now-increased-to-10gb-per-repository/"
      ]
    },
    {
      "version": "2021 reusable workflows GA",
      "versionOrder": 18,
      "date": "2021-11-24",
      "releaseMonth": "2021-11",
      "lts": false,
      "changes": [
        {
          "title": "Reusable workflows",
          "notes": "Reusable workflows reached general availability. A caller can pass outputs to its jobs and environment secrets to the called workflow; audit logs identify which reusable workflows were used.",
          "code": "jobs:\n  build:\n    uses: org/ci/.github/workflows/build.yml@main\n    with:\n      target: linux",
          "type": "added",
          "topics": [
            "Reusable workflows",
            "Workflow composition"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2021-11-24-github-actions-reusable-workflows-are-generally-available/"
      ]
    },
    {
      "version": "2021 workflow starter recommendations",
      "versionOrder": 19,
      "date": "2021-12-17",
      "releaseMonth": "2021-12",
      "lts": false,
      "changes": [
        {
          "title": "Repository-aware workflow suggestions",
          "notes": "The workflow starter experience began analyzing repository languages, tools, frameworks, and package managers to recommend relevant workflows. Search and filters were added to help find starters, including deployment templates.",
          "code": "",
          "type": "added",
          "topics": [
            "Workflow templates",
            "GitHub UI"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2021-12-17-github-actions-improvements-to-github-actions-starter-experience/"
      ]
    },
    {
      "version": "2022 local reusable workflows",
      "versionOrder": 20,
      "date": "2022-01-25",
      "releaseMonth": "2022-01",
      "lts": false,
      "changes": [
        {
          "title": "Call a workflow from the same repository",
          "notes": "Reusable workflows can be referenced by a relative path in the caller repository; the called workflow comes from the same commit as the caller.",
          "code": "jobs:\n  ci:\n    uses: ./.github/workflows/ci.yml",
          "type": "added",
          "topics": [
            "Reusable workflows"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2022-01-25-github-actions-reusable-workflows-can-be-referenced-locally/"
      ]
    },
    {
      "version": "2022 job summaries",
      "versionOrder": 21,
      "date": "2022-05-09",
      "releaseMonth": "2022-05",
      "lts": false,
      "changes": [
        {
          "title": "Markdown job summaries",
          "notes": "A workflow step can append Markdown to GITHUB_STEP_SUMMARY. GitHub displays that content in the job run summary, making reports and test totals easier to scan than raw logs.",
          "code": "echo \"## Test results\" >> \"$GITHUB_STEP_SUMMARY\"\necho \"Passed: 42\" >> \"$GITHUB_STEP_SUMMARY\"",
          "type": "added",
          "topics": [
            "Job summaries",
            "Workflow output"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2022-05-09-github-actions-enhance-your-actions-with-job-summaries/"
      ]
    },
    {
      "version": "2022 unified workflow inputs",
      "versionOrder": 22,
      "date": "2022-06-10",
      "releaseMonth": "2022-06",
      "lts": false,
      "changes": [
        {
          "title": "Shared input context",
          "notes": "Manually triggered workflow_dispatch and reusable workflow_call triggers can read declared inputs through the same inputs context, allowing one workflow to be both callable and manually started.",
          "code": "on:\n  workflow_dispatch:\n    inputs:\n      target:\n        type: string\n        required: true\n  workflow_call:\n    inputs:\n      target:\n        type: string\n        required: true\njobs:\n  run:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"${{ inputs.target }}\"",
          "type": "added",
          "topics": [
            "Reusable workflows",
            "Inputs"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2022-06-09-github-actions-inputs-unified-across-manual-and-reusable-workflows/"
      ]
    },
    {
      "version": "2022 cache management API",
      "versionOrder": 23,
      "date": "2022-06-27",
      "releaseMonth": "2022-06",
      "lts": false,
      "changes": [
        {
          "title": "List and delete cache entries",
          "notes": "Actions cache list and delete APIs made cache usage more manageable. Users can list repository caches, sort by metadata such as size or last access, and remove stale entries by key or ID.",
          "code": "",
          "type": "added",
          "topics": [
            "Caching",
            "API"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2022-06-27-list-and-delete-caches-in-your-actions-workflows/"
      ]
    },
    {
      "version": "2022 merge_group trigger",
      "versionOrder": 24,
      "date": "2022-08-18",
      "releaseMonth": "2022-08",
      "lts": false,
      "changes": [
        {
          "title": "Run checks for merge queue groups",
          "notes": "The merge_group event lets a workflow run required checks against the temporary combined commit created by the pull request merge queue.",
          "code": "on:\n  pull_request:\n  merge_group:\n    types: [checks_requested]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - run: npm test",
          "type": "added",
          "topics": [
            "Merge queue",
            "Workflow triggers"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2022-08-18-merge-group-webhook-event-and-github-actions-workflow-trigger/"
      ]
    },
    {
      "version": "2022 nested and matrix reusable workflows",
      "versionOrder": 25,
      "date": "2022-08-22",
      "releaseMonth": "2022-08",
      "lts": false,
      "changes": [
        {
          "title": "Reusable workflow composition",
          "notes": "Reusable workflows can call other reusable workflows, up to four levels deep, and can be invoked through a matrix strategy for parameterized jobs.",
          "code": "jobs:\n  deploy:\n    strategy:\n      matrix:\n        region: [east, west]\n    uses: ./.github/workflows/deploy.yml\n    with:\n      region: ${{ matrix.region }}",
          "type": "added",
          "topics": [
            "Reusable workflows",
            "Matrix"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2022-08-22-github-actions-improvements-to-reusable-workflows-2/"
      ]
    },
    {
      "version": "2022 dispatch events from workflows",
      "versionOrder": 26,
      "date": "2022-09-08",
      "releaseMonth": "2022-09",
      "lts": false,
      "changes": [
        {
          "title": "Dispatch event triggers from a workflow",
          "notes": "GitHub Actions began allowing GITHUB_TOKEN to trigger workflow_dispatch and repository_dispatch events. This supports workflows that intentionally call another workflow through the dispatch APIs.",
          "code": "await github.rest.actions.createWorkflowDispatch({\n  owner: context.repo.owner,\n  repo: context.repo.repo,\n  workflow_id: \"release.yml\",\n  ref: \"main\"\n});",
          "type": "added",
          "topics": [
            "Workflow triggers",
            "Dispatch"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2022-09-08-github-actions-use-github_token-with-workflow_dispatch-and-repository_dispatch/"
      ]
    },
    {
      "version": "2023 cache management UI",
      "versionOrder": 27,
      "date": "2023-04-10",
      "releaseMonth": "2023-04",
      "lts": false,
      "changes": [
        {
          "title": "Cache management in the web interface",
          "notes": "The Actions UI gained a repository cache list with filtering and sorting by metadata, deletion of stale or corrupt entries, and aggregate usage visibility.",
          "code": "",
          "type": "added",
          "topics": [
            "Caching",
            "GitHub UI"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2023-04-10-manage-caches-in-your-actions-workflows-from-web-interface/"
      ]
    },
    {
      "version": "2023 deployment protection rules beta",
      "versionOrder": 28,
      "date": "2023-04-20",
      "releaseMonth": "2023-04",
      "lts": false,
      "changes": [
        {
          "title": "Custom deployment protection rules",
          "notes": "GitHub Enterprise Cloud introduced a public beta API for GitHub Apps to provide custom deployment protection rules. Teams could connect deployment workflows with external observability or change-management systems.",
          "code": "jobs:\n  deploy:\n    environment: production\n    runs-on: ubuntu-latest\n    steps:\n      - run: ./deploy.sh",
          "type": "added",
          "topics": [
            "Deployments",
            "Environments",
            "Integrations"
          ]
        }
      ],
      "sources": [
        "https://github.blog/news-insights/product-news/announcing-github-actions-deployment-protection-rules-now-in-public-beta/"
      ]
    },
    {
      "version": "2023 larger hosted runners GA",
      "versionOrder": 29,
      "date": "2023-06-21",
      "releaseMonth": "2023-06",
      "lts": false,
      "changes": [
        {
          "title": "Larger hosted runners",
          "notes": "Larger Linux and Windows GitHub-hosted runners became generally available for paid Team and Enterprise Cloud plans, with more CPU and memory sizes, static IP ranges, and higher workflow concurrency options.",
          "code": "jobs:\n  build:\n    runs-on: ubuntu-latest-8-cores",
          "type": "added",
          "topics": [
            "Hosted runners",
            "Runner capacity"
          ]
        }
      ],
      "sources": [
        "https://github.blog/news-insights/product-news/github-actions-introducing-the-new-larger-github-hosted-runners-beta/"
      ]
    },
    {
      "version": "2023 runner scale sets GA",
      "versionOrder": 30,
      "date": "2023-06-30",
      "releaseMonth": "2023-06",
      "lts": false,
      "changes": [
        {
          "title": "Autoscaling self-hosted runners",
          "notes": "Actions Runner Controller and runner scale sets reached general availability, providing a supported way to autoscale self-hosted runner fleets for workflow demand.",
          "code": "",
          "type": "added",
          "topics": [
            "Self-hosted runners",
            "Autoscaling"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2023-06-30-github-actions-actions-runner-general-availability/"
      ]
    },
    {
      "version": "2023 ARM hosted runner preview",
      "versionOrder": 31,
      "date": "2023-10-30",
      "releaseMonth": "2023-10",
      "lts": false,
      "changes": [
        {
          "title": "Arm-based hosted runners announced",
          "notes": "GitHub announced Arm-based hosted runners powered by Ampere Altra processors, with a private beta planned for January 2024. These runners allow workflows to build and test software for Arm environments.",
          "code": "",
          "type": "added",
          "topics": [
            "Arm64",
            "Hosted runners"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2023-10-30-accelerate-your-ci-cd-with-arm-based-hosted-runners-in-github-actions/"
      ]
    },
    {
      "version": "2023 artifact actions v4 GA",
      "versionOrder": 32,
      "date": "2023-12-14",
      "releaseMonth": "2023-12",
      "lts": false,
      "changes": [
        {
          "title": "Faster job-scoped artifacts",
          "notes": "The v4 upload and download artifact actions became generally available. Artifacts are scoped to a job and available from the API immediately; uploads are immutable, substantially faster, and can be downloaded with pattern matching and merged into a directory. V4 artifacts are not cross-compatible with v1–v3.",
          "code": "- uses: actions/upload-artifact@v4\n  with:\n    name: test-results-${{ matrix.os }}\n    path: reports/\n\n- uses: actions/download-artifact@v4\n  with:\n    pattern: test-results-*\n    merge-multiple: true\n    path: reports/",
          "type": "added",
          "topics": [
            "Artifacts",
            "Workflow data"
          ]
        }
      ],
      "sources": [
        "https://blog.github.com/changelog/2023-12-14-github-actions-artifacts-v4-is-now-generally-available/"
      ]
    },
    {
      "version": "2024 public repository runner upgrade",
      "versionOrder": 33,
      "date": "2024-01-17",
      "releaseMonth": "2024-01",
      "lts": false,
      "changes": [
        {
          "title": "Faster default public repository runners",
          "notes": "GitHub completed an upgrade for Linux and Windows hosted runners used by public repositories: default labels moved to 4-vCPU machines with 16 GiB memory, requiring no workflow changes.",
          "code": "",
          "type": "added",
          "topics": [
            "Hosted runners",
            "Performance"
          ]
        }
      ],
      "sources": [
        "https://github.blog/news-insights/product-news/github-hosted-runners-double-the-power-for-open-source/"
      ]
    },
    {
      "version": "2024 repository runner list GA",
      "versionOrder": 34,
      "date": "2024-01-17",
      "releaseMonth": "2024-01",
      "lts": false,
      "changes": [
        {
          "title": "Runner options visible in repository Actions tab",
          "notes": "The repository runner list reached general availability. Users with repository write access can inspect available runner types and copy labels from the Actions tab without first navigating to organization settings.",
          "code": "",
          "type": "added",
          "topics": [
            "Runner management",
            "GitHub UI"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2024-01-17-github-actions-repository-actions-runners-list-is-now-generally-available/"
      ]
    },
    {
      "version": "2024 hosted runner size options",
      "versionOrder": 35,
      "date": "2024-04-02",
      "releaseMonth": "2024-04",
      "lts": false,
      "changes": [
        {
          "title": "New runner sizes and macOS L/XL GA",
          "notes": "GitHub announced additional Linux and Windows hosted-runner sizes, and macOS L and XL images became generally available. The update also introduced a Linux and Windows GPU runner in public beta for workloads that benefit from a T4 GPU.",
          "code": "",
          "type": "added",
          "topics": [
            "Hosted runners",
            "macOS",
            "GPU"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2024-04-02-whats-new-for-github-actions-hosted-runners/"
      ]
    },
    {
      "version": "2024 ARM64 hosted runners public beta",
      "versionOrder": 36,
      "date": "2024-06-03",
      "releaseMonth": "2024-06",
      "lts": false,
      "changes": [
        {
          "title": "Arm-hosted runners available in public beta",
          "notes": "GitHub-hosted Arm64 runners became available in public beta on Team and Enterprise Cloud plans. The initial partner images were designed for native builds and tests on Arm; the runner name was configured by organizations.",
          "code": "",
          "type": "added",
          "topics": [
            "Arm64",
            "Hosted runners",
            "Public beta"
          ]
        }
      ],
      "sources": [
        "https://github.blog/news-insights/product-news/arm64-on-github-actions-powering-faster-more-efficient-build-systems/"
      ]
    },
    {
      "version": "2024 artifact attestations GA",
      "versionOrder": 37,
      "date": "2024-06-25",
      "releaseMonth": "2024-06",
      "lts": false,
      "changes": [
        {
          "title": "Artifact Attestations",
          "notes": "Artifact Attestations became generally available. A workflow can create signed provenance attestations that connect built artifacts to their workflow, and the GitHub CLI can verify them.",
          "code": "permissions:\n  contents: read\n  id-token: write\n  attestations: write\n\nsteps:\n  - uses: actions/attest-build-provenance@v1\n    with:\n      subject-path: dist/app.tar.gz",
          "type": "added",
          "topics": [
            "Artifact attestations",
            "Build provenance"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2024-06-25-artifact-attestations-is-generally-available/"
      ]
    },
    {
      "version": "2024 GPU hosted runners GA",
      "versionOrder": 38,
      "date": "2024-07-08",
      "releaseMonth": "2024-07",
      "lts": false,
      "changes": [
        {
          "title": "GPU runners generally available",
          "notes": "GitHub-hosted GPU runners became generally available for Windows and Linux, providing T4 GPU access on fully managed larger runners.",
          "code": "",
          "type": "added",
          "topics": [
            "GPU",
            "Hosted runners",
            "Build capacity"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2024-07-08-github-actions-gpu-hosted-runners-are-now-generally-available/"
      ]
    },
    {
      "version": "2024 ARM64 hosted runners GA",
      "versionOrder": 39,
      "date": "2024-09-03",
      "releaseMonth": "2024-09",
      "lts": false,
      "changes": [
        {
          "title": "ARM64 Linux and Windows runners",
          "notes": "ARM64 Linux and Windows GitHub-hosted runners became generally available, adding native Arm build capacity alongside existing hosted runner architectures.",
          "code": "",
          "type": "added",
          "topics": [
            "Arm64",
            "Hosted runners"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2024-09-03-github-actions-arm64-linux-and-windows-runners-are-now-generally-available/"
      ]
    },
    {
      "version": "2024 Ubuntu 24 and macOS 15 images",
      "versionOrder": 40,
      "date": "2024-09-25",
      "releaseMonth": "2024-09",
      "lts": false,
      "changes": [
        {
          "title": "New hosted runner images",
          "notes": "Ubuntu 24.04 became generally available for GitHub-hosted runners. The macOS 15 image entered public beta. The changelog documents direct labels for selecting each image; ubuntu-latest migration to Ubuntu 24 ran from September 23 through October 30.",
          "code": "jobs:\n  linux:\n    runs-on: ubuntu-24.04\n    steps:\n      - run: dotnet test\n  macos:\n    runs-on: macos-15\n    steps:\n      - run: swift test",
          "type": "added",
          "topics": [
            "Runner images",
            "Ubuntu",
            "macOS"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2024-09-25-actions-new-images-and-ubuntu-latest-changes/"
      ]
    },
    {
      "version": "2024 runner groups for Free organizations",
      "versionOrder": 41,
      "date": "2024-10-17",
      "releaseMonth": "2024-10",
      "lts": false,
      "changes": [
        {
          "title": "Runner groups for self-hosted runners on Free",
          "notes": "Organizations on all plans, including Free, gained runner groups for self-hosted runners, allowing runner access to be managed across repositories within an organization.",
          "code": "jobs:\n  test:\n    runs-on:\n      group: linux-builders\n      labels: linux-x64",
          "type": "added",
          "topics": [
            "Self-hosted runners",
            "Runner groups"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2024-10-17-actions-runner-groups-now-available-for-organizations-on-free-plan/"
      ]
    },
    {
      "version": "2025 larger runner management APIs",
      "versionOrder": 42,
      "date": "2025-01-29",
      "releaseMonth": "2025-01",
      "lts": false,
      "changes": [
        {
          "title": "REST APIs for larger runners and network configuration",
          "notes": "The larger-runner and network-configuration REST APIs became generally available. Administrators can create and manage larger runners, place them in runner groups, and configure supported network settings programmatically instead of using only the web interface.",
          "code": "",
          "type": "added",
          "topics": [
            "Runner management",
            "REST API"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2025-01-28-actions-github-hosted-larger-runner-network-configuration-rest-apis-ga/"
      ]
    },
    {
      "version": "2025 96-vCPU hosted runner",
      "versionOrder": 43,
      "date": "2025-04-09",
      "releaseMonth": "2025-04",
      "lts": false,
      "changes": [
        {
          "title": "96-vCPU larger runner",
          "notes": "A 96-vCPU Linux and Windows larger hosted runner became generally available, with 384 GB RAM and support for existing larger-runner capabilities including static IPs, network configuration, autoscaling, and runner groups.",
          "code": "",
          "type": "added",
          "topics": [
            "Hosted runners",
            "Runner capacity"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2025-04-09-github-actions-hosted-runner-fleet-now-incudes-96-vcpu-larger-runner/"
      ]
    },
    {
      "version": "2025 fine-grained Actions permissions",
      "versionOrder": 44,
      "date": "2025-06-26",
      "releaseMonth": "2025-06",
      "lts": false,
      "changes": [
        {
          "title": "Custom repository roles for Actions",
          "notes": "Fine-grained GitHub Actions permissions became generally available for custom repository roles. Administrators can assign selected capabilities such as managing Actions settings, runners, secrets, variables, or environments.",
          "code": "",
          "type": "added",
          "topics": [
            "Administration",
            "Permissions"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2025-06-26-github-actions-fine-grain-permissions-are-now-generally-available-for-custom-repository-roles/"
      ]
    },
    {
      "version": "2025 OIDC check run claim",
      "versionOrder": 45,
      "date": "2025-11-13",
      "releaseMonth": "2025-11",
      "lts": false,
      "changes": [
        {
          "title": "OIDC tokens include check_run_id",
          "notes": "GitHub Actions OIDC tokens gained a check_run_id claim, allowing external services to correlate a token with the exact workflow job and compute that issued it.",
          "code": "",
          "type": "added",
          "topics": [
            "OIDC",
            "Workflow identity"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2025-11-13-github-actions-oidc-token-claims-now-include-check_run_id/"
      ]
    },
    {
      "version": "2026 custom images GA",
      "versionOrder": 46,
      "date": "2026-03-26",
      "releaseMonth": "2026-03",
      "lts": false,
      "changes": [
        {
          "title": "Custom images for GitHub-hosted runners",
          "notes": "Custom images became generally available after public preview. Teams can start from a GitHub-curated base image and preinstall the tools and dependencies their runner environment needs, reducing per-workflow setup and standardizing runner environments.",
          "code": "",
          "type": "added",
          "topics": [
            "Hosted runners",
            "Custom images",
            "Build environments"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2026-03-26-custom-images-for-github-hosted-runners-are-now-generally-available/"
      ]
    },
    {
      "version": "2026 parallel workflow steps",
      "versionOrder": 47,
      "date": "2026-06-25",
      "releaseMonth": "2026-06",
      "lts": false,
      "changes": [
        {
          "title": "Run steps concurrently within a job",
          "notes": "Workflow syntax gained background, wait, wait-all, cancel, and parallel controls. Steps can run concurrently with separate logs; a later wait can join one or all background steps.",
          "code": "steps:\n  - name: Build client\n    run: npm run build:client\n    background: true\n  - name: Build server\n    run: npm run build:server\n    background: true\n  - name: Wait for both builds\n    wait-all: true",
          "type": "added",
          "topics": [
            "Parallel steps",
            "Workflow syntax",
            "Performance"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2026-06-25-actions-steps-can-now-be-run-in-parallel/"
      ]
    },
    {
      "version": "2026 Xcode 27 runner GA",
      "versionOrder": 48,
      "date": "2026-10-15",
      "releaseMonth": "2026-10",
      "lts": false,
      "changes": [
        {
          "title": "Xcode-based runner images",
          "notes": "The Xcode 27 image became generally available on Apple Silicon GitHub-hosted runners. Xcode-based labels select the major toolchain independently of the macOS version.",
          "code": "jobs:\n  build-ios:\n    runs-on: xcode-27\n    steps:\n      - run: xcodebuild -version",
          "type": "added",
          "topics": [
            "macOS runners",
            "Xcode",
            "Apple Silicon"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2026-10-15-xcode-27-runner-image-generally-available/"
      ]
    },
    {
      "version": "2026 multi-cloud hosted compute",
      "versionOrder": 49,
      "date": "2026-10-28",
      "releaseMonth": "2026-10",
      "lts": false,
      "changes": [
        {
          "title": "Broader cloud pool for hosted runners",
          "notes": "Eligible standard and compatible larger Linux jobs can now be scheduled across a broader multi-cloud compute pool, including AWS as well as Azure. GitHub says this adds capacity, reduces capacity-related queue times, and improves service resilience; existing runner labels and workflow syntax stay the same.",
          "code": "",
          "type": "changed",
          "topics": [
            "Hosted runners",
            "Capacity",
            "Reliability"
          ]
        }
      ],
      "sources": [
        "https://github.blog/changelog/2026-10-28-github-actions-adds-multi-cloud-compute-to-improve-reliability/"
      ]
    },
    {
      "version": "2026 RHEL runner images GA",
      "versionOrder": 50,
      "date": "2026-11-19",
      "releaseMonth": "2026-11",
      "lts": false,
      "changes": [
        {
          "title": "Red Hat Enterprise Linux runner images",
          "notes": "RHEL 9 and RHEL 10 images became generally available for GitHub-hosted x64 larger runners on Team and Enterprise Cloud plans after public preview. Teams can run workflows on these Linux images or use them as a base for custom runner images.",
          "code": "",
          "type": "added",
          "topics": [
            "Linux runners",
            "RHEL",
            "Custom images"
          ]
        }
      ],
      "sources": [
        "https://blog.github.com/changelog/2026-11-19-red-hat-enterprise-linux-runner-images-now-generally-available/"
      ]
    }
  ]
};
