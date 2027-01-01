(function () {
  const topic = (title, notes, code = "") => ({ title, notes, code });
  const guide = (root, groups) => ({
    name: `${root} Guide`,
    kind: "guide",
    sectionFor: root,
    sectionTitle: `${root} Guide`,
    itemLabel: "topics",
    releases: groups.map((group, index) => ({
      version: group.title,
      versionOrder: index + 1,
      date: "unknown",
      releaseMonth: `${group.changes.length} topics`,
      changes: group.changes,
      sources: group.sources
    }))
  });

  DATA.awsGuide = guide("AWS", [
    {
      title: "Identity and storage",
      changes: [
        topic("Use a named AWS CLI profile", "Separate accounts and environments with profiles; prefer IAM Identity Center or role credentials over long-lived access keys.", "aws configure sso --profile dev\naws sts get-caller-identity --profile dev"),
        topic("Create a private S3 bucket", "Block public access by default and grant narrowly scoped access through IAM policies or access points.", "aws s3api create-bucket --bucket my-app-data --region us-east-1\naws s3api put-public-access-block --bucket my-app-data --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"),
        topic("Upload an object with metadata", "Use object metadata and encryption deliberately; for production, prefer bucket defaults and managed credentials.", "aws s3 cp report.csv s3://my-app-data/reports/report.csv --sse AES256"),
        topic("Grant least-privilege access", "Grant actions on only the resources required and use conditions for account, region, tags, or encryption where applicable.", "{\n  \"Effect\": \"Allow\",\n  \"Action\": [\"s3:GetObject\"],\n  \"Resource\": \"arn:aws:s3:::my-app-data/reports/*\"\n}")
      ],
      sources: ["https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/"]
    },
    {
      title: "Compute and events",
      changes: [
        topic("Deploy a Lambda function", "Package a small handler with an explicit runtime and role; keep configuration and secrets outside the deployment bundle.", "aws lambda create-function --function-name resize-image \\\n  --runtime python3.13 --handler app.handler \\\n  --zip-file fileb://function.zip --role \"$LAMBDA_ROLE_ARN\""),
        topic("Send work through SQS", "Use a queue to decouple producers and workers. Make consumers idempotent and configure visibility timeout and a dead-letter policy.", "aws sqs send-message --queue-url \"$QUEUE_URL\" \\\n  --message-body '{\"orderId\":\"o-42\"}'"),
        topic("Publish an event", "EventBridge routes domain events to targets using rules; keep event schemas stable and scope target permissions.", "aws events put-rule --name order-created --event-pattern '{\"source\":[\"shop.orders\"],\"detail-type\":[\"OrderCreated\"]}'"),
        topic("Run a container on ECS", "Use task definitions to declare image, CPU, memory, role, and health checks. Store image credentials and secrets in managed services.", "aws ecs register-task-definition --cli-input-json file://task-definition.json")
      ],
      sources: ["https://docs.aws.amazon.com/lambda/latest/dg/getting-started.html", "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/", "https://docs.aws.amazon.com/eventbridge/latest/userguide/"]
    },
    {
      title: "Operations and infrastructure",
      changes: [
        topic("Read CloudWatch logs", "Use structured logs and dimensions that correlate a request across services; set retention to match operational and compliance needs.", "aws logs tail /aws/lambda/resize-image --since 15m --follow"),
        topic("Use parameter store for configuration", "Store deployment configuration centrally and use encrypted parameters for sensitive values with a least-privilege execution role.", "aws ssm put-parameter --name /shop/db/password --type SecureString --value \"$DB_PASSWORD\""),
        topic("Deploy repeatable infrastructure", "Describe infrastructure in CloudFormation or CDK, review changesets, and avoid manual console drift.", "aws cloudformation validate-template --template-body file://template.yaml\naws cloudformation create-change-set --stack-name shop --change-set-name review --template-body file://template.yaml"),
        topic("Apply cost and safety guardrails", "Use budgets, tags, service quotas, and multi-account boundaries; alerts do not replace least-privilege access or backups.", "aws ce get-cost-and-usage --time-period Start=2026-12-01,End=2027-01-01 --granularity MONTHLY --metrics UnblendedCost")
      ],
      sources: ["https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/", "https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html", "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/"]
    }
  ]);

  DATA.azureGuide = guide("Microsoft Azure", [
    {
      title: "Identity and storage",
      changes: [
        topic("Sign in with Azure CLI", "Use the signed-in identity and select the intended subscription explicitly before making changes.", "az login\naz account set --subscription \"$AZURE_SUBSCRIPTION_ID\"\naz account show --output table"),
        topic("Create a storage container", "Use Entra ID authorization where possible and restrict anonymous access at both account and container levels.", "az storage container create --name reports --account-name \"$STORAGE_ACCOUNT\" --auth-mode login"),
        topic("Upload a blob", "Use managed identity or user delegation SAS rather than embedding account keys in application code.", "az storage blob upload --account-name \"$STORAGE_ACCOUNT\" --container-name reports --name daily.csv --file daily.csv --auth-mode login"),
        topic("Assign a scoped role", "Role assignments should target the smallest resource scope that supports the task.", "az role assignment create --assignee \"$APP_OBJECT_ID\" --role \"Storage Blob Data Reader\" --scope \"$STORAGE_SCOPE\"")
      ],
      sources: ["https://learn.microsoft.com/cli/azure/", "https://learn.microsoft.com/azure/storage/blobs/"]
    },
    {
      title: "Applications and services",
      changes: [
        topic("Deploy to App Service", "App Service manages the web host while your release pipeline supplies a versioned application package and configuration.", "az webapp deploy --resource-group \"$RG\" --name \"$APP\" --src-path app.zip --type zip"),
        topic("Create an Azure Function", "Functions run event-triggered code; select a hosting plan based on scaling, networking, and execution duration requirements.", "func init orders-func --worker-runtime python\nfunc new --name process_order --template \"HTTP trigger\""),
        topic("Run a container app", "Container Apps provides managed ingress, revisions, and scale rules for containerized services.", "az containerapp create --name api --resource-group \"$RG\" --environment \"$ENV\" --image \"$IMAGE\" --target-port 8080 --ingress external"),
        topic("Use managed identity", "Managed identity gives an Azure resource a Microsoft Entra identity so applications can access supported services without stored credentials.", "az webapp identity assign --resource-group \"$RG\" --name \"$APP\"\naz role assignment create --assignee \"$IDENTITY_PRINCIPAL_ID\" --role \"Key Vault Secrets User\" --scope \"$VAULT_SCOPE\"")
      ],
      sources: ["https://learn.microsoft.com/azure/app-service/", "https://learn.microsoft.com/azure/azure-functions/", "https://learn.microsoft.com/azure/container-apps/"]
    },
    {
      title: "Configuration and operations",
      changes: [
        topic("Provision with Bicep", "Bicep expresses Azure resources declaratively and supports deployment previews before applying changes.", "az deployment group what-if --resource-group \"$RG\" --template-file main.bicep\naz deployment group create --resource-group \"$RG\" --template-file main.bicep"),
        topic("Read secrets from Key Vault", "Use managed identity and access policies or RBAC; avoid printing secret values into pipeline logs.", "az keyvault secret set --vault-name \"$VAULT\" --name db-password --value \"$DB_PASSWORD\""),
        topic("Query Azure Monitor logs", "Use Log Analytics queries to correlate service metrics and application logs; control retention and access.", "ContainerAppConsoleLogs_CL\n| where TimeGenerated > ago(1h)\n| summarize count() by ContainerAppName_s"),
        topic("Inspect deployment health", "Use health probes, alerts, and staged rollouts to detect regressions before sending all traffic to a new revision.", "az webapp log tail --resource-group \"$RG\" --name \"$APP\"")
      ],
      sources: ["https://learn.microsoft.com/azure/azure-resource-manager/bicep/", "https://learn.microsoft.com/azure/key-vault/", "https://learn.microsoft.com/azure/azure-monitor/logs/"]
    }
  ]);

  DATA.gcpGuide = guide("Google Cloud", [
    {
      title: "Identity and storage",
      changes: [
        topic("Select a gcloud project", "Use explicit project and account context in scripts to avoid deploying into the wrong environment.", "gcloud auth login\ngcloud config set project \"$PROJECT_ID\"\ngcloud config get-value project"),
        topic("Create a Cloud Storage bucket", "Choose a region, uniform bucket-level access, and public access prevention to establish secure defaults.", "gcloud storage buckets create gs://my-app-data --location=us-central1 --uniform-bucket-level-access --public-access-prevention"),
        topic("Upload an object", "Use short-lived credentials or workload identity and set lifecycle rules for data retention.", "gcloud storage cp report.csv gs://my-app-data/reports/report.csv"),
        topic("Grant a narrow IAM role", "Grant predefined roles at the narrowest practical resource scope and review inherited project access.", "gcloud projects add-iam-policy-binding \"$PROJECT_ID\" --member=\"serviceAccount:app@$PROJECT_ID.iam.gserviceaccount.com\" --role=\"roles/storage.objectViewer\"")
      ],
      sources: ["https://cloud.google.com/sdk/docs", "https://cloud.google.com/storage/docs"]
    },
    {
      title: "Applications and data",
      changes: [
        topic("Deploy a Cloud Run service", "Cloud Run runs a container behind managed HTTPS and scales to demand; configure concurrency and minimum instances for the workload.", "gcloud run deploy catalog --image \"$IMAGE\" --region us-central1 --allow-unauthenticated=false"),
        topic("Publish through Pub/Sub", "Pub/Sub decouples publishers and subscribers; design consumers to handle retries and duplicate delivery.", "gcloud pubsub topics create orders\ngcloud pubsub topics publish orders --message='{\"orderId\":\"o-42\"}'"),
        topic("Query data in BigQuery", "Use parameterized queries for user input and partition filters to control scan costs.", "bq query --use_legacy_sql=false 'SELECT customer_id, SUM(total) FROM `'$PROJECT_ID'.sales.orders` WHERE order_date >= @start_date GROUP BY customer_id'"),
        topic("Connect Cloud SQL securely", "Prefer private networking or the Cloud SQL connector and workload identity; do not expose database ports publicly.", "gcloud sql instances describe \"$INSTANCE\" --format='value(connectionName)'")
      ],
      sources: ["https://cloud.google.com/run/docs", "https://cloud.google.com/pubsub/docs", "https://cloud.google.com/bigquery/docs"]
    },
    {
      title: "Delivery and observability",
      changes: [
        topic("Provision resources with Terraform", "Use a reviewed plan and remote state with access control and locking for team deployments.", "terraform init\nterraform plan -out=tfplan\nterraform apply tfplan"),
        topic("Store runtime secrets", "Use Secret Manager with a service identity that can access only the required secret versions.", "gcloud secrets create api-token --replication-policy=automatic\ngcloud secrets versions add api-token --data-file=-"),
        topic("Inspect service logs", "Use structured logs with request IDs and alert on user-visible service-level indicators.", "gcloud logging read 'resource.type=\"cloud_run_revision\" AND severity>=ERROR' --limit=20 --format=json"),
        topic("Roll out a revision safely", "Use traffic splitting to compare revisions and keep a rollback path until health signals are stable.", "gcloud run services update-traffic catalog --to-revisions catalog-00012=10,catalog-00011=90 --region us-central1")
      ],
      sources: ["https://cloud.google.com/secret-manager/docs", "https://cloud.google.com/logging/docs", "https://cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration"]
    }
  ]);

  DATA.dockerGuide = guide("Docker Engine", [
    {
      title: "Build images",
      changes: [
        topic("Write a minimal Dockerfile", "Use a trusted, pinned base image and copy only the files needed by the application.", "FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nCMD [\"node\", \"server.js\"]"),
        topic("Use a multi-stage build", "Compile in a build stage and copy only runtime artifacts into the final image to reduce size and attack surface.", "FROM golang:1.24 AS build\nWORKDIR /src\nCOPY . .\nRUN go build -o /out/server ./cmd/server\nFROM gcr.io/distroless/static-debian12\nCOPY --from=build /out/server /server\nENTRYPOINT [\"/server\"]"),
        topic("Use BuildKit cache mounts", "Cache package downloads between builds without adding caches to the final image.", "RUN --mount=type=cache,target=/root/.npm npm ci"),
        topic("Ignore local-only files", "A precise .dockerignore avoids copying credentials, build output, and irrelevant files into the build context.", "node_modules\n.git\n.env\ncoverage\n*.log")
      ],
      sources: ["https://docs.docker.com/build/", "https://docs.docker.com/build/cache/"]
    },
    {
      title: "Run services",
      changes: [
        topic("Start a container with limits", "Set restart behavior, resource limits, and a non-root identity appropriate to the service.", "docker run -d --name api --memory=512m --cpus=1 --restart=unless-stopped -p 8080:8080 my-api:1.0"),
        topic("Define a health check", "A health check should verify application readiness, not merely that a process exists.", "HEALTHCHECK --interval=30s --timeout=3s --retries=3 \\\n  CMD wget -q --spider http://127.0.0.1:8080/health || exit 1"),
        topic("Persist data in a volume", "Use named volumes for durable container data and perform backups independently of container lifecycle.", "docker volume create postgres-data\ndocker run -d --name db -v postgres-data:/var/lib/postgresql/data postgres:17"),
        topic("Connect services on a user network", "A user-defined network provides DNS-based container discovery without publishing every service port to the host.", "docker network create app-net\ndocker run -d --network app-net --name cache redis:8")
      ],
      sources: ["https://docs.docker.com/engine/containers/run/", "https://docs.docker.com/engine/storage/volumes/", "https://docs.docker.com/engine/network/"]
    },
    {
      title: "Compose and security",
      changes: [
        topic("Orchestrate local services with Compose", "Compose describes related services, networks, and volumes in a repeatable project file.", "services:\n  web:\n    build: .\n    ports: [\"8080:8080\"]\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:17\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U postgres\"]\n      interval: 5s"),
        topic("Run as a non-root user", "Create an unprivileged runtime user and ensure writable directories have only the permissions the app needs.", "RUN addgroup -S app && adduser -S app -G app\nUSER app"),
        topic("Scan image contents", "Generate and review an SBOM and vulnerability report in CI; rebuild images as base-image fixes are released.", "docker scout cves my-api:1.0"),
        topic("Inspect and clean resources", "Use inspect and logs for diagnosis, then remove only named, known resources rather than broad destructive cleanup.", "docker inspect api --format '{{.State.Health.Status}}'\ndocker logs --tail 100 api")
      ],
      sources: ["https://docs.docker.com/compose/", "https://docs.docker.com/build/building/best-practices/", "https://docs.docker.com/scout/"]
    }
  ]);

  DATA.kubernetesGuide = guide("Kubernetes", [
    {
      title: "Workloads and traffic",
      changes: [
        topic("Declare a Deployment", "Deployments manage replicated Pods and rolling updates. Pin images and set resource requests and limits.", "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 3\n  selector:\n    matchLabels: { app: web }\n  template:\n    metadata:\n      labels: { app: web }\n    spec:\n      containers:\n        - name: web\n          image: example/web:1.4.2\n          ports: [{ containerPort: 8080 }]"),
        topic("Expose a service internally", "A Service gives a stable in-cluster address and load-balances to selected Pods.", "apiVersion: v1\nkind: Service\nmetadata:\n  name: web\nspec:\n  selector:\n    app: web\n  ports:\n    - port: 80\n      targetPort: 8080"),
        topic("Configure readiness and liveness", "Readiness controls traffic routing; liveness restarts a stuck process. Avoid probes that depend on fragile downstream services.", "readinessProbe:\n  httpGet: { path: /ready, port: 8080 }\n  periodSeconds: 5\nlivenessProbe:\n  httpGet: { path: /health, port: 8080 }\n  initialDelaySeconds: 20"),
        topic("Apply a manifest safely", "Review the diff and target context before applying changes to a shared cluster.", "kubectl config current-context\nkubectl diff -f deployment.yaml\nkubectl apply -f deployment.yaml")
      ],
      sources: ["https://kubernetes.io/docs/concepts/workloads/controllers/deployment/", "https://kubernetes.io/docs/concepts/services-networking/service/", "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/"]
    },
    {
      title: "Configuration and scaling",
      changes: [
        topic("Separate configuration from the image", "Use ConfigMaps for non-secret configuration and mount or inject only the keys required by a workload.", "kubectl create configmap web-config --from-literal=LOG_LEVEL=info"),
        topic("Handle secrets as sensitive data", "Kubernetes Secret objects are not automatically encrypted at rest in every cluster. Configure encryption and least-privilege RBAC.", "kubectl create secret generic db-auth --from-env-file=secret.env\nkubectl get secret db-auth -o name"),
        topic("Scale on resource demand", "The HorizontalPodAutoscaler needs metrics and appropriate requests; validate scaling behavior under representative load.", "kubectl autoscale deployment web --min=2 --max=10 --cpu-percent=70"),
        topic("Run a one-off Job", "Jobs manage retryable finite work; make the task idempotent and set a bounded retry policy.", "apiVersion: batch/v1\nkind: Job\nmetadata: { name: report }\nspec:\n  backoffLimit: 2\n  template:\n    spec:\n      restartPolicy: Never\n      containers: [{ name: report, image: example/report:1.0 }]")
      ],
      sources: ["https://kubernetes.io/docs/concepts/configuration/configmap/", "https://kubernetes.io/docs/concepts/configuration/secret/", "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/"]
    },
    {
      title: "Security and operations",
      changes: [
        topic("Scope access with RBAC", "Bind service accounts to the narrowest role and namespace needed; avoid cluster-admin for application workloads.", "kubectl create role pod-reader --verb=get,list,watch --resource=pods -n apps\nkubectl create rolebinding reader --role=pod-reader --serviceaccount=apps:viewer -n apps"),
        topic("Roll out and roll back", "Watch rollout status and use rollback when health checks or service-level signals regress.", "kubectl rollout status deployment/web\nkubectl rollout undo deployment/web"),
        topic("Isolate network traffic", "NetworkPolicy can restrict Pod ingress and egress when the cluster network plugin enforces it.", "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata: { name: deny-ingress }\nspec:\n  podSelector: {}\n  policyTypes: [Ingress]"),
        topic("Inspect cluster state", "Use events, logs, and resource descriptions together; redact sensitive values before sharing diagnostics.", "kubectl get pods -n apps -o wide\nkubectl describe pod \"$POD\" -n apps\nkubectl logs \"$POD\" -n apps --tail=100")
      ],
      sources: ["https://kubernetes.io/docs/reference/access-authn-authz/rbac/", "https://kubernetes.io/docs/concepts/services-networking/network-policies/", "https://kubernetes.io/docs/tasks/debug/"]
    }
  ]);

  DATA.jenkinsGuide = guide("Jenkins", [
    {
      title: "Pipelines and stages",
      changes: [
        topic("Create a declarative pipeline", "Keep pipeline-as-code with the application so changes are reviewed alongside source.", "pipeline {\n  agent any\n  stages {\n    stage('Test') {\n      steps { sh 'npm test' }\n    }\n  }\n}"),
        topic("Use a reproducible agent", "Pin the build environment and avoid using a privileged, shared host for untrusted pull-request code.", "pipeline {\n  agent { docker { image 'node:22-alpine' } }\n  stages { stage('Build') { steps { sh 'npm ci && npm run build' } } }\n}"),
        topic("Run independent work in parallel", "Parallel stages reduce waiting when tasks are independent; cap concurrency to avoid exhausting shared agents.", "stage('Checks') {\n  parallel {\n    stage('Unit') { steps { sh 'npm test' } }\n    stage('Lint') { steps { sh 'npm run lint' } }\n  }\n}"),
        topic("Archive build outputs", "Archive immutable outputs and test reports so a deployment uses the artifact produced by the verified build.", "post {\n  always {\n    archiveArtifacts artifacts: 'dist/**', fingerprint: true\n    junit 'reports/**/*.xml'\n  }\n}")
      ],
      sources: ["https://www.jenkins.io/doc/book/pipeline/", "https://www.jenkins.io/doc/book/pipeline/syntax/"]
    },
    {
      title: "Credentials and delivery",
      changes: [
        topic("Bind credentials safely", "Store secrets in Jenkins Credentials and bind them only to the stage that needs them; never echo their values.", "withCredentials([string(credentialsId: 'deploy-token', variable: 'TOKEN')]) {\n  sh 'deploy --token \"$TOKEN\"'\n}"),
        topic("Parameterize a release", "Validate parameters and prefer an immutable commit or artifact identifier over a mutable branch name.", "parameters {\n  choice(name: 'ENVIRONMENT', choices: ['staging', 'production'])\n  string(name: 'RELEASE_SHA', defaultValue: '', description: 'Commit to deploy')\n}"),
        topic("Require approval for production", "Use a gated input after automated checks and keep approval identity and deployment records auditable.", "stage('Production approval') {\n  steps { input message: 'Deploy this verified artifact?', ok: 'Deploy' }\n}"),
        topic("Use shared libraries carefully", "Shared libraries reduce duplication but are privileged code; pin trusted library versions and review changes.", "@Library('delivery-library@v3') _\nreleaseApplication(service: 'catalog', environment: 'staging')")
      ],
      sources: ["https://www.jenkins.io/doc/book/using/using-credentials/", "https://www.jenkins.io/doc/book/pipeline/shared-libraries/"]
    },
    {
      title: "Reliability and administration",
      changes: [
        topic("Set timeouts and retries", "Bound external operations and retry only idempotent steps to prevent pipelines from hanging or duplicating deployments.", "options { timeout(time: 20, unit: 'MINUTES') }\nsteps { retry(2) { sh 'npm ci' } }"),
        topic("Use a workspace cleanup policy", "Clean generated files between builds when reuse could leak state or artifacts across jobs.", "post { always { cleanWs() } }"),
        topic("Manage controller and agents", "Keep the controller focused on orchestration and run builds on isolated, appropriately sized agents.", "pipeline {\n  agent { label 'linux-small' }\n  stages { stage('Build') { steps { sh 'make test' } } }\n}"),
        topic("Monitor plugins and upgrades", "Use a supported Jenkins LTS line, review plugin compatibility, and test upgrades against a controller backup.", "java -jar jenkins-cli.jar -s \"$JENKINS_URL\" list-jobs")
      ],
      sources: ["https://www.jenkins.io/doc/book/managing/", "https://www.jenkins.io/doc/book/system-administration/"]
    }
  ]);

  DATA.githubActionsGuide = guide("GitHub Actions", [
    {
      title: "Workflow structure",
      changes: [
        topic("Run a workflow on pull requests", "Use explicit events and least-privilege permissions; avoid running privileged secrets on untrusted fork code.", "name: CI\non: [pull_request]\npermissions:\n  contents: read\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm test"),
        topic("Test a version matrix", "A matrix tests multiple runtimes consistently. Limit matrix size and fail fast according to the feedback your project needs.", "strategy:\n  matrix:\n    node: [20, 22]\nsteps:\n  - uses: actions/setup-node@v4\n    with: { node-version: '${{ matrix.node }}' }\n  - run: npm test"),
        topic("Cache dependency downloads", "Cache package-manager data, not generated outputs whose correctness depends on source changes.", "uses: actions/cache@v4\nwith:\n  path: ~/.npm\n  key: npm-${{ runner.os }}-${{ hashFiles('package-lock.json') }}"),
        topic("Share a reusable workflow", "Reusable workflows centralize standard checks and accept a small explicit interface.", "jobs:\n  ci:\n    uses: ./.github/workflows/reusable-ci.yml\n    with:\n      node-version: '22'")
      ],
      sources: ["https://docs.github.com/actions/writing-workflows", "https://docs.github.com/actions/using-workflows/reusing-workflows"]
    },
    {
      title: "Artifacts and deployment",
      changes: [
        topic("Upload a build artifact", "Artifacts pass a build output between jobs without rebuilding it under different conditions.", "uses: actions/upload-artifact@v4\nwith:\n  name: web-dist\n  path: dist/"),
        topic("Use environments for deployment", "Environment protection rules can require approval and scope environment secrets to deployment jobs.", "environment:\n  name: production\n  url: ${{ steps.deploy.outputs.url }}"),
        topic("Use OIDC instead of cloud keys", "Federated identity exchanges a short-lived workflow token for cloud credentials and avoids storing long-lived access keys.", "permissions:\n  id-token: write\n  contents: read\nsteps:\n  - uses: aws-actions/configure-aws-credentials@v4\n    with:\n      role-to-assume: ${{ vars.AWS_ROLE_ARN }}\n      aws-region: us-east-1"),
        topic("Limit concurrent deployments", "Concurrency groups prevent overlapping releases from racing to deploy the same environment.", "concurrency:\n  group: production-deploy\n  cancel-in-progress: false")
      ],
      sources: ["https://docs.github.com/actions/using-workflows/storing-workflow-data-as-artifacts", "https://docs.github.com/actions/deployment/targeting-different-environments", "https://docs.github.com/actions/security-for-github-actions/security-hardening-your-deployments"]
    },
    {
      title: "Security and troubleshooting",
      changes: [
        topic("Set job permissions narrowly", "Workflow permissions are inherited broadly unless overridden; grant only the scopes each job needs.", "permissions:\n  contents: read\njobs:\n  release:\n    permissions:\n      contents: write"),
        topic("Pin third-party actions", "Pin actions to a reviewed full commit SHA and update pins through a controlled dependency process.", "uses: actions/checkout@<reviewed-full-commit-sha>"),
        topic("Pass values through outputs", "Use step outputs for structured job communication rather than writing generated values into source files.", "steps:\n  - id: version\n    run: echo \"value=$(git rev-parse --short HEAD)\" >> \"$GITHUB_OUTPUT\"\n  - run: echo \"Building ${{ steps.version.outputs.value }}\""),
        topic("Inspect failed workflow runs", "Review job logs, annotations, and runner context; do not print tokens or secret-bearing environment variables.", "gh run list --limit 5\ngh run view \"$RUN_ID\" --log-failed")
      ],
      sources: ["https://docs.github.com/actions/security-for-github-actions/security-guides/automatic-token-authentication", "https://docs.github.com/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions"]
    }
  ]);

  DATA.terraformGuide = guide("Terraform", [
    {
      title: "Configuration and planning",
      changes: [
        topic("Declare a provider and resource", "Provider configuration selects the API target; pin provider versions and keep credentials in the environment or identity chain.", "terraform {\n  required_providers {\n    aws = { source = \"hashicorp/aws\", version = \"~> 5.0\" }\n  }\n}\nprovider \"aws\" { region = \"us-east-1\" }\nresource \"aws_s3_bucket\" \"logs\" { bucket = \"example-app-logs\" }"),
        topic("Use typed input variables", "Variables define a module interface and validation rules can reject unsafe or nonsensical values early.", "variable \"environment\" {\n  type = string\n  validation {\n    condition = contains([\"dev\", \"staging\", \"prod\"], var.environment)\n    error_message = \"Use dev, staging, or prod.\"\n  }\n}"),
        topic("Reference data sources", "Data sources read existing infrastructure without managing its lifecycle; avoid hard-coding identifiers that can be queried safely.", "data \"aws_caller_identity\" \"current\" {}\noutput \"account_id\" { value = data.aws_caller_identity.current.account_id }"),
        topic("Review a saved plan", "A saved plan records proposed changes for a specific configuration and state snapshot; inspect it before applying.", "terraform init\nterraform plan -out=tfplan\nterraform show tfplan")
      ],
      sources: ["https://developer.hashicorp.com/terraform/language", "https://developer.hashicorp.com/terraform/cli/commands/plan"]
    },
    {
      title: "Modules and state",
      changes: [
        topic("Compose reusable modules", "Modules provide an explicit interface through variables and outputs. Keep modules small and version shared modules.", "module \"network\" {\n  source = \"./modules/network\"\n  name   = \"catalog\"\n  cidr   = \"10.20.0.0/16\"\n}"),
        topic("Use remote state", "Remote backends centralize state and support locking; restrict access because state can contain sensitive values.", "terraform {\n  backend \"s3\" {\n    bucket = \"infra-state\"\n    key    = \"prod/terraform.tfstate\"\n    region = \"us-east-1\"\n  }\n}"),
        topic("Import an existing resource", "Import brings an existing object under management; first write matching configuration and review the resulting plan.", "terraform import aws_s3_bucket.logs example-app-logs"),
        topic("Use outputs deliberately", "Outputs expose selected values to users or other state consumers. Do not publish sensitive values unintentionally.", "output \"service_url\" {\n  value = aws_lb.app.dns_name\n}")
      ],
      sources: ["https://developer.hashicorp.com/terraform/language/modules", "https://developer.hashicorp.com/terraform/language/state", "https://developer.hashicorp.com/terraform/cli/import"]
    },
    {
      title: "Lifecycle and collaboration",
      changes: [
        topic("Format and validate configuration", "Run formatting and validation in CI before planning changes against shared infrastructure.", "terraform fmt -check -recursive\nterraform validate"),
        topic("Protect sensitive values", "Mark values sensitive to reduce display in CLI output, but remember that values can still be stored in state.", "variable \"db_password\" {\n  type      = string\n  sensitive = true\n}"),
        topic("Use lifecycle rules sparingly", "Lifecycle rules can prevent accidental deletion or replace resources safely; understand when they mask a required change.", "resource \"aws_db_instance\" \"main\" {\n  identifier = \"app-db\"\n  lifecycle { prevent_destroy = true }\n}"),
        topic("Apply a reviewed plan", "Apply the saved, reviewed plan rather than creating a new plan at the moment of deployment.", "terraform apply tfplan")
      ],
      sources: ["https://developer.hashicorp.com/terraform/cli/commands/fmt", "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle", "https://developer.hashicorp.com/terraform/language/values/variables"]
    }
  ]);

  DATA.linuxGuide = guide("Linux kernel", [
    {
      title: "Kernel and process interfaces",
      changes: [
        topic("Inspect kernel and system information", "Use procfs and standard tools to inspect runtime state; distinguish stable userspace interfaces from internal kernel details.", "uname -a\ncat /proc/uptime\ncat /proc/meminfo | head"),
        topic("Load and inspect a kernel module", "Modules extend a running kernel. Load only trusted, signed modules appropriate to the host and kernel build.", "modinfo example\nsudo modprobe example\nlsmod | grep '^example'"),
        topic("Trace system calls", "System-call tracing helps explain process behavior, but traces can contain sensitive paths and data.", "strace -f -e trace=file -o trace.log ./my-program"),
        topic("Tune runtime parameters carefully", "Read a sysctl value before changing it, document the reason, and persist only settings justified by workload measurements.", "sysctl vm.swappiness\nsudo sysctl -w vm.swappiness=10")
      ],
      sources: ["https://docs.kernel.org/admin-guide/", "https://docs.kernel.org/filesystems/proc.html", "https://docs.kernel.org/admin-guide/sysctl/"]
    },
    {
      title: "Resources and isolation",
      changes: [
        topic("Inspect cgroup resource limits", "Cgroups account for and limit process resources; container runtimes use them to implement CPU and memory controls.", "cat /sys/fs/cgroup/cpu.max\ncat /sys/fs/cgroup/memory.max"),
        topic("Inspect namespaces", "Namespaces isolate views of resources such as processes, mounts, networking, and users.", "lsns\nreadlink /proc/$$/ns/net"),
        topic("Observe scheduler pressure", "Pressure Stall Information reports time tasks spend stalled on CPU, memory, or I/O and can guide capacity analysis.", "cat /proc/pressure/cpu\ncat /proc/pressure/memory\ncat /proc/pressure/io"),
        topic("Measure block-device activity", "Use kernel and userspace metrics together to identify I/O saturation before changing scheduler parameters.", "iostat -xz 1 5\ncat /sys/block/nvme0n1/queue/scheduler")
      ],
      sources: ["https://docs.kernel.org/admin-guide/cgroup-v2.html", "https://docs.kernel.org/admin-guide/namespaces/", "https://docs.kernel.org/accounting/psi.html"]
    },
    {
      title: "Networking and observability",
      changes: [
        topic("Inspect network counters", "Procfs and netlink-backed tools expose interface and protocol counters; correlate them with packet captures and application metrics.", "ip -s link\nss -s\ncat /proc/net/dev"),
        topic("Use eBPF tools safely", "eBPF observability can reveal kernel behavior with low overhead, but use vetted programs and understand privilege requirements.", "sudo bpftool prog show\nsudo bpftool map show"),
        topic("Trace kernel events", "Tracepoints and perf tools help investigate latency and scheduling without modifying application code.", "sudo perf stat -e cycles,instructions,context-switches -- ./workload"),
        topic("Read kernel logs", "Kernel logs help diagnose drivers and resource failures; redact host identifiers before sharing logs outside the operations team.", "journalctl -k --since \"15 minutes ago\" --no-pager")
      ],
      sources: ["https://docs.kernel.org/networking/", "https://docs.kernel.org/bpf/", "https://docs.kernel.org/trace/", "https://docs.kernel.org/admin-guide/bug-hunting.html"]
    }
  ]);
})();
