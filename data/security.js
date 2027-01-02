window.DATA = window.DATA || {};
DATA.security = {
  "name": "Security",
  "sectionTitle": "Security guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "Core concepts",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "Authentication vs. authorization",
          "notes": "Authentication (AuthN) proves who the caller is (user or service). Authorization (AuthZ) decides what that verified identity is allowed to do.",
          "type": "Concept"
        },
        {
          "title": "Defence in depth",
          "notes": "Do not rely on a single boundary such as an API gateway or private network. Validate identity, enforce authorization, and encrypt traffic at each layer.",
          "type": "Concept"
        },
        {
          "title": "Security guides",
          "notes": "Use the Security section dropdown to open focused guides such as Authentication & Authorization. For Spring-specific filter chains and testing, see also Spring -> Spring Security.",
          "type": "Concept"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html"
      ]
    }
  ]
};
DATA.securityAuth = {
  "name": "Authentication & Authorization",
  "kind": "guide",
  "sectionFor": "Security",
  "sectionTitle": "Authentication & Authorization guide",
  "itemLabel": "topics",
  "releases": [
    {
      "version": "SSO, JWT & authorization",
      "versionOrder": 1,
      "date": "unknown",
      "releaseMonth": "3 topics",
      "changes": [
        {
          "title": "SSO with Active Directory and JWT identity",
          "notes": "SSO with Active Directory (via OAuth2/OIDC or SAML) handles authentication and proves who the user is. The application then handles authorization using the ID and roles carried inside the JWT, so downstream services do not need to call the SSO server on every request.",
          "code": "User -> SSO / Active Directory (OAuth2/OIDC or SAML)\n     <- signed JWT (sub, roles/groups, iss, aud, exp)\nUser -> App / Services (Authorization: Bearer <jwt>)",
          "type": "Core"
        },
        {
          "title": "Validate the JWT in every service",
          "notes": "Every service that receives a JWT must validate it independently: check the cryptographic signature (using the identity provider's public keys / JWKS), expiry (exp), issuer (iss), and audience (aud). In Spring Boot, use spring-boot-starter-oauth2-resource-server and configure issuer-uri.",
          "code": "# application.yml (Spring Boot)\nspring:\n  security:\n    oauth2:\n      resourceserver:\n        jwt:\n          issuer-uri: https://idp.example.com/oauth2/default",
          "type": "Core"
        },
        {
          "title": "Authorization with AD roles and @PreAuthorize",
          "notes": "Map Active Directory groups or roles from the JWT claims to Spring authorities. Enforce access either in SecurityFilterChain rules or at the method level with @PreAuthorize(\"hasRole('ADMIN')\") after enabling @EnableMethodSecurity.",
          "code": "@EnableMethodSecurity\n@Configuration\npublic class MethodSecurityConfig {}\n\n@PreAuthorize(\"hasRole('ADMIN')\")\npublic void deleteAccount(Long id) { ... }",
          "type": "Core"
        }
      ],
      "sources": [
        "https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html",
        "https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html"
      ]
    },
    {
      "version": "Service-to-service & protections",
      "versionOrder": 2,
      "date": "unknown",
      "releaseMonth": "4 topics",
      "changes": [
        {
          "title": "Service-to-service: token relay vs. client credentials",
          "notes": "Whether services run in the same container or different containers is not the deciding factor. Two patterns matter: (1) Token relay forwards the user's JWT so the downstream service knows who started the request—each service still validates it, and you should forward only Authorization and trace headers (never blindly copy all headers). (2) Client credentials flow gives background jobs and system-to-system calls the service's own token with limited scopes.",
          "code": "1) User-initiated (Token relay):\n   Forward ONLY: Authorization + trace headers (e.g. traceparent)\n   Downstream service still validates the JWT.\n\n2) Background / system call (OAuth2 Client Credentials):\n   Service -> IdP (client_id + client_secret) -> scoped service token",
          "type": "Pattern"
        },
        {
          "title": "Protect the traffic (HTTPS and mTLS)",
          "notes": "Use HTTPS everywhere—never assume traffic is safe because \"it's inside the network\". Between services, use mutual TLS (mTLS), often managed through a service mesh such as Istio.",
          "code": "External traffic: HTTPS (TLS)\nInternal service-to-service: mTLS (e.g. Istio service mesh)",
          "type": "Security"
        },
        {
          "title": "API gateway and defence in depth",
          "notes": "Place an API gateway at the edge for rate limiting, initial token checks, and routing. Backend services must still validate tokens themselves for defence in depth.",
          "code": "Client -> API Gateway (rate limit, token check, route)\n       -> Microservice (re-validates JWT + enforces authorization)",
          "type": "Pattern"
        },
        {
          "title": "Additional security protections",
          "notes": "Use short-lived access tokens paired with refresh tokens. Store secrets in Vault or a secrets manager—never in source code. Apply input validation and configure CORS explicitly. Keep CSRF protection enabled for cookie-based sessions; for stateless Bearer JWT APIs, CSRF is usually disabled.",
          "code": "Checklist:\n  - Short access-token TTL + refresh tokens\n  - Secrets in Vault / secrets manager (never hardcoded)\n  - Strict input validation & explicit CORS origins\n  - CSRF: ON for cookie sessions | usually OFF for stateless JWT APIs",
          "type": "Security"
        }
      ],
      "sources": [
        "https://datatracker.ietf.org/doc/html/rfc6749#section-4.4",
        "https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html"
      ]
    }
  ]
};
