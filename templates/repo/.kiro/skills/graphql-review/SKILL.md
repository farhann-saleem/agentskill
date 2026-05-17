---
name: graphql-review
description: Review GraphQL schema, resolver, and API design. Use this skill whenever a repo contains GraphQL types, queries, mutations, resolvers, or GraphQL-backed client flows.
---

# Purpose
Catch GraphQL design, security, and performance problems before they spread.

## Trigger
Use this skill when:
- adding or changing GraphQL schema types
- reviewing resolvers or data access layers
- debugging GraphQL performance or auth issues
- preparing GraphQL work for merge or demo

## Review Areas
- schema naming
- query and mutation shape
- resolver boundaries
- N+1 risk
- auth per resolver or field
- pagination
- query depth and complexity
- caching
- error handling
- testing

## Schema Naming
- Prefer clear nouns for types and verbs for mutations.
- Keep field names predictable across related objects.
- Avoid leaking storage-layer naming into the public schema.

## Query and Mutation Shape
- Queries should be composable and selective.
- Mutations should have stable inputs and useful payloads.
- Avoid giant catch-all root fields with mixed concerns.

## Resolver Boundaries
- Keep data fetching, authorization, and transformation responsibilities explicit.
- Do not hide cross-service fanout inside seemingly cheap fields without noting cost.

## Performance Checks
- Look for N+1 access patterns.
- Verify batching or caching where fanout is expected.
- Check pagination for large collections.
- Flag unbounded list fields or weak default limits.

## Security Checks
- Verify auth on each sensitive resolver or field.
- Check multi-tenant scoping and ownership rules.
- Review query depth, complexity, and expensive nested access patterns.

## Error Handling
- Return useful, bounded errors.
- Avoid leaking internals through raw exception messages.
- Separate user-facing errors from operational logs.

## Testing Checklist
- happy path query
- happy path mutation
- unauthorized access
- pagination boundaries
- null and missing-field behavior
- nested resolver cost path

## Output Template
```md
# GraphQL Review
## Schema notes
## Resolver notes
## Performance risks
## Security risks
## Test gaps
## Recommendation
```

## Quality Checks
- Findings mention exact types, fields, or resolvers when possible.
- Performance and auth risks are not blended together.
- Recommendations are prioritized.
